'use strict';
// Pin the same stripped graph for both generations. The comparison questions,
// external paper and other arms never enter a writer request.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const assert = require('node:assert/strict');
const { digest, scan } = require('../../rea-math/scripts/lean');
const { read, save, json, prepare, input, invoke } = require('../../rea-math/scripts/writer');
const { execute } = require('../../rea-math/scripts/discovery');
const { visible } = require('../../rea-math/scripts/pipeline/review');
const providers = require('../../rea-math/scripts/providers');
const spec = require('./protocol.json');
const { target, entry, graph } = spec.source;
const root = path.join(__dirname, '../../output/v8/isp/src');
const versions = [spec.arms.C, spec.arms.D];
const hash = x => digest(json(x));
const load = file => JSON.parse(read(file));

function source() {
  const result = scan(root, entry, target, []);
  assert.equal(hash(result.graph), graph, 'ISP source changed');
  return result.graph.modules.map(m => result.sources[m.file].trimEnd()).join('\n\n');
}
function plan(dir) {
  const books = {};
  for (const release of versions) {
    const book = path.join(dir, release);
    const { meta } = input(book);
    assert(meta.release === release && meta.graph === graph && meta.analysis === 'reverse' &&
      meta.lang === 'en' && !meta.reuse && !meta.editorial && !meta.plan && !meta.proofMap);
    books[release] = hash(meta);
  }
  return { protocol: hash(spec), graph, source: digest(source()), books };
}
function init(dir) {
  fs.mkdirSync(dir, { mode: 0o700 });
  for (const release of versions) {
    prepare(root, entry, target, path.join(dir, release), '', {
      release, reverse: true, eight: true, lang: 'en', publication: { languages: ['en'], tokenizer: 2 },
    });
  }
  const record = plan(dir);
  save(path.join(dir, 'plan.json'), json(record));
  return record;
}
function verifyPlan(dir) {
  const current = plan(dir);
  assert.deepEqual(load(path.join(dir, 'plan.json')), current, 'Changed benchmark plan');
  return hash(current);
}
function summary(dir) {
  const r = load(path.join(dir, 'summary.json'));
  assert(r.text.trim() && r.digest === digest(r.text) && r.prompt === digest(spec.summary)
    && r.input === digest(source()), 'Changed summary');
  return r;
}
function generate(dir, provider) {
  verifyPlan(dir);
  assert(provider && !fs.existsSync(path.join(dir, 'preview')), 'Specify a provider before sealing');
  const name = providers.receipt(provider);
  const request = { provider: name, input: digest(source()), prompt: digest(spec.summary) };
  const file = path.join(dir, 'summary.json');
  if (!fs.existsSync(file)) {
    const text = invoke('summary', provider, spec.summary, { 'source.txt': source() }, 'medium');
    save(file, json({ ...request, text, digest: digest(text) }));
  }
  assert.equal(summary(dir).provider, name, 'Provider changed');
  const records = {};
  for (const version of versions) {
    records[version] = execute(path.join(dir, version), { writer: provider, reviewer: provider }).record;
  }
  return records;
}
function auto(dir, version, provider) {
  const book = path.join(dir, version);
  const result = execute(book, { audit: true });
  const { runs } = load(path.join(book, 'evidence.json'));
  assert.equal(result.version, version);
  assert(Object.values(runs).every(x => x === provider), 'Mixed generation providers');
  const article = visible(load(path.join(book, 'exposition.json')));
  assert.equal(hash(article), result.article, 'Article differs from reviewed text');
  return { text: [article.abstract, ...article.units.flatMap(u => u.paragraphs), article.limits].join('\n\n'),
    record: result.record, issues: result.issues };
}
function extract(pdf) {
  assert.equal(digest(fs.readFileSync(pdf)), spec.source.pdf, 'Expected the pinned v2 PDF');
  const raw = execFileSync('pdftotext', ['-layout', path.resolve(pdf), '-'],
    { encoding: 'utf8', stdio: 'pipe' });
  return raw.replaceAll('\f', '\n').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
}
function paper(lines) {
  assert.equal(digest(lines.map((s, i) => (i + 1) + ' ' + s).join('\n')), spec.source.numberedLayout,
    'Text differs from the archived layout');
  const start = lines.indexOf('1. Introduction'), end = lines.indexOf('References');
  assert(start >= 0 && end > start);
  return lines.slice(start, end).join('\n');
}
function blind(text) {
  return text.replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+|arxiv\s*:?\s*[\d.]+(?:v\d+)?/gi, '[link]')
    .replace(/\b(?:(?:Terence\s+)?Tao|Anthropic|Claude|OpenAI|Codex|Gemini|ChatGPT|REA[- ]math|v?0\.2\.[35])\b/gi, '[name]')
    .replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
}
function materials(dir, pilot, lines) {
  const texts = { A: source(), E: paper(lines), F: '' };
  const provenance = { graph, paper: spec.source.pdf };
  if (!pilot) {
    const b = summary(dir);
    texts.B = b.text;
    provenance.summary = hash(b);
    provenance.provider = b.provider;
    for (const arm of ['C', 'D']) {
      const { text, ...receipt } = auto(dir, spec.arms[arm], b.provider);
      texts[arm] = text;
      provenance[arm] = receipt;
    }
  }
  const arms = Object.keys(texts).sort();
  const docs = Object.fromEntries(arms.map(k => [k, blind(texts[k])]));
  assert(arms.every(k => k === 'F' || docs[k].length), 'Missing reading');
  return { docs, provenance };
}
module.exports = { init, verifyPlan, generate, materials, extract, paper, blind, hash, load, source, auto };

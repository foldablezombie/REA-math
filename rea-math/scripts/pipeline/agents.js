'use strict';
const { check } = require('../arithmetic');
const { digest } = require('../lean');
const { json } = require('../writer');
const { verify } = require('./review');
const prompts = require('../prompts/agents');

const norm = s => s.trim().replace(/\s+/g, ' ');
const text = s => typeof s === 'string' && !!s.trim() && s.length <= 4000;
const fields = {
  quantifiers: ['all', 'some'],
  relations: ['lt', 'le', 'gt', 'ge', 'eq', 'ne', 'in', 'subset'],
  logic: ['and', 'or', 'not', 'implies', 'iff'],
};
const symbols = { '∀': 'all', '∃': 'some', '≤': 'le', '≥': 'ge', '≠': 'ne', '∈': 'in', '⊆': 'subset',
  '<': 'lt', '>': 'gt', '=': 'eq',
  '∧': 'and', '∨': 'or', '↔': 'iff', '¬': 'not' };

function quoted(quote, passages) {
  return text(quote) && quote.length <= 400 && passages.some(p => text(p) &&
    norm(p).includes(norm(quote)) && (norm(quote).length >= 3 || norm(p) === norm(quote)));
}

// Check only overt symbols in the locked excerpt. The reader may add
// surrounding binders. Unusual notation can always be marked uncertain.
function checkSymbols(row) {
  const excerpt = row.quote.replace(/«[^»]*»|:=|=>|<;>|<:|:>|<\||\|>/gu, ' ');
  const offsets = { quantifiers: 0, relations: 0, logic: 0 };
  for (const glyph of excerpt) {
    const token = symbols[glyph];
    if (!token) continue;
    const field = Object.keys(fields).find(k => fields[k].includes(token));
    const i = row[field].indexOf(token, offsets[field]);
    check(i >= 0, 'Missing or reordered ' + glyph + ' in Lean reading ' + row.id);
    offsets[field] = i + 1;
  }
}

function validateReadings(rows, locations, article) {
  check(Array.isArray(rows) && rows.length === locations.length, 'One semantic reading per clause');
  const units = article && new Map(article.units.map(u => [u.id, u]));
  rows.forEach((row, i) => {
    const loc = locations[i];
    check(row?.id === loc.id && text(row.note) && (row.gap === null || text(row.gap)),
      'Invalid semantic reading for ' + loc.id);
    check(Object.keys(row).every(k => ['id','quote','note','gap',...Object.keys(fields)].includes(k)),
      'Unexpected semantic field for ' + loc.id);
    for (const [field, allowed] of Object.entries(fields)) {
      const seq = row[field];
      check(Array.isArray(seq) && seq.length <= 128 && seq.every(s => allowed.includes(s)),
        'Invalid ' + field + ' for ' + loc.id);
    }
    if (units) {
      const p = loc.paragraph;
      check(p ? quoted(row.quote, [units.get(loc.unit).paragraphs[p - 1]]) :
        row.quote === null && row.gap && Object.keys(fields).every(k => !row[k].length),
      'Quote the mapped article paragraph for ' + loc.id);
    } else {
      check(row.quote === loc.quote, 'Quote the locked Lean fragment for ' + loc.id);
      if (!row.gap) checkSymbols(row);
    }
  });
}

function compare(locations, lean, article) {
  return locations.map(({ id: clause, unit: id, paragraph }, i) => {
    const a = lean[i], b = article[i];
    const differences = Object.keys(fields).filter(k => json(a[k]) !== json(b[k]));
    const missing = [a.gap, b.gap].filter(Boolean);
    if (!missing.length && !differences.length && Object.keys(fields).every(k => !a[k].length))
      missing.push('No comparable logical features in these readings.');
    const mismatch = differences.map(k => k + ' ' + JSON.stringify(a[k]) + ' vs ' + JSON.stringify(b[k]));
    const status = missing.length ? 'uncertain' : differences.length ? 'conflict' : 'supported';
    const gap = status === 'supported' ? null : clause + ' · ' + [...missing, ...mismatch].join(' · ');
    return { id, clause, paragraph, status, differences, note: a.note + ' / ' + b.note, gap,
      lean: a, article: b };
  });
}

function validateChallenges(rows, article, units) {
  verify(rows, article.units.map(u => u.id));
  rows.forEach((row, i) => {
    const u = article.units[i];
    check(Object.keys(row).every(k => ['id','kind','quote','test','status','note','gap'].includes(k)),
      'Unexpected challenge field for ' + row.id);
    const passages = [u.heading, ...u.paragraphs];
    if (!i) passages.push(article.title, article.abstract, article.limits);
    check(quoted(row.quote, passages), 'Quote the challenged unit ' + row.id);
    check(['direct', 'necessity', 'failure', 'definition', 'alternative', 'origin'].includes(row.kind),
      'Invalid challenge kind for ' + row.id);
    check((row.status === 'supported') === (row.gap === null), 'Inconsistent challenge gap');
    if (row.kind === 'direct') {
      check(!units[i].fork && row.test === null && row.status === 'supported',
        'A disputed step or an explicit choice needs a test for ' + row.id);
    } else {
      check(text(row.test) && norm(row.test) !== norm(row.quote), 'Give a mathematical test for ' + row.id);
    }
  });
}

// Only addresses cross the source-review boundary. Never pass its verdicts,
// the writer's plan or the other agent's response to either independent reader.
function audit(run, prefix, ordered, article, units, source, problem, prior) {
  const { clauses, sources, lock } = ordered;
  const positions = new Map(source.flatMap(r => r.support.map((p, j) => [r.id + '.' + (j + 1), p])));
  const locations = clauses.map(({ id, claimId: unit }) => {
    check(positions.has(id), 'Missing article address for ' + id);
    return { id, unit, paragraph: positions.get(id) };
  });
  const raw = clauses.map(({ id, source, quote }) => ({ id, source, quote }));
  const names = new Set(raw.map(c => c.source));
  const declarations = sources.filter(w => names.has(w.name)).map(({ name, code, clipped, context }) =>
    ({ name, code, clipped, context: context.map(c => c.code) }));
  const visible = json(article);
  const jobs = [];
  // The locked source reading survives rewrites. Article and challenge are
  // recomputed even when only a heading has changed.
  if (!prior) jobs.push(['semantic-lean', prompts.lean, { 'lean.json': json({ locations: raw, declarations }) },
    rows => validateReadings(rows, raw)]);
  jobs.push([prefix + 'semantic-article', prompts.article,
    { 'article.json': visible, 'locations.json': json(locations) }, rows => validateReadings(rows, locations, article)]);
  jobs.push([prefix + 'challenger', prompts.challenger, { 'problem.txt': problem, 'article.json': visible },
    rows => validateChallenges(rows, article, units)]);
  const answers = run.batch(jobs);
  const lean = prior || answers.shift();
  const [reading, challenger] = answers;
  const semantic = compare(locations, lean, reading);
  const record = { policy: run.meta.agentPolicy, sourceLock: lock, article: digest(visible),
    basis: 'model-extracted features and objections', semantic, challenger };
  run.store(prefix + 'agent-review.json', json(record));
  return { lean, record };
}
module.exports = { audit, validateReadings, validateChallenges, compare };

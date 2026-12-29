'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const cli = require('./cli');
const M = require('./material');
const S = require('./study');
const spec = require('./protocol.json');
const { digest } = require('../../rea-math/scripts/lean');
const fixture = require('../../rea-math/tests/reverse-provider');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-discovery-study-'));
const dir = path.join(tmp, 'study');
const call = (cmd, arg) => cli([cmd, dir, ...(arg ? [arg] : [])]);
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data));
const packets = phase => {
  const root = path.join(dir, phase, 'packets');
  return fs.readdirSync(root).map(f => M.load(path.join(root, f)));
};
function reply(phase, fn) {
  const folder = path.join(tmp, phase);
  fs.mkdirSync(folder);
  for (const [i, p] of packets(phase).entries()) {
    const r = { ...p.response, ticket: p.ticket };
    fn(p, r, i);
    write(path.join(folder, (p.id || (i ? 'two' : 'one')) + '.json'), r);
  }
  return folder;
}

// Synthetic answers exercise the real ISP graph and both release policies.
// No saved experiment or publication is used to answer the reader tasks.
function mock(old) {
  const raw = JSON.stringify(fixture(old, old ? '0.2.3' : '0.2.5')).replaceAll('Demo.chain', spec.source.target)
    .replaceAll('(hab : a ≤ b)', 'IspMinimal.exists_no_invariant_subspace');
  const v = JSON.parse(raw);
  if (!old) {
    for (const r of v['directions-blind'].routes) r.basis = '¬ ISP';
    v['discovery-case'].turn.action.quote = 'IspMinimal.exists_no_invariant_subspace';
  }
  v.reconstruction.abstract = ('Synthetic walk through the construction. ' + (old ? 'Earlier. ' : 'Later. ')).repeat(40);
  return v;
}

try {
  assert.equal(M.hash(spec), '4ce80a0c38bd81ca54fdad9e419c2a1c20e4f58990a2c80bd2ef6bfa2bcb5ca4');
  assert.equal(digest(M.source()), '2db37e087708f0cc2a13437a5d3ea076d72453716886d83babea79985dd51157');
  assert.equal(require('../../output/v8/test-tao.json').receipt.inputs['article.txt'], spec.source.numberedLayout);
  assert.throws(() => M.extract(__filename), /pinned/);
  assert.throws(() => M.paper(['substitute']), /layout/);
  const pdf = process.env.TAO_PDF || 'fixture';
  if (!process.env.TAO_PDF) {
    // No Poppler dependency or copy of the paper in CI. This mock lives
    // only in this process and changes the protocol hash for the test.
    const lines = ['TERENCE TAO', '1. Introduction', 'Synthetic paper. '.repeat(150), 'References', 'arXiv'];
    spec.source.numberedLayout = digest(lines.map((s,i) => (i+1)+' '+s).join('\n'));
    M.extract = () => lines;
  } else {
    assert.equal(digest(M.blind(M.paper(M.extract(pdf)))), 'e2432f7d297c5cdd8ead33e3bf5a7b06abc151f4f6ad7b208e7e60850561c85c');
  }
  const plan = call('init');
  assert.deepEqual(call('audit').receipt, plan.receipt);
  assert.throws(() => call('seal', pdf), /summary.json/);
  assert.throws(() => call('read', tmp), /stage/);
  const writer = path.join(tmp, 'writer');
  const marker = path.join(tmp, 'current');
  fs.writeFileSync(writer, `#!/usr/bin/env node
const fs=require('node:fs'),assert=require('node:assert/strict');
const {stage,files}=JSON.parse(fs.readFileSync(0));
assert(!JSON.stringify(files).includes("Transfer task."));
if(stage==='summary'){
  assert.deepEqual(Object.keys(files),['source.txt']);
  assert(files['source.txt'].includes('theorem not_ISP'));
  console.log("Generic summary for a synthetic reader. ".repeat(55));
} else {
  const marker=${JSON.stringify(marker)};
  if(stage==='directions-blind' && files['problem.txt'].includes('Definition Statement.ISP'))fs.writeFileSync(marker,'new');
  const m=fs.existsSync(marker)?${JSON.stringify(mock(false))}:${JSON.stringify(mock(true))};
  console.log(JSON.stringify(m[stage]));
}`, { mode: 0o700 });
  const records = call('generate', writer);
  assert.notEqual(records['0.2.3'], records['0.2.5']);
  fs.unlinkSync(writer);
  const preview = call('seal', pdf);
  assert.equal(preview.packets, 12);
  assert.throws(() => call('pilot', pdf), /already sealed/);
  const { binding } = M.load(path.join(dir,'preview/private.json'));
  assert.equal(binding.provenance.C.record, records['0.2.3']);
  assert.equal(binding.provenance.D.record, records['0.2.5']);
  assert.equal(binding.assignments.filter(x => x.mode === 'matched' && x.length === binding.budget).length, 5);
  const answer = (p, r) => {
    assert.doesNotMatch(JSON.stringify(p), /0\.2\.[35]|Terence Tao|REA-math|"arm"|"rubric"|"mode"|arXiv/i);
    r.reader = 'user' + p.id;
    for (const a of r.answers) {
      a.answer = 'Synthetic justification';
      a.quotes = p.material ? [p.material.slice(0, 40), p.material.slice(40, 90)] : [];
    }
  };
  const before = reply('preview', (p,r) => {
    assert.deepEqual(p.questions.map(q => q.id), ['anticipate']);
    assert([0,spec.preview].includes(Array.from(p.material).length));
    answer(p,r);
  });
  function reject(folder, cmd, change, pattern) {
    const file = path.join(folder, fs.readdirSync(folder)[0]);
    const original = M.load(file), broken = structuredClone(original);
    change(broken);
    write(file, broken);
    assert.throws(() => call(cmd, folder), pattern);
    write(file, original);
  }
  reject(before,'read',r => r.ticket='wrong',/packet/);
  reject(before,'read',r => r.answers[0].quotes=['invented passage'],/Excerpt/);
  call('read',before);
  const after = reply('reading',(p,r) => {
    assert.equal(p.questions.length,5);
    answer(p,r);
  });
  reject(after,'review',r => r.reader='stranger',/Reader/);
  call('review',after);
  const assess = reply('review',(p,r,i) => {
    assert(!JSON.stringify(p).includes('user'));
    assert.equal(p.cases.length,12);
    r.expert = 'expert' + i;
    r.expertise = 'Synthetic fixture';
    r.independent = true;
    for (const [j,row] of r.evaluations.entries()) {
      for (const mark of row.marks) {
        mark.reasoning = p.cases[j].material ? 2 - i : 1;
        mark.support = p.cases[j].material ? 2 : null;
        mark.reason = 'Synthetic rationale';
      }
    }
  });
  reject(assess,'score',r => r.expert='expert1',/independent/);
  reject(assess,'score',r => r.evaluations.pop(),/Incomplete/);
  reject(assess,'score',r => r.evaluations[0].marks[0].reasoning=3,/rubric/);
  const result = call('score',assess);
  assert.deepEqual(call('audit',result.receipt), result);
  assert.throws(() => call('audit',plan.receipt),/pinned/);
  const report = M.load(path.join(dir,'result/results.json'));
  for (const { rows } of report.comparison) {
    assert.equal(rows.length,6);
    assert.deepEqual(rows[0].axes[0].overControl,[1,0]);
    assert(rows[0].axes[0].disagreement);
    assert.deepEqual(rows[5].axes[1].support,[null,null]);
  }
  const f = path.join(dir, 'result/results.md');
  fs.appendFileSync(f,'tamper');
  assert.throws(() => call('audit'), /Changed phase/);
  assert(fs.readFileSync(f,'utf8').endsWith('tamper'));
  fs.appendFileSync(path.join(dir, 'preview/receipt.json'), ' ');
  assert.throws(() => call('audit'), /preview/);
  const demo = S.assign({ A:'🧮'.repeat(1500), E:'a'.repeat(1600), F:'' }, 'b'.repeat(64));
  assert.equal(demo.budget,1500);
  assert.equal(demo.cases.length,6);
  console.log('Blind ISP protocol, both automatic versions, matched lengths, two reviews and replay OK');
} finally { fs.rmSync(tmp, {recursive:true,force:true}); }

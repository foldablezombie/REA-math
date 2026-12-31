'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { cli, execute } = require('../scripts/discovery');
const { choose, unit, sections } = require('../scripts/pipeline/review');
const { mode } = require('../scripts/explanation-plan');
const fixture = require('./reverse-provider');

const ok = { id: 'step', status: 'supported', gap: null, note: 'OK' };
const open = { ...ok, status: 'uncertain', gap: 'Missing premise' };
function reviews(support, reader = ok) {
  return { source: [{ ...open, support }], reader: [reader], motivation: [ok] };
}
const old = reviews([1, 0], open);
const { verifySource } = require('../scripts/pipeline/review');
const units = [fixture().reconstruction.units[1]];
const moved = reviews([2, 0]);
assert.throws(() => verifySource(moved.source, units, [2], true), /regression list/);
for (const kind of ['calculation', 'premise', 'witness', 'obligation']) {
  const issue = { clause: 'step.1', kind, reason: 'Bound changed without justification' };
  moved.source[0].regressions = [issue];
  verifySource(moved.source, units, [2], true);
  assert.equal(choose(old, moved).accept, false);
  issue.clause = 'other.1';
  assert.throws(() => verifySource(moved.source, units, [2], true), /regression list/);
}
assert.equal(choose(old, reviews([0, 0]), false).accept, true); // archived rule
for (const after of [[0, 0], [0, 2]]) {
  const rejection = choose(old, reviews(after));
  assert.equal(rejection.accept, false);
  assert.deepEqual(rejection.lostSupport, ['step.1']);
}
// For three clauses, exhaust all 729 transitions among missing and two
// valid paragraph positions. Even a net coverage gain cannot hide a loss.
const patterns = Array.from({ length: 27 }, (_, i) => [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9)]);
for (const before of patterns) {
  for (const after of patterns) {
    const missing = before.flatMap((p, i) => p && !after[i] ? ['step.' + (i + 1)] : []);
    const decision = choose(reviews(before, open), reviews(after));
    assert.equal(decision.accept, missing.length === 0);
    assert.deepEqual(decision.lostSupport || [], missing);
  }
}
assert(choose(old, reviews([4, 0])).accept); // moved, still supported
assert(!choose(old, reviews([1, 0], open)).accept); // no strict improvement
assert.throws(() => choose(old, reviews([1])), /Clause count/);
assert.throws(() => choose(old, reviews(undefined)), /support/);
assert.throws(() => mode({ attempt: 'A', comparison: 'B', price: 'mixed' }), /Mixed/);
assert.throws(() => mode({ oldDefinition: 'A', newDefinition: 'A', reason: 'r', price: 'p' }), /change/);
const base = fixture().reconstruction.units[0];
assert.throws(() => unit({ ...base, failure: 'invented' }, 'entry', 'direct'), /Direct/);
assert.throws(() => unit({ ...base, temptation: 'old', fork: { reason: 'r' } }, 'entry', 'definition'), /Incomplete/);
assert.throws(() => unit(base, 'entry', 'failure'), /worked/);

function direct() {
  const m = fixture();
  const one = { id: 'A', label: 'Chain', construction: 'Apply transitivity' };
  const route = { ...m['directions-blind'].routes[0], id: 'A', title: one.label, construction: one.construction, next: 'Use the common middle term' };
  delete route.partial;
  delete route.obstruction;
  m['directions-blind'].routes = [route];
  m['directions-blind'].preferred = 'A';
  m.scout = {
    problem: 'Compare endpoints', reduction: 'Chain', criterion: 'Order', uncertainty: 'local',
    routes: [one], experiment: { skip: 'Direct transitivity' },
  };
  m.decide = { preferred: 'A', reason: 'Direct inference' };
  Object.assign(m.design.opening, { choices: [{ ...one, mechanism: one.construction }], selected: 'A' });
  const study = m['discovery-case'];
  delete study.comparison;
  Object.assign(study, { caseStudy: null, simplify: null, inverse: { skip: 'No parameter' } });
  delete m.unfold.path[0].failed;
  m.critique = { validity: m.critique.validity, alignment: m.critique.alignment,
    path: { status: 'supported', reason: 'Direct', next: 'Done' } };
  m['explanation-plan'].units[1].alternative = null;
  delete m['explanation-plan'].units[1].failureClause;
  m.reconstruction.units[1] = { ...base, id: 'step', derivation: 'Original step' };
  return m;
}

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-adaptive-'));
function publish(key, mock, lang = 'en') {
  const writer = path.join(root, 'mock-' + key);
  const dir = path.join(root, key);
  fs.writeFileSync(writer, `#!/usr/bin/env node
const {stage,files}=JSON.parse(require('node:fs').readFileSync(0));
const assert=require('node:assert/strict');
if(stage.startsWith('rounds/') && stage.endsWith('source-review')){
  assert.equal(JSON.parse(files['previous.json']).units[1].paragraphs[2],'Original step');
}
assert(!stage.endsWith('motivation-review'));
if(stage.endsWith('reader-review') || stage==='final-reading'){
  assert.deepEqual(Object.keys(files),['article.json']);
  const unit=JSON.parse(files['article.json']).units[1];
  assert.deepEqual(Object.keys(unit),['id','heading','paragraphs']);
  assert(unit.heading);
}
if(stage==='rounds/2/rewrite'){
  const regression=JSON.parse(files['issues.json']).avoidRegressions;
  if(regression.regressions.length)assert.equal(regression.regressions[0].kind,'calculation');
  else assert.deepEqual(regression.lostSupport,['step.1']);
  assert.equal(JSON.parse(files['article.json']).units[1].derivation,'Original step');
}
if(stage==='final-reading')assert(!files['article.json'].includes('Dropped evidence'));
assert(!stage.includes('semantic-'));
if(stage.endsWith('challenger')){
  console.log(JSON.stringify(JSON.parse(files['article.json']).units.map(u=>{
    const direct=u.paragraphs.length===4;
    return {id:u.id,quote:u.paragraphs[0],kind:direct?'direct':'alternative',status:'supported',
      test:direct?null:'Compare both conditions at the common endpoint.',note:'Checked',gap:null};
  })));
  process.exit(0);
}
const answer=stage.startsWith('translate-') ? (${fixture.translate})(stage,files) : (${JSON.stringify(mock)})[stage];
if(stage.endsWith('source-review')){
  const units=JSON.parse(files['article.json']).units;
  answer.forEach((r,i)=>{const paragraphs=(${sections})(units[i]);r.alignment=r.support.map(n=>n?
    ['supported',paragraphs[n-1][1]]:['uncertain',null]);});
}
console.log(JSON.stringify(answer));`, { mode: 0o700 });
  const args = [root, 'Demo.lean', 'Demo.chain', dir, '--writer', writer, '--lang', lang];
  let result;
  if (key === 'direct') {
    assert.deepEqual(cli('decompile', [...args, '--until', 'draft']), { draft: true });
    result = cli('resume-reverse', [dir, '--writer', writer]);
  } else result = cli('decompile', args);
  fs.unlinkSync(writer);
  assert.deepEqual(execute(dir, { audit: true }), result);
  const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
  return { result, read, json: name => JSON.parse(read(name + '.json')) };
}

try {
  fs.writeFileSync(path.join(root, 'Demo.lean'),
    'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n');
  const m = direct();
  m.statements[1].clauses.push({ source: 'Demo.chain', condition: 'Second premise', quote: '(hbc : b ≤ c)' });
  m['source-review'][1] = { ...open, motivation: [1,2], support: [1, 0] };
  m['reader-review'].reader[1] = open;
  for (const round of [1, 2]) {
    const prefix = 'rounds/' + round + '/';
    const derivation = round === 1 ? 'Dropped evidence' : 'Restored both premises';
    m[prefix + 'rewrite'] = [{ id: 'step', decision: 'Revise', unit: { ...m.reconstruction.units[1], derivation } }];
    m[prefix + 'source-review'] = [m['source-review'][0],
      round === 1 ? { ...open, motivation: [1,2], support: [0, 2] } : { ...ok, motivation: [1,2], support: [2, 3] }];
    m[prefix + 'source-review'] = m[prefix + 'source-review'].map(row => ({ ...row, regressions: [] }));
    m[prefix + 'reader-review'] = fixture()['reader-review'];
  }
  const book = publish('direct', m);
  const decisions = book.json('rounds').decisions;
  assert.deepEqual(decisions.map(d => d.accept), [false, true]);
  assert.deepEqual(decisions[0].lostSupport, ['step.1']);
  assert.equal(decisions[1].before, decisions[0].before);
  const pathRecord = book.json('discovery-path');
  assert.equal(pathRecord.forecast.prediction, m['directions-blind'].routes[0].prediction);
  assert.deepEqual(pathRecord.basis, { kind: 'statement', quote: 'a ≤ b' });
  assert.equal(pathRecord.turn.selectedBeforeProof, true);
  assert.equal(pathRecord.turn.action.quote, 'Nat.le_trans hab hbc');
  assert.equal(pathRecord.article.need.id, 'step.before');
  assert.equal(pathRecord.article.idea.id, 'step.repair');
  assert.equal(pathRecord.article.support, 'step.repair');
  assert.equal(pathRecord.article.hash, book.result.article);
  assert.equal(pathRecord.locks.context, book.json('input').questionContext);
  assert.match(book.read('report.html'), /id="discovery-path"[\s\S]*Selected before seeing the proof/);
  assert.match(book.read('PROOF.md'), /Nat.le_trans hab hbc/);
  assert.deepEqual(pathRecord.assessment, { validity: 'valid', alignment: 'aligned' });
  assert.equal(book.result.discovery.validity, 'valid');
  assert.equal(book.result.discovery.alignment, 'aligned');
  assert(!Object.hasOwn(book.result.discovery, 'status'));
  assert.equal(book.result.coverage, 3);
  assert.equal(book.result.witness, null);
  assert.deepEqual(book.json('forks'), []);
  assert.deepEqual(book.json('open'), []);
  assert.equal(book.json('input').reviewPolicy, 'joint-v1');
  for (const prefix of ['', 'rounds/1/', 'rounds/2/']) {
    assert.throws(() => book.read('discovery/' + prefix + 'motivation-review.json'), /ENOENT/);
    assert.match(book.read('discovery/' + prefix + 'reader-review-prompt.txt'), /overclaim/);
  }
  assert.match(book.read('discovery/final-reading-prompt.txt'), /independent discovery/);
  assert.match(book.read('paper.md'), /Restored both premises/);
  assert.doesNotMatch(book.read('report.html'), /Dropped evidence|undefined|>null<|id="(obstruction|repair|simplify|inverse)"/);

  // A successful proof by contradiction needs no invented obstacle or cost.
  const other = direct();
  const route = other['directions-blind'].routes[0];
  Object.assign(route, { title: 'Contradiction', construction: 'Suppose c < a',
    prediction: 'Assuming c < a leads to c < c' });
  const comparison = other['discovery-case'].turn;
  comparison.validity = { status: 'valid', argument: 'If c < a then c < b and hence c < c, impossible.' };
  comparison.alignment = { status: 'different', reason: 'Lean directly chains weak inequalities.' };
  other.critique.validity.reason = 'Strictness survives both weak inequalities.';
  other.critique.alignment.reason = 'The source uses transitivity directly.';
  const alternative = publish('alternative', other, 'ko');
  assert.deepEqual(alternative.json('open'), []);
  assert.equal(alternative.result.status, 'REVIEWED');
  assert.equal(alternative.result.semanticCheck, 'NOT_FORMALLY_VERIFIED');
  assert.deepEqual(alternative.json('discovery-path').assessment, { validity: 'valid', alignment: 'different' });
  assert.match(alternative.read('PROOF.ko.md'), /타당성 · 해당 범위에서 타당함[\s\S]*한국어 If c < a[\s\S]*일치도 · 다른 경로/);
  assert.match(alternative.read('report.html'), /Valid within scope[\s\S]*Different route/);
  assert.doesNotMatch(alternative.read('report.html'), /id="obstruction"|undefined|>null</);
  assert.match(alternative.read('discovery/critique-prompt.txt'), /validity,alignment/);
  assert.equal(alternative.json('discovery/critique').attempt, 1);

  // Even the same move can overstate the result. A supported refutation
  // settles the issue, while a disputed one leaves only validity open.
  const strict = direct();
  strict['directions-blind'].routes[0].prediction = 'Chaining gives a strict inequality a < c';
  strict['discovery-case'].turn.validity = { status: 'invalid', refutation: 'Set a = b = c = 0.' };
  strict.critique.validity.reason = 'Both hypotheses hold but the strict conclusion fails.';
  const refuted = publish('refuted', strict);
  assert.deepEqual(refuted.json('discovery-path').assessment, { validity: 'invalid', alignment: 'aligned' });
  assert.deepEqual(refuted.json('open'), []);
  assert.match(refuted.read('PROOF.md'), /Refuted[\s\S]*Direct match/);
  strict.critique.validity = { status: 'conflict', reason: 'Recheck the scope.', next: 'Check equality.' };
  const disputed = publish('disputed', strict);
  assert.deepEqual(disputed.json('discovery-path').assessment, { validity: 'unresolved', alignment: 'aligned' });
  assert.equal(disputed.result.status, 'REVIEW_REQUIRED');
  assert.deepEqual(disputed.json('open').map(x => x.axis), ['validity']);
  assert.match(disputed.read('PROOF.md'), /Unresolved[\s\S]*Recheck the scope[\s\S]*Direct match/);
  assert.doesNotMatch(disputed.read('report.html'), /· Refuted/);

  // Correct a discovery claim confined to a heading. The mathematical
  // inference was already supported, so only the motivation verdict changes.
  const heading = direct();
  heading['explanation-plan'].units[1].title = 'Independent discovery';
  heading['rounds/1/reader-review'] = structuredClone(heading['reader-review']);
  heading['rounds/1/reader-review'].motivation[1].origin = 'retrospective';
  Object.assign(heading['reader-review'].motivation[1], {
    status: 'conflict', origin: 'overclaim', gap: 'The candidate is given in the target.',
  });
  heading['rounds/1/rewrite'] = [{
    id: 'step', decision: 'Correct the heading', heading: 'Checking the given candidate',
    unit: heading.reconstruction.units[1],
  }];
  heading['rounds/1/source-review'] = heading['source-review'].map(r => ({ ...r, regressions: [] }));
  const corrected = publish('heading', heading);
  assert.equal(corrected.result.rewritten, 1);
  assert.equal(corrected.json('rounds').initial[0].kind, 'motivation');
  assert.equal(corrected.json('review-log')[1].motivation.origin, 'retrospective');
  assert.match(corrected.read('paper.md'), /## Checking the given candidate/);
  assert.doesNotMatch(corrected.read('paper.md'), /Independent discovery/);
  assert.equal(corrected.json('discovery/final-reading').inputs['article.json'], corrected.result.article);

  // Both edits move the pointer to a paragraph with a bad bound. An improved
  // reader verdict cannot override that report, even on the last attempt.
  const unsafe = structuredClone(m);
  for (const round of [1, 2]) {
    const prefix = 'rounds/' + round + '/';
    unsafe[prefix + 'rewrite'][0].unit.derivation = 'Dropped evidence for the bound';
    unsafe[prefix + 'source-review'][1] = {
      ...ok, motivation: [1,2], support: [2, 3],
      regressions: [{ clause: 'step.1', kind: 'calculation', reason: 'Unjustified strict bound' }],
    };
  }
  const rolledBack = publish('rollback', unsafe);
  const history = rolledBack.json('rounds');
  assert.equal(rolledBack.result.rewritten, 0);
  assert.equal(history.article, history.decisions[0].before);
  assert.equal(history.decisions[1].regressions[0].clause, 'step.1');
  assert.match(rolledBack.read('paper.md'), /Original step/);
  assert.doesNotMatch(rolledBack.read('paper.md'), /Dropped evidence/);
  assert.equal(rolledBack.json('paragraph-map')[1].claims[1].paragraph, null);

  const mixed = fixture();
  delete mixed['explanation-plan'].units[1].failureClause;
  for (const choice of mixed.design.opening.choices) delete choice.obstacle;
  const study = mixed['discovery-case'].caseStudy;
  for (const field of ['attempt', 'step1', 'step2', 'salvage', 'breaks']) delete study[field];
  const [first, last] = mixed['explanation-plan'].units;
  first.alternative = { attempt: 'Alternate', comparison: 'Tradeoff' };
  last.alternative = { oldDefinition: 'Old', newDefinition: 'New', reason: 'Needed bound', price: 'Cost' };
  const [a, b] = mixed.reconstruction.units;
  Object.assign(a, { temptation: 'Alternate', fork: { comparison: 'Tradeoff' } });
  Object.assign(b, { temptation: 'Old', failure: '', repair: 'New', fork: { reason: 'Needed bound', cost: 'Cost' } });
  Object.assign(mixed['discovery-case'].turn, { alignment: { status: 'refined', reason: 'Need the shared endpoint' },
    cost: 'Keep b fixed' });
  const output = publish('mixed', mixed, 'ko');
  assert.equal(output.result.discovery.selectedBeforeProof, false);
  assert.match(output.read('PROOF.ko.md'), /예상에서 실제 증명까지[\s\S]*한국어 Need the shared endpoint/);
  assert.match(output.read('PROOF.ko.md'), /Nat.le_trans hab hbc/);
  assert.deepEqual(output.json('forks').map(f => f.mode), ['comparison', 'definition']);
  assert.deepEqual(output.json('paragraph-map').map(u => u.claims[0].paragraph), ['entry.comparison', 'step.reason']);
  assert.deepEqual(sections(b).map(([id]) => id), ['before','temptation','reason','repair','derivation','cost','after']);
  assert.match(output.read('paper.md'), /Tradeoff[\s\S]*Needed bound[\s\S]*Cost/);
  assert.match(output.read('paper.ko.md'), /한국어 Tradeoff[\s\S]*한국어 Needed bound/);
  assert.doesNotMatch(output.read('report.html'), /undefined|>null</);
  const worked = fixture();
  for (const key of ['oldDefinition','newDefinition','repair','price','use'])
    delete worked['discovery-case'].caseStudy[key];
  Object.assign(worked['discovery-case'].turn, { action: null,
    alignment: { status: 'unresolved', reason: 'Insufficient evidence to decide' } });
  worked.critique.alignment.status = 'uncertain';
  const attempt = publish('failure', worked);
  assert(attempt.json('open').some(x => x.kind === 'discovery' && x.id === 'step' && x.axis === 'alignment'));
  assert.equal(attempt.result.discovery.validity,'valid');
  assert.equal(attempt.result.discovery.alignment,'unresolved');
  assert.equal(attempt.result.status, 'REVIEW_REQUIRED');
  assert.equal(attempt.json('forks')[0].mode, 'failure');
  assert.equal(attempt.json('forks')[0].failureClause, 'step.1');
  worked['explanation-plan'].units[1].failureClause = 'step.999';
  assert.throws(() => publish('ungrounded', worked), /locked failureClause/);
  assert.match(attempt.read('report.html'), /id="obstruction"/);
  assert.doesNotMatch(attempt.read('report.html'), /id="repair"|undefined|>null</);
  console.log('Clause regressions, retry from accepted text, direct, comparison and definition paths OK');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

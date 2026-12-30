'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { cli, execute } = require('../scripts/discovery');
const { validateReadings, validateChallenges, compare } = require('../scripts/pipeline/agents-v1');
const { choose } = require('../scripts/pipeline/review');
const fixture = require('./reverse-provider');
const id = 'step.1', location = { id, unit: 'step', paragraph: 1 };
function reading(quote, quantifiers, relations = ['lt']) {
  return { id, quote, quantifiers, relations, logic: [], note: 'Read the scope of the bound.', gap: null };
}
const bound = reading('∀ n : Nat, ∃ m : Nat, n < m', ['all','some']);
const strong = reading('One m exceeds every n.', ['some','all']);
const correct = reading('For each n choose m above it.', ['all','some']);
const check = row => compare([location], [bound], [row])[0];
assert.equal(check(correct).status, 'supported');
assert.deepEqual(check(strong).differences, ['quantifiers']);
assert.equal(check(strong).status, 'conflict');
assert.equal(check({ ...correct, gap: 'Not enough context' }).status, 'uncertain');
for (const [field, bad] of Object.entries({ relations: ['le'], logic: ['not'], quantifiers: ['some'] })) {
  assert.deepEqual(check({ ...correct, [field]: bad }).differences, [field]);
}
const article = { units: [{ id: 'step', paragraphs: [correct.quote] }] };
const locked = [{ id, quote: bound.quote }];
validateReadings([bound], locked);
validateReadings([correct], [location], article);
const unlinked = [{ ...location, paragraph: 0 }];
validateReadings([{ ...reading(null, [], []), gap: 'No paragraph' }], unlinked, article);
assert.throws(() => validateReadings([correct], unlinked, article), /mapped/);
assert.throws(() => validateReadings([strong], [location], article), /mapped/);
assert.throws(() => validateReadings([correct], locked), /locked/);
assert.throws(() => validateReadings([{ ...bound, quantifiers: ['all'] }], locked), /Missing/);
assert.throws(() => validateReadings([{ ...bound, quantifiers: ['some','all'] }], locked), /reordered/);
assert.throws(() => validateReadings([{ ...bound, relations: ['le'] }], locked), /reordered/);
const opaque = reading('P', [], []);
assert.equal(compare([location],[opaque],[opaque])[0].status,'uncertain');
assert.throws(() => validateReadings([{ ...bound, logic: ['invented'] }], locked), /logic/);
assert.throws(() => validateReadings([], locked), /per clause/);
const direct = { id: 'step', kind: 'direct', quote: correct.quote, test: null, status: 'supported', note: 'Immediate', gap: null };
validateChallenges([direct], article, [{}]);
assert.throws(() => validateChallenges([{ ...direct, lean: {} }], article, [{}]), /Unexpected/);
assert.throws(() => validateChallenges([direct], article, [{fork:{}}]), /needs a test/);
assert.throws(() => validateChallenges([{ ...direct, quote: 'unseen' }], article, [{}]), /challenged/);
assert.throws(() => validateChallenges([{ ...direct, kind: 'necessity' }], article, [{}]), /mathematical test/);
const reviews = semantic => ({ source: [], reader: [], motivation: [], agents: { semantic, challenger: [direct] } });
const other = { ...check(strong), clause: 'step.2' };
const old = reviews([check(correct), other]);
const swap = reviews([check(strong), { ...check(correct), clause: other.clause }]);
assert.equal(choose(old, swap).accept, false);
assert.throws(() => choose(old, reviews([...swap.agents.semantic].reverse())), /order/);

// The ordinary reviews are all favourable. Only independent findings can
// trigger either edit. A new objection in round one vetoes an apparent win.
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-agents-'));
const file = name => path.join(root, name);
const put = (name, text) => fs.writeFileSync(file(name), text, { mode: 0o700 });
const read = name => fs.readFileSync(file(name), 'utf8');
const get = name => JSON.parse(read('book/' + name + '.json'));
try {
  put('Demo.lean', 'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) (h : ' +
    bound.quote + ') : a ≤ c := Nat.le_trans hab hbc\nend Demo\n');
  // Exercise the archived policy on an interrupted 0.2.7-dev book.
  const release = '0.2.7-dev';
  function resume(name, writer) {
    require('../scripts/writer').prepare(root, 'Demo.lean', 'Demo.chain', file(name), '', {
      eight:true, reverse:true, release, lang:'en', publication:{languages:['en'],tokenizer:2},
      providers:{writer:'external',reviewer:'external'}
    });
    return cli('resume-reverse', [file(name),'--writer',file(writer)]);
  }
  const m = fixture(false, release);
  m.statements[1].clauses[0].quote = bound.quote;
  m.statements[1].clauses[0].condition = 'PRIVATE_SOURCE_INTERPRETATION';
  m['semantic-lean'][1] = bound;
  m['semantic-article'][1] = strong;
  const [entry, step] = m.reconstruction.units;
  entry.before = 'Both inequalities must be strict.';
  step.fork.partial = strong.quote;
  const challenge = { ...m.challenger[0], status: 'conflict', kind: 'necessity', quote: entry.before,
    test: 'a = b = c = 1 satisfies both weak bounds.', gap: 'Equality works too.' };
  m.challenger[0] = challenge;
  for (const n of [1,2]) {
    const prefix = 'rounds/' + n + '/';
    m[prefix + 'rewrite'] = [entry,step].map((u,i) => ({ id: u.id, decision: 'Check the quantifiers.',
      unit: i ? { ...step, fork: { ...step.fork, partial: correct.quote },
        before: n === 1 ? 'The middle value must equal a.' : 'a' }
        : { ...entry, before: 'Weak inequalities suffice.' } }));
    m[prefix + 'source-review'] = m['source-review'].map(r => ({ ...r, regressions: [] }));
    m[prefix + 'reader-review'] = m['reader-review'];
    m[prefix + 'semantic-article'][1] = correct;
    m[prefix + 'challenger'][0].quote = 'Weak inequalities suffice.';
  }
  m['rounds/1/challenger'][1] = { ...challenge, id: 'step', quote: 'The middle value must equal a.',
    test: 'Take 1 ≤ 2 ≤ 3.', gap: 'The middle value may differ.' };
  put('writer', `#!/usr/bin/env node
const fs=require('node:fs'),assert=require('node:assert/strict');
const {stage,files,prompt}=JSON.parse(fs.readFileSync(0));
const name=stage.split('/').at(-1);
if(name==='semantic-lean'){
  assert.equal(stage,name);
  assert.deepEqual(Object.keys(files),['lean.json']);
  assert(files['lean.json'].includes('Nat.le_trans'));
  assert(!/PRIVATE_SOURCE_INTERPRETATION|Both inequalities must/.test(files['lean.json']));
}
if(['semantic-article','challenger'].includes(name)){
  assert.deepEqual(Object.keys(files).sort(),['article.json', name==='challenger'?'problem.txt':'locations.json']);
  assert(!/PRIVATE_SOURCE_INTERPRETATION|Nat.le_trans|Equality works too/.test(JSON.stringify(files)));
  if(name==='semantic-article'){
    for(const loc of JSON.parse(files['locations.json']))assert.deepEqual(Object.keys(loc),['id','unit','paragraph']);
  }
}
if(stage==='rounds/1/rewrite'){
  const issues=JSON.parse(files['issues.json']).issues;
  assert.deepEqual(issues.map(r=>r.kind),['semantic','challenger']);
  assert(issues[0].blocked.includes('quantifiers'));
  assert(issues[1].test.includes('satisfies'));
}
if(stage==='rounds/2/rewrite')assert(files['article.json'].includes('One m exceeds'));
if(stage==='final-reading')assert.deepEqual(Object.keys(files),['article.json']);
const answer=(${JSON.stringify(m)})[stage];
if(stage==='semantic-article'&&!prompt.includes('Validation error'))answer[1].quote='Made up';
console.log(JSON.stringify(answer));`);
  const result = resume('book','writer');
  fs.unlinkSync(file('writer'));
  assert.equal(get('discovery/semantic-article').attempt, 2);
  assert.equal(get('input').agentPolicy, 'independent-v1');
  assert.deepEqual(get('rounds').decisions.map(d=>d.accept), [false,true]);
  assert.match(get('rounds').decisions[0].reason, /challenger/);
  assert.equal(get('agent-review').article, result.article);
  assert.equal(get('agent-review').sourceLock, result.lock);
  assert.deepEqual(result.agents.semantic, ['supported','supported']);
  assert.equal(get('discovery/agent-review').semantic[1].status, 'conflict');
  assert.equal(get('review-log')[1].challenger.status, 'supported');
  assert.equal(get('evidence').units[0].review.semantic[0].clause, id);
  assert(!get('open').some(x=>['semantic','challenger'].includes(x.kind)));
  assert.match(read('book/report.html'), /Semantic Auditor/);
  assert.match(read('book/PROOF.md'), /Challenger/);
  assert.doesNotMatch(read('book/paper.md'), /One m exceeds|Semantic Auditor|Challenger|must equal a/);
  const replay = () => execute(file('book'), { audit: true });
  assert.deepEqual(replay(), result);
  for (const name of ['agent-review', 'discovery/semantic-lean', 'discovery/rounds/1/challenger',
      'discovery/rounds/2/semantic-article', 'discovery/rounds/2/agent-review', 'input']) {
    const f='book/'+name+'.json', original=read(f);
    put(f,name==='input'?original.replace('independent-v1','invalid'):original+' ');
    assert.throws(replay);
    put(f,original);
  }
  const copy=cli('localize',[file('book'),file('copy'),'--lang','en']);
  assert.deepEqual(copy.agents,result.agents);
  assert.deepEqual(execute(file('copy'),{audit:true}),copy);
  assert.deepEqual(replay(),result);
  // The writer cannot silence an unresolved objection by repeating the draft.
  // Leave all conventional reviews and the critique favourable in this book.
  m.scout.experiment.domain.x = [0,1,2];
  for (const key of Object.keys(m.critique)) m.critique[key] = { status:'supported', reason:'Checked', next:'Done' };
  m['rounds/1/rewrite'] = [entry,step].map(unit=>({id:unit.id,decision:'No further evidence.',unit}));
  put('unchanged', '#!/usr/bin/env node\nconst {stage}=JSON.parse(require("fs").readFileSync(0));\n'+
    'console.log(JSON.stringify(('+JSON.stringify(m)+')[stage]));\n');
  const pending = resume('pending','unchanged');
  fs.unlinkSync(file('unchanged'));
  assert.equal(pending.status,'REVIEW_REQUIRED');
  assert.equal(pending.rewritten,0);
  assert.equal(pending.semanticCheck,'NOT_FORMALLY_VERIFIED');
  assert.deepEqual(JSON.parse(read('pending/open.json')).map(r=>r.kind),['semantic','challenger']);
  assert.deepEqual(execute(file('pending'),{audit:true}),pending);
  console.log('Isolated semantic readings, independent objections, revision vetoes, tamper checks and replay OK');
} finally {
  fs.rmSync(root,{recursive:true,force:true});
}

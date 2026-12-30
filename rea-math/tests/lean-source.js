'use strict';
// No Lean installation is needed for CI. REA_TEST_LEAN=1 runs only the
// self-contained project created here, using the caller's installed Lake.
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { cli, execute } = require('../scripts/discovery');
const { align, validateAlignment, typeViews } = require('../scripts/pipeline/agents');
const { input, json } = require('../scripts/writer');
const { parse } = require('../scripts/proof-index');
const fixture = require('./reverse-provider');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-lean-source-'));
const name = file => path.join(root, file);
const read = file => JSON.parse(fs.readFileSync(name(file),'utf8'));
const target = 'Demo.chain';
const proof = 'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n';
const aliases = [['a ≤ b','b ≥ a'],['b ≤ c','c ≥ b'],['a ≤ c','c ≥ a']];
const type = '∀ (a b c : Nat), a ≤ b → b ≤ c → a ≤ c';
const clause = {id:'entry.1',claimId:'entry',source:target,quote:'(hab : a ≤ b)'};
try {
  fs.writeFileSync(name('Demo.lean'),proof);
  const args = [root,'Demo.lean',target];
  cli('decompile',[...args,name('seed'),'--until','question']);
  const {meta,graph} = input(name('seed'));
  const file = 'seed/lean-check.json';
  if (process.env.REA_TEST_LEAN === '1') {
    fs.writeFileSync(name('lakefile.toml'),'name = "ReviewCheck"\n[[lean_lib]]\nname = "Demo"\n');
    require('../scripts/kernel').verify(root,name('seed'));
  } else {
    fs.writeFileSync(name(file),json({format:'rea-proof-map-1',basis:'compiled-local',target,graph:meta.graph,
      sources:meta.changes.map(c=>[c.file,c.original]),axioms:[],roles:{[target]:{}},dependencies:{[target]:[]},
      types:{[target]:[type,aliases]}}));
  }
  const map=read(file);
  assert.deepEqual(map.types[target][1],aliases);
  assert.match(map.types[target][0],/a ≤ b → b ≤ c → a ≤ c/);
  for(const types of [null,{other:[type,aliases]},{[target]:[type,[['a ≤ b']]]}])
    assert.throws(()=>parse(json({...map,types}),meta,graph),/Lean type/);
  assert.throws(()=>parse(json({...map,basis:'export'}),meta,graph),/Lean types/);
  const views=typeViews([clause],parse(json(map),meta,graph).proof);
  const check=(quote,status='supported',evidence=views)=>align([clause],[{id:'entry',support:[1],note:'review',
    alignment:[[status,quote]]}],evidence)[0];
  const none=typeViews([clause]);
  assert.equal(check('a ≤ b','supported',none).basis,'model-only');
  for(const q of ['b ≤ a','a ≤ c','b ≥ a']) assert.equal(check(q,'supported',none).status,'uncertain');
  assert.equal(typeViews([clause],{types:new Map([[target,['x'.repeat(17000),[]]]])}).size,0);
  assert.equal(check('a ≤ b','supported',new Map([[target,[type,[]]]])).basis,'type-assisted');
  for(const q of ['a ≤ b','b ≥ a','b≥a']) assert.equal(check(q).basis,'lean-form');
  for(const q of ['b ≤ a','a ≤ c','a < b','unspecified']) assert.equal(check(q).status,'uncertain');
  assert.equal(check('a ≤ b','conflict').status,'conflict');
  assert.equal(check('b ≤ a','conflict').status,'conflict');
  const {choose}=require('../scripts/pipeline/review');
  const reviews=row=>({source:[],reader:[],motivation:[],agents:{policy:'lean-source-v1',semantic:[row],challenger:[]}});
  const conflict=reviews(check('b ≤ a','conflict'));
  assert(!choose(conflict,reviews(check('b ≤ a'))).accept);
  assert(choose(conflict,reviews(check('b ≥ a'))).accept);
  const article={units:[{paragraphs:['a ≤ b']}]};
  for(const alignment of [[],[['supported','b ≤ a']],[['supported',null]],[['other','a ≤ b']]])
    assert.throws(()=>validateAlignment([{alignment,support:[1]}],article));

  const m=fixture();
  m.scout.experiment.domain.x=[0,1,2];
  for(const k of Object.keys(m.critique)) m.critique[k]={status:'supported',reason:'Checked',next:'Done'};
  const [first,last]=m.reconstruction.units;
  first.derivation='The premise is b ≤ a.';
  last.fork.partial='Use a ≤ b.';
  m['source-review'][0].alignment=[['supported','b ≤ a']];
  m['source-review'][1].alignment=[['supported','a ≤ b']];
  m['rounds/1/rewrite']=[{id:'entry',decision:'Restore the direction',unit:{...first,derivation:'The premise is b ≥ a.'}}];
  m['rounds/1/source-review']=m['source-review'].map(r=>({...r,regressions:[]}));
  m['rounds/1/source-review'][0].alignment=[['supported','b ≥ a']];
  m['rounds/1/reader-review']=m['reader-review'];
  fs.writeFileSync(name('writer'),`#!/usr/bin/env node
const {stage,files}=JSON.parse(require('node:fs').readFileSync(0));
const assert=require('node:assert/strict');
assert(!stage.includes('semantic-'));
if(stage==='source-review') assert.equal(files['statements.json'],JSON.stringify(JSON.parse(files['statements.json'])));
assert.equal(!!files['lean-types.json'],stage.endsWith('source-review'));
if(files['lean-types.json'])assert.deepEqual(JSON.parse(files['lean-types.json'])['Demo.chain'][1],${JSON.stringify(aliases)});
if(stage.endsWith('challenger'))assert.deepEqual(Object.keys(files).sort(),['article.json','problem.txt']);
if(stage==='rounds/1/rewrite')assert.equal(JSON.parse(files['issues.json']).issues[0].kind,'semantic');
console.log(JSON.stringify((${JSON.stringify(m)})[stage]));`,{mode:0o700});
  const out=name('book');
  const result=cli('decompile',[...args,out,'--writer',name('writer'),'--proof-map',name(file)]);
  fs.unlinkSync(name('writer'));
  assert.equal(result.status,'REVIEWED');
  assert.equal(result.agents.policy,'lean-source-v1');
  assert(!require.cache[require.resolve('../scripts/pipeline/agents-v1')]);
  assert(!require.cache[require.resolve('../scripts/prompts/agents-v1')]);
  assert.equal(result.rewritten,1);
  assert.equal(result.semanticCheck,'NOT_FORMALLY_VERIFIED');
  assert.deepEqual(result.agents.basis,['lean-form','lean-form']);
  assert.equal(read('book/discovery/agent-review.json').semantic[0].status,'uncertain');
  assert.equal(read('book/agent-review.json').semantic[0].article.quote,'b ≥ a');
  assert.deepEqual(execute(out,{audit:true}),result);
  const copy=cli('localize',[out,name('copy'),'--lang','en']);
  assert.deepEqual(execute(name('copy'),{audit:true}),copy);
  fs.appendFileSync(name('book/proof-map.json'),' ');
  assert.throws(()=>execute(out,{audit:true}),/proof map/i);
  console.log('Lean type views, reversed operands, isolation, correction and offline replay OK');
} finally {
  fs.rmSync(root,{recursive:true,force:true});
}

'use strict';
// Exercise the actual post-proof study, independent critique, writer inputs,
// publication, translation and audit with a small lexical source fixture.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const fixture = require('./reverse-provider');
const { cli, execute } = require('../scripts/discovery');
const { analyze, reviewed } = require('../scripts/variation');
const { search } = require('../scripts/counterexamples');

module.exports = function exercise(window, route, turn, trial) {
  const goal = 'Distinguish every position by two attainable endpoint lengths.';
  const removal = { scope:'method', condition:'The second rank grows across every fall.',
    retained:'Keep distinct values, the longest increasing rank and attainable decreasing lengths.',
    effect:'Strict growth along every decreasing chain forces a positive rank at least as large as the longest such length. Attainment gives the reverse bound. Dropping growth removes the first bound.',
    status:'survives', argument:'Only equal first ranks need separating. Within their group the decreasing prefix realizes each successive ordinal.' };
  const common = {
    needs:{ lengths:'Both lengths occur.', separate:'No pair repeats.', global:'Extension across every fall.', local:'Order within each group.' },
    lean:{ lengths:'Both maxima are attained on a finite nonempty family.',
      separate:'A rise extends the first witness and a fall extends the second.',
      global:'Append the smaller endpoint to any longest decreasing sequence.' },
    forecast:{ lengths:'Keep the first maximum and take the group prefix as the decreasing witness.',
      separate:'Different groups differ in rank. In one group the ordinal increases.',
      local:'Equal first ranks force a decrease since a rise extends the earlier chain.' },
    bridge:'If both lengths stay within their bounds, distinct pairs fit in a rectangle with at most the product of those bounds many cells.',
  };
  const group = { kind:'order',first:'up',second:'group',limit:4,keep:['attained','rise'],drop:['fall'],target:'distinct',
    bridge:'Replace distinct values by their order ranks. Compare the group ordinal with the extension requirement.' };
  const run = { ...group, first:'runUp', second:'runDown',keep:['attained'],drop:['rise','fall'],
    bridge:'Adjacent run lengths can coincide across a gap.' };
  const grid = { kind:'grid', trial:trial.id, candidate:4,keep:[4,5],drop:[1,2],target:3,
    bridge:'On the original triples retain both length checks and test final pair separation.' };
  const proposal = {goal, removal, common, searches:[group,run,grid]};
  const graph = { nodes:trial.refs.map(name => ({name})) };
  const check = (extra, t = turn) => analyze({...proposal,...extra},t,[trial],graph);
  const tested = check({});
  const [groups, runs, triples] = tested.searches.map(s => s.result);
  assert.deepEqual(groups.after,{eligible:33,failures:0});
  assert.deepEqual(groups.addedSuccess.point,[3,1,2]); // order type of 4,2,3
  assert.deepEqual(groups.addedSuccess.failed.fall,[1,3]);
  assert.equal(groups.minimum,null);
  assert.deepEqual(triples.before,{eligible:23,failures:0});
  assert.deepEqual(triples.after,{eligible:27,failures:0});
  assert.deepEqual(triples.addedSuccess.point,{a:'4',b:'2',c:'3'});
  assert.deepEqual(runs.minimum.point,[1,3,2,4]);
  assert.deepEqual(runs.minimum.failed.distinct,[2,4]);
  assert.deepEqual(runs.minimum.labels,[[1,1],[2,1],[1,2],[2,1]]);
  assert.equal(runs.before.failures,0);
  assert.equal(runs.after.failures,10);
  assert.equal(search({...run,limit:3}).minimum,null);
  assert.equal(search({...run,limit:8}).after.failures,10+90+658+4914+40066);
  assert.deepEqual(search({...group,limit:8}).after,{eligible:46233,failures:0});
  assert.throws(() => search({...run,limit:9}), /limit/);
  assert.throws(() => search({...run,first:'eval'}), /labels/);
  assert.deepEqual(tested.common.shared.map(x=>x.id),['lengths','separate']);
  assert.deepEqual(tested.common.leanOnly.map(x=>x.id),['global']);
  assert.deepEqual(tested.common.forecastOnly.map(x=>x.id),['local']);
  const same = 'Appending a larger term increases the first rank.';
  const sharedStep = check({common:{...common,needs:{...common.needs,rise:'The first rank grows across rises.'},
    lean:{...common.lean,rise:same},forecast:{...common.forecast,rise:same}}});
  assert.equal(sharedStep.common.shared.find(x=>x.id==='rise').forecast,same);
  assert.throws(() => check({}, {...turn,validity:{status:'invalid'}}), /viable/);
  assert.throws(() => check({common:{...common,forecast:{fake:'unbound'}}}), /Unknown obligation/);
  assert.throws(() => check({common:{...common,forecast:{local:'Only grouping'}}}), /common obligation/);
  const ok = {status:'supported'};
  const reviews = {common:ok,removal:ok,searches:ok};
  assert.equal(reviewed(tested,{validity:'unresolved',alignment:'different'},reviews).common,null);
  assert.equal(reviewed(tested,{validity:'valid',alignment:'unresolved'},reviews).common,null);

  const root = fs.mkdtempSync(path.join(os.tmpdir(),'rea-erdos-'));
  try {
    const file = name => path.join(root,name);
    const target = 'Theorems100.erdos_szekeres';
    // The paired definition and theorem header are source excerpts. The
    // proof below is a stub for the lexical index and is never executed.
    const excerpt = [
      'namespace Theorems100',window.code,
      'theorem erdos_szekeres {r s : ℕ} {f : α → β} (hn : r * s < Fintype.card α) (hf : Injective f) :',
      '    (∃ t : Finset α, r < #t ∧ StrictMonoOn f t) ∨ ∃ t : Finset α, s < #t ∧ StrictAntiOn f t := by',
      '  have labels := paired f','  sorry','end Theorems100','',
    ].join('\n');
    const source = process.env.REA_TEST_ERDOS_SOURCE;
    fs.writeFileSync(file('Labels.lean'),source ? fs.readFileSync(source,'utf8') : excerpt);
    const m = fixture();
    m['directions-blind'] = {routes:[route],preferred:route.id,assumption:'Distinct terms',criterion:goal,reason:removal.argument};
    const choice = {id:route.id,label:route.title,construction:route.construction};
    m.scout = {problem:goal,reduction:'Group by rank',criterion:goal,uncertainty:'Compare equal ranks',
      routes:[choice],experiment:{skip:'Use order alone'}};
    m.decide = {preferred:route.id,reason:removal.argument};
    m.hypotheses = [{ ...trial, refs:[window.name] }];
    const anchor = {anchor:target,consumer:target,quote:'(hf : Injective f)'};
    m.design.opening = { ...anchor, question:goal, criterion:'Injectivity',lab:'grid',
      choices:[{id:'Max',label:'Maxima',mechanism:'Take two longest lengths'}],selected:'Max',
      decision:'Count distinct pairs',limit:'Both lengths are bounded',bridge:common.bridge,prior:route.prediction };
    Object.assign(m.design.units[0],anchor,{title:'Compare ranks',key:goal,demand:goal,refs:[window.name],trials:[trial.id]});
    const quote = turn.action.quote;
    m.statements = [{id:'entry',statement:goal,use:common.bridge,clauses:[{condition:'Distinct values',source:target,quote:anchor.quote}]},
      {id:'step',statement:'Pair both maxima',use:common.bridge,clauses:[{condition:removal.condition,source:window.name,quote}]}];
    m['discovery-case'] = { title:'Compare ranks',problem:goal,need:goal,derivation:turn.idea,
      root:window.name,rootQuote:quote,caseStudy:null,simplify:null,inverse:{skip:'No parameter'},
      turn:{ ...turn,clause:'step.1',action:{source:window.name,quote} },variation:proposal };
    m.unfold = {path:[{name:window.name,quote,need:goal,move:turn.idea,use:common.bridge}],boundary:'Endpoint labels'};
    m.critique = Object.fromEntries(['path','validity','alignment','removal','common','searches'].map(key=>
      [key,{status:'supported',reason:'Checked '+key,next:'Use the counting bound'}]));
    const choiceText = {attempt:route.construction,comparison:removal.argument};
    const conclusion = 'More than r times s distinct terms force a longer increasing or decreasing subsequence.';
    const comparison = 'Injectivity ensures that every pair of values in different positions is strictly ordered.';
    const title = 'Counting by endpoint lengths';
    Object.assign(m['explanation-plan'].units[0],{title,need:conclusion,derive:comparison,bridge:goal});
    Object.assign(m['explanation-plan'].units[1],{title:'Separating positions',need:goal,
      derive:common.lean.separate,bridge:common.bridge});
    m['explanation-plan'].units[1].alternative = choiceText;
    delete m['explanation-plan'].units[1].failureClause;
    Object.assign(m.reconstruction,{title,abstract:conclusion,limits:'Distinct values in a finite linear order.',
      overview:{result:conclusion,method:goal,steps:[{id:'step',title:'Separating positions',detail:common.lean.separate}]}});
    Object.assign(m.reconstruction.units[0],{before:conclusion,repair:'Count positive lengths at each endpoint.',
      derivation:comparison,after:goal});
    Object.assign(m.reconstruction.units[1],{before:goal,temptation:choiceText.attempt,failure:'',
      fork:{comparison:choiceText.comparison},repair:turn.idea,derivation:common.lean.separate,after:common.bridge});
    m['source-review'][0].alignment = [['supported',comparison]];
    Object.assign(m['source-review'][1],{motivation:[1,4],support:[4],alignment:[['supported',turn.idea]]});
    for (const row of m['reader-review'].motivation) row.note = 'The product bound suggests a rectangle of pairs.';
    m.challenger[0].quote = conclusion;
    Object.assign(m.challenger[1],{kind:'alternative',quote:goal,test:'Check positions two and four for equal labels.'});
    function publish(id, disputed) {
      const writer = file('writer-'+id), dir = file(id);
      if (disputed) m.critique.common = {status:'conflict',reason:'Missing link in the proposed comparison.',next:'Check each obligation.'};
      fs.writeFileSync(writer,`#!/usr/bin/env node
const {stage,files}=JSON.parse(require('node:fs').readFileSync(0));
const assert=require('node:assert/strict');
if(stage==='directions-blind') {
  assert.deepEqual(Object.keys(files),['problem.txt']);
  assert(!files['problem.txt'].includes('maxDecSequencesTo'));
}
if(stage==='reader-review'||stage==='final-reading')assert.deepEqual(Object.keys(files),['article.json']);
if(stage==='challenger')assert.deepEqual(Object.keys(files).sort(),['article.json','problem.txt']);
if(stage==='discovery-case')assert(JSON.parse(files['tests.json'])[0].tests.length===5);
if(stage==='critique')assert(JSON.parse(files['experiments.json'])[0].candidates.length===4);
if(stage==='explanation-plan'||stage==='reconstruction'){
  const v=JSON.parse(files['study.json']).lesson.variation;
  assert.equal(v.common===null,${disputed});
  assert.deepEqual(v.searches[1].result.minimum.point,[1,3,2,4]);
}
console.log(JSON.stringify(stage.startsWith('translate-')?(${fixture.translate})(stage,files):(${JSON.stringify(m)})[stage]));`,{mode:0o700});
      const stage = cli('decompile',[root,'Labels.lean',target,dir,'--writer',writer,'--lang',disputed?'en':'all','--until','study']);
      assert.equal(stage.variation.status.removal,'survives');
      assert.equal(stage.variation.status.common,disputed?'unresolved':'supported');
      const result = cli('resume-reverse',[dir,'--writer',writer]);
      fs.unlinkSync(writer);
      assert.deepEqual(execute(dir,{audit:true}),result);
      const read = f=>fs.readFileSync(path.join(dir,f),'utf8');
      const saved = JSON.parse(read('discovery-path.json')).variation;
      assert.deepEqual(saved,stage.variation);
      assert.deepEqual(saved.status,result.discovery.variation);
      assert.equal(saved.clause,'step.1');
      assert.equal(saved.route,route.id);
      const action = JSON.parse(read('discovery-path.json')).turn.action;
      assert.equal(action.quote,quote);
      if (source) assert.equal(action.start,118);
      assert.equal(saved.reviews.common.status,m.critique.common.status);
      assert.match(read('report.html'),/id="variation"/);
      assert.match(read('PROOF.md'),/\[1, 3, 2, 4\].*Positions 2, 4/);
      assert(!read('report.html').includes('undefined'));
      if (disputed) {
        assert.equal(saved.common,null);
        assert(!read('report.html').includes(common.forecast.local));
        assert(JSON.parse(read('open.json')).some(row=>row.axis==='common'));
      } else {
        assert.equal(saved.common.shared.length,2);
        assert.match(read('PROOF.ko.md'),/두 경로가 공통으로 보이는 것[\s\S]*한국어 Both lengths occur/);
        assert.match(read('PROOF.ko.md'),/한국어 Group ordinal[\s\S]*검사 대상 #3 한국어 The final pair differs/);
        assert.match(read('PROOF.ja.md'),/有限範囲の検査/);
        assert.match(read('PROOF.zh.md'),/共同建立的性质/);
        assert(!JSON.parse(read('open.json')).some(row=>row.kind==='discovery'));
        const record = JSON.parse(read('discovery-path.json'));
        record.variation.searches[1].result.minimum.point.reverse();
        fs.writeFileSync(path.join(dir,'discovery-path.json'),JSON.stringify(record,null,2)+'\n');
        assert.throws(()=>execute(dir,{audit:true}),/Changed file · discovery-path/);
      }
    }
    publish('checked',false);
    publish('disputed',true);
  } finally {
    fs.rmSync(root,{recursive:true,force:true});
  }
};

'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const {parse,scan}=require('../scripts/lean'),{validate,audit}=require('../scripts/publish');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rtp-test-'));
const run=(...args)=>spawnSync(process.execPath,[path.resolve(__dirname,'../scripts/cli.js'),...args],{cwd:dir,encoding:'utf8'});
const put=(p,s)=>fs.writeFileSync(path.join(dir,p),s);
const read=p=>fs.readFileSync(path.join(dir,p),'utf8');
try{
  put('Names.lean',[
    'class abbrev One := A, B', 'class abbrev Two := A, C',
    'class inductive Side | full | cut', 'class inductive Sign | neg | pos',
    'lemma analyticAt_℘ : True := trivial', "lemma analyticAt_℘' : True := analyticAt_℘",
    "theorem finish : True := analyticAt_℘'"
  ].join('\n'));
  const names=scan(dir,'Names.lean','finish').graph;
  assert.deepEqual(names.nodes.slice(0,4).map(n=>n.name),['One','Two','Side','Sign']);
  assert.deepEqual(names.routes.analyticAt_℘,['finish',"analyticAt_℘'",'analyticAt_℘']);
  put('Helpers.lean','namespace H\n/- /- nested -/\ntheorem ghost : False := sorry\n-/\n@[simp] theorem base (x : Nat) : x = x := rfl\nend H\n');
  put('Entry.lean','import Helpers\nnamespace M\nsection Foo\ndef msg := "theorem bogus : True := sorry"\nlemma middle (x : Nat) : x = x := by\n  exact H.base x -- sorry\ntheorem finish : 1 = 1 := middle 1\nend Foo\nend M\n');
  put('Unrelated.lean','theorem hidden : False := sorry');
  const g=scan(dir,'Entry.lean','M.finish').graph;
  assert.equal(g.nodes.length,4);assert.equal(g.modules.length,2);
  assert.deepEqual(g.routes['H.base'],['M.finish','M.middle','H.base']);
  assert.equal(g.warnings.length,0);assert.equal(g.nodes.find(x=>x.name==='M.middle').end,6);
  assert.throws(()=>scan(dir,'Entry.lean','unrelated'));
  assert.throws(()=>scan(dir,'../Entry.lean','M.finish'));
  assert.deepEqual(parse('a.lean','theorem gap : False := by sorry').nodes[0].gaps,['sorry']);
  assert.throws(()=>parse('a.lean','/- no close'));
  const trials=[{id:'Identity',question:'어떻게 같은 값을 얻나',bridge:'정수에 한정한다.',refs:['H.base'],
    domain:{x:[0,1,2]},metrics:{},candidates:[{label:'상수',values:{y:'1'}},{label:'그대로',values:{y:'x'}}],
    tests:[{label:'원래 값 보존',lhs:'y',op:'==',rhs:'x'}]}];
  const plan=[{trials:['Identity'],need:'등식',attempt:'양변 비교',obstacle:'같다',move:'반사성',refs:['H.base','M.finish']}];
  const draft='# 같은 수\n\n$1$을 본다.\n\n## 양변을 보자\n\n두 수가 같다. <script>alert(1)</script>\n\n$$1=1$$\n\n@trial Identity\n@lean M.finish H.base\n';
  assert.throws(()=>validate(draft.replace('M.finish','M.fake'),g,plan));
  assert.throws(()=>validate(draft.replace('M.finish ',''),g,plan));
  assert.throws(()=>validate(draft.replace('$$1=1$$','$\\noSuchFunction$'),g,plan));
  assert.throws(()=>validate(draft,g,[...plan,{...plan[0],refs:['M.middle']}]));
  put('fake.js','#!/usr/bin/env node\nconst p=JSON.parse(require("fs").readFileSync(0,"utf8"));if(Object.keys(p.files).some(k=>k.includes("Unrelated"))||!p.files["src/Helpers.lean"])process.exit(2);if(p.files["src/Helpers.lean"].includes("ghost")||p.files["src/Entry.lean"].includes("-- sorry"))process.exit(3);if((p.stage==="hypotheses")===!!p.files["results.json"])process.exit(4);process.stdout.write(p.stage==="hypotheses"?'+JSON.stringify(JSON.stringify(trials))+':p.stage==="plan"?'+JSON.stringify(JSON.stringify(plan))+':'+JSON.stringify(draft)+');');
  fs.chmodSync(path.join(dir,'fake.js'),0o700);
  const proc=run('paper','.', 'Entry.lean','M.finish','out','--legacy-v4','--writer','./fake.js');
  assert.equal(proc.status,0,proc.stderr);
  assert.equal(run('audit-paper','out').status,0);
  assert.equal(run('publish','out').status,1);
  assert.ok(read('out/paper.md').includes('src/Helpers.lean#L5-L5'));
  const page=read('out/paper.html');
  assert.ok(!page.includes('<script>') && page.includes('class="katex"') && page.includes('data:font/woff2'));
  assert.ok(!page.includes('url(fonts/'));
  for(const f of ['plan.json','draft.md','src/Entry.lean','graph.json','index.txt','paper.md','paper.html','evidence.json','plan-prompt.txt','hypotheses-prompt.txt','hypotheses.json','results.json']){
    const p='out/'+f, original=read(p);
    put(p,original+'\n');
    assert.throws(()=>audit(path.join(dir,'out')),f);
    put(p,original);
  }
  assert.equal(audit(path.join(dir,'out')).uniqueCitations,2);
  assert.equal(audit(path.join(dir,'out')).experiments.withCounterexample,1);
  assert.ok(page.includes('0 ≠')||page.includes('1 ≠ 0'));
  assert.equal(run('probe','out').status,0);
  assert.equal(run('witnesses','out','cert').status,0);
  assert.equal(JSON.parse(read('cert/report.json')).kernel,'NOT_RUN');
  assert.equal(JSON.parse(read('cert/report.json')).count,1);
  assert.equal(run('explore','out','lab.html').status,0);
  assert.equal(run('explore','out','lab.html').status,1);
  put('new.json',JSON.stringify({Identity:{x:['2/2',3]}}));
  assert.equal(run('challenge','out','new.json','more.json').status,1);
  put('new.json',JSON.stringify({Identity:{x:[3,4]}}));
  assert.equal(run('challenge','out','new.json','more.json').status,0);
  assert.equal(JSON.parse(read('more.json')).summary.cases,4);
  assert.equal(run('challenge','out','new.json','more.json').status,0);
  put('more.json',read('more.json')+' ');
  assert.equal(run('challenge','out','new.json','more.json').status,1);
  assert.equal(run('prepare','.', 'Entry.lean','M.finish','tiny','--legacy-v4').status,0);
  put('tiny/hypotheses.json',JSON.stringify({skip:'반사성만 필요하다.'}));
  put('tiny/plan.json',JSON.stringify(plan.map(({trials,...p})=>p)));
  put('tiny/draft.md',draft.replace('@trial Identity\n',''));
  assert.equal(run('resume','tiny').status,0);
  assert.equal(audit(path.join(dir,'tiny')).experiments.scope,'SKIPPED');
  assert.ok(!read('tiny/paper.html').includes('<figure'));
  console.log('OK · Lean indexing, generation, source checks, malformed and altered artifacts');
}finally{fs.rmSync(dir,{recursive:true,force:true})}

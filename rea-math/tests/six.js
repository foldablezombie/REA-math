'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {json}=require('../scripts/writer');
const six=require('../scripts/six'), graph=require('../scripts/six-graph');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'rea-six-'));
const dir=path.join(root,'test'),file=k=>path.join(dir,k);
const command=(...args)=>execFileSync(process.execPath,[path.resolve(__dirname,'../scripts/cli.js'),...args],{encoding:'utf8'});
const read=k=>JSON.parse(fs.readFileSync(file(k),'utf8'));
const write=(k,v)=>fs.writeFileSync(file(k),json(v));
try{
  const lean='/- secret /- nested -/ -/\nnamespace Demo\ntheorem lower (a b : Nat) (h : a ≤ b) : a ≤ b := h\ntheorem target (a b : Nat) (h : a ≤ b) : a ≤ b := lower a b h\nend Demo\n';
  fs.writeFileSync(path.join(root,'Demo.lean'),lean);
  const mapping=[
    {id:'A',title:'가정의 역할',key:'주어진 하한을 그대로 사용한다',anchor:'Demo.lower',quote:'(h : a ≤ b)',consumer:'Demo.target',refs:[],trials:['bound']},
    {id:'B',title:'결론의 방향',key:'대소 관계를 그대로 넘긴다',anchor:'Demo.target',quote:': a ≤ b := lower',consumer:'Demo.target',refs:[],trials:[]}];
  const units=mapping.map(({id,anchor,quote},i)=>({id,anchor,quote,why:'두 자연수의 순서를 유지하려 한다.',strategy:'같은 부등식을 먼저 얻는다.',concept:'순서는 주어진 조건이다.',given:'두 자연수와 순서 가정을 둔다.',claim:'$a ≤ b$를 얻는다.',derivation:'가정이 요구하는 부등식과 같다.',use:'결론의 부등식을 직접 얻는다.',alternative:i?null:{kind:'sample',text:'작은 예로 부등호 방향을 시험한다.'}}));
  const cases={mapping,exposition:{title:'부등호',abstract:'아주 짧은 증명이다.',units},
    hypotheses:[{id:'bound',question:'방향이 중요한가?',bridge:'한 칸 차이를 사용한다.',refs:['Demo.lower'],domain:{n:[1,2]},candidates:[{label:'상한',values:{x:'n+1'}},{label:'하한',values:{x:'n-1'}}],metrics:{},tests:[{label:'크기',lhs:'n',op:'<=',rhs:'x'}]}],
    reader:units.map(({id,why,use,concept})=>({id,choice:concept,why,use,quote:why,gap:null})),
    referee:units.map(({id})=>({id,source:'supported',recovered:'yes',note:'가정이 결론에 그대로 쓰인다.'}))};
  const exe=path.join(root,'provider');
  fs.writeFileSync(exe,'#!/usr/bin/env node\nconst v=JSON.parse(require("fs").readFileSync(0));if(JSON.stringify(v.files).includes("secret"))throw Error("leak");if(v.stage==="reader"&&Object.keys(v.files).join()!=="reading.md")throw Error("reader leak");console.log(JSON.stringify(('+JSON.stringify(cases)+')[v.stage]))',{mode:0o700});
  const run=JSON.parse(command('decompile6',root,'Demo.lean','Demo.target',dir,'--writer',exe,'--reviewer',exe));
  assert.equal(run.units,2);assert.equal(run.paths,2);assert.equal(run.levels,6);
  assert.deepEqual(JSON.parse(command('audit6',dir)),run);
  assert.deepEqual(JSON.parse(command('resume6',dir,'--writer',exe)),run);
  const ctx=six.context(dir), doc=read('exposition.json'), draft=six.compose(ctx,doc);
  const corrupt=(fn,pattern)=>{const v=structuredClone(doc);fn(v.units[0]);assert.throws(()=>six.compose(ctx,v),pattern)};
  corrupt(u=>u.claim='$a > b$이다.',/관계식/);
  corrupt(u=>u.why='',/why/);
  corrupt(u=>u.anchor='Demo.target',/anchor/);
  corrupt(u=>u.quote='a > b',/quote/);
  corrupt(u=>u.derivation='2/2 실패',/통계/);
  corrupt(u=>u.alternative=null,/표본/);
  assert.throws(()=>six.guard('a ≤ b','$a > b$'),/관계식/);
  assert.equal(six.guard('a ≤ b','$b \\geq a$').length,1);
  assert.throws(()=>six.guard('q > 0','$d<2q$','∃ d : ℕ, 2 * q ≤ d ∧ 1 ≤ d'),/관계식/);
  assert.equal(six.guard('q > 0','$d\\ge2q$','∃ d : ℕ, 2 * q ≤ d ∧ 1 ≤ d').length,1);
  const bad=structuredClone(mapping);bad[0].consumer='Demo.lower';
  assert.throws(()=>six.mapUnits(ctx,bad),/사용처/);
  bad[0].consumer='Demo.target';bad[0].quote='(h : a > b)';
  assert.throws(()=>six.mapUnits(ctx,bad),/인용/);
  const responses=read('reader.json');responses[0].quote='없는 문장을 끼워 넣었다';
  assert.throws(()=>six.checkReader(draft,responses),/본문/);
  const e=read('evidence.json'),e2=structuredClone(e);e2.units[0].fingerprint='changed';
  assert.deepEqual(graph.changed(e,e2).recheck,['A','B']);
  const gap=structuredClone(cases.referee);gap[1].recovered='no';
  assert.deepEqual(graph.build(ctx,draft,null,cases.reader,gap).unresolved,['B']);
  const grouped=Array.from({length:17},(_,i)=>({id:'m'+i,parents:i?['m'+(i-1)]:[]}));
  assert.deepEqual(graph.partition(grouped).flat(),grouped.map(u=>u.id));
  fs.appendFileSync(file('paper.html'),'!');assert.throws(()=>six.audit(dir),/paper.html/);
  fs.writeFileSync(file('reading.md'),'다른 본문');assert.throws(()=>six.audit(dir),/검토 대상/);
  console.log('6.0 · 생성, 독자 입력 격리, 근거, 부등호, 유한 검산, 경로, 누락과 감사 테스트 통과');
}finally{fs.rmSync(root,{recursive:true,force:true})}

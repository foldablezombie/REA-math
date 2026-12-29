'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const cp=require('node:child_process');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea8-test-'));
const run=(...args)=>JSON.parse(cp.execFileSync(process.execPath,[path.join(__dirname,'../scripts/cli.js'),...args],{encoding:'utf8',stdio:'pipe'}));
const read=(d,k)=>fs.readFileSync(path.join(d,k),'utf8');
const routes=['양변을 바꾸기','가정을 보존하기'].map((label,i)=>({id:'r'+i,label,construction:label,mechanism:label,comparison:'한 칸 차이에서 시험',obstacle:'상한과 하한을 섞지 않는다.'}));
const m={demand:'가정이 필요하다',risk:'direct',id:'part',title:'가정 전달',key:'주어진 순서를 그대로 사용한다',anchor:'Demo.target',consumer:'Demo.target',quote:'(h : a ≤ b)',refs:[],trials:[]};
const exercise={prompt:'두 수의 순서를 어떻게 쓸까?',hint1:'가정에 주목한다.',hint2:'변수의 순서를 보라.',answer:'이미 명제와 같은 순서가 주어졌다.',transfer:'가정을 뒤집으면?',solution:'1과 0이 반례다.'};
const data={
  scout:{problem:'순서를 보여라.',reduction:'가정부터 쓴다.',criterion:'두 수의 차이',routes,preferred:null,reason:'판정 유보',uncertainty:'일반성 확인'},
  hypotheses:{skip:'직접 적용'},
  design:{opening:{...m,question:'어떤 방법을 고를까?',criterion:'변수 순서',choices:routes,selected:'r1',decision:'가정을 그대로 쓴다.',limit:'가정에 의존한다.',bridge:'결론을 대조한다.',prior:'유보했다.',lab:'none'},units:[m]},
  exposition:{title:'대소 관계',abstract:'가정을 적용한다.',units:[{...m,exercise,why:'가정의 힘을 확인한다.',strategy:'두 식을 비교한다.',concept:'순서를 보존한다.',given:'두 수의 대소 관계가 주어진다.',claim:'$a ≤ b$가 성립한다.',derivation:'같은 관계를 읽는다.',use:'목표를 완성한다.',alternative:null}]},
  reader:['q01','q02'].map(id=>({id,answer:'가정이 이미 주어졌다.'})),
  source:['q01','q02'].map(id=>({id,source:'supported',recovered:id==='q01'?'partial':'yes',note:'가정에서 직접 얻는다.',gap:null}))
};
Object.assign(data.scout,{experiment:{skip:'유한 계산만으로 일반성을 알 수 없다.'},observable:'두 수의 순서',reject:'조건 위반'});
data.decide={preferred:null,reason:'유보한다',rival:'변수의 순서를 바꿔본다',falsifier:'거꾸로 된 순서'};
data.exposition.units[0].pivot={before:'순서가 주어졌다',temptation:'양변을 바꾼다',failure:'크기 관계가 달라진다',repair:'양변을 유지한다',after:'같은 명제를 얻는다'};
data.zoom=data.reader.map(({id})=>({id,status:id==='q01'?'uncertain':'supported',anchor:m.anchor,quote:m.quote,check:'범위 재검토',lesson:'순서 유지'}));
data.rebuild=data.reader.map(x=>({...x,transfer:'1과 0'}));
data.grade=data.reader.map(({id})=>({id,first:'yes',rebuilt:'yes',transfer:'yes',note:'조건 확인'}));
try{
  const d=path.join(tmp,'book'),exe=path.join(tmp,'writer');
  fs.writeFileSync(path.join(tmp,'Demo.lean'),'namespace Demo\n/- secret /- hidden -/ -/\ntheorem target (a b : Nat) (h : a ≤ b) : a ≤ b := h\nend Demo\n');
  fs.writeFileSync(exe,'#!/usr/bin/env node\n'+[
    'const {files,stage}=JSON.parse(require("fs").readFileSync(0));const s=JSON.stringify(files),a=require("assert/strict");',
    'a(!s.includes("secret"));',
    'const allow={scout:"problem.txt",decide:"problem.txt,scout.json,observations.json",reader:"questions.json",zoom:"focus.json",rebuild:"lesson.md,challenges.json",grade:"teaching.json,reader.json,rebuild.json"};',
    'if(allow[stage])a.equal(Object.keys(files).join(),allow[stage]);',
    'if(["scout","decide"].includes(stage))a(!s.includes(":= h"));',
    'if(stage==="reader")a(!s.includes("가정에 주목"));',
    'if(stage==="source")a(!s.includes("reader.json"));',
    'if(stage==="rebuild")a(JSON.parse(files["challenges.json"])[1].exercise);',
    'const obj=('+JSON.stringify(data)+')[stage];',
    'if(stage==="zoom"&&JSON.parse(files["focus.json"]).length===1)obj.splice(1);',
    'console.log(JSON.stringify(obj))'].join('\n'),{mode:0o700});
  const begin=['decompile8',tmp,'Demo.lean','Demo.target',d,'--writer',exe];
  assert.equal(run(...begin,'--until','decide').preferred,null);
  assert(!fs.existsSync(path.join(d,'design.json')));
  assert.equal(run('resume8',d,'--writer',exe,'--until','seal').sealed,2);
  assert.throws(()=>run('publish8',d));
  const result=run('resume',d,'--writer',exe);
  assert.equal(result.version,8);assert.equal(result.expanded,1);assert.equal(result.paths,2);
  assert.equal(result.basis,'source-lexical');assert.equal(result.status,'REVIEW_REQUIRED');
  assert.deepEqual(run('audit-paper',d),result);assert.deepEqual(run('diff8',d,d).direct,[]);
  assert(read(d,'PROOF.md').includes('01-part.md'));assert(read(d,'workshop.html').includes('rea8:'));
  const note=path.join(tmp,'memory.json');
  run('remember8',d,'part','scope','첫 부등식 확인',note);
  const mem=JSON.parse(fs.readFileSync(note)),rows=JSON.parse(read(d,'teaching.json')),select=require('../scripts/eight-memory').select;
  assert.equal(select(mem,mem[0].graph,rows).exact.part.note,'첫 부등식 확인');
  assert.deepEqual(select(mem,'0'.repeat(64),rows).exact,{});
  assert.equal(select([...mem,...mem],'0'.repeat(64),rows).patterns.length,0);
  assert.deepEqual(select([...mem,{...mem[0],graph:'1'.repeat(64)}],'0'.repeat(64),rows).patterns,[{type:'scope',count:2}]);
  assert.throws(()=>require('../scripts/eight-focus').verifyFocus([{...data.zoom[0],quote:'injected text'}],[{id:'q01',sources:[{name:m.anchor,code:m.quote}]}],()=>{}));
  assert.deepEqual(run('replay8',d,path.join(tmp,'empty.json')),[]);
  for(const k of ['reader.json','questions.json','prior-lock.json','workshop.html','scout-run.json','exposition.json','evidence.json','focus.json','proof/01-part.md','rebuild.json','edition-zoom.json']){
    const f=path.join(d,k),before=read(d,k);
    fs.appendFileSync(f,' ');assert.throws(()=>run('audit8',d));fs.writeFileSync(f,before);
  }
  assert.deepEqual(run('publish8',d),result);
  const rev=path.join(tmp,'edition');
  run('decompile8',tmp,'Demo.lean','Demo.target',rev,'--writer',exe,'--until','grade');
  const hash=k=>require('../scripts/lean').digest(read(rev,k+'.json'));
  const edits={manuscript:hash('manuscript'),source:hash('source'),items:[
    {unit:'part',field:'exercise.prompt',reason:'조건을 명시',value:'a ≤ b인 두 수의 순서를 어떻게 쓸까?'}]};
  fs.writeFileSync(path.join(rev,'edits.json'),JSON.stringify(edits));
  const revision=run('resume8',rev,'--writer',exe);
  assert(revision.edition);
  const receipt=JSON.parse(read(rev,'revision-grade-run.json'));
  assert.deepEqual(Object.keys(receipt.inputs.files),['revision-teaching.json','revision-reader.json','revision-rebuild.json']);
  assert.deepEqual(JSON.parse(read(rev,'evidence.json')).promptChanges,['q02']);
  assert.deepEqual(run('audit8',rev),revision);
  assert.deepEqual(run('diff8',d,rev).direct,['part']);
  console.log('8.0 · 입력 분리, 증거 확대, 무실험, 교정, 재개, 변조 검출 통과');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}

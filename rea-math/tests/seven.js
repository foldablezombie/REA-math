'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const cp=require('node:child_process');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea7-test-'));
const run=(...args)=>JSON.parse(cp.execFileSync(process.execPath,[path.join(__dirname,'../scripts/cli.js'),...args],{encoding:'utf8',stdio:'pipe'}));
const read=(d,k)=>fs.readFileSync(path.join(d,k),'utf8');
const lab=require('../scripts/seven-lab');
for(let d=2;d<=10;d++){
  const x=lab.basis(d,'shift');
  assert.equal(x.count,d+1);assert.equal(x.reached,d*(d+1)/2);
  assert.equal(lab.basis(d,'diag').count,2**d);
  assert.equal(lab.basis(d,'split').count,(1+Math.floor(d/2))*(1+Math.ceil(d/2)));
}
assert.throws(()=>lab.basis(11,'shift'));
const routes=['양변을 바꾸기','가정을 보존하기'].map((label,i)=>({id:'r'+i,label,construction:label,mechanism:label,comparison:'한 칸 차이에서 시험',obstacle:'상한과 하한을 섞지 않는다.'}));
const m={id:'part',title:'가정 전달',key:'주어진 순서를 그대로 사용한다',anchor:'Demo.target',consumer:'Demo.target',quote:'(h : a ≤ b)',refs:[],trials:[]};
const exercise={prompt:'두 수의 순서를 어떻게 쓸까?',hint1:'가정에 주목한다.',hint2:'변수의 순서를 보라.',answer:'이미 명제와 같은 순서가 주어졌다.',transfer:'가정을 뒤집으면?',solution:'1과 0이 반례다.'};
const data={
  scout:{problem:'순서를 보여라.',reduction:'가정부터 쓴다.',criterion:'두 수의 차이',routes,preferred:null,reason:'판정 유보',uncertainty:'일반성 확인'},
  hypotheses:{skip:'직접 적용'},
  design:{opening:{...m,question:'어떤 방법을 고를까?',criterion:'변수 순서',choices:routes,selected:'r1',decision:'가정을 그대로 쓴다.',limit:'가정에 의존한다.',bridge:'결론을 대조한다.',prior:'유보했다.',lab:'none'},units:[m]},
  exposition:{title:'대소 관계',abstract:'가정을 적용한다.',units:[{...m,exercise,why:'가정의 힘을 확인한다.',strategy:'두 식을 비교한다.',concept:'순서를 보존한다.',given:'두 수의 대소 관계가 주어진다.',claim:'$a ≤ b$가 성립한다.',derivation:'같은 관계를 읽는다.',use:'목표를 완성한다.',alternative:null}]},
  reader:['q01','q02'].map(id=>({id,answer:'가정이 이미 주어졌다.'})),
  referee:['q01','q02'].map(id=>({id,source:'supported',recovered:id==='q01'?'partial':'yes',note:'가정에서 직접 얻는다.',gap:null}))
};
try{
  const d=path.join(tmp,'book'),exe=path.join(tmp,'writer');
  fs.writeFileSync(path.join(tmp,'Demo.lean'),'namespace Demo\n/- secret /- hidden -/ -/\ntheorem target (a b : Nat) (h : a ≤ b) : a ≤ b := h\nend Demo\n');
  fs.writeFileSync(exe,'#!/usr/bin/env node\nconst {files,stage}=JSON.parse(require("fs").readFileSync(0));const s=JSON.stringify(files);if(s.includes("secret")||stage==="scout"&&(Object.keys(files).join()!=="problem.txt"||s.includes(":= h"))||stage==="reader"&&(Object.keys(files).join()!=="questions.json"||s.includes("Demo.")||s.includes("가정에 주목")))throw Error("leak"); console.log(JSON.stringify(('+JSON.stringify(data)+')[stage]));',{mode:0o700});
  const begin=['decompile7',tmp,'Demo.lean','Demo.target',d,'--writer',exe];
  assert.equal(run(...begin,'--until','scout').prior,null);
  assert(!fs.existsSync(path.join(d,'design.json')));
  assert.equal(run('resume7',d,'--writer',exe,'--until','questions').questions,2);
  assert.throws(()=>run('publish7',d));
  const result=run('resume',d,'--writer',exe);
  assert.equal(result.version,7);assert.equal(result.issues,1);
  assert.equal(result.basis,'source-lexical');assert.equal(result.paths,2);
  assert.deepEqual(run('audit-paper',d),result);
  assert.deepEqual(run('diff7',d,d).direct,[]);
  assert.equal(JSON.parse(read(d,'evidence.json')).entry.review.referee.recovered,'partial');
  assert(!read(d,'workshop.html').includes('Tᵈ'));
  const ctx=require('../scripts/six').context(d),doc=data.exposition;
  for(const [k,v] of [['hint1',exercise.hint2],['solution',''],['prompt',exercise.answer+'?']]){
    const b=structuredClone(doc);b.units[0].exercise[k]=v;
    assert.throws(()=>require('../scripts/seven').compose(ctx,b,{required:(x,s)=>s.split(' ').forEach(k=>assert(x[k]))}));
  }
  for(const k of ['reader.json','questions.json','prior-lock.json','workshop.html','scout-run.json','exposition.json','evidence.json']){
    const f=path.join(d,k),before=read(d,k);
    fs.appendFileSync(f,' ');assert.throws(()=>run('audit7',d));fs.writeFileSync(f,before);
  }
  assert.deepEqual(run('publish7',d),result);
  console.log('7.0 · 사전 입력 격리, 과제 가림, 범용 명제, 재개, 경로, 변조, 모형 테스트 통과');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}

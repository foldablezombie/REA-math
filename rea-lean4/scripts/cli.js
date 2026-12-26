#!/usr/bin/env node
'use strict';
const fs=require('node:fs'),{fork}=require('node:child_process');
const L=require('./ledger.js');
if(process.argv[2]==='--check-worker' && process.send){
 const check=require('./verifier.js');
 process.on('message',spec=>{try{process.send({data:check(spec)})}catch(e){process.send({error:e.message})}});
}else{
 let child;
 const read=f=>{
   if(!f)throw Error('파일 이름이 필요합니다.');
   const stat=fs.statSync(f);
   if(!stat.isFile()||stat.size>L.limit*2)throw Error('일반 파일 16MiB까지 지원합니다.');
   return fs.readFileSync(f,'utf8');
 };
 const json=f=>JSON.parse(read(f));
 const save=(file,value)=>{
   if(!file)throw Error('새 출력 파일을 지정하세요.');
   const body=typeof value==='string'?value:L.canonical(value)+'\n';
   fs.writeFileSync(file,body,{flag:'wx',mode:0o600});
 };
 function verify(spec){
   return new Promise((resolve,reject)=>{
     if(!child)child=fork(__filename,['--check-worker'],{execArgv:[],env:{},stdio:['ignore','ignore','inherit','ipc']});
     const timer=setTimeout(()=>done({error:'검증 제한 시간 초과'}),10000);
     const failed=()=>done({error:'검증 프로세스 중단'});
     function done(m){
       clearTimeout(timer);child.off('exit',failed);child.off('message',done);
       m.error?reject(Error(m.error)):resolve(m.data);
     }
     child.once('message',done);child.once('exit',failed);child.send(spec);
   });
 }
 const load=f=>L.audit(json(f),verify);
 async function main([cmd,...args]){
   if (require('./commands')([cmd,...args])) return;
   const [a,b,c,d]=args;
   if(!cmd||['help','--help','-h'].includes(cmd)){
     console.log('REA-lean4 v0.1 · 분석 형식 5.0 · Node 22+ · Python 3.9+\n  paper 프로젝트 진입.lean Namespace.theorem 새폴더 [--open-question | --legacy-v4] [--base https://...] [--writer 실행파일]\n  prepare 프로젝트 진입.lean Namespace.theorem 새폴더 [--open-question | --legacy-v4] [--base https://...]\n  select 분석폴더 [--writer 실행파일]\n  sides 프로젝트 진입.lean Namespace.theorem 새폴더 [--writer 실행파일]\n  resume-sides 실험폴더 [--writer 실행파일]\n  audit-sides 실험폴더\n  contest 열린질문폴더 두번째폴더 새심사폴더 [--writer 실행파일]\n  audit-contest 열린질문폴더 두번째폴더 심사폴더\n  score 분석폴더\n  seal 분석폴더\n  audit-strategy 분석폴더\n  witnesses 분석폴더 새폴더 [추가표본.json | --strategy] [--lean]\n  challenge 분석폴더 추가표본.json 추가결과.json\n  pathways 분석폴더 새파일.html\n  explore 분석폴더 새파일.html\n  probe 분석폴더\n  resume 분석폴더 [--writer 실행파일]\n  publish 분석폴더\n  audit-paper 분석폴더\n  verify-lean 신뢰하는프로젝트 분석폴더\n  2.0 검산 도구\n  init 원문.txt 초안.json [출처]\n  run 입력.json 새기록.json [이전기록.json] [메모]\n  audit 기록.json [기대하는_최종_rev_ID]\n  issues 기록.json\n  compare 이전기록.json 새기록.json\n  export 기록.json 새입력.json\n  report 기록.json [새해설.md]\n  demo 새기록.json\n출력 파일은 덮어쓰지 않습니다. 오류 1, FAIL 2, UNKNOWN 3, PASS 0 (run, demo, audit).');return;
   }
   if(cmd==='init'){
     const spec=L.draft(require('node:path').basename(a),c||a,read(a));
     save(b,JSON.stringify(spec,null,2));return;
   }
   if(cmd==='compare'){console.log(JSON.stringify(L.diff(L.latest(await load(a)),L.latest(await load(b))),null,2));return}
   let bundle;
   if(cmd==='run'||cmd==='demo'){
     bundle=await L.add(c?await load(c):L.blank(),cmd==='demo'?require('../app/demo.json'):json(a),verify,d||'');
     save(cmd==='demo'?a:b,bundle);
   }else if(['audit','report','issues','export'].includes(cmd)){
     bundle=await load(a);
     if(cmd==='audit'&&b&&L.latest(bundle).hash!==b)throw Error('기대하는 기록 ID와 다릅니다.');
     if(cmd==='export'){save(b,JSON.stringify(L.latest(bundle).spec,null,2));return}
     if(cmd==='issues'){console.log(JSON.stringify(L.history(bundle),null,2));return}
     if(cmd==='report'){const md=L.report(bundle);if(b)save(b,md);else process.stdout.write(md);return}
   }else throw Error('알 수 없는 명령입니다. --help를 참고하세요.');
   const r=L.latest(bundle),p=L.summary(r);
   console.log(JSON.stringify({rounds:bundle.rounds.length,head:r.hash,...p,checks:r.judgments},null,2));
   process.exitCode={PASS:0,FAIL:2,UNKNOWN:3}[p.status];
 }
 main(process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>child?.kill());
}

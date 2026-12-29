'use strict';
// Two assignments from one open question. Both get exactly the same problem text.
// The two sets of proxies can have different meanings. Compare them qualitatively.
const path=require('node:path'),fs=require('node:fs');
const {prepare,input,read}=require('./writer');
const {select,verify}=require('./strategy');
const contest=require('./contest');
function sides(root,entry,target,dir,base,provider,resume=false,auditOnly=false){
  const paths=['prove','refute','referee'].map(k=>path.join(dir,k));
  if(!resume&&!auditOnly){
    fs.mkdirSync(dir);
    for(const side of ['prove','refute']){
      prepare(root,entry,target,path.join(dir,side),base,{open:true,side});
    }
  }
  const [a,b,dest]=paths;
  for(const [i,side] of ['prove','refute'].entries()){
    const {meta}=input(paths[i]);
    if(!meta.open||meta.side!==side)throw Error('양방향 실험의 목적 배정이 달라졌습니다.');
  }
  if(read(path.join(a,'problem.txt'))!==read(path.join(b,'problem.txt')))throw Error('양방향 질문 불일치');
  const groups=[a,b].map(dir=>auditOnly?verify(dir):select(dir,provider));
  if(groups.some(g=>g.scores.scope==='SKIPPED')){
    return {choice:null,reason:'한 방향 이상에서 공통 수치 실험을 만들지 못했습니다.',groups:groups.map(g=>g.hash)};
  }
  const decision=contest(a,b,dest,provider,auditOnly||fs.existsSync(path.join(dest,'contest-lock.json')),resume);
  const opinions=JSON.parse(read(path.join(dest,'verdict.json'))).reviews;
  const mixed=opinions.some(x=>x.direction!==(x.group==='A'?'prove':'refute'));
  return {assignments:['prove','refute'],...decision,
    status:mixed?'CHECK_ASSIGNMENTS':!decision.choice?'ABSTAIN':decision.withinProposal?'PROVISIONAL':'NO_INDIVIDUAL_ROUTE',
    priority:mixed||!decision.choice?null:decision.choice==='A'?'prove':'refute'};
}
module.exports=sides;

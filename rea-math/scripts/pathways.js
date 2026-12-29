'use strict';
const path=require('node:path');
const {input,read,save}=require('./writer'),{digest}=require('./lean');
const {verify,spec}=require('./strategy'),{probe}=require('./trials');
module.exports=function pathways(dir,file){
  const r=verify(dir),{directions:d,decision:c,scores:s}=r;
  if(s.scope==='SKIPPED')throw Error('경로 실험을 생략했습니다. '+d.skip);
  const panels=[];
  for(const alt of [false,true]){
    const grid=alt?'stress':'primary';
    spec(d,alt).forEach((h,i)=>{
      const samples=[],t=probe(h,{nodes:[{name:'Problem'}]},samples,true);
      if(t.trace!==s[grid].trials[i].trace)throw Error('계산 재현 실패');
      panels.push({grid,h,t,samples});
    });
  }
  const {meta}=input(dir);
  const payload={question:read(path.join(dir,'problem.txt')),sha:r.hash,open:meta.open,d,c,panels,
    variations:[{title:'전체 표본',ranking:s.ranking,shortlist:s.shortlist},{title:'기본 표본만',...s.primaryOnly},
      {title:'추가 표본만',...s.stressOnly},...s.leaveOneProbeOut.map((v,i)=>({title:'실험 '+(i+1)+' 제외',...v}))]};
  const template=read(path.join(__dirname,'pathways.html'));
  const html=template.replace('/*DATA*/',()=>JSON.stringify(payload).replaceAll('<','\\u003c'));
  save(file,html);
  return {hash:digest(html),experiments:d.probes.length,choice:c.choice};
};

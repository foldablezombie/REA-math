'use strict';
const {input,read,save}=require('./writer');
const {experiments,probe}=require('./trials');
const {digest}=require('./lean');
const path=require('node:path');
module.exports=function explore(dir,dest){
  const {graph,meta}=input(dir);
  const {spec,result}=experiments(dir,graph);
  if(!spec.length)throw Error('수치 실험을 생략했습니다. '+result.reason);
  const data=spec.map((h,i)=>{
    const samples=[],t=probe(h,graph,samples);
    if(t.trace!==result.trials[i].trace)throw Error('표본 기록 불일치');
    return {h,t,samples};
  });
  const body=JSON.stringify({target:graph.target,data}).replaceAll('<','\\u003c');
  const template=read(path.join(__dirname,'explore.html'));
  const html=(meta.version===5?template.replaceAll('4.0','5.0'):template).replace('/*DATA*/',()=>body);
  save(dest,html);
  return {experiments:data.length,sha256:digest(html)};
};

'use strict';
const fs=require('node:fs'),path=require('node:path');
const {input,read,json,save}=require('./writer'),{digest}=require('./lean'),{check}=require('./arithmetic');
const {attach}=require('./proof-index');
const {version}=require('./discovery-stage');
// Reuse only the audited blind directions, scout, decision and fixed experiments.
// No manuscript, evidence verdict, path selection or reviewer is imported.
function rebuild(old,out,receipt,map,plan,roles){
  const {meta,graph}=input(old);
  check(receipt.version==='0.2.1'&&meta.analysis==='reverse','Expected audited v0.2.1 reverse book');
  const copy=['graph.json','index.txt','problem.txt','design-prompt.txt','discovery/directions-blind.json'];
  for(const stage of ['scout','decide','hypotheses'])for(const suffix of ['-prompt.txt','.json','-run.json'])copy.push(stage+suffix);
  const next={...meta,release:version,providers:roles,reuse:{version:receipt.version,parent:receipt.record,files:{}}};
  next.reviewPolicy=require('./release').reviewPolicy(version);
  next.agentPolicy=require('./release').agentPolicy(version);
  delete next.publication;
  fs.mkdirSync(out);
  attach(out,next,graph,map);
  for(const k of [...copy,...meta.sources.map(([file])=>'src/'+file)]){
    const data=read(path.join(old,k)),dest=path.resolve(out,k);
    check(dest.startsWith(path.resolve(out)+path.sep),'Invalid source path');
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    save(dest,data);
    if(!k.startsWith('src/'))next.reuse.files[k]=digest(data);
  }
  if(plan){
    const text=json(JSON.parse(read(plan)));
    next.plan=digest(text);
    save(path.join(out,'design.json'),text);
  }
  save(path.join(out,'input.json'),json(next));
}
module.exports=rebuild;

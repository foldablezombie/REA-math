'use strict';
const fs=require('node:fs'),path=require('node:path');
const {digest}=require('./lean'),{json,save,read}=require('./writer');
const {check}=require('./arithmetic'),{pathTo}=require('./six-graph');
const {version}=require('./discovery-stage');
module.exports=function publish(run,ctx,data,opts){
  const {meta,g,dir,get}=ctx,{model,review,list,lesson,chain,critique,strategy}=data;
  const local=require('./locales'),t={...local.dict(meta.lang),...require('../app/discovery.json')[meta.lang]};
  const edges=Object.fromEntries(g.nodes.map(n=>[n.name,n.deps]));
  const hashes={},runs={},open=[];
  function include(k){hashes[k]=digest(get(k))}
  for(const k of ['input.json','graph.json','problem.txt','index.txt','prior-lock.json','observations.json','contrasts.json','mapping.json','opening.json','routes.json','results.json'])include(k);
  for(const role of ['scout','decide','hypotheses','design']){
    for(const end of ['-prompt.txt','.json','-run.json'])include(role+end);
    runs[role]=JSON.parse(get(role+'-run.json')).provider;
  }
  for(const [k,h] of Object.entries(run.hashes)){
    hashes['discovery/'+k]=h;
    if(k.endsWith('.json')){
      const r=JSON.parse(get('discovery/'+k));
      if(r.provider)runs[r.name]=r.provider;
    }
  }
  const write=(k,body)=>{
    const file=path.join(dir,k);
    if(opts.audit||fs.existsSync(file))check(get(k)===body,'Changed file · '+k);
    else save(file,body);
    include(k);
  };
  const rows=list.map((m,i)=>{
    const v=model.units[i],r=review[i];
    const usePath=pathTo(edges,m.consumer,m.anchor),targetPath=pathTo(edges,meta.target,m.consumer);
    const {code,...anchor}=ctx.anchor(m.anchor);
    const issues=[];
    if(!usePath||!targetPath)issues.push(t.dNoPath);
    if(r.gap)issues.push(r.gap);
    for(const reason of issues)open.push({id:m.id,kind:reason===t.dNoPath?'path':'source',reason});
    const pivot={...v,anchor:m.anchor,consumer:m.consumer,quote:m.quote,claim:v.after,demand:m.demand||m.criterion,use:v.after};
    return {id:m.id,anchor,pivot,usePath,targetPath,trials:m.trials||[],review:{issues,referee:{source:r.status,note:r.note}}};
  });
  const all=[...JSON.parse(get('observations.json')).trials,...ctx.trials.result.trials];
  for(const tr of all)for(const x of tr.unresolved)open.push({trial:tr.id,kind:'sample',reason:local.localReason(t,x)});
  for(const [key,v] of Object.entries(critique))if(v.status!=='supported')open.push({trial:key,kind:'check',reason:v.reason+' '+v.next});
  for(const reason of g.warnings||[])open.push({target:g.target,kind:'warning',reason});
  const status=open.length?'REVIEW_REQUIRED':'REVIEWED';
  const summary={version,analysis:'reverse',target:g.target,lang:meta.lang,graph:meta.graph,basis:'source-lexical',
    pivots:rows.length,paths:rows.filter(x=>x.usePath&&x.targetPath).length,levels:6,modules:g.modules.length,decls:g.nodes.length,
    routes:strategy.routes.length,preferred:strategy.preferred,trials:all.length,points:all.reduce((n,v)=>n+v.points,0),
    witness:lesson.caseStudy.pair,interval:lesson.affine.label||null,depth:chain.path.length-1,
    reviews:review.map(x=>x.status),issues:open.length,status,semanticCheck:'NOT_FORMALLY_VERIFIED'};
  const publication=meta.publication;
  if(publication)Object.assign(summary,{lang:'en',sourceLang:meta.lang,languages:require('./report-language').settings(meta),parent:publication.parent});
  run.store('summary.json',json(summary));include('discovery/summary.json');
  const article={...model,units:model.units.map((x,i)=>({...x,anchor:list[i].anchor,why:x.before,strategy:x.repair,concept:x.failure,claim:x.after}))};
  write('exposition.json',json(article));write('open.json',json(open));
  const payload={...data,rows,open,all},render=require('./discovery-render');
  if(publication&&summary.languages.length>1){
    const editions=require('./report-language').editions(dir,payload,meta,opts,write);
    const report={},paper={};
    for(const [lang,variant] of Object.entries(editions)){
      const labels={...local.dict(lang),...require('../app/discovery.json')[lang]};
      const files=render(variant,summary,{...meta,lang},labels);
      report[lang]=files['report.html'];paper[lang]=files['paper.html'];
      const suffix=lang==='en'?'':'.'+lang;
      for(const name of ['PROOF','paper'])write(name+suffix+'.md',files[name+'.md']);
    }
    const combine=require('./report-switch');
    write('report.html',combine(report,meta.lang));write('paper.html',combine(paper,meta.lang));
  }else{
    const files=render(payload,summary,meta,t);
    for(const [k,body] of Object.entries(files))write(k,body);
  }
  const evidence={version:'8.0',analysis:'reverse',release:version,target:g.target,graph:meta.graph,lang:meta.lang,
    origin:summary.basis,semantics:summary.semanticCheck,state:status,runs,entry:rows[0],units:rows.slice(1),hashes:{...hashes}};
  write('evidence.json',json(evidence));
  write('discovery/record.json',json({summary,evidence:hashes['evidence.json'],report:hashes['report.html']}));
  return {...summary,paper:hashes['paper.html'],page:hashes['report.html'],record:hashes['discovery/record.json']};
};

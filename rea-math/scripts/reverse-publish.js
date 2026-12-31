'use strict';
const fs=require('node:fs'),path=require('node:path');
const {digest}=require('./lean'),{json,save,read}=require('./writer');
const {check}=require('./arithmetic'),{pathTo}=require('./pipeline/context');
module.exports=function publish(run,ctx,data,opts){
  const {meta,g,dir,get}=ctx,{model,review,list,lesson,chain,critique,strategy}=data;
  const version=meta.release||'0.2.1';
  const local=require('./locales'),t={...local.dict(meta.lang),...require('../app/discovery.json')[meta.lang]};
  const edges=Object.fromEntries(g.nodes.map(n=>[n.name,n.deps]));
  const hashes={},runs={},open=[];
  function include(k){hashes[k]=digest(get(k))}
  if(meta.questionContext)include('question-context.json');
  if(meta.proofMap)include('proof-map.json');
  if(ctx.resources)include('resources.json');
  if(meta.proofMap&&!meta.reuse)include('proof-index.txt');
  for(const k of ['input.json','graph.json','problem.txt','index.txt','prior-lock.json','observations.json','contrasts.json','mapping.json','opening.json','routes.json','results.json'])include(k);
  for(const role of ['scout','decide','hypotheses','design']){
    if(role==='design'&&meta.plan){
      include('design.json');include('design-prompt.txt');runs.design='supplied';continue;
    }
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
    const usePath=pathTo(edges,m.consumer,m.anchor),targetPath=meta.release?(g.routes[m.consumer]||null):pathTo(edges,meta.target,m.consumer);
    const {code,...anchor}=ctx.anchor(m.anchor);
    const issues=[];
    if(!usePath||!targetPath)issues.push(t.dNoPath);
    if(r.gap)issues.push(r.gap);
    for(const reason of issues)open.push({id:m.id,kind:reason===t.dNoPath?'path':'source',reason});
    const pivot={...v,anchor:m.anchor,consumer:m.consumer,quote:m.quote,claim:v.after,demand:m.demand||m.criterion,use:v.after};
    const row={id:m.id,anchor,pivot,usePath,targetPath,trials:m.trials||[],review:{issues,referee:{source:r.status,note:r.note}}};
    if(data.supplement){
      const reader=data.supplement.reader[i];
      if(reader.gap)open.push({id:m.id,kind:'reader',reason:reader.gap});
      const chain=targetPath&&usePath?[...targetPath,...usePath.slice(1)]:[];
      row.references=chain.slice(1).map((to,k)=>({from:chain[k],to,role:require('./proof-index').role(ctx,chain[k],to)}));
      row.review.reader=reader;
      if(data.supplement.plan){
        row.heading=m.title;
        for(const kind of ['motivation','holdout']){
          const q=data.supplement[kind][i];
          row.review[kind]=q;
          if(q.gap||q.status!=='supported')open.push({id:m.id,kind,reason:q.gap||q.note});
        }
      }
    }
    return row;
  });
  const all=[...JSON.parse(get('observations.json')).trials,...ctx.trials.result.trials];
  const pathRecord=require('./release').freshForecast(meta)?require('./discovery-path').record(ctx,data):null;
  for(const tr of all)for(const x of tr.unresolved)open.push({trial:tr.id,kind:'sample',reason:local.localReason(t,x)});
  for(const [key,v] of Object.entries(critique)){
    // Report each unresolved discovery judgment once, with its claim and axis.
    if(pathRecord?.assessment && Object.hasOwn(pathRecord.assessment,key))continue;
    if(data.variation && Object.hasOwn(data.variation.status,key))continue;
    if(v.status!=='supported')open.push({trial:key,kind:'check',reason:v.reason+' '+v.next});
  }
  for(const reason of g.warnings||[])open.push({target:g.target,kind:'warning',reason});
  const book=data.supplement;
  if(book?.plan){
    if(book.plan.checks.growth&&!book.plan.checks.growth.strict)open.push({kind:'arithmetic',reason:'The proposed strict exponent absorption does not follow on the full stated interval.'});
    // A zero paragraph pointer is already an explicit source gap in the report.
    write('explanation-plan.json',json(book.plan));
    write('paragraph-map.json',json(book.links));
    write('rounds.json',json(book.rounds));
  }
  if(pathRecord){
    write('discovery-path.json',json(pathRecord));
    const {claimId,status,obstacle}=pathRecord.turn;
    if(status==='unresolved')open.push({id:claimId,kind:'discovery',reason:obstacle});
    if(pathRecord.assessment)for(const [axis,outcome] of Object.entries(pathRecord.assessment)){
      if(outcome!=='unresolved')continue;
      const verdict=pathRecord.critique[axis];
      const reason=verdict.status==='supported'
        ? (axis==='validity'?lesson.turn.validity.gap:lesson.turn.alignment.reason)
        : verdict.reason+' '+verdict.next;
      open.push({id:claimId,kind:'discovery',axis,reason});
    }
    if(data.variation)for(const [axis,outcome] of Object.entries(data.variation.status)){
      if(outcome!=='unresolved')continue;
      const verdict=critique[axis];
      // A disputed prediction already has an open issue above. It also
      // disqualifies a shared structure even if its own review was positive.
      if(axis==='common' && verdict.status==='supported')continue;
      const reason=verdict.status==='supported'?data.variation.removal.gap:verdict.reason+' '+verdict.next;
      open.push({id:claimId,kind:'discovery',axis,reason});
    }
  }
  if(meta.agentPolicy){
    const agents=book.agents;
    check(agents.policy===meta.agentPolicy && agents.article===book.rounds.article &&
      agents.sourceLock===book.lock,'Independent review does not match the selected article');
    write('agent-review.json',json(agents));
    for(const kind of ['semantic','challenger'])for(const row of agents[kind]){
      const item=rows.find(r=>r.id===row.id);
      if(kind==='semantic')(item.review.semantic??=[]).push(row);
      else item.review.challenger=row;
      if(row.gap)open.push({kind,id:row.id,...(row.clause?{clause:row.clause}:{}),reason:row.gap});
    }
  }
  const status=open.length?'REVIEW_REQUIRED':'REVIEWED';
  const summary={version,analysis:'reverse',target:g.target,lang:meta.lang,graph:meta.graph,basis:g.mode,
    pivots:rows.length,paths:rows.filter(x=>x.usePath&&x.targetPath).length,levels:6,modules:g.modules.length,decls:g.nodes.length,
    routes:strategy.routes.length,preferred:strategy.preferred,trials:all.length,points:all.reduce((n,v)=>n+v.points,0),
    witness:lesson.caseStudy?.pair??null,interval:lesson.affine.label||null,depth:chain.path.length-1,
    reviews:review.map(x=>x.status),issues:open.length,status,semanticCheck:'NOT_FORMALLY_VERIFIED'};
  if(meta.agentPolicy)summary.agents={policy:meta.agentPolicy,semantic:book.agents.semantic.map(r=>r.status),
    challenger:book.agents.challenger.map(r=>r.status)};
  if(require('./release').leanSource(meta))summary.agents.basis=book.agents.semantic.map(r=>r.basis);
  if(pathRecord?.assessment)summary.discovery={...pathRecord.assessment,claimId:lesson.turn.claimId,
    selectedBeforeProof:lesson.turn.selectedBeforeProof,
    ...(data.variation?{variation:data.variation.status}:{}),
    review:{validity:critique.validity.status,alignment:critique.alignment.status}};
  else if(pathRecord)summary.discovery={status:lesson.turn.status,claimId:lesson.turn.claimId,
    selectedBeforeProof:lesson.turn.selectedBeforeProof,review:critique.turn.status};
  if(data.supplement){
    const s=data.supplement,units=require('./proof-units').units(ctx,s);
    if(meta.editorial){
      include('editorial.json');
      s.notes=require('./editorial').notes(ctx,list);
      summary.editorial={count:s.notes.length,parent:meta.editorial.parent};
    }
    s.references=units.references;
    if(s.plan){
      Object.assign(summary,{motivations:s.motivation.map(x=>x.status),holdout:s.holdout.map(x=>x.status),
        rewritten:s.rounds.decisions.filter(x=>x.accept).length,attempted:s.rounds.decisions.length,
        article:s.rounds.article,shared:s.plan.objects.length,
        coverage:s.links.flatMap(x=>x.claims).filter(c=>c.paragraph).length,
        library:ctx.resources?.external.revision,exponents:s.plan.checks.growth?.strict??null});
      units.presentationOrder=s.plan.order;
    }
    const stats=ctx.proof?.stats||{basis:g.mode,reachable:Object.keys(g.routes).length};
    Object.assign(summary,{proof:stats,lock:s.lock,clauses:s.clauses.length,forks:s.forks.length,
      sources:units.references.length,readers:s.reader.map(r=>r.status),rechecked:s.history.filter(x=>x.change).length,
      definitionMissing:units.choices.definitionMissing,reused:meta.reuse?.parent,plan:meta.plan?'supplied':'generated'});
    for(const [k,x] of Object.entries({'spine':s.spine,'clause-map':s.clauses,'forks':s.forks,'units':units,'review-log':s.history}))write(k+'.json',json(x));
  }
  const publication=meta.publication;
  if(publication)Object.assign(summary,{lang:'en',sourceLang:meta.lang,languages:require('./report-language').settings(meta),parent:publication.parent});
  run.store('summary.json',json(summary));include('discovery/summary.json');
  const article={...model,units:model.units.map((x,i)=>({...x,anchor:list[i].anchor,why:x.before,strategy:x.repair,concept:x.failure,claim:x.after}))};
  write('exposition.json',json(article));write('open.json',json(open));
  const payload={...data,rows,open,all,...(pathRecord?{forecast:true}:{}),
    ...(pathRecord?.assessment?{assessment:pathRecord.assessment}:{})},render=require('./discovery-render');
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
  if(meta.release)Object.assign(evidence,{proof:summary.proof,spine:summary.lock,prior:meta.reuse?.parent});
  write('evidence.json',json(evidence));
  write('discovery/record.json',json({summary,evidence:hashes['evidence.json'],report:hashes['report.html']}));
  return {...summary,paper:hashes['paper.html'],page:hashes['report.html'],record:hashes['discovery/record.json']};
};

'use strict';
const fs=require('node:fs'),path=require('node:path');
const {digest}=require('./lean'),{json}=require('./writer'),{build,pathTo}=require('./six-graph');
const {clues}=require('./eight-focus');
function publish(info){
  const {api,ctx,draft,o,rows,pivots,verdict,rank,fields,extra,zoom,expanded,reader,rebuild,grade,contrasts}=info;
  const {get,put,has,g,hashes,records,opts,dir,prior,observations}=api.base||api;
  const locale=require("./locales"),lang=api.meta.lang,t=lang?locale.dict(lang):null;
  const trace=has('lean-check.json')?JSON.parse(get('lean-check.json')):null;
  for(const k of ['input.json',...(trace?['lean-check.json']:[])])hashes[k]=digest(get(k));
  if(trace?.traceHash&&has('lean-trace.log')){
    hashes['lean-trace.log']=digest(get('lean-trace.log'));
    if(hashes['lean-trace.log']!==trace.traceHash)throw Error('Lean 로그 불일치');
  }
  const e=build(ctx,draft,trace,reader.slice(1),verdict.slice(1).map((v,i)=>({...v,recovered:grade[i+1].rebuilt})));
  e.version='8.0';e.runs=records;if(lang)e.lang=lang;
  const edges=trace?.dependencies||Object.fromEntries(g.nodes.map(n=>[n.name,n.deps]));
  const usePath=pathTo(edges,o.consumer,o.anchor),targetPath=pathTo(edges,g.target,o.consumer);
  const {code,...anchor}=ctx.anchor(o.anchor);
  e.entry={id:'entry',anchor,consumer:o.consumer,usePath,targetPath,selected:o.selected,prior:prior.preferred,
    fingerprint:digest(json([anchor,o,prior,usePath,targetPath]))};
  e.edited=!!api.original;
  const units=[e.entry,...e.units],open=[],leaks=clues(rows);
  units.forEach((u,i)=>{
    const r=rows[i],v=verdict[i],a=grade[i],p=pivots[i];
    const checks=[...zoom,...expanded].filter(x=>x.id===r.id);
    const issues=[],flag=(kind,reason)=>{issues.push(reason);open.push({id:u.id,kind,reason})};
    if(!u.usePath||!u.targetPath)flag('path',t?.noPath||'Lean 사용 경로 미확인');
    if(v.source!=='supported')flag('source',t?t.source+' · '+t[v.source]:'원문 대조 '+v.source);
    if(v.gap)flag('source',v.gap);
    if(checks.some(x=>x.status!=='supported'))flag('focus',(t?t.zoom+' · ':'확대 대조 ')+checks.map(x=>t?t[x.status]:x.status).join(' → '));
    if(a.rebuilt!=='yes')flag('rebuild',t?t.reconstruction+' · '+t[a.rebuilt]:'발상 복원 '+a.rebuilt);
    if(a.transfer!=='yes')flag('transfer',t?t.transfer+' · '+t[a.transfer]:'응용 '+a.transfer);
    for(const l of leaks.filter(x=>x.from===r.id))flag('clue',t?t.overlap+' · '+l.field+' / '+l.to:l.field+'에 '+l.to+' 풀이와 겹치는 문구가 있음');
    u.review={reader:reader[i],referee:v,grade:a,rebuild:rebuild[i],checks,issues};
    u.memoryKey=r.memoryKey;u.pivot=p;u.priority=rank.find(x=>x.id===r.id);
    u.fingerprint=digest(json([u.fingerprint,r,p]));
  });
  const trials=[...observations.trials,...ctx.trials.result.trials];
  e.trialIssues=trials.flatMap(trial=>trial.unresolved.map(reason=>({trial:trial.id,kind:'sample',reason:t?locale.localReason(t,reason):reason})));
  for(const x of extra.filter(r=>r.status==='UNRESOLVED'))e.trialIssues.push({trial:x.id,kind:'separation',reason:(t?t.notDistinct+' · ':'구별되지 않은 후보 ')+x.choices.join(' / ')});
  e.trialScope=ctx.trials.result.scope;
  open.push(...e.trialIssues,...e.warnings.map(reason=>({target:g.target,kind:'warning',reason})));
  e.unresolved=e.units.filter(u=>u.review.issues.length).map(u=>u.id);
  e.state=open.length?'REVIEW_REQUIRED':'REVIEWED';
  const stats=(source,assessments)=>({supported:source.filter(v=>v.source==='supported').length,gaps:source.filter(v=>v.gap).length,
    ...Object.fromEntries(['first','rebuilt','transfer'].map(k=>[k,assessments.filter(v=>v[k]==='yes').length]))});
  e.outcome=stats(verdict,grade);
  if(api.original){
    const a=api.original;
    e.original=stats(a.verdict,a.grade);
    e.promptChanges=rows.filter((r,i)=>r.exercise.prompt!==a.rows[i].exercise.prompt).map(r=>r.id);
    e.edits=a.edits.map(({unit,field,reason})=>({unit,field,reason}));
  }
  if(!opts.audit)fs.mkdirSync(path.join(dir,'proof'),{recursive:true});
  const files=lang?require('./book')({...info,e,open,trials,t,lang}):
    {...require('./eight-render')({...info,e}),...require('./eight-proof')({...info,e,open,trials})};
  files['open.json']=json(open);
  for(const [k,v] of Object.entries(files))put(k,v);
  e.hashes={...hashes};put('evidence.json',json(e));
  return {version:8,...(lang?{lang}:{}),target:g.target,levels:6,pivots:rows.length,paths:units.filter(x=>x.usePath&&x.targetPath).length,
    basis:e.origin,axioms:trace?.axioms,trials:trials.length,pairs:[...contrasts.prior,...contrasts.proof].flatMap(x=>x.pairs).length,
    refined:extra.filter(x=>x.witnesses.length).length,fields:fields.length,focused:zoom.length,expanded:expanded.length,
    original:e.original,edition:e.edited,outcome:e.outcome,issues:open.length,status:e.state,semanticCheck:e.semantics,record:hashes['evidence.json']};
}
module.exports=publish;

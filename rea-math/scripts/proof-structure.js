'use strict';
const {json}=require('./writer'),{check}=require('./arithmetic'),{digest,mask}=require('./lean');
const {requireText}=require('./discovery-stage'),{role}=require('./proof-index');
const {windowOf}=require('./discovery-case');
// Collect surrounding directives, preserving source coordinates. These are
// lexical scope hints, never a claim that Lean inserted every binder.
function scope(ctx,name){
  const {file,start}=ctx.by.get(name);
  const a=ctx.lines.get(file),lines=mask(a.slice(0,start-1).join('\n')).split('\n');
  const stack=[[]];
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(/^end(?:\s|$)/.test(line)){if(stack.length>1)stack.pop();continue}
    if(/^(?:namespace|section|noncomputable section)(?:\s|$)/.test(line))stack.push([]);
    if(!/^(?:namespace|section|noncomputable section|variable|include|omit|open|universe)(?:\s|$)/.test(line))continue;
    const from=i;
    if(/^variable\b/.test(line))while(i+1<lines.length&&/^\s+\S/.test(lines[i+1])&&!/^\s*(?:lemma|theorem|def|include|omit|end)\b/.test(lines[i+1]))i++;
    stack.at(-1).push({start:from+1,end:i+1,code:a.slice(from,i+1).map(s=>s.trimEnd()).join('\n').slice(0,1800)});
  }
  return stack.flat().slice(-24);
}
function packet(ctx,keys,size){
  const selected=new Set(keys);
  return keys.map(k=>({...windowOf(ctx,k,size),context:scope(ctx,k),references:ctx.by.get(k).deps.filter(d=>selected.has(d)).map(d=>[d,role(ctx,k,d)])}));
}
const norm=t=>t.replace(/\s+/g,' ').trim();
function validateClaims(v,units,by){
  check(Array.isArray(v)&&v.length===units.length,'One claim per unit');
  v.forEach((claim,i)=>{
    const u=units[i];
    check(claim.id===u.id,'Claim order '+u.id);
    requireText(claim,'statement use');
    check(Array.isArray(claim.clauses)&&claim.clauses.length>=1&&claim.clauses.length<=16,'1–16 clauses per claim');
    for(const c of claim.clauses){
      requireText(c,'condition source quote');
      const w=by.get(c.source);
      check(w&&[u.anchor,u.consumer,...(u.refs||[])].includes(c.source),'Unknown clause source '+c.source+' in '+u.id);
      check(norm(c.quote).length>=3&&[w,...w.context].some(t=>norm(t.code).includes(norm(c.quote))),'Quote not found in '+c.source+' for '+u.id+' · '+c.quote);
    }
  });
}
function prepare(run,ctx){
  const design=JSON.parse(ctx.get('design.json'));
  const list=[{...design.opening,id:'entry'},...design.units].map(u=>({...u,refs:u.refs||[]}));
  const current=ctx.meta.release==='0.2.3',fixed=current&&require('./excerpts').extend(ctx,list);
  const keys=[...new Set(list.flatMap(x=>[x.anchor,x.consumer,...(x.refs||[])]))];
  const sources=packet(ctx,keys,6500);
  if(current)for(const w of sources){
    if(!fixed.has(w.name))Object.assign(w,windowOf(ctx,w.name,2800));
    w.context=w.context.filter(t=>/^(variable|include|omit)\b/.test(t.code.trim())).slice(-5);
  }
  const by=new Map(sources.map(w=>[w.name,w]));
  const units=list.map(u=>({id:u.id,anchor:u.anchor,consumer:u.consumer,refs:u.refs||[],demand:u.demand||u.criterion,
    role:u.anchor===u.consumer?'root':role(ctx,u.consumer,u.anchor)}));
  const problem=ctx.get('problem.txt').trim().split('\n').slice(1).join('\n').trim();
  const directions=JSON.parse(ctx.get('discovery/directions-blind.json')).answer;
  const prior=JSON.parse(ctx.get('prior-lock.json'));
  const choices={definitionMissing:/^[\p{L}_][\p{L}\p{N}_.']*$/u.test(problem),
    research:directions.routes.map(x=>'research.'+x.id),model:prior.routes.map(x=>'model.'+x.id),
    opening:design.opening.choices.map(x=>'opening.'+x.id)};
  const scopeInfo={basis:ctx.g.mode,proofMap:ctx.meta.proofMap||null,choices,units};
  run.store('units.json',json(scopeInfo));run.store('sources.json',json(sources));
  const answers=run.request('statements',
    'Before drafting, freeze the mathematical statements in unit order. Return an array [{id,statement,use,clauses:[{condition,source,quote}]}]. State the actual conclusion with quantifiers and hypotheses. Give its precise downstream use. For each material side condition or premise cite a short literal substring (at least 3 characters) of one single source code or context.code, with source its exact name among this unit’s anchor, consumer or refs. Include a conclusion clause if there are no hypotheses. Usually 1–3 clauses, more for a joint existence or a delicate application. Check that the SAME object meets all required conditions. In an application match actual arguments to binder names explicitly. Preserve restrictions on scale, domains, signs and quantifier order. Context directives are source hints. T means type-only, V value, TV both, combined unsplit constants, name lexical. Never infer necessity from a graph alone. Keep entries short.',
    {'units.json':json(scopeInfo),'sources.json':json(current?sources.map(({name,code,context})=>({name,code,context})):sources)},v=>validateClaims(v,units,by));
  const spine=answers.map(({id,statement,use},i)=>({id,statement,use,anchor:units[i].anchor,consumer:units[i].consumer,role:units[i].role}));
  const clauses=answers.flatMap(c=>c.clauses.map((r,j)=>{
    const w=by.get(r.source),q=[w,...w.context].find(x=>norm(x.code).includes(norm(r.quote)));
    return {...r,id:c.id+'.'+(j+1),claimId:c.id,file:w.file,start:q.start,end:q.end};
  }));
  const lock=digest(json({spine,clauses,scopeInfo}));
  run.store('spine-lock.json',json({lock,spine,clauses}));
  return {spine,clauses,sources,scopeInfo,lock};
}
module.exports={prepare,scope,packet,validateClaims};

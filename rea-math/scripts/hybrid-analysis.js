'use strict';
const {json}=require('./writer'),{check}=require('./arithmetic');
const {requireText}=require('./discovery-stage'),{packet}=require('./proof-structure');
const shape='Each unit is {id,before,temptation,failure,repair,after,derivation,fork}. Write the situation, intuitive alternative, obstacle, change, downstream use and a rigorous mathematical paragraph. For a genuine strategic choice fork is {partial,cost,revisit} describing where the simpler idea works, price of the repair and what it enables or still leaves open. For routine steps use fork:null, temptation:"", failure:"", and never invent a false start. All prose fields are strings.';
function unit(x,id){
  check(x.id===id,'Expected '+id);
  requireText(x,'before repair after derivation');
  if(x.fork!==null){
    requireText(x,'temptation failure');requireText(x.fork,'partial cost revisit');
  }else check(typeof x.temptation==='string'&&typeof x.failure==='string','Use text for alternatives');
}
function verify(arr,ids){
  check(Array.isArray(arr)&&arr.length===ids.length,'Return a JSON array of exactly '+ids.length+' reviews in this order: '+ids.join(', ')+'. No separate overview, abstract, clause or limits rows.');
  arr.forEach((r,i)=>{
    check(r.id===ids[i]&&['supported','uncertain','conflict'].includes(r.status),'Invalid review '+ids[i]);
    requireText(r,'note');
    if(r.status!=='supported'||r.gap!==null)requireText(r,'gap');
  });
}
const reviewPrompt='Return an ordered array [{id,status,note,gap}] for all requested ids. status is supported, uncertain or conflict. Give a specific brief reason in note. gap is null or a precise issue. Do not certify a theorem. Keep under 55 words per item.';
function readText(model){
  return {title:model.title,abstract:model.abstract,units:model.units.map(x=>({id:x.id,paragraphs:paragraphs(x)})),limits:model.limits};
}
function paragraphs(x){
  return [x.before,...(x.fork?[x.temptation,x.fork.partial,x.failure]:[]),x.repair,x.derivation,...(x.fork?[x.fork.cost,x.fork.revisit]:[]),x.after];
}
function reconstruct(run,ctx){
  const plan=JSON.parse(ctx.get('design.json')),list=[{...plan.opening,id:'entry'},...plan.units],ids=list.map(x=>x.id);
  const {spine,clauses,sources,lock}=ctx.structure;
  const fixed={'statements.json':json({lock,spine,clauses}),'sources.json':json(sources),'observations.json':ctx.get('observations.json'),
    'results.json':ctx.get('results.json'),'hypotheses.json':ctx.get('hypotheses.json')};
  const model=run.request('reconstruction',
    'Write a clear motivated mathematical article, preserving the frozen statements and order. Start with the actual result and how the central gain reaches it. Show how the definitions arise. Derive rather than assert each key inequality. At genuine strategic forks give concrete partial successes, counterexamples, correction costs and what happens later. Develop several distinct forks for long proofs. Match joint hypotheses to actual arguments. State scope limitations, distinguish illustrative models from Lean, never extrapolate from samples. No exercises, no historical attribution. Use no Lean names in prose. Make the unit fields read consecutively without repetition in this order: before, if fork then temptation partial failure repair, derivation, if fork then cost revisit, after. Use 70–160 words per unit, less for simple steps. Return {title,abstract,overview:{result,method,steps:[{id,title,detail}]},units,limits}. Overview result <=320 characters and method <=480. Include 1–4 highlights in order with exact unit ids, title <=100 and detail <=300 characters. Write one unit per id in statements.json. '+shape,
    {'problem.txt':ctx.get('problem.txt'),'plan.json':json(plan),...fixed},v=>{
      requireText(v,'title abstract limits');
      check(require('../app/brief').valid(v.overview,ids),'Invalid summary or step order');
      check(Array.isArray(v.units)&&v.units.length===ids.length,'All units required');
      v.units.forEach((x,i)=>unit(x,ids[i]));
    });
  const review=run.request('source-review',
    'Audit the article including the overview and each statement against actual Lean premises, consumer arguments and finite results. Reject switching witnesses, missing qualifiers, sign mistakes, unsupported costs, and confusing local experiments with global bounds. Distinguish missing evidence from a genuine error. '+reviewPrompt+' Return a bare JSON array of exactly '+ids.length+' items, one per article.units entry, in this exact order: '+ids.join(', ')+'. Fold any introduction or overview issue into the corresponding unit. Do not emit separate rows for overview, abstract, title, limits, clauses, or references.',
    {'article.json':json(model),...fixed},a=>verify(a,ids),true);
  const initial=structuredClone(review),disputed=review.filter(x=>x.status!=='supported'||x.gap);
  let changes=[],recheck=[];
  if(disputed.length){
    const subset=disputed.map(x=>x.id),selected=list.filter(x=>subset.includes(x.id));
    const keys=[...new Set(selected.flatMap(x=>[x.anchor,x.consumer,...(x.refs||[])]))];
    const extras=[...new Set(keys.flatMap(k=>ctx.by.get(k).deps.filter(d=>!keys.includes(d)&&
      ['lemma','theorem','def','structure'].includes(ctx.by.get(d).kind))
      .sort((a,b)=>Number(ctx.anchor(k).code.includes(b.split('.').at(-1)))-Number(ctx.anchor(k).code.includes(a.split('.').at(-1)))).slice(0,3)))].slice(0,32);
    const wider={...fixed,'sources.json':json(packet(ctx,keys,16000)),'additional.json':json(packet(ctx,extras,2600)),
      'issues.json':json(disputed),'draft.json':json(model.units.filter(x=>subset.includes(x.id)))};
    changes=run.request('reconcile',
      'Resolve the supplied issues against the expanded excerpts and computed trials. Return only the disputed units in issues.json order as [{id,decision,unit}]. Explain what you fixed or why no change is justified in decision. Keep limitations explicit in the new prose. Do not grade your own fixes. '+shape,wider,v=>{
        check(Array.isArray(v)&&v.length===subset.length,'Revise disputed items');
        v.forEach((r,i)=>{check(r.id===subset[i],'Revision order');requireText(r,'decision');unit(r.unit,r.id)});
      });
    recheck=run.request('source-recheck',
      'Independently recheck only the revised units in issues.json order. Where the manuscript honestly gives only a statement or outline, assess that limited claim. Identify remaining gaps in application or evidence. '+reviewPrompt+' Exactly '+subset.length+' items in order: '+subset.join(', ')+'.',
      {...wider,'revisions.json':json(changes)},v=>verify(v,subset),true);
    changes.forEach((r,i)=>{const k=ids.indexOf(r.id);model.units[k]=r.unit;review[k]=recheck[i]});
  }
  const reader=run.request('reader-review',
    'Read only the article, with no source evidence. For each id summarize the next necessary inference or the cost being controlled and flag any undefined objects, missing premises or unjustified jump that would prevent reconstructing it. Treat supported as readable at the stated scope only. Do not grade the reader or write exercises. '+reviewPrompt+' Exactly '+ids.length+' records in this order: '+ids.join(', ')+'.',
    {'article.json':json(readText(model))},v=>verify(v,ids),true);
  const forks=model.units.flatMap((x,i)=>x.fork?[{id:'fork.'+x.id,claimId:x.id,kind:'reconstructed-motivation',attempt:x.temptation,
    partial:x.fork.partial,failure:x.failure,repair:x.repair,cost:x.fork.cost,revisit:x.fork.revisit,use:x.after,anchor:list[i].anchor,
    requires:clauses.filter(c=>c.claimId===x.id).map(c=>c.id),trials:list[i].trials||[]}]:[]);
  const history=ids.map((id,i)=>({id,lock,initial:initial[i],change:changes.find(r=>r.id===id)||null,final:review[i],reader:reader[i]}));
  return {model,review,list,supplement:{...ctx.structure,reader,forks,history}};
}
module.exports={reconstruct,paragraphs,unit,verify};

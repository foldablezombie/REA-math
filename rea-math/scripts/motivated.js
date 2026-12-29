'use strict';
const {check}=require('./arithmetic'),{json}=require('./writer'),{digest}=require('./lean');
const {unit,paragraphs,verify}=require('./hybrid-analysis');
const {requireText}=require('./discovery-stage');
const {widen,compact}=require('./excerpts');

const shape=`Each unit has {id,before,temptation,failure,repair,derivation,after,fork}. Order of visible prose is before, then (if a real choice) temptation, fork.partial, failure, then repair, derivation, then (if a choice) fork.cost and fork.revisit, then after. All text fields are strings, each <=4000 characters. fork is {partial,cost,revisit} for a real strategic decision. For a routine inference set fork:null, temptation:"", failure:"". No empty fields otherwise. Use separate paragraphs within derivation via \\n\\n when useful.`;
const guidance=`Write a connected mathematical paper for a mathematician new to this proof. Reconstruct a plausible discovery, never attribution or history. Treat the locked mathematical claims as constraints. Derive a nontrivial equivalence from each new error definition and explain its link to the transform or estimate where applicable. Do not rely on the overview for a missing prerequisite. Introduce shared notation once. Use the teaching order and agenda in plan.json, not raw code order. Before each surprising definition derive its properties from a downstream need, start with a simpler model, recover the formula (including normalizations, indices, exceptional cases), and show what it buys. At real forks work a rival through partial success and failure, use the obstruction in the correction, and return to its price. Derive parameter ranges backwards BEFORE selecting constants. Show what is merely sufficient. Test a conceptual simplification if justified. Incorporate only supported parts of the study, label illustrative trials and limitations, never silently replace the actual argument by an unverified shortcut.
State every key invoked theorem as a reusable implication with quantifiers and hypotheses, then show exactly how each is met and what remains. For hidden functions reconstruct defining sums, weighted counts before cancellation and special cases. For joint estimates identify the shared object, all compatibility conditions and both uses. When updating a structure name the changed fields and recheck affected inequalities separately. For scale comparisons unpack implicit instances and directions. Show exponent algebra, fixed constants, positivity before division, uniformity and slack using the supplied arithmetic checks. End with a concise rigorous assembly of the result and scope, distinguishing imported results from steps actually explained. Ensure the mathematical spine can be read without source panels. Avoid bare labels such as "the supplied estimate", Lean names, invented dialogue and editorial notes. Keep symbols consistent across units. Adapt length to need. For a substantial proof allow 250–500 words for delicate units, shorter simple links. Limitations belong in limits, essential explanations in the text. No exercises. `;
const brief=`Return {title,abstract,overview:{result,method,steps:[{id,title,detail}]},units,limits}. Give overview result <=320 characters, method <=480 characters. Use 1–4 overview steps in order with exact ids, title <=100 and detail <=300 characters. `;
function manuscript(model,ids){
  requireText(model,'title abstract limits');
  check(require('../app/brief').valid(model.overview,ids),'Check highlights length and order');
  check(model.units.length===ids.length,'One unit for every id');
  model.units.forEach((x,i)=>unit(x,ids[i]));
}
const hash=v=>digest(json(v));
function visible(model){
  return {title:model.title,abstract:model.abstract,units:model.units.map(u=>({id:u.id,paragraphs:paragraphs(u)})),limits:model.limits};
}
const problem=x=>x.status!=='supported'||!!x.gap;
const severity=x=>x.status==='conflict'?2:problem(x)?1:0;
const tags=['source','reader','motivation'];
const prompts={
 source:`Audit each article unit, overview and abstract against the exact mathematical statements, sources, library declarations and trials. Check quantifier order, typed witnesses and binder substitutions, weighted sums, monotonicity of updated fields, inequality directions, endpoint cases, hidden instance bounds, constants and proposed simplifications. Check the transcription of calculated exponents, not only their arithmetic. State the first unresolved premise or conflict. Scope is exposition, not kernel verification.`,
 reader:`You have only the article. Reconstruct each unit's decisive inference and state it briefly with its supporting paragraph number(s). Check definitions at use, ranges, what each invoked result assumes and gives, and whether the reader can reproduce the central computation. Accept clearly stated imported theorems as premises without reproving them. Flag any missing premise or object blocking reconstruction.`,
 motivation:`Read only the article. Assess whether a mathematician could anticipate the next idea from what has been developed. For each strategic choice identify which concrete failure or constraint led to the device, the useful part of an alternative, how a parameter could be chosen and the price. Flag unexplained jumps to magic choices, forced failures, circular motivation or an unmotivated definition. Do not demand a detour for a routine inference.`
};
function report(run,prefix,model,inputs,ids){
  const blind={'article.json':json(visible(model))};
  const tasks=tags.map(k=>{
    const data=k==='source'?{'article.json':json(model),...inputs}:blind;
    const prompt=prompts[k]+` Return an array of {id,status,note,gap} in exactly this order: `+ids.join(', ')+
      `. status is supported, uncertain or conflict. Use a concise concrete note under 65 words. For supported set gap:null. Otherwise give the blocked inference and minimum missing information in gap. No other rows.`;
    const counts=ids.map(id=>id+'='+JSON.parse(inputs['statements.json']).clauses.filter(c=>c.claimId===id).length).join(', ');
    const more=k==='source'?' Clause counts by id are '+counts+'. Also supply a support array on EACH row. For each clause of this id in statements.json order give the 1-based paragraph number containing the reasoning or 0 for missing. Count visible fields (before, if fork: temptation, partial, failure, then repair, derivation, if fork: cost, revisit, then after), each as ONE paragraph regardless of line breaks. Use one integer per clause. Do not count headings.':'';
    return [prefix+k+'-review',prompt+more,data,x=>{
      verify(x,ids);
      if(k==='source'){
        const {clauses}=JSON.parse(inputs['statements.json']);
        x.forEach((v,i)=>{
          const n=clauses.filter(c=>c.claimId===v.id).length,max=paragraphs(model.units[i]).length;
          check(Array.isArray(v.support)&&v.support.length===n&&v.support.every(j=>Number.isInteger(j)&&j>=0&&j<=max),v.id+' needs '+n+' support integers from 0 to '+max);
        });
      }
    }];
  });
  const results=run.batch(tasks);
  const reviewed=Object.fromEntries(tags.map((k,i)=>[k,results[i]]));
  reviewed.source=reviewed.source.map(v=>v.support.includes(0)&&!problem(v)?
    {...v,status:'uncertain',gap:'No textual support found for clause(s) '+v.support.flatMap((p,j)=>p?[]:[v.id+'.'+(j+1)]).join(', ')}:v);
  return reviewed;
}
function issuesOf(reviews){
  return tags.flatMap(kind=>reviews[kind].filter(problem).map(r=>({kind,id:r.id,status:r.status,blocked:r.gap||r.note})));
}
function choose(prior,candidate){
  // Never hide a new problem behind a net decrease in another section.
  let wins=0;
  for(const k of tags)for(let i=0;i<prior[k].length;i++){
    const delta=severity(prior[k][i])-severity(candidate[k][i]);
    if(delta<0)return {accept:false,reason:'Regression in '+k+' / '+prior[k][i].id};
    wins+=delta;
  }
  return {accept:wins>0,reason:wins?'Improved with no new review gaps':'No strict improvement'};
}
function trace(model,ordered,plan,review){
  return model.units.map((u,i)=>{
    const parts=paragraphs(u),names=u.fork?['before','temptation','partial','failure','repair','derivation','cost','revisit','after']:['before','repair','derivation','after'];
    const visible=parts.map((p,k)=>({id:u.id+'.'+names[k],hash:digest(p)}));
    const relevant=ordered.clauses.filter(c=>c.claimId===u.id);
    const uses=plan.units[i].symbols.map(s=>{
      const symbol=s.split('=')[0].trim();
      const at=parts.findIndex(x=>x.includes(symbol));
      return {declaration:s,firstLiteralUse:at<0?null:visible[at].id};
    });
    return {id:u.id,paragraphs:visible,symbols:uses,extra:plan.units[i].extra,
      claims:relevant.map((c,j)=>({clause:c.id,source:c.source,paragraph:visible[review[i].support[j]-1]?.id||null}))};
  });
}
function reconstruct(run,ctx,study,opts){
  const {list,ordered,plan,aux,inputs}=require('./explanation-plan').plan(run,ctx,study);
  const ids=plan.order,{lock,clauses}=ordered;
  const order=' Write all ids in this order: '+ids.join(', ')+'. ';
  const draft=run.request('reconstruction',guidance+brief+order+shape,inputs,m=>manuscript(m,ids));
  if(opts.until==='draft')return {model:draft,list};
  let model=draft,reviews=report(run,'',model,inputs,ids),initial=reviews;
  const decisions=[],changes=new Map(),extra=[];
  let rejection=null;
  run.store('rounds/0/result.json',json({article:hash(visible(model)),issues:issuesOf(reviews)}));
  for(let round=1;round<=2;round++){
    const issues=issuesOf(reviews);
    if(!issues.length)break;
    const prefix='rounds/'+round+'/',subset=ids.filter(id=>issues.some(r=>r.id===id));
    const selected=list.filter(x=>subset.includes(x.id));
    const more=widen(ctx,selected,issues,[...ordered.sources,...aux,...extra]);
    extra.push(...more);
    const enriched={...inputs,'additional.json':json(compact(extra))};
    run.store(prefix+'retrieval.json',json({issues,more,scope:subset}));
    const prompt=guidance+`Revise only the identified units IN PLACE. Return [{id,decision,unit}] in this order: `+subset.join(', ')+`. decision gives the mathematical fix or states the unresolved limitation. Address all issues for each id. Use the actual sources, never the review as authority. Keep the original claims, verified qualifications, meaningful alternatives, downstream notation and joints between paragraphs. Derive missing information at its first use. If a premise has no evidence explicitly mark the limit. No addenda. `+shape;
    const edits=run.request(prefix+'rewrite',prompt,{...enriched,'issues.json':json({issues,avoidRegressions:rejection}),'article.json':json(model)},v=>{
      check(Array.isArray(v)&&v.length===subset.length,'One correction for every requested id');
      v.forEach((x,i)=>{check(x.id===subset[i],'Correction order');requireText(x,'decision');unit(x.unit,x.id)});
    });
    const candidate={...model,units:model.units.map(u=>edits.find(e=>e.id===u.id)?.unit||u)};
    const before=hash(visible(model)),after=hash(visible(candidate));
    const proposed=before===after?reviews:report(run,prefix,candidate,enriched,ids);
    const decision={round,before,after,remaining:issuesOf(proposed),...choose(reviews,proposed)};
    run.store(prefix+'result.json',json(decision));decisions.push(decision);
    if(!decision.accept){
      // On a regression the rejected draft is never promoted. Allow the last
      // attempt to address the original gaps without the identified regression.
      if(before===after||!decision.reason.startsWith('Regression'))break;
      rejection=decision.remaining;continue;
    }
    for(const e of edits)changes.set(e.id,e);
    model=candidate;reviews=proposed;
  }
  const article=visible(model);
  const holdout=run.request('final-reading',`Independently read this final text as a mathematician, without source evidence, notes or previous judgments. For each unit reconstruct the key inference or derivation and its motivation. Cite the supporting paragraph numbers in note. Flag actual missing steps, counterexamples, unsupported parameter choices or inconsistent scopes. Accept explicitly identified input theorems on their stated terms. Return [{id,status,note,gap}] ordered as `+ids.join(', ')+`. Use supported with gap:null, uncertain or conflict with a precise gap. Limit 70 words per id.`,{'article.json':json(article)},x=>verify(x,ids),true);
  const {source:review,reader,motivation}=reviews;
  const history=ids.map((id,i)=>({id,lock,initial:initial.source[i],initialReader:initial.reader[i],initialMotivation:initial.motivation[i],
    change:changes.get(id)||null,final:review[i],reader:reader[i],motivation:motivation[i],holdout:holdout[i]}));
  const forks=model.units.flatMap((x,i)=>x.fork?[{id:'fork.'+x.id,claimId:x.id,kind:'reconstructed-motivation',attempt:x.temptation,
    partial:x.fork.partial,failure:x.failure,repair:x.repair,cost:x.fork.cost,revisit:x.fork.revisit,use:x.after,anchor:list[i].anchor,
    requires:clauses.filter(c=>c.claimId===x.id).map(c=>c.id),trials:list[i].trials||[]}]:[]);
  const rounds={decisions,initial:issuesOf(initial),final:issuesOf(reviews),article:hash(article),holdout:holdout.filter(problem)};
  const links=trace(model,ordered,plan,review);
  return {model,review,list,supplement:{...ordered,reader,motivation,holdout,forks,history,plan,rounds,links}};
}
module.exports={reconstruct,visible,choose,trace,issuesOf,prompts};

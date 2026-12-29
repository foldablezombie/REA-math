'use strict';
const {check}=require('./arithmetic'),{json}=require('./writer'),{digest}=require('./lean');
const {requireText}=require('./discovery-stage'),{growth,witnesses}=require('./reason-checks');
const {collect,compact}=require('./excerpts');
function plan(run,ctx,study){
  const {spine,clauses,sources,lock,scopeInfo}=ctx.structure,aux=collect(run,ctx,ctx.structure);
  const original=JSON.parse(ctx.get('design.json'));
  const items=[{...original.opening,id:'entry'},...original.units],ids=items.map(x=>x.id);
  const names=new Set([...sources,...aux].map(x=>x.name));
  const inputs={'statements.json':json({lock,spine,clauses}),'sources.json':json(compact(sources)),
    'library.json':json(compact(aux)),'study.json':json(study),'results.json':ctx.get('results.json'),
    'observations.json':ctx.get('observations.json')};
  const prompt=require('./prompts/research').explanationPlan(ids);
  const v=run.request('explanation-plan',prompt,inputs,v=>{
    requireText(v,'reason');
    const order=v.units.map(x=>x.id);
    check(order[0]===ids[0]&&order.at(-1)===ids.at(-1)&&order.length===ids.length&&ids.every(id=>order.includes(id)),'Use the same ids once with first and last fixed');
    for(const u of v.units){
      requireText(u,'title need derive bridge');
      check(Array.isArray(u.symbols)&&u.symbols.every(s=>typeof s==='string'&&s.trim()),'List symbols');
      check(Array.isArray(u.extra),'Supply extra names as an array');
      for(const s of u.extra)check(names.has(s),'Unknown extra source '+s);
      if(u.alternative!==null)requireText(u.alternative,'attempt partial breaks salvage price');
      for(const k of ['simplify','inverse'])if(u[k]!==null)requireText(u,k);
    }
    check(Array.isArray(v.objects),'Provide objects');
    witnesses(v.objects,names);
    if(v.growth!==null){
      growth(v.growth);
      for(const t of v.growth.terms)for(const f of t.factors)check(names.has(f.source),'Unknown factor source '+f.source);
    }
  });
  const find=(a,id)=>a.find(y=>y.id===id);
  const list=v.units.map(u=>({...find(items,u.id),title:u.title,refs:find(scopeInfo.units,u.id).refs}));
  const checks={growth:v.growth&&growth(v.growth),inverse:study.lesson.affine,shared:v.objects.map(o=>o.id),
    scope:'Exact arithmetic on transcribed factors and consistency of witness identifiers. Verify actual mathematical premises against the sources.'};
  const ordered={...ctx.structure,spine:list.map(x=>find(spine,x.id))};
  const result={sourceLock:lock,designOrder:ids,order:list.map(x=>x.id),...v,checks};
  run.store('plan-lock.json',json({hash:digest(json(result)),...result}));
  return {list,ordered,plan:result,aux,inputs:{...inputs,'plan.json':json(result)}};
}
module.exports={plan};

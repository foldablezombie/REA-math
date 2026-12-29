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
  const prompt=`Construct a teaching plan from a proof with locked mathematical claims, not locked exposition order. Return {reason,units,objects,growth}. No Markdown.
units is a permutation of the exact ids `+ids.join(', ')+`, entry first and the last id last. Arrange the middle by what a reader could discover, e.g. introduce a demand, pursue a simpler rival, derive a repair and return to discharge the demand. You may keep the order if justified. Give a specific comparison of orders in reason. Use each id once.
Each unit is {id,title,need,derive,bridge,symbols,extra,alternative,inverse,simplify}. Use a descriptive title. need explains the obstacle before revealing the device. derive states properties forcing or suggesting each surprising definition and derives it backwards from its use. bridge supplies a missing equation, exact hypothesis substitution or quantified interface and its downstream use. symbols is an array of strings "symbol = meaning" for new scoped terms. extra is a small array of exact source names in sources.json or library.json supplying definitions and conditions beyond the frozen citations. Look for projections, anonymous bounds, imports and joint assumptions. Anonymous spans are by location only. Read the actual files. Keep each field compact.
alternative is null for routine steps, otherwise {attempt,partial,breaks,salvage,price}. Pursue a genuine alternative through concrete equations until it fails, use its partial success in the next construction, and explain cost. Include distinct forks for long proofs. inverse is null or a string deriving an admissible parameter range from all constraints BEFORE choosing a value. Distinguish sufficient from optimal. simplify is null or a string testing a conceptual reduction, weaker premise or shorter argument and its limits against the actual claims. Use study.json and its independent critique as leads only. Do not invent history. Include a simplification test for a substantive proof.
objects is an array of {id,scope,actual,uses:[{source,binder,actual}]} for a common witness needed in multiple applications. Give each shared object a unique id, at least two uses naming exact sources, and repeat the SAME short actual string at every use. Use [] if none.
growth is null if no suitable power comparison. If a final asymptotic power bound in a small positive fixed parameter occurs, unpack implicit instances, budgets, upper/lower bounds and all summands, and check this comparison first. Return {variable,fixed,positive,maximum,target,terms:[{label,factors:[{label,source,bound,power,exponent}]}]}. variable names the small parameter, fixed gives uniformity and constants, positive states sign conditions on factors. With x tending to infinity and parameter in (0,maximum), target and each exponent are [constant,coefficient] for the affine exponent of x. Each term bounds a product, input exponent BEFORE raising to signed integer power. bound is "upper" for numerators, "lower" for negative powers, or "equal". source is an exact name. Use only integers or exact signed rational strings like "-1/2". If inapplicable return null.`;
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

'use strict';
const {json}=require('./writer');
const {check}=require('./arithmetic');
const {requireText}=require('./discovery-stage');
const {solve,contrast}=require('./discovery-math');
const norm=s=>s.replace(/\s+/g,' ').trim();
function windowOf(ctx,name,size){
  const {code,file,start,end}=ctx.anchor(name);
  const body=code.split('\n').map(s=>s.trimEnd()).join('\n').replace(/\n{3,}/g,'\n\n');
  return {name,file,start,end,code:body.slice(0,size),clipped:body.length>size};
}
function quote(source,q){
  check(typeof q==='string'&&norm(q).length>=6&&q.length<=280&&norm(source.code).includes(norm(q)),'Use a literal quote from '+source.name);
}
function design(run,ctx,prior){
  const plan=JSON.parse(ctx.get('design.json'));
  const units=[plan.opening,...plan.units];
  const seeds=[...new Set(units.flatMap(u=>[u.anchor,u.consumer,...(u.refs||[])]))].slice(0,110);
  const windows=seeds.map(s=>windowOf(ctx,s,3000));
  const forks=ctx.trials.spec.map(h=>contrast(h,ctx.g));
  run.store('witnesses.json',json(forks));
  const choices=forks.flatMap(h=>h.pairs.map((p,i)=>({key:h.id+'/'+i,question:h.question,bridge:h.bridge,...p})));
  const material={'sources.json':json(windows),'forks.json':json(choices),'prior.json':json(prior),'design.json':json(plan)};
  if(ctx.structure)Object.assign(material,{'frozen.json':json(ctx.structure.spine),'clauses.json':json(ctx.structure.clauses)});
  const example='Quantitative example only if relevant: 2u + e < 3 would give a=2,b=-3,c=1,op="<".';
  const prompt=`Reconstruct a discovery path from the provided Lean excerpts. Return one JSON object with these fields.
{title,need,comparison,problem,derivation,root,rootQuote,caseStudy:{pair,attempt,step1,step2,salvage,breaks,oldDefinition,newDefinition,repair,price,use,anchor,quote},inverse,simplify:{anchor,quote,old,proposal,proof,scope,obligation}}.
Plain short strings. Explain why one would leave the pre-proof strategy for the actual route. State explicitly if the favored route was absent from the proof. Develop the failed approach as far as possible, with actual equations. The failure should lead to a changed definition and a downstream use. Prefer a fork with a shared success, a decisive witness, and no regression. pair must be an exact key from forks.json or null only when empty. Use its input numbers and its failed test, give a quantitative repair. Do not generalize finite comparisons. Link the new definition to an anchor and state its price. If no numerical fork give an honest qualitative stress test. For simplify propose a mathematically shorter proof, weaker hypothesis or more general parameter with a derivation and a remaining proof obligation. Label unverified steps. For root choose the name of a deep lemma with further dependencies on the critical path. All anchors and root must be exact names from sources.json. Each quote (including rootQuote) must be literal Lean from that source (8–120 chars).
inverse is {anchor,unknown,scope,derivation,rows:[{a,b,c,op,why}],probes}. Derive a genuine unknown parameter u by working backwards from the mathematical goal. Prefer the exponent of a growth factor, derive the needed scale before fixing it. Show exactly which costs were assumed fixed. Use an explicit local model when appropriate. Each row means a*u+b+c*e op 0 for ALL sufficiently small positive e, u fixed, op one of < <= > >= ==. Coefficients and probes are integer or rational strings only (e.g. "3/4"). Return a nonempty proper interval. Include at least two probes and, if meaningful, another real constraint dominated by a stronger one. ${example} Do not copy a numerical example unrelated to these sources. If no honest scalar model is available use {skip:"reason"}. Report the mathematical mechanism and its scope directly. Do not address the reader, pose exercises, or use questions. Limit to 1100 words.`;
  const v=run.request('discovery-case',ctx.structure?prompt+' Use the frozen statements as the precise limits of the argument. Check the direct downstream use of a proposed parameter change and separate local validity from global feasibility. Distinguish the research preference from a finite model or a later choice even if IDs match. Choose a root on the actual target path.':prompt,material,x=>{
    requireText(x,'title need comparison problem derivation root rootQuote');
    requireText(x.caseStudy,'attempt step1 step2 salvage breaks oldDefinition newDefinition repair price use anchor quote');
    requireText(x.simplify,'anchor quote old proposal proof scope obligation');
    const ids=choices.map(c=>c.key);
    check(ids.length?ids.includes(x.caseStudy.pair):x.caseStudy.pair===null,'Invalid witness key');
    const locate=k=>{const s=windows.find(v=>v.name===k);check(s,'Missing declaration '+k);return s};
    quote(locate(x.root),x.rootQuote);
    if(ctx.proof)check(Object.hasOwn(ctx.g.routes,x.root),'Root outside projected path');
    for(const a of [x.caseStudy,x.simplify])quote(locate(a.anchor),a.quote);
    check(x.caseStudy.oldDefinition!==x.caseStudy.newDefinition&&x.simplify.old!==x.simplify.proposal,'Provide a distinct repair');
    check(x.inverse&&typeof x.inverse==='object'&&!Array.isArray(x.inverse),'Expected inverse as an object with constraints or {skip:"reason"}');
    if(!x.inverse.skip){
      locate(x.inverse.anchor);
      check(Array.isArray(x.inverse.probes)&&x.inverse.probes.length>=2&&x.inverse.probes.length<=12,'Need probes');
    }
    solve(x.inverse);
  });
  const record={...v,affine:solve(v.inverse),contrast:choices.find(c=>c.key===v.caseStudy.pair)||null,
    references:[...new Set([v.root,v.caseStudy.anchor,v.simplify.anchor,v.inverse.anchor].filter(Boolean))].map(n=>{
      const {file,start,end}=ctx.anchor(n);
      return {name:n,file,start,end,route:ctx.g.routes[n]||null};
    })};
  run.store('lesson.json',json(record));
  return record;
}
module.exports={design,windowOf,quote};

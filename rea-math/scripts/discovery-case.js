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
  const v=run.request('discovery-case',require('./prompts/research').caseStudy(!!ctx.structure),material,x=>{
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

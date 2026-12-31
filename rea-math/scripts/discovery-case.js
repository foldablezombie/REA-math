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
// A counterexample and a change of definition are independent. Preserve
// the full, mandatory case for older releases, including its witness rule.
function validateCase(x, ids, locate, adaptive) {
  const m = x.caseStudy, simple = x.simplify;
  if (!adaptive || m !== null) {
    requireText(m, 'anchor quote');
    quote(locate(m.anchor), m.quote);
    const failure = ['attempt', 'step1', 'step2', 'salvage', 'breaks'];
    const change = ['oldDefinition', 'newDefinition', 'repair', 'price', 'use'];
    const worked = !adaptive || failure.some(k => Object.hasOwn(m,k));
    const changed = !adaptive || change.some(k => Object.hasOwn(m,k));
    check(worked || changed, 'Use null for an inapplicable case study');
    if (worked) requireText(m, failure.join(' '));
    if (changed) {
      requireText(m, change.join(' '));
      check(adaptive ? norm(m.oldDefinition) !== norm(m.newDefinition)
        : m.oldDefinition !== m.newDefinition, 'Provide a distinct repair');
    }
    check(adaptive ? m.pair === null || (worked && ids.includes(m.pair))
      : ids.length ? ids.includes(m.pair) : m.pair === null, 'Invalid witness key');
  }
  if (!adaptive || simple !== null) {
    requireText(simple,'anchor quote old proposal proof scope obligation');
    quote(locate(simple.anchor), simple.quote);
    check(simple.old !== simple.proposal, 'Provide a distinct simplification');
  }
}

function design(run,ctx,prior){
  const plan=JSON.parse(ctx.get('design.json'));
  const units=[plan.opening,...plan.units];
  const seeds=[...new Set(units.flatMap(u=>[u.anchor,u.consumer,...(u.refs||[])]))].slice(0,110);
  const forecast=require('./release').freshForecast(ctx.meta);
  const split=require('./release').splitForecast(ctx.meta);
  const compare=require('./release').compareChoices(ctx.meta);
  const windows=forecast?ctx.structure.sources:seeds.map(s=>windowOf(ctx,s,3000));
  const forks=ctx.trials.spec.map(h=>contrast(h,ctx.g,compare));
  run.store('witnesses.json',json(forks));
  const choices=forks.flatMap(h=>h.pairs.map((p,i)=>({key:h.id+'/'+i,question:h.question,bridge:h.bridge,...p})));
  const material={'sources.json':json(windows),'forks.json':json(choices),'prior.json':json(prior),'design.json':json(plan)};
  if(ctx.structure)Object.assign(material,{'frozen.json':json(ctx.structure.spine),'clauses.json':json(ctx.structure.clauses)});
  const adaptive=require('./release').adaptive(ctx.meta.release);
  if(forecast)material['problem.txt']=ctx.get('problem.txt');
  if(compare && forks.length)material['tests.json']=json(forks.map(h=>({
    id:h.id,candidates:h.candidates.map(c=>c.label),tests:h.tests.map(t=>t.label)
  })));
  const prompt=require('./prompts/research').caseStudy(!!ctx.structure,adaptive)
    +(forecast?require('./prompts/forecast').studyFor(ctx.meta.declarationSyntax,split):'')
    +(ctx.meta.reviewPolicy?require('./prompts/joint').choices+require('./prompts/joint').origin:'')
    +(compare?require('./prompts/variation').study:'');
  const complete=ctx.meta.declarationSyntax ? w=>windowOf(ctx,w.name,Infinity).code : null;
  let turn,variation;
  const v=run.request('discovery-case',prompt,material,x=>{
    if(forecast)turn=require('./discovery-path').bind(x.turn,prior,ctx.structure,windows,complete,split);
    if(compare)variation=require('./variation').analyze(x.variation,turn,ctx.trials.spec,ctx.g,
      x.variation?.removal?.scope==='hypothesis'?JSON.parse(ctx.get('question-context.json')):null);
    requireText(x,'title need problem derivation root rootQuote');
    if(!adaptive||x.comparison!=null)requireText(x,'comparison');
    const locate=k=>{const s=windows.find(v=>v.name===k);check(s,'Missing declaration '+k);return s};
    quote(locate(x.root),x.rootQuote);
    if(ctx.proof)check(Object.hasOwn(ctx.g.routes,x.root),'Root outside projected path');
    validateCase(x,choices.map(c=>c.key),locate,adaptive);
    check(x.inverse&&typeof x.inverse==='object'&&!Array.isArray(x.inverse),'Expected inverse as an object with constraints or {skip:"reason"}');
    if(!x.inverse.skip){
      locate(x.inverse.anchor);
      check(Array.isArray(x.inverse.probes)&&x.inverse.probes.length>=2&&x.inverse.probes.length<=12,'Need probes');
    }
    solve(x.inverse);
  });
  const cited=[v.root,v.caseStudy?.anchor,v.simplify?.anchor,v.inverse.anchor];
  if(turn){
    const claim=ctx.structure.spine.find(c=>c.id===turn.claimId);
    const condition=ctx.structure.clauses.find(c=>c.id===turn.clause);
    cited.push(turn.action?.name,condition.source,claim.anchor,claim.consumer);
  }
  const record={...v,...(forecast?{turn}:{}),...(compare?{variation}:{}),affine:solve(v.inverse),contrast:choices.find(c=>c.key===v.caseStudy?.pair)||null,
    references:[...new Set(cited.filter(Boolean))].map(n=>{
      const {file,start,end}=ctx.anchor(n);
      return {name:n,file,start,end,route:ctx.g.routes[n]||null};
    })};
  run.store('lesson.json',json(record));
  return record;
}
module.exports={design,windowOf,quote};

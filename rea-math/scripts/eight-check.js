'use strict';
const {check}=require('./arithmetic'),{json}=require('./writer'),{digest}=require('./lean');
const focus=require('./eight-focus'),{probe}=require('./trials');
const {observation}=require('./observations');
const {esc}=require('./publish');
function discriminate(spec,g){
  const records=[];
  for(const h of spec){
    const samples=[];probe(h,g,samples);
    for(let i=0;i<h.candidates.length;i++)for(let j=i+1;j<h.candidates.length;j++){
      const comparisons=samples.filter(s=>s.rows[i]&&s.rows[j]);
      const pass=r=>r.every(v=>v[2]);
      const count=comparisons.filter(({rows:r})=>pass(r[i])!==pass(r[j])).length;
      if(count)continue;
      const witnesses=[];
      for(const [k,t] of h.tests.entries()){
        const s=comparisons.find(({rows:r})=>r[i][k][2]!==r[j][k][2]);
        if(s)witnesses.push({condition:t.label,op:t.op,point:s.point,values:[s.rows[i][k],s.rows[j][k]]});
      }
      records.push({id:h.id,choices:[h.candidates[i].label,h.candidates[j].label],witnesses,status:witnesses.length?'DISTINCT_FAILURES':'UNRESOLVED'});
    }
  }
  return records;
}
function make(api,draft,o){
  const {prior:s,observations,put,get}=api;
  const t=api.meta.lang?require('./locales').dict(api.meta.lang):null;
  const a=o.choices.find(v=>v.id===o.selected);
  const body=[o.criterion,...o.choices.map(v=>v.label+' · '+[v.mechanism,v.comparison,v.obstacle].join(' ')),o.decision,o.limit,o.bridge].join('\n\n');
  const variant=s.routes.find(v=>v.id!==s.preferred)||s.routes[0];
  const intro={prompt:s.problem+' '+o.question,hint1:s.criterion,hint2:o.criterion,answer:body,
    transfer:(t?t.exerciseIntro:'다음 사전 후보의 한계를 찾고, 이 모형의 실패를 원래 문제 전체로 일반화할 수 있는지 설명하라.')+' '+variant.construction,
    solution:variant.obstacle+' '+s.uncertainty};
  if(api.intro)Object.assign(intro,api.intro);
  const entries=[{unit:'entry',key:o.decision,exercise:intro},...draft.units.map(({m,u})=>({unit:m.id,key:m.key,exercise:u.exercise}))];
  const first={before:s.reduction,temptation:o.choices.find(v=>v.id!==o.selected).mechanism,failure:o.choices.find(v=>v.id!==o.selected).obstacle,
    repair:a.mechanism,after:o.bridge,anchor:o.anchor,consumer:o.consumer,quote:o.quote,refs:[],risk:'representation',controls:[],trials:[],use:o.decision,demand:o.criterion};
  const pivots=[first,...draft.units.map(({m,u,controls})=>({...u.pivot,anchor:m.anchor,consumer:m.consumer,quote:m.quote,refs:m.refs,
    risk:m.risk,trials:m.trials,controls,use:u.use,demand:m.demand,given:u.given,claim:u.claim,derivation:u.derivation}))];
  const rows=entries.map((r,i)=>({...r,id:'q'+String(i+1).padStart(2,'0'),
    memoryKey:digest(json([api.meta.graph,pivots[i],r,i?draft.units[i-1].md:[o,s]]))}));
  const pre=['## '+(t?.firstTest||'첫 선택을 위한 실험'),s.problem,s.reduction,s.criterion,s.observable,s.reject,
    ...s.routes.map(v=>v.label+' · '+v.construction+' '+v.obstacle),
    ...(s.experiment.skip?[s.experiment.skip]:[observation({h:s.experiment,t:observations.trials[0]},esc,t).md]),
    s.reason,s.rival,s.falsifier,s.uncertainty,'## '+(t?.afterProof||'증명에서 다시 찾은 출발점'),o.prior,o.question,body].join('\n\n');
  // Include any short overview in the material passed to the source reviewer.
  const summary=draft.overview;
  const introduction=summary?[summary.result,summary.method,...summary.steps.map(s=>s.title+' — '+s.detail)]:[];
  const reading=[draft.title,draft.abstract,...introduction,pre,...draft.units.map(t=>t.md)].join('\n\n')+'\n';
  put('reading.md',reading);
  put('teaching.json',json(rows));put('pivots.json',json(pivots));
  put('questions.json',json(rows.map(({id,exercise:x})=>({id,prompt:x.prompt}))));
  // Rebuild from the article alone. Keep worked exercises, keys, hints,
  // replies, pivot answers and the first-stage rival out of the lesson.
  const lesson=[draft.title,draft.abstract,s.problem,o.question,body,...draft.units.map(x=>x.md)].join('\n\n');
  put('lesson.md',lesson);
  const challenges=rows.map(({id,exercise:x},i)=>({id,before:pivots[i].before,need:pivots[i].demand,
    ...(api.meta.layout>=3?{exercise:rows[i].exercise.prompt}:{}),task:t?.bridgeTask||'이 전환에 필요한 추가 장치를 복원하고 간단한 대안의 한계를 설명하라.',transfer:x.transfer}));
  put('challenges.json',json(challenges));
  put('manuscript.json',json(Object.fromEntries(['input.json','prior-lock.json','observations.json','hypotheses.json','results.json',
    'contrasts.json','design.json','exposition.json','reading.md','pivots.json','teaching.json','lesson.md','questions.json','challenges.json'].map(f=>[f,digest(get(f))]))));
  return {rows,pivots,pre};
}
function verify(api,ctx,draft,o,contrasts){
  const {opts,put,src,stage,required,get}=api;
  const {rows,pivots,pre}=make(api,draft,o);
  if(opts.until==='seal')return {sealed:rows.length};
  function validator(fields,more=()=>{}){
    return list=>{
      check(Array.isArray(list)&&list.length===rows.length,'판정 개수 불일치');
      list.forEach((r,i)=>{check(r.id===rows[i].id,'문항 순서 '+rows[i].id);required(r,fields);more(r)});
    };
  }
  const verdict=stage('source',[...src,'reading.md','pivots.json','teaching.json','results.json'],validator('source note',v=>{
    check(['supported','uncertain','conflict'].includes(v.source),'근거 판정 확인');
    if(v.gap!==null)required(v,'gap');
  }));
  if(opts.until==='source')return {source:verdict.map(r=>r.source)};
  const memory=require('./eight-memory').snapshot(api,rows);
  const rank=focus.priorities(ctx,rows,pivots,verdict,memory,contrasts);
  put('priorities.json',json(rank));put('clues.json',json(focus.clues(rows)));
  const fields=focus.fields(ctx);put('fields.json',json(fields));
  const extra=[...discriminate(api.prior.experiment.skip?[]:[api.prior.experiment],{nodes:[{name:'problem'}]}),...discriminate(ctx.trials.spec,ctx.g)];
  put('separation.json',json(extra));
  const tasks=focus.focus(ctx,rows,pivots,rank,verdict,memory);
  put('focus.json',json(tasks));
  const zoom=stage('zoom',['focus.json'],v=>focus.verifyFocus(v,tasks,required));
  const again=rank.filter(r=>zoom.some(x=>x.id===r.id&&x.status!=='supported'));
  let expanded=[];
  if(again.length){
    const windows=focus.focus(ctx,rows,pivots,again,verdict,memory,true);
    put('edition-focus.json',json(windows));
    expanded=stage('zoom',['edition-focus.json'],v=>focus.verifyFocus(v,windows,required),true);
  }
  if(opts.until==='zoom')return {focused:zoom.length,expanded:expanded.length};
  const reader=stage('reader',['questions.json'],validator('answer'));
  if(opts.until==='reader')return {first:reader.length};
  const rebuild=stage('rebuild',['lesson.md','challenges.json'],validator('answer transfer'));
  if(opts.until==='rebuild')return {rebuilt:rebuild.length};
  const grade=stage('grade',['teaching.json','reader.json','rebuild.json'],validator('first rebuilt transfer note',v=>{
    check([v.first,v.rebuilt,v.transfer].every(x=>['yes','partial','no'].includes(x)),'복원 판정 입력 확인');
  }));
  if(opts.until==='grade'&&!api.original)return {rated:grade.length};
  if(!api.original&&api.has('edits.json')){
    const revision=require('./eight-edition')(api,ctx,{o,rows,pivots,verdict,zoom,expanded,grade});
    return verify(revision.api,ctx,revision.draft,revision.o,contrasts);
  }
  if(opts.until==='revision')return {revised:!!api.original,rated:grade.length};
  return require('./eight-publish')({api,ctx,draft,o,contrasts,rows,pivots,pre,verdict,memory,rank,fields,extra,zoom,expanded,reader,rebuild,grade});
}
module.exports=Object.assign(verify,{make,discriminate});

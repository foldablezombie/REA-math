'use strict';
const six=require('./six'),lab=require('./seven-lab');
const {check}=require('./arithmetic');
const {json}=require('./writer');
const {htmlBody}=require('./publish');
function design(ctx,d,api){
  const o=d.opening;
  api.required(o,'question criterion selected decision limit bridge prior anchor consumer quote lab');
  api.choices(o.choices,o.selected,'mechanism comparison');
  check(new Set(o.choices.map(v=>v.mechanism.trim())).size===o.choices.length,'구성이 서로 같음');
  check(o.question!==o.decision,'문제에 결론을 넣지 마세요.');
  check(ctx.routes[o.anchor]?.includes(o.consumer)||(o.anchor===ctx.g.target&&o.consumer===o.anchor),'출발점의 사용처 불일치 '+o.anchor+' → '+o.consumer);
  const norm=s=>s.replace(/\s+/g,' ').trim();
  check(norm(o.quote).length>=5&&norm(ctx.anchor(o.anchor).code).includes(norm(o.quote)),'출발점 인용 불일치 '+o.quote);
  lab.compute(o.lab,ctx.trials);
  six.mapUnits(ctx,d.units);
  check(d.units.every(m=>m.id!=='entry'),'entry는 출발점 전용');
}
function compose(ctx,doc,api){
  const draft=six.compose(ctx,doc);
  for(const {u} of draft.units){
    const drill=u.exercise;
    api.required(drill,'prompt hint1 hint2 answer transfer solution');
    const fields=['prompt','hint1','hint2','answer','transfer','solution'].map(k=>drill[k].trim());
    check(new Set(fields).size===fields.length,u.id+' 중복된 과제');
    for(const f of fields)htmlBody(f);
    check(![drill.prompt,drill.hint1,drill.hint2].some(x=>x.includes(drill.answer))&&!drill.transfer.includes(drill.solution),u.id+' 해답 노출');
  }
  return draft;
}
function run(api){
  const {dir,g,put,get,opts,src,stage,trials,required,scout}=api;
  const ctx=six.context(dir,trials);
  put('routes.json',json(ctx.routes));
  put('tools.json',json(lab.catalog()));
  const inputs=[...src,'problem.txt','scout.json','hypotheses.json','results.json'];
  const d=stage('design',[...inputs,'routes.json','tools.json'],v=>design(ctx,v,api));
  const {opening:o,units}=d;
  const experiment=lab.compute(o.lab,trials);
  put('mapping.json',json(units));put('opening.json',json(o));put('lab.json',json(experiment));
  if(opts.until==='design')return {mapped:units.length,lab:o.lab};
  const article=stage('exposition',[...inputs,'mapping.json','opening.json','lab.json'],v=>compose(ctx,v,api));
  const draft=compose(ctx,article,api);
  if(opts.until==='exposition')return {units:draft.units.length};
  return require('./seven-review')(api,ctx,draft,o,experiment);
}
module.exports=run;
module.exports.design=design;
module.exports.compose=compose;

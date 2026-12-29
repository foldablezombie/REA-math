'use strict';
const six=require('./six'),seven=require('./seven');
const {json}=require('./writer');
const {check}=require('./arithmetic');
const {probe}=require('./trials');
const {htmlBody}=require('./publish');
const risks=['scope','sign','quantifier','limit','representation','definition','direct'];
function separate(spec,g){
  return spec.map(h=>{
    const samples=[];
    probe(h,g,samples);
    const pairs=[];
    for(let i=0;i<h.candidates.length;i++)for(let j=i+1;j<h.candidates.length;j++){
      let best=null,count=0,undefinedPairs=0;
      for(const {point,rows} of samples){
        if(!rows[i]||!rows[j]){undefinedPairs++;continue}
        const stronger=[i,j].find(k=>rows[k].every(x=>x[2]));
        if(stronger===undefined)continue;
        const weaker=stronger===i?j:i;
        const test=rows[weaker].findIndex(x=>!x[2]);
        if(test<0)continue;
        count++;
        const shared=rows[weaker].filter(x=>x[2]).length;
        if(!best||shared>best.shared)best={point,shared,pass:h.candidates[stronger].label,fail:h.candidates[weaker].label,
          condition:h.tests[test].label,op:h.tests[test].op,positive:rows[stronger][test].slice(0,2),negative:rows[weaker][test].slice(0,2)};
      }
      pairs.push({candidates:[h.candidates[i].label,h.candidates[j].label],count,undefinedPairs,best});
    }
    return {id:h.id,points:samples.length,pairs};
  });
}
function design(ctx,d,api){
  check(d.opening.lab===(ctx.trials.spec.length?'grid':'none'),'일반 실험 또는 실험 없음만 사용');
  seven.design(ctx,d,api);
  for(const u of d.units){
    api.required(u,'demand risk');
    check(risks.includes(u.risk),'risk 분류 확인 '+u.id);
  }
}
function compose(ctx,doc,api){
  const draft=seven.compose(ctx,doc,api);
  if(api.meta.layout>=5&&doc.overview!=null){
    check(require('../app/brief').valid(doc.overview,['entry',...doc.units.map(u=>u.id)]),'Invalid overview or step order');
    draft.overview=doc.overview;
  }
  for(const {u} of draft.units){
    api.required(u.pivot,'before temptation failure repair after');
    const values=['before','temptation','failure','repair','after'].map(k=>u.pivot[k].trim());
    check(new Set(values).size===5,u.id+' 전환 근거 중복');
    values.forEach(htmlBody);
  }
  return draft;
}
function run(api){
  const {dir,g,opts,src,put,stage,trials,prior}=api;
  const ctx=six.context(dir,trials);
  const contrasts={prior:separate(prior.experiment.skip?[]:[prior.experiment],{nodes:[{name:'problem'}]}),proof:separate(trials.spec,g)};
  put('contrasts.json',json(contrasts));put('routes.json',json(ctx.routes));
  const core=[...src,'prior-lock.json','hypotheses.json','results.json','contrasts.json'];
  if(api.meta.proofMap&&api.meta.reuse&&!api.meta.plan)core.push('proof-map.json');
  const d=stage('design',[...core,'routes.json'],v=>design(ctx,v,api));
  put('mapping.json',json(d.units));put('opening.json',json(d.opening));
  if(opts.until==='design')return {mapped:d.units.length};
  const article=stage('exposition',[...core,'mapping.json','opening.json'],v=>compose(ctx,v,api));
  const draft=compose(ctx,article,api);
  if(opts.until==='exposition')return {units:draft.units.length};
  return require('./eight-check')(api,ctx,draft,d.opening,contrasts);
}
module.exports=Object.assign(run,{design,compose,separate,risks});

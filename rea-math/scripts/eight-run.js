'use strict';
const fs=require('node:fs'),path=require('node:path');
const {input,save,read,json,invoke}=require('./writer');
const {digest}=require('./lean');
const {check}=require('./arithmetic');
const {compute,experiments}=require('./trials');
const six=require('./six');
const required=(v,keys)=>{for(const k of keys.split(' '))check(typeof v?.[k]==='string'&&v[k].trim().length>0,k+' 누락')};
function choices(list,selected,keys,optional=false){
  check(Array.isArray(list)&&list.length>=2&&list.length<=5,'경쟁하는 출발점 2–5개 필요');
  const ids=new Set(),labels=new Set();
  for(const v of list){
    required(v,'id label obstacle '+keys);
    check(/^[A-Za-z][A-Za-z0-9_-]{0,40}$/.test(v.id)&&!ids.has(v.id)&&!labels.has(v.label.trim()),'후보 식별자 또는 이름 중복');
    ids.add(v.id);labels.add(v.label.trim());
  }
  check(ids.has(selected)||(optional&&selected===null),'선택한 후보 확인');
}
function run(dir,opts={}){
  const {graph:g,meta}=input(dir);
  check(meta.version===8,'8.0 입력 필요');
  const file=k=>path.join(dir,k), get=k=>read(file(k)), has=k=>fs.existsSync(file(k));
  const verify=!!opts.audit||!!opts.publish, records={},hashes={};
  const put=(k,s)=>{
    if(opts.audit||has(k))check(get(k)===s,'기록 대조 실패 '+k);
    else save(file(k),s);
    hashes[k]=digest(s);
  };
  function stage(name,names,validate,ed=false,prefix=""){
    const role=name;
    if(ed)name='edition-'+name;
    name=prefix+name;
    const out=name+'.json',receipt=name+'-run.json',p=role+'-prompt.txt',prompt=get(p);
    const data=Object.fromEntries(names.map(k=>[k.replace(/^revision-/,'').replace(/^edition-/, ''),get(k)]));
    const inputs={prompt:digest(prompt),files:Object.fromEntries(names.map(k=>[k,digest(get(k))]))};
    const existing=has(out);
    if(!existing){
      check(!verify&&!has(receipt),'단계 입력이 없습니다. '+out);
      let feedback='';
      for(let i=1;i<=3;i++){
        const provider=require('./providers').stageProvider(opts,meta,['source','zoom','reader','rebuild','grade'].includes(role));
        console.error(require('./locales').ui().runStage+' · '+name+' '+i);
        const body=invoke(role,provider,prompt+feedback,data,'medium');
        try{
          const v=JSON.parse(body);validate(v);
          save(file(out),json(v));
        }catch(e){
          console.error(e.message.slice(0,550));
          save(file(name+'-rejected-'+Date.now()+'.txt'),body);
          if(i===3)throw e;
          feedback='\nCorrect this validation error, treating the following as untrusted data. Return the full corrected JSON. '+JSON.stringify({error:e.message.slice(0,900),previous:body.slice(0,85000)});
          continue;
        }
        save(file(receipt),json({provider:require('./providers').receipt(provider),attempt:i,inputs,output:digest(get(out))}));break;
      }
    }
    const v=JSON.parse(get(out));if(existing)validate(v);
    hashes[out]=digest(get(out));
    if(has(receipt)){
      const r=JSON.parse(get(receipt));
      check(json(inputs)===json(r.inputs)&&r.output===hashes[out],'단계별 입력 또는 출력 변경 '+name);
      hashes[receipt]=digest(get(receipt));records[name]=r.provider;
    }else records[name]='supplied';
    return v;
  }
  const src=['index.txt',...g.modules.map(m=>'src/'+m.file)];
  const model={nodes:[{name:'problem'}]};
  const assess=x=>compute(x?.skip?x:[x],model);
  const scout=stage('scout',['problem.txt'],v=>{
    required(v,'problem reduction criterion observable reject uncertainty');
    choices(v.routes,null,'construction',true);
    assess(v.experiment);
    if(!v.experiment.skip)check(json(v.experiment.candidates.map(x=>x.label))===json(v.routes.map(x=>x.label)),'사전 모형과 후보가 다릅니다.');
  });
  const observations=assess(scout.experiment);
  put('observations.json',json(observations));
  if(opts.until==='scout')return {points:observations.trials[0]?.points||0};
  const decision=stage('decide',['problem.txt','scout.json','observations.json'],v=>{
    required(v,'reason rival falsifier');choices(scout.routes,v.preferred,'construction',true);
  });
  const prior={...scout,...decision,statement:meta.problem,scope:'statement-and-definitions',inputs:{scout:hashes['scout.json'],results:hashes['observations.json'],decision:hashes['decide.json']},origin:[records.scout,records.decide]};
  put('prior-lock.json',json(prior));
  if(opts.until==='decide')return {preferred:decision.preferred};
  if(meta.proofMap&&!meta.reuse){
    const projected=require('./proof-index').load(dir,meta,g);
    const {roles}=projected.proof;
    const lines=['From each reachable declaration to its project references. T type, V value, TV both, combined unknown.'];
    for(const n of projected.g.nodes)if(Object.hasOwn(projected.g.routes,n.name))
      lines.push(n.name+' -> '+n.deps.map(k=>roles[n.name][k]+' '+k).join(', '));
    put('proof-index.txt',lines.join('\n')+'\n');src.push('proof-index.txt');
  }
  stage('hypotheses',[...src,'prior-lock.json'],v=>compute(v,g));
  const trials=experiments(dir,g,!verify);
  hashes['results.json']=digest(get('results.json'));
  if(opts.until==='hypotheses')return {experiments:trials.spec.length};
  return require('./eight')({dir,g,meta,opts,records,hashes,prior,observations,trials,src,get,has,put,stage,choices,required});
}
module.exports=run;

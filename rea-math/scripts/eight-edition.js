'use strict';
const {check}=require('./arithmetic');
const {digest}=require('./lean'),{json}=require('./writer');
// An edition is a new reading, not an overwrite. The same verifier
// runs again with a different set of receipts and no old reviewer inputs.
module.exports=function revise(base,ctx,original){
  const raw=base.get('edits.json'),ed=JSON.parse(raw);
  check(ed.manuscript===digest(base.get('manuscript.json'))&&ed.source===digest(base.get('source.json')),'편집 대상 불일치');
  check(Array.isArray(ed.items)&&ed.items.length>0&&ed.items.length<=100,'교정 항목 개수');
  const doc=JSON.parse(base.get('exposition.json')),o=JSON.parse(base.get('opening.json')),intro={};
  base.hashes['edits.json']=digest(raw);
  for(const x of ed.items){
    base.required(x,'unit field reason value');
    const u=doc.units.find(t=>t.id===x.unit);
    const key=x.field.split('.');
    let obj,field;
    if(x.unit==='entry'&&['hint1','hint2','prompt'].includes(x.field)){
      obj=intro;field=x.field;
    }else if(x.unit==='entry'&&['criterion','decision','limit','prior','bridge'].includes(x.field)){
      obj=o;field=x.field;
    }else if(u&&['why','strategy','concept','given','claim','derivation','use'].includes(x.field)){
      obj=u;field=x.field;
    }else{
      check(u&&key.length===2&&['pivot','exercise'].includes(key[0])&&Object.hasOwn(u[key[0]],key[1]),'편집할 항목 확인');
      obj=u[key[0]];field=key[1];
    }
    require('./publish').htmlBody(x.value);
    obj[field]=x.value;
  }
  const keys=new Set(['opening.json','exposition.json']);
  const prefix=k=>'revision-'+k;
  const file=k=>keys.has(k)||k==='memory.json'?prefix(k):k;
  const api={...base,base,intro,original:{...original,edits:ed.items},get:k=>base.get(file(k)),has:k=>base.has(file(k)),
    put(k,s){keys.add(k);base.put(prefix(k),s)},
    stage(role,names,validate,extra){
      const inputs=names.map(file);
      if(role==='grade')check(inputs.every(k=>k.startsWith('revision-')),'편집본과 초고 채점 입력 혼용');
      const result=base.stage(role,inputs,validate,extra,'revision-');
      keys.add((extra?'edition-':'')+role+'.json');
      return result;
    }};
  require('./eight').design(ctx,{opening:o,units:JSON.parse(base.get('mapping.json'))},api);
  const draft=require('./eight').compose(ctx,doc,api);
  api.put('opening.json',json(o));api.put('exposition.json',json(doc));
  return {api,draft,o};
};

'use strict';
const fs=require('node:fs');
const {check}=require('./arithmetic');
const {json,save,read}=require('./writer');
const {digest}=require('./lean');
const types=['scope','sign','quantifier','limit','representation','definition','direct','clue'];
function validate(x){
  check(Array.isArray(x)&&x.length<=5000,'교정 목록 형식 확인');
  for(const c of x){
    check(types.includes(c.type)&&[c.graph,c.fingerprint].every(k=>typeof k==='string'&&/^[a-f0-9]{64}$/.test(k))&&
      typeof c.unit==='string'&&typeof c.note==='string'&&c.note.trim().length&&c.note.length<=1500,'교정 형식 오류');
  }
  return x;
}
function remember(dir,id,type,note,next,previous){
  require('./eight-run')(dir,{audit:true});
  const e=JSON.parse(read(require('node:path').join(dir,'evidence.json')));
  const u=[e.entry,...e.units].find(x=>x.id===id);
  check(u,'대상 단위가 없습니다.');
  const data=previous?validate(JSON.parse(read(previous))):[];
  const row={graph:e.graph,fingerprint:u.memoryKey,unit:id,type,note};
  save(next,json(validate([...data,row])));
  return {stored:data.length+1,record:digest(json(row))};
}
function select(data,graph,rows){
  // Never import content from an unrelated proof. A repeated category
  // becomes a caution, not a purported mathematical fact.
  const cases=new Map(),exact={};
  for(const c of validate(data)){
    if(c.graph!==graph){
      if(!cases.has(c.type))cases.set(c.type,new Set());
      cases.get(c.type).add(c.graph);
    }else if(rows.some(r=>r.unit===c.unit&&r.memoryKey===c.fingerprint)){
      Object.defineProperty(exact,c.unit,{value:c,enumerable:true,configurable:true});
    }
  }
  return {exact,patterns:[...cases].filter(([,v])=>v.size>=2).map(([type,v])=>({type,count:v.size}))};
}
function snapshot(api,rows){
  const {opts,put,has,get,meta}=api;
  const result=opts.memory?select(JSON.parse(read(opts.memory)),meta.graph,rows):
    has('memory.json')?JSON.parse(get('memory.json')):{exact:{},patterns:[]};
  for(const [id,c] of Object.entries(result.exact)){
    validate([c]);check(c.graph===meta.graph&&rows.some(r=>r.unit===id&&c.unit===id&&r.memoryKey===c.fingerprint),'교정 적용 범위 불일치');
  }
  check(result.patterns.every(x=>types.includes(x.type)&&Number.isInteger(x.count)&&x.count>=2),'오류 패턴 확인');
  put('memory.json',json(result));return result;
}
module.exports={remember,select,snapshot,types};

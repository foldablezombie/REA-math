'use strict';
// Faults are introduced before publication in memory. No archived text is
// modified. Check the article constraints separately from frozen file hashes.
const assert=require('node:assert/strict'),fs=require('node:fs');
const src='../../rea-math/scripts/';
const v6=require(src+'six'),w=require(src+'writer'),v5=require(src+'publish');
const load=(dir,k)=>JSON.parse(fs.readFileSync(dir+'/'+k,'utf8'));
function test(){
 const d5='output/v5/isp', d6='output/v6/isp',ctx=v6.context(d6);
 const old=fs.readFileSync(d5+'/draft.md','utf8'),plan=load(d5,'plan.json');
 const {graph:g}=w.input(d5);
 const trials=require(src+'trials').experiments(d5,g);
 const strategy=require(src+'strategy').verify(d5);
 const doc=load(d6,'exposition.json'),mapping=load(d6,'mapping.json');
 const validate=text=>v5.validate(text,g,plan,trials,strategy);
 function result(fn){try{fn();return 'accepted'}catch(e){return e.message.slice(0,100)}}
 validate(old);
 const original=v6.compose(ctx,doc);
 const markers=[...old.matchAll(/^@lean .+$/gm)].filter(m=>!old.slice(0,m.index).trimEnd().split('\n').at(-1).startsWith('@'));
 assert(markers.length>=2);
 const [x,y]=[markers[0],markers.at(-1)];
 const swap=old.slice(0,x.index)+y[0]+old.slice(x.index+x[0].length,y.index)+x[0]+old.slice(y.index+y[0].length);
 const chunks=old.split(/^## /m),cut=chunks.findIndex((v,i)=>i>0&&v.split('\n\n').length>3);
 const lines=chunks[cut].split('\n\n');
 const removed=lines.splice(1,1)[0];assert(!removed.includes('@'));
 chunks[cut]=lines.join('\n\n');
 const flip=text=>text.replace(/\\leq?(?![a-z])|≤|\\geq?(?![a-z])|≥/g,(m,offset)=>m[0]==='≤'||m.startsWith('\\l')?'>':'<');
 const flipOne=text=>text.replace(/\\leq?(?![a-z])|≤|\\geq?(?![a-z])|≥/,flip);
 const reversed=flipOne(old);
 assert.notEqual(old,reversed);
 const mutate=f=>{const copy=structuredClone(doc);f(copy.units);return copy};
 const miss=mutate(units=>units[0].why='');
 const mismatch=mutate(units=>[units[0].anchor,units[1].anchor]=[units[1].anchor,units[0].anchor]);
 const altered=mutate(units=>{const u=units.find(u=>flipOne(u.claim)!==u.claim);assert(u);u.claim=flipOne(u.claim)});
 const complex=mutate(units=>{
   const u=units.find(r=>r.id==='residual'),before=u.claim;
   u.claim=flipOne(u.claim);assert.notEqual(u.claim,before);
 });
 const numbers=mutate(units=>units[mapping.findIndex(m=>m.trials.length)].derivation+=' 16/16 실패');
 const pinned=mutate(units=>units[1].quote=units[1].quote.replace('≤','>'));
 assert.notEqual(pinned.units[1].quote,doc.units[1].quote);
 const changedMap=structuredClone(mapping);
 changedMap[0].consumer=changedMap[0].anchor;
 const e={
   v5:{movedCitations:result(()=>validate(swap)),paragraphOmitted:result(()=>validate(chunks.join('## '))),
     reversedProse:result(()=>validate(reversed)),falseCount:result(()=>validate(old.replace(/^@trial /m,'16/16 실패\n\n@trial ')))},
   v6:{movedAnchor:result(()=>v6.compose(ctx,mismatch)),missingWhy:result(()=>v6.compose(ctx,miss)),reversedQuote:result(()=>v6.compose(ctx,pinned)),
     reversedProse:result(()=>v6.compose(ctx,altered)),falseCount:result(()=>v6.compose(ctx,numbers)),falseUse:result(()=>v6.mapUnits(ctx,changedMap)),
     complexBeforeReview:result(()=>v6.compose(ctx,complex)),afterReview:result(()=>{if(v6.compose(ctx,complex).reading!==original.reading)throw Error('검토 대상 본문 변경')})}};
 assert(Object.values(e.v5).every(x=>x==='accepted'));
 assert(!['movedAnchor','missingWhy','reversedQuote','falseCount','falseUse','reversedProse','afterReview'].some(k=>e.v6[k]==='accepted'));
 return e;
}
if(require.main===module)console.log(JSON.stringify(test(),null,2));
module.exports=test;

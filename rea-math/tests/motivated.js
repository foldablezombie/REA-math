'use strict';
const {growth,witnesses}=require('../scripts/reason-checks');
const {choose,visible}=require('../scripts/motivated');
const assert=require('node:assert/strict');
const factor=(power,bound,exponent)=>({label:'test',source:'lemma',power,bound,exponent});
const example={variable:'e',fixed:'constants independent of x',positive:'x positive',maximum:'1/100',target:['-1/2',8],
  terms:[{label:'main',factors:[factor(6,'equal',[0,1]),factor(1,'upper',[11,'1/5']),factor(-1,'lower',[11,0]),factor(-1,'lower',['1/2',0])]},
    {label:'tail',factors:[factor(1,'equal',[-1000000,0])]}]};
assert(growth(example).strict);
assert.deepEqual(growth(example).terms[0].residual,['0','-9/5']);
assert(!growth({...example,target:['-1/2','31/5']}).strict);
assert(!growth({...example,target:['-1/2',6]}).strict);
assert(!growth({...example,target:[0,-100]}).strict);
const wrong=structuredClone(example);
wrong.terms[0].factors[2].bound='upper';
assert.throws(()=>growth(wrong),/lower/);
assert.throws(()=>growth({...example,maximum:'0'}));
const object={id:'w',actual:'θ',scope:'fixed',uses:['one','two'].map(source=>({binder:'f',actual:'θ',source}))};
const sources=new Set(['one','two']);
witnesses([object],sources);
object.uses[1].actual='θ2';
assert.throws(()=>witnesses([object],sources),/Witness changed/);
const s={id:'x',status:'supported',gap:null},u={...s,status:'uncertain',gap:'Missing premise'};
const a={source:[{...s,support:[1]}],reader:[u],motivation:[u]},b={...a,reader:[s]};
assert(choose(a,b).accept);
assert(!choose(b,b).accept);
assert(!choose(a,{...b,motivation:[s],source:[{...u,support:[1]}]}).accept);
const blind=visible({title:'a',abstract:'b',limits:'c',evidence:'hidden',units:[{id:'a',before:'i',repair:'j',derivation:'k',after:'l',notes:'hidden'}]});
assert(!JSON.stringify(blind).includes('hidden'));assert.deepEqual(blind.units[0].paragraphs,['i','j','k','l']);
const {verifyJoint}=require('../scripts/pipeline/review');
const reader=[{...s,note:'The calculation is valid.'}];
const hindsight={...u,note:'The target is given.',origin:'overclaim',gap:'This only verifies the given number.'};
verifyJoint({reader,motivation:[hindsight]},['x']);
for(const invalid of [reader,{reader},{reader,motivation:reader},
  {reader,motivation:[{...hindsight,id:'y'}]},
  {reader,motivation:[{...hindsight,status:'supported',gap:null}]}])
  assert.throws(()=>verifyJoint(invalid,['x']));
assert(!choose({...a,motivation:[s]},{...b,motivation:[hindsight]}).accept);
console.log('Witness reuse, exact exponents, strict open intervals, regression rejection and reader isolation passed.');

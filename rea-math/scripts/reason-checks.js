'use strict';
// Arithmetic on exponents c + k ε. The semantics of the transcription
// (including positivity and uniformity) belong to the separate source review.
const {rational,ops,cmp,check}=require('./arithmetic');
const {requireText}=require('./discovery-stage');
const zero=rational(0);
const pair=x=>{check(Array.isArray(x)&&x.length===2,'Expected [constant, coefficient]');return x.map(rational)};
const plus=(a,b)=>a.map((x,i)=>ops['+'](x,b[i]));
const mul=(a,k)=>a.map(x=>ops['*'](x,k));
function growth(v){
  requireText(v,'variable fixed positive');
  const hi=rational(v.maximum);
  check(cmp(hi,zero)>0n,'Use a positive upper endpoint');
  const target=pair(v.target);
  check(v.terms.length&&v.terms.length<=20,'Specify 1–20 summands');
  const terms=v.terms.map(t=>{
    requireText(t,'label');
    check(t.factors.length&&t.factors.length<=32,'Bound each summand');
    let sum=[zero,zero];
    for(const f of t.factors){
      requireText(f,'label source');
      const k=rational(f.power);
      check(k.n!==0n&&['equal',k.n>0n?'upper':'lower'].includes(f.bound),'Need upper bound for numerator / lower for divisor: '+f.label);
      sum=plus(sum,mul(pair(f.exponent),k));
    }
    const delta=plus(sum,mul(target,rational(-1)));
    const right=ops['+'](delta[0],ops['*'](delta[1],hi));
    // An affine function is strictly negative throughout the OPEN interval
    // iff both endpoint values are nonpositive and at least one is negative.
    const strict=delta[0].n<=0n&&right.n<=0n&&(delta[0].n<0n||right.n<0n);
    return {label:t.label,exponent:sum.map(String),residual:delta.map(String),endpoints:[String(delta[0]),String(right)],strict};
  });
  return {scope:'Affine exponents only, fixed parameter in the open interval',terms,strict:terms.every(t=>t.strict)};
}
function witnesses(objects,sources){
  const ids=new Set();
  for(const o of objects){
    requireText(o,'id actual scope');
    check(!ids.has(o.id)&&o.uses.length>=2,'Give one scoped id per joint object with at least two uses');ids.add(o.id);
    for(const use of o.uses){
      requireText(use,'source actual binder');
      check(sources.has(use.source),'Missing witness source '+use.source);
      check(use.actual===o.actual,'Witness changed in '+use.source+' from '+o.actual+' to '+use.actual);
    }
  }
}
module.exports={growth,witnesses};

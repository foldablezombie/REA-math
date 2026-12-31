'use strict';
// The feasible set is for a FIXED u, for every sufficiently small e > 0.
// At a tie of constant terms the sign of the coefficient of e decides.
const {check,rational,cmp,ops,Q,relation}=require('./arithmetic');
const {requireText}=require('./discovery-stage');
const zero=Q(0n),neg=q=>ops['-'](zero,q);
function interval(rows){
  let lo=null,hi=null;
  for(const {a,b,c,op} of rows){
    check(Object.hasOwn(relation,op)&&op!=='!=','Use <, <=, >, >=, ==');
    const A=rational(a),B=rational(b),C=rational(c);
    if(!A.n){
      if(!relation[op](B.n||C.n))return null;
      continue;
    }
    if(op==='=='&&C.n)return null;
    const bound={value:ops['/'](neg(B),A),closed:relation[op](C.n)};
    function tighter(old,sign){
      if(!old)return bound;
      const d=cmp(bound.value,old.value)*BigInt(sign);
      return d>0n||(!d&&!bound.closed)?bound:old;
    }
    if(relation[op](A.n)||op==='==')lo=tighter(lo,1);
    if(relation[op](-A.n)||op==='==')hi=tighter(hi,-1);
  }
  if(lo&&hi){
    const d=cmp(lo.value,hi.value);
    if(d>0n||(!d&&!(lo.closed&&hi.closed)))return null;
  }
  const end=b=>b&&{value:String(b.value),closed:b.closed};
  return {lo:end(lo),hi:end(hi)};
}
function format(x){
  if(!x)return '∅';
  return (x.lo?.closed?'[':'(')+(x.lo?.value??'−∞')+', '+(x.hi?.value??'∞')+(x.hi?.closed?']':')');
}
function solve(v){
  if(v.skip){requireText(v,'skip');return {skip:v.skip}}
  requireText(v,'unknown scope derivation anchor');
  check(Array.isArray(v.rows)&&v.rows.length>=1&&v.rows.length<=16,'Need 1–16 affine rows');
  for(const r of v.rows){
    requireText(r,'why');
    for(const a of [r.a,r.b,r.c])rational(a);
    check(['<','>','>=','<=','=='].includes(r.op),'Bad comparison');
  }
  const set=interval(v.rows);
  check(set&&(set.lo||set.hi),'Expected a non-empty proper interval');
  const removed=[],keep=v.rows.map((_,i)=>i);
  // Prune one at a time. Two identical rows cannot both be discarded.
  for(let i=keep.length-1;i>=0;i--){
    const rest=keep.filter(j=>j!==i);
    if(format(interval(rest.map(j=>v.rows[j])))===format(set)){
      keep.splice(i,1);removed.push(i);
    }
  }
  const steps=v.rows.map((r,i)=>({alone:format(interval([r])),joint:format(interval(v.rows.slice(0,i+1)))}));
  const necessary=keep.map(i=>({index:i,without:format(interval(keep.filter(j=>j!==i).map(j=>v.rows[j])))}));
  const examples=(v.probes||[]).map(k=>{
    const u=rational(k);
    const fail=v.rows.findIndex(r=>!relation[r.op](ops['+'](ops['*'](rational(r.a),u),rational(r.b)).n||rational(r.c).n));
    return {value:String(u),fail};
  });
  return {set,label:format(set),steps,keep,removed,necessary,examples};
}
// Locate the first point at which a repair succeeds and the old proposal
// fails. Preserve shared successes and later regressions, not just totals.
function contrast(h,g,minimize=false){
  const samples=[];require('./trials').probe(h,g,samples);
  const points=minimize?require('./counterexamples').byHeight(samples):samples;
  const pass=row=>row&&row.every(t=>t[2]);
  const pairs=[];
  for(const [i,old] of h.candidates.entries())for(const [j,next] of h.candidates.entries()){
    if(i===j)continue;
    let witness=null,regression=null,shared=null,invalid=0;
    for(const {point,rows} of points){
      const a=rows[i],b=rows[j];
      if(!a||!b){invalid++;continue}
      if(pass(a)&&pass(b))shared??=point;
      if(pass(a)&&!pass(b))regression??=point;
      if(!pass(a)&&pass(b)){
        const k=a.findIndex(t=>!t[2]), common=a.filter(t=>t[2]).length;
        if(!witness||(!minimize&&common>witness.common))witness={point,common,test:h.tests[k].label,op:h.tests[k].op,old:a[k],repair:b[k]};
      }
    }
    if(witness)pairs.push({old:old.label,repair:next.label,shared,witness,regression,invalid});
  }
  return {id:h.id,question:h.question,bridge:h.bridge,candidates:h.candidates,tests:h.tests,metrics:h.metrics,pairs,
    ...(minimize?{order:'rational-height-then-lexicographic'}:{})};
}
module.exports={interval,format,solve,contrast};

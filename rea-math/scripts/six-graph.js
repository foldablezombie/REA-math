'use strict';
const {check}=require('./arithmetic');
const {digest}=require('./lean');
const {json}=require('./writer');
const own=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:[];
function pathTo(edges,from,to){
  const queue=new Map([[from,[from]]]);
  for(const [n,p] of queue){
    if(n===to)return p;
    for(const d of own(edges,n))if(!queue.has(d))queue.set(d,[...p,d]);
  }
  return null;
}
// Keep a shared lemma canonical. Stop at the first displayed claim on
// each branch, instead of confusing all transitive ancestors with parents.
function parents(edges,name,ids){
  const pending=new Set(own(edges,name)), result=new Set();
  for(const n of pending){
    if(n===name)continue;
    if(ids.has(n))result.add(ids.get(n));
    else for(const d of own(edges,n))pending.add(d);
  }
  return [...result];
}
// Minimum crossing cost over ordered partitions with ceil(n / 4) groups.
// Never reorder the narrative or discard an inter-group edge.
function partition(units){
  const n=units.length,count=Math.ceil(n/4),ids=new Map(units.map((v,i)=>[v.id,i]));
  const start=Array.from({length:count+1},()=>Array(n+1).fill(null));
  start[0][0]={cost:0,groups:[]};
  for(let q=1;q<=count;q++)for(let j=q;j<=n;j++)for(let k=Math.max(q-1,j-5);k<j;k++){
    const prev=start[q-1][k];
    if(!prev)continue;
    const region=units.slice(k,j);
    const crossings=region.reduce((s,v)=>s+v.parents.filter(p=>ids.get(p)<k||ids.get(p)>=j).length,0);
    const cost=prev.cost+10*crossings+(j-k-4)**2;
    if(!start[q][j]||start[q][j].cost>cost)
      start[q][j]={cost,groups:[...prev.groups,region.map(v=>v.id)]};
  }
  return start[count][n].groups;
}
function build(ctx,draft,trace,reader,referee){
  const {g,meta}=ctx;
  if(trace){
    check(trace.graph===meta.graph&&trace.target===g.target&&Array.isArray(trace.axioms)&&
      Object.hasOwn(trace.dependencies,g.target),'Lean 추적과 입력 불일치');
    for(const a of Object.values(trace.dependencies))check(Array.isArray(a)&&a.every(n=>typeof n==='string'),'추적 경로 오류');
  }
  const edges=trace?.dependencies||Object.fromEntries(g.nodes.map(n=>[n.name,n.deps]));
  const ids=new Map(draft.units.map(({m})=>[m.anchor,m.id]));
  const refs=new Map();
  const units=draft.units.map(({m,u,md,controls},i)=>{
    const usePath=pathTo(edges,m.consumer,m.anchor);
    const targetPath=pathTo(edges,g.target,m.consumer);
    const sources=[...new Set([m.anchor,m.consumer,...m.refs])];
    for(const s of sources)if(!refs.has(s)){
      const {code,...pos}=ctx.anchor(s);
      refs.set(s,{...pos,onPath:!!pathTo(edges,g.target,s)});
    }
    const issues=[];
    if(!usePath||!targetPath)issues.push('추적에서 사용 경로 미확인');
    if(referee[i].source!=='supported')issues.push('원문 대조 '+referee[i].source);
    if(referee[i].recovered!=='yes')issues.push('동기 복원 '+referee[i].recovered);
    if(reader[i].gap)issues.push(reader[i].gap);
    const fragment=ctx.anchor(m.anchor), norm=m.quote.replace(/\s+/g,' ').trim().split(' ');
    const pattern=new RegExp(norm.map(x=>x.replace(/[.*+?^$\{\}()|[\]\\]/g,'\\$&')).join('\\s+'));
    const match=pattern.exec(fragment.code);
    const line=fragment.start+fragment.code.slice(0,match.index).split('\n').length-1;
    const span=[line,line+match[0].split('\n').length-1];
    const roles={L5:'motivation',L4:'strategy',L3:'reconstruction',L2:'statement',L1:'derivation',L0:'source'};
    const fields=[m.quote,u.derivation,[u.given,u.claim,u.use],u.concept,u.strategy,u.why];
    const layers=fields.map((v,k)=>({level:k,role:roles['L'+k],sha256:digest(json(v))}));
    // An edit in an unlisted intermediate lemma can change the claim too.
    const closure=new Set(sources);
    for(const name of closure)for(const d of own(edges,name))closure.add(d);
    const basis=[...closure].sort().map(name=>[name,
      ctx.by.has(name)?ctx.anchor(name).sha256:null,own(edges,name)]);
    const fingerprint=digest(json([m,md,digest(json(basis)),usePath,targetPath]));
    return {id:m.id,anchor:m.anchor,consumer:m.consumer,sources,span,layers,controls,usePath,targetPath,
      sourceLogic:m.quote.match(/[∀∃≤≥≠=<>∈∉∧∨¬→↔∣]/gu)||[],
      parents:parents(edges,m.anchor,ids),trials:m.trials,alternative:u.alternative?.kind||null,
      review:{reader:reader[i],referee:referee[i],issues},fingerprint};
  });
  for(const u of units)u.children=units.filter(v=>v.parents.includes(u.id)).map(v=>v.id);
  const untrusted=trace?.axioms.filter(n=>!['propext','Classical.choice','Quot.sound'].includes(n))||[];
  const warnings=[...g.warnings.filter(x=>x.onPath).map(x=>x.name+' '+x.markers.join(', ')),...untrusted];
  const unresolved=units.filter(u=>u.review.issues.length).map(u=>u.id);
  return {version:'6.0',target:g.target,graph:meta.graph,origin:trace?'lean-constants':'source-lexical',
    semantics:'NOT_FORMALLY_VERIFIED',state:unresolved.length||warnings.length?'REVIEW_REQUIRED':'REVIEWED',
    warnings,unresolved,groups:partition(units),units,sources:[...refs.values()]};
}
function changed(a,b){
  check(['6.0','7.0','8.0'].includes(a.version)&&a.version===b.version&&a.target===b.target,'같은 버전과 목표 필요');
  const keys=new Set([...a.units,...b.units].map(u=>u.id));
  const lookup=(doc,id)=>doc.units.find(u=>u.id===id);
  const direct=[...keys].filter(id=>lookup(a,id)?.fingerprint!==lookup(b,id)?.fingerprint);
  const affected=new Set(direct);
  for(const id of affected)for(const doc of [a,b])for(const child of lookup(doc,id)?.children||[])affected.add(child);
  if(a.version!=='6.0'&&a.entry.fingerprint!==b.entry.fingerprint){
    direct.unshift('entry');affected.add('entry');
    for(const id of keys)affected.add(id);
  }
  return {direct,recheck:[...affected],unchanged:[...keys].filter(k=>!affected.has(k))};
}
module.exports={build,partition,pathTo,changed};

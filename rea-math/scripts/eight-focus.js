'use strict';
const {check}=require('./arithmetic');
const {digest}=require('./lean');
const {json}=require('./writer');
const normalize=s=>s.replace(/\s+/g,' ').trim();
// Projection names are constants in the environment but not separate
// source declarations. Preserve the parent declaration and exact line.
function fields(ctx){
  const out=[];
  for(const n of ctx.g.nodes.filter(n=>['structure','class'].includes(n.kind))){
    const a=ctx.anchor(n.name);
    a.code.split('\n').forEach((line,i)=>{
      const m=/^\s+([\p{L}_][\p{L}\p{N}_'₀-₉]*)\s*:/u.exec(line);
      if(m)out.push({name:n.name+'.'+m[1],parent:n.name,file:n.file,line:n.start+i,text:line.trim()});
    });
  }
  return out;
}
function clues(rows){
  const norm=s=>s.normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
  const flags=[];
  for(const [i,r] of rows.entries())for(const [j,t] of rows.entries()){
    const key=norm(t.exercise.answer);
    if(key.length<10)continue;
    for(const field of ['prompt','hint1','hint2']){
      const raw=norm(r.exercise[field]),n=Math.min(32,key.length);
      for(let k=0;k+n<=key.length;k+=4)if(raw.includes(key.slice(k,k+n))){
        flags.push({from:r.id,to:t.id,field});break;
      }
    }
  }
  return flags;
}
function priorities(ctx,rows,pivots,verdict,memory,contrasts){
  const hints=clues(rows);
  return rows.map((r,i)=>{
    const p=pivots[i],v=verdict[i],why=[];
    const add=(tag,score)=>why.push({tag,score});
    if(v.source!=='supported')add(v.source,20);
    if(v.gap)add('gap',12);
    if(hints.some(h=>h.from===r.id||h.to===r.id))add('clue',9);
    if(Object.hasOwn(memory.exact,r.unit)||memory.patterns.some(x=>x.type===p.risk))add('memory',8);
    if(['scope','sign','limit','quantifier'].includes(p.risk))add(p.risk,5);
    const text=[p.before,p.temptation,p.after,p.use].join(' ');
    if(ctx.meta?.lang&&ctx.meta.lang!=='ko'&&/whole space|uniform|positive lower bound|converg|quantif|infinite|全空間|全空间|収束|收敛|一致|極限|极限|下限|下界|任意/i.test(text))add('domain or order',3);
    else if(/전체 공간|임의의|공통|균일|무한|양의 하한|극한|수렴|어떤 .*모든/.test(text))add('domain or order',3);
    if(!p.controls.length)add('no scalar match',1);
    if(contrasts.proof.some(t=>p.trials.includes(t.id)&&t.pairs.some(x=>!x.best)))add('nonseparating pair',3);
    return {index:i,id:r.id,unit:r.unit,why,priority:why.reduce((s,v)=>s+v.score,0)};
  }).sort((a,b)=>b.priority-a.priority||a.index-b.index);
}
function focus(ctx,rows,pivots,rank,verdict,memory,expanded=false){
  const chosen=expanded?rank:rank.filter((r,i)=>i<Math.min(4,rows.length)||r.priority>=9);
  const projections=fields(ctx);
  return chosen.map(({index:i,id,why})=>{
    const p=pivots[i],seed=[...new Set([p.anchor,p.consumer,...p.refs])];
    const names=new Set(seed);
    for(const n of seed)for(const k of ctx.by.get(n).deps)names.add(k);
    if(expanded)for(const n of [...names])for(const k of ctx.by.get(n).deps)names.add(k);
    // Follow projections from expressions like a.foo when disambiguated by local types.
    const words=seed.map(k=>ctx.anchor(k).code).join('\n');
    const related=projections.filter(x=>words.includes('.'+x.name.split('.').at(-1))&&words.includes(x.parent.split('.').at(-1)));
    related.forEach(x=>names.add(x.parent));
    const sources=[];
    let remaining=expanded?40000:14800;
    for(const k of names){
      const a=ctx.anchor(k);
      const limit=seed.includes(k)?(expanded?6000:2400):expanded?2200:950;
      const code=a.code.slice(0,limit);
      if(remaining<code.length&&sources.length>=2)continue;
      remaining-=code.length;
      sources.push({name:k,code,clipped:code.length<a.code.length});
    }
    return {id,why,verdict:verdict[i],previousCorrection:memory.exact[rows[i].unit]?.note||null,
      pivot:p,exercise:rows[i].exercise,sources,related:related.slice(0,10)};
  });
}
function verifyFocus(v,tasks,required){
  check(Array.isArray(v)&&v.length===tasks.length,'확대 검토 개수 오류');
  v.forEach((r,i)=>{
    required(r,'id status anchor quote check lesson');
    check(r.id===tasks[i].id&&['supported','uncertain','conflict'].includes(r.status),'확대 검토 판정 또는 순서');
    const a=tasks[i].sources.find(x=>x.name===r.anchor);
    check(a&&normalize(r.quote).length>=8&&normalize(a.code).includes(normalize(r.quote)),'제시된 구간에 없는 인용 '+r.id+' '+r.anchor+' '+r.quote);
  });
}
module.exports={fields,clues,priorities,focus,verifyFocus};

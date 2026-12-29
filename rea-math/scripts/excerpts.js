'use strict';
const {windowOf}=require('./discovery-case');
const {json}=require('./writer');
const {digest}=require('./lean');
const kinds=new Set(['instance','class','abbrev','def','structure','inductive']);
const unique=a=>[...new Set(a)];
const leaf=s=>s.split('.').at(-1);
const terms=s=>new Set(s.toLowerCase().match(/[\p{L}\p{N}_]{3,}/gu)||[]);
// Rank actual local uses ahead of lexical matches. A dependency is a search
// lead, not a claim about necessity. Never change the compiled projection.
function extend(ctx,units){
  const fixed=new Set(units.flatMap(x=>[x.anchor,x.consumer,...x.refs]));
  let remaining=72000;
  const cost=new Set(fixed);
  for(const u of units){
    const root=[u.anchor,u.consumer,...u.refs],direct=ctx.by.get(u.anchor).deps;
    const ds=unique(root.flatMap(k=>ctx.by.get(k).deps)),raw=ctx.anchor(u.anchor).code;
    const pool=unique([...ds,...direct.filter(k=>kinds.has(ctx.by.get(k).kind)).flatMap(k=>ctx.by.get(k).deps)]);
    const score=k=>8*Number(direct.includes(k))+4*Number(kinds.has(ctx.by.get(k).kind))+
      2*Number(raw.includes(leaf(k)))+Number(ds.includes(k));
    const add=[];
    for(const k of pool.sort((a,b)=>score(b)-score(a))){
      if(root.includes(k)||(!kinds.has(ctx.by.get(k).kind)&&!direct.includes(k)))continue;
      const size=windowOf(ctx,k,2800).code.length;
      if(!cost.has(k)){
        if(remaining<size||add.length>=22)continue;
        remaining-=size;cost.add(k);
      }
      add.push(k);
    }
    u.refs=unique([...u.refs,...add]);
  }
  return fixed;
}
function compact(sources){
  return sources.map(({name,file,start,code,clipped})=>({name,file,start,code,...(clipped?{clipped}: {})}));
}
// Anonymous declarations are quoted by source location only. Do not guess the
// correspondence between a generated Lean name and a lexical source span.
function extra(ctx,selected){
  const result=[],named=ctx.resources?.external,seen=new Set();
  const anchors=new Set(selected),files=new Set();
  for(const name of selected){
    const n=ctx.by.get(name);
    if(n&&['instance','class'].includes(n.kind))files.add(n.file);
  }
  if(named){
    const by=new Map(named.entries.map(n=>[n.name,n]));
    for(const x of ctx.resources.paths){
      const root=x.path[0],name=x.path.at(-1),n=by.get(name);
      if(!n||!anchors.has(root)||seen.has(name))continue;
      if(!ctx.anchor(root).code.includes(leaf(name))||leaf(name).length<6)continue;
      result.push({...n,origin:named.name,revision:named.revision,via:x.path,roles:x.roles});
      seen.add(name);
    }
  }
  for(const file of files){
    const lines=ctx.lines.get(file);
    for(let i=0;i<lines.length;i++){
      if(!/^\s*(?:@\[[^\]]+\]\s*)?(?:noncomputable\s+)?instance\s*[:(\[{]/u.test(lines[i]))continue;
      let end=i+1;
      while(end<lines.length&&end<i+14&&/^\s+\S/.test(lines[end]))end++;
      const code=lines.slice(i,end).map(s=>s.trimEnd()).join('\n').slice(0,950);
      result.push({name:file+'#L'+(i+1),file,start:i+1,end,code,origin:'anonymous source span',sha256:digest(code)});
    }
  }
  return result;
}
function collect(run,ctx,structure){
  const names=structure.sources.map(s=>s.name);
  const missingLocals=unique(names.flatMap(n=>ctx.by.get(n).deps)).filter(k=>!names.includes(k)&&kinds.has(ctx.by.get(k).kind));
  const primary=new Set(structure.scopeInfo.units.map(x=>x.anchor));
  const high=new Set([...primary].flatMap(k=>ctx.by.get(k).deps));
  const local=missingLocals.filter(n=>high.has(n)||['class','structure'].includes(ctx.by.get(n).kind))
    .map(k=>({...windowOf(ctx,k,1500),origin:'local definition'}));
  const aux=[...local,...extra(ctx,names)],priority=new Set(structure.scopeInfo.units.map(x=>x.anchor));
  const score=n=>n.origin==='local definition'?(high.has(n.name)?9:5):
    n.origin==='anonymous source span'?7:(priority.has(n.via[0])?3:0)+
    (kinds.has(n.kind)?3:0)+Math.min(4,leaf(n.name).length/6);
  let budget=68000;
  const chosen=aux.sort((a,b)=>score(b)-score(a)).filter(x=>{
    if(x.code.length+95>budget)return false;
    budget-=x.code.length+95;return true;
  });
  const missing=aux.filter(x=>!chosen.includes(x)).map(x=>x.name);
  run.store('extended-sources.json',json({chosen,omitted:missing}));
  return chosen;
}
function widen(ctx,list,issues,sources){
  const keys=unique(list.flatMap(u=>[u.anchor,u.consumer,...u.refs||[]]));
  const present=new Set(sources.filter(x=>!x.clipped).map(x=>x.name));
  const words=terms(JSON.stringify(issues));
  const next=unique(keys.flatMap(n=>ctx.by.get(n).deps));
  const pool=unique([...keys,...next,...next.flatMap(k=>ctx.by.get(k).deps)]);
  const score=n=>{
    const x=ctx.by.get(n),body=terms(n+' '+x.statement);
    return (keys.includes(n)?20:next.includes(n)?3:0)+Number(kinds.has(x.kind))*2+
      [...body].filter(t=>words.has(t)).length*2;
  };
  const ranking=pool.filter(n=>!present.has(n)).map(n=>[n,score(n)]).sort((a,b)=>b[1]-a[1]);
  let left=38000;
  const out=[];
  for(const [name] of ranking){
    if(left<160)break;
    const x=windowOf(ctx,name,Math.min(left,keys.includes(name)?16000:2700));
    left-=x.code.length;out.push(x);
  }
  for(const x of extra(ctx,unique([...keys,...next])))if(!present.has(x.name)&&left+12000>x.code.length){
    left-=x.code.length;out.push(x);
  }
  return out;
}
module.exports={extend,compact,collect,widen};

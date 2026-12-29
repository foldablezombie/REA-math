'use strict';
// Project the proof onto named units without changing the proof graph. A
// helper belongs to a unit only if every root path goes through that unit.
// The immediate-dominator iteration also handles cyclic lexical guesses.
function dominators(g){
  const by=new Map(g.nodes.map(n=>[n.name,n.deps])),pred=new Map(),order=[],seen=new Set();
  const stack=[[g.target,false]];
  while(stack.length){
    const [n,done]=stack.pop();
    if(done){order.push(n);continue}
    if(seen.has(n))continue;
    seen.add(n);stack.push([n,true]);
    for(const d of by.get(n)){
      if(!pred.has(d))pred.set(d,[]);
      pred.get(d).push(n);stack.push([d,false]);
    }
  }
  order.reverse();
  const pos=new Map(order.map((n,i)=>[n,i])),parent=new Map([[g.target,g.target]]);
  function common(a,b){
    while(a!==b){
      if(pos.get(a)>pos.get(b))a=parent.get(a);
      else b=parent.get(b);
    }
    return a;
  }
  let changed=true;
  while(changed){
    changed=false;
    for(let i=1;i<order.length;i++){
      const n=order[i],p=pred.get(n).filter(x=>parent.has(x)).reduce(common);
      if(p!==parent.get(n)){parent.set(n,p);changed=true}
    }
  }
  return {order,parent};
}
function allocate(ctx,items){
  const {g}=ctx,{order,parent}=dominators(g),owner=new Map();
  const selected=new Map(items.map(x=>[x.anchor,x.id]));
  const assignment=Object.create(null),sizes=Object.create(null);
  for(const n of order){
    const id=selected.get(n)||owner.get(parent.get(n))||null;
    owner.set(n,id);assignment[n]=id;
    if(id)sizes[id]=(sizes[id]||0)+1;
  }
  const shared=new Map();
  for(const x of items)for(const name of new Set([x.anchor,...x.refs])){
    if(!shared.has(name))shared.set(name,[]);
    shared.get(name).push(x.id);
  }
  const usedBy=Object.fromEntries(shared);
  return {assignment,sizes,usedBy};
}
function units(ctx,supplement){
  const {sources,scopeInfo,spine,lock}=supplement;
  const allocation=allocate(ctx,scopeInfo.units);
  const references=sources.map(({name,file,start,end,references,clipped})=>({name,file,start,end,clipped,
    path:ctx.g.routes[name]||null,references,usedBy:allocation.usedBy[name]||[]}));
  return {lock,...scopeInfo,allocation,references,spine:spine.map(x=>x.id)};
}
module.exports={dominators,allocate,units};

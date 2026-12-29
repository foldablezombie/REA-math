'use strict';
const {windowOf,quote}=require('./discovery-case');
const {json}=require('./writer');
const {check}=require('./arithmetic');
const {requireText}=require('./discovery-stage');

// Construct a bounded graph of source hypotheses. A dot projection may be
// missing from the lexical index. Label such edges explicitly and require
// a unique visible suffix. Never add these candidates to Lean's proof graph.
function extract(ctx,root,{depth=4,budget=55,width=5}={}){
  const index=new Map(),imports=new Map(ctx.g.modules.map(m=>[m.file,m.local]));
  for(const n of ctx.g.nodes){
    const leaf=n.name.split('.').at(-1);
    if(!index.has(leaf))index.set(leaf,[]);
    index.get(leaf).push(n);
  }
  const nodes=new Map(),queue=[[root,0]];
  for(const [name,d] of queue){
    if(nodes.has(name)||nodes.size===budget)continue;
    const n=ctx.by.get(name),w=windowOf(ctx,name,d?2000:3600);
    const candidates=new Map();
    for(const k of n.deps)if(k!==name)candidates.set(k,require('./proof-index').role(ctx,name,k)||'name');
    const visible=new Set([n.file]);
    for(const file of visible)for(const child of imports.get(file)||[])visible.add(child);
    const re=/\.([\p{L}_][\p{L}\p{M}\p{N}_'!?℘]*)/gu;
    if(!ctx.proof)for(const [,leaf] of ctx.anchor(name).code.matchAll(re)){
      if(leaf.length<5)continue;
      const options=(index.get(leaf)||[]).filter(x=>x.file===n.file?x.start<n.start:visible.has(x.file)&&!x.private);
      if(options.length===1&&!candidates.has(options[0].name))candidates.set(options[0].name,'suffix');
    }
    const sorted=[...candidates].map(([key,basis])=>{
      const x=ctx.by.get(key);
      return {key,basis,score:(['lemma','theorem'].includes(x.kind)?40:0)+Math.min(20,x.end-x.start)+Math.min(16,x.name.split('.').at(-1).length)};
    }).sort((a,b)=>b.score-a.score);
    const children=d<depth?sorted.slice(0,width).map(({key,basis})=>({key,basis})):[];
    nodes.set(name,{...w,depth:d,children,omitted:sorted.length-children.length});
    for(const {key} of children)if(!nodes.has(key))queue.push([key,d+1]);
  }
  for(const w of nodes.values()){
    const kept=w.children.filter(c=>nodes.has(c.key));
    w.omitted+=w.children.length-kept.length;w.children=kept;
  }
  return [...nodes.values()];
}
function explain(run,ctx,lesson){
  const tree=extract(ctx,lesson.root);
  run.store('dependencies.json',json(tree));
  const prompt=`Reconstruct one recursive proof path starting from the FIRST entry in tree.json. These are candidates from source text only. Edges marked suffix are especially uncertain. Follow 2 to 4 genuine successive children if possible. Choose a mathematical path that gets inside an important auxiliary lemma. For each step show what breaks in a simpler attempt, the local construction with a calculation, and why the next child is needed. Do not claim that imported or clipped reasoning was reproduced. Return {path:[{name,quote,need,failed,move,use}],boundary}. Each quote must be a literal contiguous substring of that node's code, 8–120 characters. Each name after the root must be in the preceding children list as key. Stop at an unsupported link and specify residual assumptions in boundary. No cycles. Even a leaf needs a path of one. At most 700 words.`;
  const instruction=ctx.proof?prompt.replace('These are candidates from source text only. Edges marked suffix are especially uncertain.',
    'Direct imported references have roles T (type only), V (value), TV (both) or combined (unsplit). Follow V or TV where possible. Never present a type-only reference as a proof application.'):prompt;
  const result=run.request('unfold',instruction,{'tree.json':json(tree)},v=>{
    requireText(v,'boundary');
    check(Array.isArray(v.path)&&v.path.length>=1&&v.path.length<=5&&v.path[0].name===lesson.root,'Start at '+lesson.root);
    const seen=new Set();
    let parent;
    for(const item of v.path){
      requireText(item,'name quote need failed move use');
      const source=tree.find(s=>s.name===item.name);
      check(source&&!seen.has(item.name)&&(!parent||parent.children.some(c=>c.key===item.name)),'Invalid dependency edge to '+item.name);
      quote(source,item.quote);seen.add(item.name);parent=source;
    }
  });
  const annotated=result.path.map((v,i)=>{
    const {file,start,end,clipped,omitted}=tree.find(s=>s.name===v.name);
    const parent=tree.find(s=>s.name===result.path[i-1]?.name);
    return {...v,file,start,end,clipped,omitted,basis:parent?.children.find(c=>c.key===v.name).basis||'root'};
  });
  return {path:annotated,boundary:result.boundary,nodes:tree.length};
}
module.exports={extract,explain};

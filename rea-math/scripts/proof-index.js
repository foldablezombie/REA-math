'use strict';
const fs=require('node:fs'),path=require('node:path');
const {digest}=require('./lean'),{check}=require('./arithmetic');
function parse(text,meta,g){
  const p=JSON.parse(text);
  check(p.target===g.target&&p.graph===meta.graph,'Proof map target or graph mismatch');
  check(p.format==='rea-proof-map-1'&&['export','compiled-local'].includes(p.basis),'Use a source-bound proof map');
  check(JSON.stringify(p.sources)===JSON.stringify(meta.changes.map(c=>[c.file,c.original])),'Proof map original sources mismatch');
  if(p.revision&&meta.base?.match(/\/[0-9a-f]{40}\//i))check(meta.base.includes('/'+p.revision+'/'),'Proof map revision mismatch');
  const keys=new Set(Object.keys(p.dependencies)),nodes=new Set(g.nodes.map(n=>n.name));
  check(keys.has(g.target)&&Array.isArray(p.axioms)&&p.axioms.every(x=>typeof x==='string'),'Proof map target or axioms missing');
  for(const name of keys){
    const ds=p.dependencies[name];
    check(Array.isArray(ds)&&ds.length===new Set(ds).size&&Object.hasOwn(p.roles,name)&&Object.keys(p.roles[name]).length===ds.length,'Bad reference table '+name);
    for(const x of ds)check(keys.has(x)&&Object.hasOwn(p.roles[name],x)&&['T','V','TV','combined'].includes(p.roles[name][x]),'Invalid direct reference '+name);
  }
  // Only the trusted-project exporter supplies pretty-printed elaborated types.
  // Source binding detects stale files. Imported evidence is still data.
  if(p.types!==undefined){
    check(p.basis==='compiled-local'&&p.types&&typeof p.types==='object'&&!Array.isArray(p.types),'Invalid Lean types');
    const printed=x=>typeof x==='string' && x.trim().length>0;
    for(const [name,view] of Object.entries(p.types))
      check(keys.has(name)&&Array.isArray(view)&&view.length===2&&printed(view[0])&&Array.isArray(view[1])&&
        view[1].every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(printed)), 'Invalid Lean type '+name);
  }
  // Exact local projection. External and generated names are not substituted
  // by fuzzy matching. Omitted intermediates do not create direct edges.
  const selected=g.nodes.map(n=>({...n,deps:keys.has(n.name)?p.dependencies[n.name].filter(d=>nodes.has(d)&&d!==n.name):[]}));
  const by=new Map(selected.map(n=>[n.name,n])),routes=new Map([[g.target,[g.target]]]);
  for(const [n,prefix] of routes)for(const d of by.get(n).deps)if(!routes.has(d))routes.set(d,[...prefix,d]);
  const proof={types:new Map(Object.entries(p.types||{})),basis:p.basis,hash:digest(text),roles:p.roles,stats:{basis:p.basis,hash:digest(text),
    lean:p.lean||null,revision:p.revision||null,archive:p.archive||null,closure:p.closure||null,
    matched:selected.filter(n=>keys.has(n.name)).length,reachable:routes.size,
    edges:selected.reduce((s,n)=>s+n.deps.length,0),groups:p.groups?.length||0,axioms:p.axioms}};
  return {g:{...g,mode:p.basis,nodes:selected,routes:Object.fromEntries(routes),warnings:g.warnings.map(w=>({...w,onPath:routes.has(w.name)}))},proof};
}
function load(dir,meta,g){
  if(!meta.proofMap)return {g};
  const text=fs.readFileSync(path.join(dir,'proof-map.json'),'utf8');
  check(digest(text)===meta.proofMap,'Changed proof map');
  return parse(text,meta,g);
}
function role(ctx,from,to){
  return ctx.proof?ctx.proof.roles[from]?.[to]||null:ctx.by.get(from)?.deps.includes(to)?'name':null;
}
function attach(dir,meta,g,file){
  if(!file)return;
  const text=fs.readFileSync(file,'utf8');
  parse(text,meta,g);
  require('./writer').save(path.join(dir,'proof-map.json'),text);
  meta.proofMap=digest(text);
}
const instruction='\nUse proof-index.txt for direct compiled references and scope. The lexical stars in index.txt are fallible. Select anchors with actual routes. Include supporting lemmas and hypotheses that supply the same witness or the key inequalities in refs. Preserve distinctions between T, V and TV. Never infer mathematical necessity from a dependency alone.';
module.exports={parse,load,attach,role,instruction};

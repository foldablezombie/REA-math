#!/usr/bin/env node
'use strict';
// Convert a grouped reference graph [id,kind,names,typeIDs,valueIDs] into
// project references. Only literal project names are reconciled. Never flatten
// indirect paths into direct uses. A grouped inductive is a single record.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),readline=require('node:readline');
const {input,save}=require('./writer'),{digest}=require('./lean'),{check}=require('./arithmetic');
async function convert(book,file,manifest,output,lean,revision){
  check(book&&file&&manifest&&output,'import-map.js BOOK GRAPH.ndjson.gz files.tsv OUTPUT [Lean-version] [commit]');
  const {graph:g,meta}=input(book);
  const rows=fs.readFileSync(manifest,'utf8').trimEnd().split(/\r?\n/).slice(1).map(s=>s.split('\t'));
  const originals=new Map(rows.map(([file,raw,stripped])=>[file,[raw,stripped]]));
  check(originals.size===rows.length&&rows.length===meta.changes.length&&meta.changes.every(c=>{
    const h=originals.get(c.file);return h&&h[0]===c.original&&h[1]===c.stripped;
  }),'Source manifest mismatch');
  const local=new Set(g.nodes.map(n=>n.name)),records=new Map(),ids=new Map();
  const hash=require('node:crypto').createHash('sha256'),raw=fs.createReadStream(file);
  const unzip=zlib.createGunzip();
  raw.on('data',c=>hash.update(c)).on('error',e=>unzip.destroy(e));
  const lines=readline.createInterface({input:raw.pipe(unzip),crlfDelay:Infinity});
  const valid=n=>Number.isSafeInteger(n)&&n>=0&&n<=0xffffffff;
  for await(const line of lines){
    const [id,kind,names,t,v]=JSON.parse(line);
    check(valid(id)&&!records.has(id)&&Array.isArray(names)&&names.length&&names.every(x=>typeof x==='string')&&
      Array.isArray(t)&&Array.isArray(v)&&t.every(valid)&&v.every(valid),'Malformed reference record');
    // Only the principal name is comparable to a source declaration.
    const name=names[0];
    records.set(id,{name,kind,t:Uint32Array.from(t),v:Uint32Array.from(v),group:names.length});
    if(local.has(name)){check(!ids.has(name),'Duplicate constant '+name);ids.set(name,id)}
  }
  check(ids.has(g.target),'Target absent in exported records');
  const seen=new Set([ids.get(g.target)]),axioms=[],groups=[];
  let typeCount=0,valueCount=0;
  for(const id of seen){
    const r=records.get(id);
    check(r,'Missing reachable record '+id);
    if(r.kind==='axiom')axioms.push(r.name);
    typeCount+=r.t.length;valueCount+=r.v.length;
    for(const side of [r.t,r.v])for(const next of side)seen.add(next);
  }
  const dependencies=Object.create(null),roles=Object.create(null);
  for(const [name,id] of ids)if(seen.has(id)){
    const r=records.get(id),pair=new Map();
    if(r.group>1)groups.push(name);
    for(const [side,tag] of [[r.t,'T'],[r.v,'V']])for(const next of side){
      const ref=records.get(next).name;
      if(next!==id&&ids.get(ref)===next)pair.set(ref,pair.has(ref)&&pair.get(ref)!==tag?'TV':tag);
    }
    dependencies[name]=[...pair.keys()];roles[name]=Object.fromEntries(pair);
  }
  const map={format:'rea-proof-map-1',basis:'export',target:g.target,graph:meta.graph,lean,revision,
    sources:meta.changes.map(c=>[c.file,c.original]),archive:hash.digest('hex'),manifest:digest(fs.readFileSync(manifest)),
    closure:{records:seen.size,typeCount,valueCount},axioms,groups,dependencies,roles};
  save(output,JSON.stringify(map)+'\n');
  console.log(JSON.stringify({target:g.target,records:seen.size,matched:Object.keys(dependencies).length,projectEdges:Object.values(dependencies).reduce((a,b)=>a+b.length,0),axioms,archive:map.archive}));
}
if(require.main===module)convert(...process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1});
module.exports=convert;

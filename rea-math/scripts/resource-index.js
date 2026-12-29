'use strict';
// Offline enrichment for exported proof maps. Only the manifest and checked-out
// source files are read. No Lean/Lake execution and no new local proof edges.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const {createHash}=require('node:crypto'),{createGunzip}=require('node:zlib');
const {read,save,json}=require('./writer'),{digest,parse}=require('./lean'),{check}=require('./arithmetic');
const strip=require('./strip');
const unique=x=>[...new Set(x)];
function seeds(plan){
  return unique([plan.opening,...plan.units].flatMap(x=>[x.anchor,x.consumer,...x.refs||[]]));
}
async function routes(archive,roots,known){
  const names=[],ids=new Map(),parts=new Map();
  const lines=require('node:readline').createInterface({input:fs.createReadStream(archive).pipe(createGunzip()),crlfDelay:Infinity});
  for await(const line of lines){
    const [id,,[name],t,v]=JSON.parse(line);
    names[id]=name;
    if(roots.has(name)||name.includes('._proof_')||name.includes('._auxLemma.')){
      ids.set(name,id);parts.set(id,[t,v]);
    }
  }
  const result=[],wanted=new Set();
  for(const root of roots){
    const first=ids.get(root);
    if(first===undefined)continue;
    const seen=new Set([first]),queue=[{ids:[first],roles:[]}];
    for(const x of queue){
      const [t,v]=parts.get(x.ids.at(-1)),roles=new Map(t.map(k=>[k,'T']));
      for(const k of v)roles.set(k,roles.has(k)?'TV':'V');
      for(const [k,role] of roles){
        const n=names[k];
        if(seen.has(k)||known.has(n))continue;
        seen.add(k);
        const y={ids:[...x.ids,k],roles:[...x.roles,role]};
        if(parts.has(k)&&n.startsWith(root+'.')&&y.ids.length<=5){queue.push(y);continue}
        if(!n||n.includes('._')||n.startsWith('_')||n.length>250)continue;
        const leaf=n.split('.').at(-1);
        if(leaf.length<4)continue;
        result.push({...y,path:y.ids.map(j=>names[j])});
        wanted.add(n);
      }
    }
  }
  return {result,wanted};
}
function checkout(dir,lock){
  // Read only committed blobs. An unrelated checkout, dirty file or ambiguous
  // lexical name cannot silently supply a statement for a locked dependency.
  const git=(...args)=>cp.execFileSync('git',['--no-replace-objects','-C',dir,...args],{encoding:'utf8',maxBuffer:32*1024*1024});
  const revision=git('rev-parse','HEAD').trim();
  const pkg=lock.packages.find(x=>x.rev===revision);
  check(pkg&&/^[a-f0-9]{40}$/.test(revision),'Library HEAD missing from lake-manifest.json');
  const files=new Map();
  const root=fs.realpathSync(dir)+path.sep;
  for(const line of git('-c','core.quotePath=false','ls-tree','-r',revision).split('\n')){
    const m=line.match(/^100\d+ blob ([a-f0-9]+)\t(.+\.lean)$/u);
    if(!m)continue;
    const [,blob,file]=m,f=path.resolve(root,file);
    if(!f.startsWith(root)||!fs.existsSync(f)||!fs.realpathSync(f).startsWith(root))continue;
    files.set(file, {f,blob});
  }
  function readSource(file){
    const {f,blob}=files.get(file);
    const raw=fs.readFileSync(f);
    check(createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex')===blob,'Dirty library source '+file);
    return raw;
  }
  return {pkg,revision,files,readSource};
}
function library(dir,lock,wanted){
  const {pkg,revision,files,readSource}=checkout(dir,lock);
  const found=new Map(),duplicate=new Set(),leafs=new Set([...wanted].map(n=>n.split('.').at(-1)));
  for(const file of files.keys()){
    const raw=readSource(file);
    const body=raw.toString();
    if(![...body.matchAll(/\b(?:theorem|lemma|def|abbrev|class|structure)\s+([^\s:({\[]+)/gu)].some(x=>leafs.has(x[1].split('.').at(-1))))continue;
    const cleaned=strip(body).text,lines=cleaned.split('\n');
    for(const {name,kind,start,end} of parse(file,cleaned).nodes){
      if(!wanted.has(name))continue;
      if(found.has(name)){duplicate.add(name);continue}
      const source=lines.slice(start-1,end).map(s=>s.trimEnd()).join('\n');
      const code=(['theorem','lemma'].includes(kind)?source.split(/:=\s*by\b/)[0]:source).trimEnd().slice(0,1700);
      found.set(name,{name,kind,file,start,end:start+code.split('\n').length-1,sha256:digest(raw),code});
    }
  }
  return {name:pkg.name,url:pkg.url,revision,entries:[...found.values()].filter(x=>!duplicate.has(x.name))};
}
async function build(dir,archive,manifest,checkout){
  const get=k=>read(path.join(dir,k)),map=JSON.parse(get('proof-map.json')),design=get('design.json');
  check(map.archive&&map.archive===digest(fs.readFileSync(archive)),'Reference archive hash mismatch');
  const roots=new Set(seeds(JSON.parse(design)));
  for(const k of [...roots])for(const d of map.dependencies[k]||[])roots.add(d);
  const {result,wanted}=await routes(archive,roots,new Set(Object.keys(map.dependencies)));
  const lock=read(manifest),external=library(checkout,JSON.parse(lock),wanted);
  const indexed=new Set(external.entries.map(x=>x.name));
  const paths=result.filter(x=>indexed.has(x.path.at(-1))||/\.inst[A-Z]/.test(x.path.at(-1)));
  const file=path.join(dir,'resources.json');
  save(file,json({archive:map.archive,design:digest(design),lock:digest(lock),external,paths}));
}
function load(run,ctx,options){
  const f=path.join(ctx.dir,'resources.json');
  if(options.archive&&!options.audit&&!fs.existsSync(f)){
    check(options.manifest&&options.library&&ctx.proof?.stats.archive,'Need --proof-map, --manifest and --library with --archive');
    cp.execFileSync(process.execPath,[__filename,ctx.dir,options.archive,options.manifest,options.library],{stdio:'inherit'});
  }
  if(!fs.existsSync(f))return;
  const raw=read(f),index=JSON.parse(raw);
  check(index.design===digest(ctx.get('design.json'))&&index.archive===ctx.proof?.stats.archive,'Wrong resource index');
  if(ctx.meta.questionContext){
    const lib=JSON.parse(ctx.get('question-context.json')).library;
    if(lib)check(lib.revision===index.external.revision&&lib.manifest===index.lock,
      'Statement and proof use different library snapshots');
  }
  run.store('resource-lock.json',json({hash:digest(raw),revision:index.external.revision,lock:index.lock}));
  ctx.resources=index;
}
if(require.main===module)build(...process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1});
module.exports={seeds,load,build,checkout};

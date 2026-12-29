'use strict';
// Recompute derivable facts and compare to the stored round. Does not
// re-run the models or the kernel, or grade the mathematical prose.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict');
const scripts='../../rea-math/scripts/';
const {digest}=require(scripts+'lean'),strip=require(scripts+'strip');
const read=f=>fs.readFileSync(f,'utf8'),get=f=>JSON.parse(read(f));
const v6='output/v6/isp/',v5='output/v5/isp/',report='output/v6/verification.json';
const hash=f=>digest(fs.readFileSync(f));
const inputs=get(v6+'input.json'),old=get(v5+'input.json');
assert.deepEqual(inputs.changes,old.changes);
assert.equal(inputs.graph,old.graph);
const count={files:inputs.changes.length,lines:0,line:0,block:0};
for(const c of inputs.changes){
  const original=read('output/isp/src/'+c.file),r=strip(original);
  assert.equal(digest(original),c.original);
  assert.equal(r.line,c.line);assert.equal(r.block,c.block);
  assert.equal(r.text,read(v6+'src/'+c.file));assert.equal(r.text,read(v5+'src/'+c.file));
  assert.equal(strip(r.text).line+strip(r.text).block,0);
  count.line+=r.line;count.block+=r.block;count.lines+=original.trimEnd().split('\n').length;
}
cp.execFileSync('python3',['benchmarks/v6/trace.py','--check']);
const trace=get(v6+'lean-check.json'),prior=get(v5+'lean-check.json');
const equalEdges=(a,b)=>assert.deepEqual(Object.fromEntries(Object.entries(a).map(([k,v])=>[k,[...v].sort()])),Object.fromEntries(Object.entries(b).map(([k,v])=>[k,[...v].sort()])));
equalEdges(trace.dependencies,prior.dependencies);
const verify=require(scripts+'six').audit(v6);
const witnesses=get(v6+'witnesses/report.json');
assert.equal(witnesses.kernel,'PASS');
assert.equal(witnesses.log,hash(v6+'witnesses/lean.log'));
assert.equal(witnesses.source,hash(v6+'witnesses/Witnesses.lean'));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea-v6-'));
try{
  const d=path.join(tmp,'witnesses');
  const regenerated=require(scripts+'witnesses')(v6,d);
  assert.equal(regenerated.source,witnesses.source);
  assert.deepEqual(get(d+'/witnesses.json'),get(v6+'witnesses/witnesses.json'));
  const log=read(v6+'witnesses/lean.log');
  for(const r of get(d+'/witnesses.json'))assert(log.includes("'REA."+r.name+"' "));
  assert(!/sorryAx|native_decide|error:/.test(log));
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
function stats(dir){
  const results=get(dir+'results.json'), trials=results.trials;
  const rows=trials.flatMap(t=>t.results.map(r=>({...r,n:t.points})));
  const sum=f=>rows.reduce((a,r)=>a+f(r),0);
  return {experiments:trials.length,candidates:rows.length,points:sum(r=>r.n),
    conditions:sum(r=>(r.n-r.undefinedPoints)*r.conditions.length),
    failedCandidates:sum(r=>+(r.failed>0)),witnesses:sum(r=>r.conditions.filter(x=>x.failures).length),
    unresolved:trials.filter(t=>t.unresolved.length).map(t=>t.id)};
}
const v6Stats=stats(v6);assert.equal(v6Stats.witnesses,witnesses.count);
const record=get(v6+'evidence.json');
assert.deepEqual(record.groups.flat(),record.units.map(u=>u.id));
for(const u of record.units){
  assert.deepEqual(u.layers.map(l=>l.level),[0,1,2,3,4,5]);
  for(const p of [u.usePath,u.targetPath].filter(Boolean))for(let i=1;i<p.length;i++)assert(trace.dependencies[p[i-1]].includes(p[i]));
}
const base={};
for(const run of ['isp','targeted']){
  const dir='output/v5/'+run+'/';
  const a=require(scripts+'publish').audit(dir);
  assert.equal(get(dir+'input.json').graph,inputs.graph);
  base[run]={paper:a.paper,sections:a.sections,anchors:a.uniqueCitations,local:stats(dir)};
}
const independent=require('./replay')();
assert.equal(Object.values(independent).reduce((s,v)=>s+v,0),v6Stats.conditions);
for(const line of read('output/v6/manuscript.sha256').trim().split('\n')){
  const [expected,f]=line.split('  ');assert.equal(hash(f),expected);
}
const faults=require('./mutations')();
const snapshot={faults,independent,inputs:count,sourceGraph:inputs.graph,trace:{version:trace.version,modules:inputs.changes.length,
  reachable:trace.reachableDeclarations,axioms:trace.axioms,log:trace.traceHash,previousEdgesMatch:true},
  v5:base,v6:{...verify,local:v6Stats,anchorsOnPath:record.sources.filter(s=>s.onPath).length,
  controls:record.units.reduce((s,u)=>s+u.controls.length,0),
  reviews:record.units.map(u=>[u.id,u.review.referee.source,u.review.referee.recovered,!!u.review.reader.gap])}};
if(process.argv.includes('--record'))fs.writeFileSync(report,JSON.stringify(snapshot,null,2)+'\n',{flag:'wx'});
else assert.deepEqual(get(report),snapshot);
console.log('OK · '+count.files+' modules, '+verify.units+' units, '+v6Stats.conditions+' rational checks, '+witnesses.count+' saved Lean witnesses');


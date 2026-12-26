'use strict';
// Local, deterministic verification. No network or model call.
const {sha,get,cli}=require('./freeze');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict');
const strip=require(cli+'strip'),{digest}=require(cli+'lean'),witnesses=require(cli+'witnesses');
const v='output/v5/',baseline='output/v4/isp/',out=v+'verification.json';
const sources=get(baseline+'input.json').changes;
const count={files:sources.length,line:0,block:0,lines:0};
for(const c of sources){
  const original='output/isp/src/'+c.file,raw=fs.readFileSync(original,'utf8'),t=strip(raw);
  assert.equal(sha(original),c.original);
  assert.equal(digest(t.text),c.stripped);
  assert.equal(t.line,c.line);assert.equal(t.block,c.block);
  assert(!/(--|\/-|-\/)/.test(t.text));
  count.line+=c.line;count.block+=c.block;count.lines+=raw.trimEnd().split('\n').length;
}
function stats(trials){
 const rows=trials.flatMap(t=>t.results.map(r=>({...r,points:t.points})));
 const sum=f=>rows.reduce((n,r)=>n+f(r),0);
 return {probes:trials.length,candidates:rows.length,withFailure:sum(r=>Number(r.failed>0)),
     candidatePoints:sum(r=>r.points),undefined:sum(r=>r.undefinedPoints),conditions:sum(r=>(r.points-r.undefinedPoints)*r.conditions.length),
     failureCertificates:sum(r=>r.conditions.filter(c=>c.failures).length)};
}
const python=(file,...args)=>cp.execFileSync('python3',['benchmarks/v5/'+file,...args],{encoding:'utf8'});
const report={sources:count,graph:sha(baseline+'graph.json'),trace:get(baseline+'lean-check.json').reachableDeclarations,
 independent:{isp:JSON.parse(python('matrix-check.py')),targeted:JSON.parse(python('target-check.py')),'sides/prove':JSON.parse(python('prove-check.py')),'sides/refute':JSON.parse(python('refute-check.py'))},runs:{}};
function checkWitnesses(dir,strategic,stats){
 if(stats.failureCertificates===0)return 0;
 const dest=dir+(strategic?'strategy':'local')+'-witnesses/',r=get(dest+'report.json');
 assert.equal(r.kernel,'PASS');assert.equal(r.source,sha(dest+'Witnesses.lean'));assert.equal(r.log,sha(dest+'lean.log'));
 assert.equal(r.count,stats.failureCertificates);
 const log=fs.readFileSync(dest+'lean.log','utf8');assert(!/sorryAx|native_decide|error:/.test(log));
 for(const e of get(dest+'witnesses.json'))assert(log.includes("'REA."+e.name+"' "));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea-replay-'));
 try{
   const saved=path.join(tmp,'new');
   const run=witnesses(dir,saved,undefined,false,strategic);
   assert.equal(run.hypotheses,r.hypotheses);assert.equal(run.source,r.source);
   assert.equal(sha(path.join(saved,'witnesses.json')),sha(dest+'witnesses.json'));
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 return r.count;
}
assert(fs.existsSync(v+'coordinate-sensitivity.json'));
python('coordinates.py');
let n=0;
for(const id of ['4.0','isp','targeted','sides/prove','sides/refute']){
 const old=id==='4.0',dir=old?baseline:v+id+'/',r={};
 assert.equal(sha(dir+'graph.json'),report.graph);assert.deepEqual(get(dir+'input.json').changes,sources);
 for(const c of sources)assert.equal(sha(dir+'src/'+c.file),c.stripped);
 if(!old){
    const s=get(dir+'scores.json'),d=get(dir+'decision.json');
    if(s.scope==='SKIPPED'){r.skip=d.reason;report.runs[id]=r;continue}
    r.strategy={choice:d.choice,shortlist:s.shortlist,unstable:s.unstable,routes:s.ranking.length,ranking:s.ranking,
      ...stats([...s.primary.trials,...s.stress.trials])};
    if(id in report.independent)assert.equal(report.independent[id].total,r.strategy.conditions);
    n+=checkWitnesses(dir,true,r.strategy);
 }
 if(!id.startsWith('sides/')){
    if(!old){assert(fs.existsSync(dir+'lean-check.json'));python('reuse.py',id)}
    const ev=get(dir+'evidence.json'),trace=get(dir+'lean-check.json');
    r.paper={sections:ev.evidence.length,declarations:trace.cited,outside:trace.citedOutsideTrace,local:stats(get(dir+'results.json').trials)};
    if(!old)n+=checkWitnesses(dir,false,r.paper.local);
 }
 report.runs[id]=r;
}
report.newCertificates=n;
for(const name of ['referee','sides/referee'])if(fs.existsSync(v+name+'/contest-lock.json')){
 const {choice,withinProposal}=get(v+name+'/contest-lock.json');report[name]={choice,withinProposal};
}
if(process.argv[2]==='--record')fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
assert.deepEqual(get(out),report);
console.log('Inputs, cases, comparisons and saved traces reproduced.',count,n);

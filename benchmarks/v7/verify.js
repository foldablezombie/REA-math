'use strict';
// Recompute derivable facts and compare to the stored round. Does not
// re-run the models or the kernel, or grade the mathematical prose.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict');
const recordedSource=require('../recorded-source');
const scripts='../../rea-math/scripts/';
const {digest}=require(scripts+'lean'),strip=require(scripts+'strip');
const read=f=>fs.readFileSync(f,'utf8'),get=f=>JSON.parse(read(f));
const v7='output/v7/isp/',v6='output/v6/isp/',report='output/v7/verification.json';
const hash=f=>digest(fs.readFileSync(f));
const inputs=get(v7+'input.json'),old=get(v6+'input.json');
assert.deepEqual(inputs.changes,old.changes);
assert.equal(inputs.graph,old.graph);
const count={files:inputs.changes.length,lines:0,line:0,block:0};
for(const c of inputs.changes){
  const original=read('output/isp/src/'+c.file),r=strip(original);
  assert.equal(digest(original),c.original);
  assert.equal(r.line,c.line);assert.equal(r.block,c.block);
  assert.equal(r.text,read(v7+'src/'+c.file));assert.equal(r.text,read(v6+'src/'+c.file));
  assert.equal(strip(r.text).line+strip(r.text).block,0);
  count.line+=r.line;count.block+=r.block;count.lines+=original.trimEnd().split('\n').length;
}
cp.execFileSync('python3',['benchmarks/v7/trace.py','--check']);
const trace=get(v7+'lean-check.json'),prior=get(v6+'lean-check.json');
const equalEdges=(a,b)=>assert.deepEqual(Object.fromEntries(Object.entries(a).map(([k,v])=>[k,[...v].sort()])),Object.fromEntries(Object.entries(b).map(([k,v])=>[k,[...v].sort()])));
equalEdges(trace.dependencies,prior.dependencies);
const verify=require(scripts+'seven-run')(v7,{audit:true});
const witnesses=get(v7+'witnesses/report.json');
assert.equal(witnesses.kernel,'PASS');
assert.equal(witnesses.log,hash(v7+'witnesses/lean.log'));
assert.equal(witnesses.source,hash(v7+'witnesses/Witnesses.lean'));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea-v7-'));
try{
  const d=path.join(tmp,'witnesses');
  const regenerated=require(scripts+'witnesses')(v7,d);
  assert.equal(regenerated.source,witnesses.source);
  assert.deepEqual(get(d+'/witnesses.json'),get(v7+'witnesses/witnesses.json'));
  const log=read(v7+'witnesses/lean.log');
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
const evidence=get(v7+'evidence.json'),v7Stats=stats(v7);
assert.equal(witnesses.count,v7Stats.witnesses);
const independent=require('./replay')();
assert.equal(Object.values(independent).reduce((a,b)=>a+b),v7Stats.conditions);
for(const file of ['manuscript','protocol']){
  for(const line of read('output/v7/'+file+'.sha256').trim().split('\n')){
    const [h,p]=line.split('  ');
    assert.equal(h,digest(recordedSource(p)));
  }
}
const legacy=require(scripts+'six').audit(v6);
const target=get(v7+'graph.json').target;
const units=[evidence.entry,...evidence.units];
for(const u of units){
  if(u.id!=='entry')assert.deepEqual(u.layers.map(v=>v.level),[0,1,2,3,4,5]);
  assert.equal(u.usePath[0],u.consumer);
  assert.equal(u.targetPath[0],target);
  assert.equal(u.usePath.at(-1),u.id==='entry'?u.anchor.name:u.anchor);
  assert.equal(u.targetPath.at(-1),u.consumer);
  for(const p of [u.usePath,u.targetPath])for(let i=1;i<p.length;i++)assert(trace.dependencies[p[i-1]].includes(p[i]));
}
for(const [s,infile] of [['scout','problem.txt'],['reader','questions.json'],['edition-reader','edition-questions.json']]){
  const r=get(v7+s+'-run.json');assert.deepEqual(Object.keys(r.inputs.files),[infile]);
}
for(const [key,id] of Object.entries(evidence.runs)){
  assert.equal(id,'codex-exec');
  const r=get(v7+key+'-run.json');
  assert(!Object.keys(r.inputs.files).some(f=>/v6|tao|\.pdf|\.html|\.\.\//i.test(f)));
}
const lab=get(v7+'lab.json');
assert.equal(lab.cases[1].shift.count,4);
assert.equal(lab.cases[1].diag.count,8);
assert.equal(get(v7+'prior-lock.json').preferred,null);
const testRows=prefix=>get(v7+prefix+'questions.json');
for(const set of [testRows(''),testRows('edition-')]){
  assert.equal(set.length,13);
  set.forEach(x=>assert.deepEqual(Object.keys(x),['id','prompt']));
}
assert(read(v7+'paper.html').includes('u²=−z'));
assert(!read(v7+'paper.md').includes('이 근들이 승수의 제곱이다.'));
assert(read(v7+'paper.md').includes('Link.aeval_le'));
assert(!read(v7+'reading.md').includes('편집 정정'));
assert(read(v7+'edition-reading.md').includes('편집 정정'));
const counts=(rows,k)=>Object.fromEntries([...new Set(rows.map(r=>r[k]))].sort().map(x=>[x,rows.filter(r=>r[k]===x).length]));
function reviews(f){
  const rows=get(f+'referee.json');
  return {source:counts(rows,'source'),recovered:counts(rows,'recovered'),gaps:rows.filter(r=>r.gap).map(r=>r.id)};
}
const {common}=require('./common');
const commonTest={};
for(const k of ['v6','v7','tao']){
  const answers=common(k,process.env.TAO_PDF,false);
  commonTest[k]={status:counts(answers,'status'),excludingQ6:counts(answers.filter(r=>r.id!==6),'status'),sha256:hash('output/v7/common-'+k+'.json')};
}
const snapshot={count,graph:inputs.graph,trace:{script:trace.script,axioms:trace.axioms,reachable:trace.reachableDeclarations,constants:Object.keys(trace.dependencies).length},
  verify,legacy,lab:{dimensions:lab.cases.length,models:lab.cases.length*3},independent,
  v6:stats(v6),v7:v7Stats,initial:reviews(v7),edition:reviews(v7+'edition-'),previous:reviews(v6),
  commonTest,checks:{witnesses:hash(v7+'witnesses/report.json'),pdf:hash(v7+'paper.pdf'),opening:hash(v7+'opening.json')}};
if(process.argv.includes('--record'))fs.writeFileSync(report,JSON.stringify(snapshot,null,2)+'\n',{flag:'wx'});
assert.deepEqual(get(report),snapshot);
console.log('7.0 verified',verify.paths,'paths,',independent,'witnesses',witnesses.count,'Tao PDF',process.env.TAO_PDF?'checked':'off-line receipt only');

'use strict';
// Recompute derivable facts and compare to the stored round. Does not
// re-run the models or the kernel, or grade the mathematical prose.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict');
const recordedSource=require('../recorded-source');
const scripts='../../rea-math/scripts/';
const {digest}=require(scripts+'lean'),strip=require(scripts+'strip');
const read=f=>fs.readFileSync(f,'utf8'),get=f=>JSON.parse(read(f));
const v8='output/v8/isp/',v7='output/v7/isp/',report='output/v8/verification.json';
const hash=f=>digest(fs.readFileSync(f));
const inputs=get(v8+'input.json'),old=get(v7+'input.json');
assert.deepEqual(inputs.changes,old.changes);
assert.equal(inputs.graph,old.graph);
const count={files:inputs.changes.length,lines:0,line:0,block:0};
for(const c of inputs.changes){
  const original=read('output/isp/src/'+c.file),r=strip(original);
  assert.equal(digest(original),c.original);
  assert.equal(r.line,c.line);assert.equal(r.block,c.block);
  assert.equal(r.text,read(v8+'src/'+c.file));assert.equal(r.text,read(v7+'src/'+c.file));
  assert.equal(strip(r.text).line+strip(r.text).block,0);
  count.line+=r.line;count.block+=r.block;count.lines+=original.trimEnd().split('\n').length;
}
cp.execFileSync('python3',['benchmarks/v8/trace.py','--check']);
const trace=get(v8+'lean-check.json'),prior=get(v7+'lean-check.json');
const equalEdges=(a,b)=>assert.deepEqual(Object.fromEntries(Object.entries(a).map(([k,v])=>[k,[...v].sort()])),Object.fromEntries(Object.entries(b).map(([k,v])=>[k,[...v].sort()])));
equalEdges(trace.dependencies,prior.dependencies);
const verify=require(scripts+'eight-run')(v8,{audit:true});
const witnesses=get(v8+'witnesses/report.json');
assert.equal(witnesses.kernel,'PASS');
assert.equal(witnesses.log,hash(v8+'witnesses/lean.log'));
assert.equal(witnesses.source,hash(v8+'witnesses/Witnesses.lean'));
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea-v8-'));
try{
  const d=path.join(tmp,'witnesses');
  const regenerated=require(scripts+'witnesses')(v8,d);
  assert.equal(regenerated.source,witnesses.source);
  assert.deepEqual(get(d+'/witnesses.json'),get(v8+'witnesses/witnesses.json'));
  const log=read(v8+'witnesses/lean.log');
  for(const r of get(d+'/witnesses.json'))assert(log.includes("'REA."+r.name+"' "));
  assert(!/sorryAx|native_decide|error:/.test(log));
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
const oldAudit=require(scripts+'seven-run')(v7,{audit:true});
const out='output/v8/',ev=get(v8+'evidence.json');
assert.equal(verify.paths,verify.pivots);assert.equal(verify.pivots,11);
assert.deepEqual(trace.script,prior.script);
for(const line of read(out+'protocol.sha256').trim().split('\n')){
  const [sha,k]=line.split('  ');
  assert.equal(digest(recordedSource(k)),sha);
}
assert(get(v8+'fields.json').some(x=>x.name==='IspMinimal.Link.aeval_le'&&x.line===85));
assert(!Object.values(ev.runs).includes('supplied'));
const names=stage=>Object.keys(get(v8+stage+'-run.json').inputs.files);
assert.deepEqual(names('scout'),['problem.txt']);
assert.deepEqual(names('decide'),['problem.txt','scout.json','observations.json']);
for(const prefix of ['','revision-']){
  assert.deepEqual(names(prefix+'reader'),[prefix+'questions.json']);
  assert.deepEqual(names(prefix+'rebuild'),[prefix+'lesson.md',prefix+'challenges.json']);
  assert.deepEqual(names(prefix+'grade'),['teaching','reader','rebuild'].map(f=>prefix+f+'.json'));
  assert.deepEqual(names(prefix+'zoom'),[prefix+'focus.json']);
  assert(!names(prefix+'source').some(f=>/reader|grade|rebuild|tao|v7\//.test(f)));
}
const approx=require('./replay')(),protocol=require('./protocol.json');
const reconstruction=require(scripts+'eight-replay').run(v8,out+'replay.json',{audit:true});
const mutations=require('./mutations')(),context=require('./context')();
require('./edits');
const checks=Object.fromEntries(['control','v7','v8','tao'].map(k=>[k,require('./compare')(k)]));
checks.edited=require(scripts+'eight-eval').run(protocol,read(v8+'revision-reading.md'),out+'test-edited.json',{audit:true});
const contrasts=get(v8+'contrasts.json'),pairs=[...contrasts.prior,...contrasts.proof].flatMap(x=>x.pairs);
const results=[...get(v8+'observations.json').trials,...get(v8+'results.json').trials];
const samples=results.map(t=>({id:t.id,points:t.points,results:t.results.map(x=>x.passed),conditions:approx[t.id]}));
assert.equal(samples.flatMap(x=>x.results).length,12);
assert.equal(verify.refined+pairs.filter(x=>x.best).length,pairs.length);
const files=['test-control','test-v7','test-v8','test-tao','test-edited','context-rebuild','context-grade','mutations','replay'].map(f=>out+f+'.json');
files.push(v8+'paper.pdf',v8+'witnesses/report.json',v8+'witnesses/lean.log',v8+'witnesses/Witnesses.lean',v8+'witnesses/witnesses.json',v8+'src/lake-manifest.json',v8+'src/lean-toolchain',v8+'src/lakefile.toml',v8+'LICENSE',out+'protocol.sha256');
const record={count,verify,graph:inputs.graph,declarations:get(v8+'graph.json').nodes.length,trace:{reachable:trace.reachableDeclarations,constants:Object.keys(trace.dependencies).length,axioms:trace.axioms,version:trace.version},witnesses:witnesses.count,prior:oldAudit.record,checks,samples,reconstruction,mutations,context,promptChanges:ev.promptChanges,checksums:Object.fromEntries(files.map(f=>[f,hash(f)]))};
if(process.argv.includes('--write'))fs.writeFileSync(report,JSON.stringify(record,null,2)+'\n',{flag:'wx'});
assert.deepEqual(get(report),record);
console.log('8.0 ·',verify.paths,'경로 ·',count.files,'모듈 ·',Object.values(approx).reduce((a,b)=>a+b),'계산 ·',witnesses.count,'실패 예 ·',verify.status);
if(!process.env.TAO_PDF)console.log('타오 PDF 원본 미지정 · 저장된 평가의 해시만 확인');

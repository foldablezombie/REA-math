'use strict';
// Parallel first attempts for independent read-only reviews. Each call has
// its own temporary directory. Validation and replay stay in discovery-stage.
const {Worker,isMainThread,workerData}=require('node:worker_threads');
if(!isMainThread){
  const {stage,provider,instruction,data}=workerData;
  const {parentPort}=require('node:worker_threads');
  try{parentPort.postMessage(require('./writer').invoke(stage,provider,instruction,data,'medium'))}
  catch(e){parentPort.postMessage(null)}
}else if(require.main===module){
  const tasks=JSON.parse(require('node:fs').readFileSync(0,'utf8'));
  Promise.all(tasks.map(t=>new Promise(resolve=>{
    const w=new Worker(__filename,{workerData:t});
    w.once('message',resolve);w.once('error',()=>resolve(null));w.once('exit',()=>resolve(null));
  }))).then(results=>process.stdout.write(JSON.stringify(results)));
}
module.exports=jobs=>{
  const raw=require('node:child_process').execFileSync(process.execPath,[__filename],{input:JSON.stringify(jobs),maxBuffer:32*1024*1024,encoding:'utf8'});
  return JSON.parse(raw);
};

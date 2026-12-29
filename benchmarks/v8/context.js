'use strict';
// Replicate the current layout on the archived edition without changing
// any of its first-stage inputs or assessments.
const {invoke,save,read,json}=require('../../rea-math/scripts/writer');
const {digest}=require('../../rea-math/scripts/lean');
const fs=require('node:fs'),assert=require('node:assert/strict');
function run(audit=true){
  const base='output/v8/',src=f=>read(base+'isp/'+f);
  const lesson=src('revision-lesson.md'),teaching=src('revision-teaching.json'),rows=JSON.parse(teaching);
  const tasks=JSON.parse(src('revision-challenges.json')).map((v,i)=>({id:v.id,before:v.before,need:v.need,exercise:rows[i].exercise.prompt,task:v.task,transfer:v.transfer}));
  function stage(name,files){
    const prompt=src(name+'-prompt.txt'),f=base+'context-'+name+'.json';
    const receipt={prompt:digest(prompt),inputs:Object.fromEntries(Object.entries(files).map(([k,s])=>[k,digest(s)]))};
    if(audit)assert(fs.existsSync(f));
    const result=fs.existsSync(f)?JSON.parse(read(f)).result:JSON.parse(invoke(name,null,prompt,files,'medium'));
    assert.deepEqual(result.map(r=>r.id),rows.map(r=>r.id));
    for(const v of result)if(name==='grade')for(const k of ['first','rebuilt','transfer'])assert(['yes','partial','no'].includes(v[k]));
    else assert(v.answer&&v.transfer);
    const data=json({receipt,result});
    if(fs.existsSync(f))assert.equal(data,read(f));else save(f,data);
    return result;
  }
  const x=stage('rebuild',{'lesson.md':lesson,'challenges.json':json(tasks)});
  const grades=stage('grade',{'teaching.json':teaching,'reader.json':src('revision-reader.json'),'rebuild.json':json(x)});
  return Object.fromEntries(['rebuilt','transfer'].map(k=>[k,grades.filter(x=>x[k]==='yes').length]));
}
if(require.main===module)console.log(run(false));
module.exports=run;

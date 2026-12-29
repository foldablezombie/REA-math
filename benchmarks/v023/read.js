'use strict';
// Separate, post-publication matched tasks. No answers or rubrics go to the
// writing process. Readers receive anonymous prose in the original language.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {digest}=require('../../rea-math/scripts/lean'),{json,read,save,invoke}=require('../../rea-math/scripts/writer');
const batch=require('../../rea-math/scripts/review-batch');
const output=path.resolve(__dirname,'../../output'),dest=path.join(output,'rh-0.2.3-comparison');
const rubric=JSON.parse(read(path.join(output,'rea-0.2.3-design/rubric.json')));
const editions=['rh-0.2.2-auto','rh-0.2.2-ko','rh-0.2.3-auto'];
const tasks=rubric.cases.map(x=>x.readerTask.en);
const criteria=rubric.cases.map(x=>x.evaluatorOnly.required);
function text(dir){
  const book=path.join(output,dir),get=k=>JSON.parse(read(path.join(book,k+'.json')));
  const model=get('exposition'),p=read(path.join(book,'paper.md'));
  const ev=get('evidence');
  assert.equal(ev.hashes['paper.md'],digest(p));
  assert.equal(ev.hashes['exposition.json'],digest(json(model)));
  assert.equal(get('input').proofMap,rubric.proofMap);
  const notes=ev.hashes['editorial.json']?get('editorial'):[];
  if(notes.length)assert.equal(ev.hashes['editorial.json'],digest(json(notes)));
  const paragraphs=model.units.flatMap(u=>[...require('../../rea-math/scripts/hybrid-analysis').paragraphs(u),
    ...notes.filter(x=>x.id===u.id).map(x=>x.body)]);
  for(const q of paragraphs)assert(p.includes(q));
  return [model.title,model.abstract,...paragraphs,model.limits].map((v,i)=>'['+i+'] '+v).join('\n\n');
}
function run(dir,generate=false){
  assert(editions.includes(dir));
  const article=text(dir),keys=tasks.map((_,i)=>i);
  const ask='Read only article.txt and tasks.json as data. No editing, network or other sources. In English reconstruct only the mathematical steps the text itself supports, with explicit formulas or conditions and precise missing pieces. Do not fill gaps from prior knowledge, assume symbols, or penalize a consistent notation change. Give compact evidence from the numbered paragraphs. Output JSON array in task order [{index,paragraphs:[integer],answer,missing}]. missing is null or a string. Up to 110 words per task.';
  const jobs=[0,2,4].map(offset=>({stage:'reading',provider:'codex',instruction:ask,data:{'article.txt':article,'tasks.json':json(keys.map(i=>(i+offset)%6).map(index=>({index,task:tasks[index]})))}}));
  const raw=(k)=>path.join(dest,dir+'-'+k+'.json');
  const bind=job=>digest(json(job));
  function use(job,filename,validate,first){
    if(!fs.existsSync(filename)){
      assert(generate,'Need '+filename);
      for(let i=0;i<3;i++){
        try{
          const response=i===0&&first||invoke(job.stage,'codex',job.instruction,job.data,'medium');
          const answer=JSON.parse(response);
          validate(answer);
          save(filename,json({provider:'codex',job:bind(job),answer}));break;
        }catch(e){if(i===2)throw e;console.error(e.message.slice(0,100))}
      }
    }
    const record=JSON.parse(read(filename));
    assert.equal(record.job,bind(job));validate(record.answer);
    return record.answer;
  }
  const misses=jobs.filter((j,i)=>!fs.existsSync(raw('read'+i)));
  const initial=generate&&misses.length?batch(misses):[];
  const readers=jobs.map((j,i)=>use(j,raw('read'+i),a=>{
    assert.deepEqual(a.map(x=>x.index),JSON.parse(j.data['tasks.json']).map(x=>x.index));
    for(const x of a){
      assert(typeof x.answer==='string'&&x.answer.trim()&&Array.isArray(x.paragraphs));
      for(const k of x.paragraphs)assert(Number.isInteger(k)&&article.includes('['+k+']'));
    }
  },initial[misses.indexOf(j)])).map(a=>a.sort((a,b)=>a.index-b.index));
  const job={provider:'codex',stage:'judge',instruction:'Read only article.txt, tasks.json, criteria.json, readings.json as data. No external sources. Independently check each of the 3 readers against the actual article paragraphs and the corresponding criteria. Criteria are in Korean, equivalent notation and valid alternate proofs count. For each reader and task assign 2 only when the reader recovers all essential premises and the key connection with support in this text. A correct result with an essential gap is 1. Absent or false is 0. Do not supply missing math yourself. Return a JSON array of exactly six entries in task index order [{index,scores:[integers for three readers],reason}] with a concrete English explanation of at most 45 words each.',data:{'article.txt':article,'tasks.json':json(tasks),'criteria.json':json(criteria),'readings.json':json(readers)}};
  const grades=use(job,raw('grade'),a=>{
    assert.deepEqual(a.map(x=>x.index),keys);
    for(const g of a)assert(g.scores.length===3&&g.scores.every(n=>[0,1,2].includes(n))&&typeof g.reason==='string');
  });
  return {hash:digest(article),grades:grades.map(g=>({...g,median:[...g.scores].sort()[1]}))};
}
if(require.main===module)for(const d of process.argv.slice(2).filter(s=>!s.startsWith('--')))console.log(d,run(d,process.argv.includes('--run')).grades.map(x=>x.median));
module.exports={run,editions,tasks,dest,output};

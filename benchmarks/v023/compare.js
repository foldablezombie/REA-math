'use strict';
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {editions,run,output,dest,tasks}=require('./read');
const {read,json}=require('../../rea-math/scripts/writer'),{digest}=require('../../rea-math/scripts/lean');
const {execute}=require('../../rea-math/scripts/discovery');
const {visible}=require('../../rea-math/scripts/motivated');
const sample=require('../v022/rh-sample.json');
const labels=['0.2.2 automatic','0.2.2 edited','0.2.3 automatic'];
const topics=['Weighted sums and pole removal','One-sided Landau criterion','Counting with the weights intact','One family for both volumes','Preserving scales and deriving the exponent','Changing level and choosing a prime class'];
const anchors=[['entry','criterion','remainder','long','estimate','level'],['polar','criterion','identity','height','bound','line'],['criterion','criterion','remainder','long','bound','grh']];
const related=[
  [[],['entry'],[],['short','loss'],['window'],['twist']],
  [[],['polar'],[],['family','loss'],['scale','window'],['entry','twist']],
  [[],[],[],['short','loss'],['scale','window'],['entry','twist']]
];
function measure(name,i){
  const dir=path.join(output,name);
  const raw=file=>read(path.join(dir,file));
  const data=k=>JSON.parse(raw(k+'.json')),meta=data('input'),log=data('review-log'),sources=data('discovery/sources');
  const audit=execute(dir,{audit:true});
  assert.equal(json(audit),raw('audit.json'));
  assert.equal(audit.target,sample.target);assert.equal(audit.proof.archive,sample.archive);
  const gaps=data('open'),notes=meta.editorial?data('editorial'):[];
  const article=visible(data('exposition')),hash=digest(json(article));
  const ids=article.units.map(x=>x.id);
  for(const id of [...anchors[i],...related[i].flat()])assert(ids.includes(id));
  const sampleNames=Object.values(sample.names),available=new Set(sources.map(s=>s.name));
  const grades=run(name);
  const passages=[article.title,article.abstract,...article.units.flatMap(u=>u.paragraphs),...notes.map(n=>n.body),article.limits];
  const archive=fs.readdirSync(path.join(dir,'discovery'),{recursive:true})
    .filter(f=>f.endsWith('.json')).map(f=>JSON.parse(raw(path.join('discovery',f))))
    .concat(fs.readdirSync(dir).filter(f=>f.endsWith('-run.json')).map(f=>JSON.parse(raw(f))))
    .filter(r=>r?.provider&&r?.attempt);
  const translated=(audit.languages||[]).filter(x=>x!==meta.lang).map(x=>data('translations/'+x).values.length);
  const result={name,label:labels[i],anchors:anchors[i],related:related[i],record:audit.record,graph:meta.graph,map:meta.proofMap,
    characters:[...passages.join('\n')].length,words:meta.lang==='en'?passages.join(' ').trim().split(/\s+/).length:null,
    providerRecords:archive.length,recordedAttempts:archive.reduce((n,r)=>n+r.attempt,0),
    translatedFields:translated.reduce((a,b)=>a+b,0),article:hash,language:meta.lang,languages:audit.languages||[meta.lang],units:audit.pivots,clauses:audit.clauses,forks:audit.forks,
    excerpts:sources.length,sampled:sampleNames.filter(n=>available.has(n)).length,sampleSize:sampleNames.length,
    corrections:notes.length,correctionCitations:notes.reduce((a,b)=>a+b.sources.length,0),
    points:audit.points,open:gaps,source:gaps.filter(x=>x.kind==='source').length,reader:gaps.filter(x=>x.kind==='reader').length,
    status:audit.status,grades:grades.grades,readingInput:grades.hash,full:grades.grades.filter(x=>x.median===2).length,
    score:grades.grades.reduce((a,b)=>a+b.median,0)};
  if(i===2){
    assert(!meta.plan&&!meta.reuse&&!meta.editorial&&!fs.existsSync(path.join(dir,'editorial.json')));
    assert.deepEqual(result.languages,['en']);assert(!fs.existsSync(path.join(dir,'translations')));
    assert.equal(audit.article,hash);
    const plan=data('explanation-plan'),rounds=data('rounds'),mapped=data('paragraph-map');
    assert.deepEqual(ids,plan.order);assert.equal(rounds.article,hash);
    assert.equal(mapped.flatMap(x=>x.claims).length,audit.clauses);
    for(const k of ['reader-review','motivation-review','final-reading'])
      assert.deepEqual(Object.keys(data('discovery/'+k).inputs),['article.json']);
    assert.equal(data('discovery/final-reading').inputs['article.json'],hash);
    const last=rounds.decisions.filter(x=>x.accept).at(-1);
    const prefix='discovery/'+(last?'rounds/'+last.round+'/':'');
    for(const k of ['reader-review','motivation-review'])assert.equal(data(prefix+k).inputs['article.json'],hash);
    const spans=data('discovery/extended-sources').chosen;
    const revisits=rounds.decisions.flatMap(d=>data('discovery/rounds/'+d.round+'/retrieval').more);
    const searched=new Set([...available,...spans.map(s=>s.name),...revisits.map(s=>s.name)]);
    Object.assign(result,{searchCount:sampleNames.filter(n=>searched.has(n)).length,
      absentFromSearch:sampleNames.filter(n=>!searched.has(n)),revisits:revisits.length,
      audits:log.map(v=>({id:v.id,source:v.final.status,reader:v.reader.status,motivation:v.motivation.status,holdout:v.holdout.status})),
      rounds,arithmetic:plan.checks.growth,coverage:audit.coverage,designOrder:plan.designOrder,order:plan.order,orderReason:plan.reason,
      alternatives:plan.units.filter(x=>x.alternative).length,inverses:plan.units.filter(x=>x.inverse).length,
      simplifications:plan.units.filter(x=>x.simplify).length,witnesses:plan.objects.length,
      library:audit.library,extended:data('discovery/extended-sources').chosen.length});
  }
  return result;
}
const books=editions.map(measure);
assert.equal(new Set(books.map(x=>x.graph)).size,1);
assert.equal(new Set(books.map(x=>x.map)).size,1);
const result={books,topics,tasks,controls:require('./controls')(false),sample:{revision:sample.revision,archive:sample.archive}};
const contents=json(result);
if(process.argv.includes('--check'))assert.equal(contents,read(path.join(dest,'comparison.json')));
else fs.writeFileSync(path.join(dest,'comparison.json'),contents);
console.table(books.map(b=>({edition:b.label,full:b.full,score:b.score,open:b.open.length})));

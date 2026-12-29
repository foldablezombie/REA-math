'use strict';
// Stress a frozen set of models on new inputs. The caller can change axes
// only. We require disjoint Cartesian products (one disjoint axis suffices).
const path=require('node:path'),{rational,check}=require('./arithmetic');
const {input,save,read,json}=require('./writer'),{digest}=require('./lean');
const {experiments,compute}=require('./trials');
function rerunReport(dir,axesFile){
  const {graph}=input(dir);
  const {spec,result}=experiments(dir,graph);
  const raw=read(axesFile),axes=JSON.parse(raw);
  check(axes&&Object.keys(axes).length&&Object.keys(axes).every(id=>spec.some(h=>h.id===id)),'등록한 실험 ID가 필요합니다.');
  const alternatives=spec.filter(h=>Object.hasOwn(axes,h.id)).map(h=>{
    const domain=axes[h.id];
    check(JSON.stringify(Object.keys(h.domain).sort())===JSON.stringify(Object.keys(domain).sort()),'변수 목록이 다릅니다. '+h.id);
    check(Object.keys(domain).some(k=>{
      const old=new Set(h.domain[k].map(v=>String(rational(v))));
      return domain[k].every(v=>!old.has(String(rational(v))));
    }),'기존 입력과 겹칩니다. '+h.id);
    return {...h,domain};
  });
  const rerun=compute(alternatives,graph);
  const changes=[];
  let cases=0,conditions=0;
  for(const [i,t] of rerun.trials.entries()){
    const before=result.trials.find(x=>x.id===t.id);
    cases+=t.points*t.results.length;conditions+=t.points*t.results.length*alternatives[i].tests.length;
    t.results.forEach((c,j)=>{
      const prev=before.results[j];
      if(prev.verdict!==c.verdict)changes.push({id:t.id,label:c.label,old:prev.verdict,additional:c.verdict,
        witness:c.conditions.find(z=>z.witness)?.witness});
    });
  }
  const summary={cases,conditions,changes};
  return {originalHypotheses:result.hypotheses,axesHash:digest(raw),axes,summary,...rerun};
}
function challenge(dir,axesFile,output){
  const data=rerunReport(dir,axesFile),report=json(data);
  const file=path.resolve(output);
  if(require('node:fs').existsSync(file))check(read(file)===report,'추가 실험 재현 실패');
  else save(file,report);
  return data.summary;
}
module.exports=challenge;
module.exports.rerunReport=rerunReport;

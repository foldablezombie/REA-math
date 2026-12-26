'use strict';
const cp=require('node:child_process'),crypto=require('node:crypto'),path=require('node:path'),fs=require('node:fs');
const {compile,rational,check,cmp,relation}=require('./arithmetic');
const {digest}=require('./lean');
const map=x=>x&&typeof x==='object'&&!Array.isArray(x);
const str=s=>typeof s==='string'&&s.trim()&&s.length<=1800;
const list=(a,min,max)=>Array.isArray(a)&&a.length>=min&&a.length<=max;
const validName=s=>/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(s)&&!['min','max','abs','True','False','None'].includes(s);
const keys=x=>Object.keys(x);
function grid(domain){
  check(map(domain)&&list(keys(domain),1,12),'domain 필요');
  let pts=[[]];
  for(const [k,values] of Object.entries(domain)){
    check(validName(k)&&list(values,1,1024)&&pts.length*values.length<=1024,'정의역 변수 또는 크기 확인 '+k);
    const qs=values.map(rational);
    check(new Set(qs.map(String)).size===qs.length,'정의역 중복 '+k);
    pts=pts.flatMap(pt=>qs.map(q=>[...pt,[k,q]]));
  }
  check(pts.length>=2,'표본이 한 개뿐입니다.');
  return pts;
}
function probe(h,g,samples,shared=false){
  check(map(h)&&str(h.question)&&str(h.bridge)&&str(h.id)&&validName(h.id),'id, question, bridge 확인');
  check(list(h.refs,1,60)&&h.refs.every(r=>g.nodes.some(n=>n.name===r)),'근거 선언 확인 '+h.refs);
  check(list(h.candidates,2,5)&&map(h.metrics)&&list(h.tests,1,5),'후보 2–5개, metrics, 조건 1–5개 필요');
  const pts=grid(h.domain), trace=crypto.createHash('sha256'), patterns=[], measured=new Set(), labels=new Set(), formulas=new Set();
  const results=h.candidates.map((c,idx)=>{
    check(map(c)&&str(c.label)&&!labels.has(c.label)&&map(c.values)&&list(keys(c.values),1,20),'후보 이름 중복 또는 values 누락');
    labels.add(c.label);
    check(keys(c.values).sort().join(' ')===keys(h.candidates[0].values).sort().join(' '),'후보 출력 이름이 다릅니다.');
    const form=JSON.stringify(keys(c.values).sort().map(k=>[k,String(c.values[k]).replace(/ /g,'')]));
    check(shared||!formulas.has(form),'후보 수식 중복 '+c.label);
    formulas.add(form);
    const names=new Set(keys(h.domain));
    const steps=[...Object.entries(c.values),...Object.entries(h.metrics)].map(([k,v])=>{
      check(validName(k)&&!names.has(k)&&names.size<48,'변수 중복 또는 형식 오류 '+k);
      const f=compile(v,names);names.add(k);return [k,f];
    });
    const conditions=h.tests.map(t=>{
      check(str(t.label)&&Object.hasOwn(relation,t.op),'잘못된 비교 연산 '+t.op);
      return [compile(t.lhs,names),compile(t.rhs,names),relation[t.op]];
    });
    const counts=h.tests.map(t=>({label:t.label,failures:0}));
    let passed=0,undefinedPoints=0,firstUndefined;
    const signature=crypto.createHash('sha256'), pattern=[];
    for(const pt of pts){
      const env=new Map(pt), point=Object.fromEntries(pt.map(([k,v])=>[k,String(v)]));
      let record=null;
      try{
        for(const [k,f] of steps)env.set(k,f(env));
        const row=conditions.map(([l,r,ok])=>{
          const a=l(env),b=r(env);return [String(a),String(b),ok(cmp(a,b))];
        });
        record=[[...env.values()].map(String),row];
        if(row.every(t=>t[2]))passed++;
        pattern.push(row.map(t=>+t[2]).join(''));
        row.forEach(([lhs,rhs,ok],i)=>{
          if(!ok){
            counts[i].failures++;
            counts[i].witness??={point,lhs,op:h.tests[i].op,rhs};
          }
        });
      }catch(e){
        if(!(e instanceof RangeError&&e.message==='division by zero'))throw e;
        undefinedPoints++;firstUndefined??=point;pattern.push('?');
      }
      if(samples){
        const index=pattern.length-1;
        if(!idx)samples.push({point,rows:[]});
        samples[index].rows.push(record?.[1]??null);
      }
      signature.update(JSON.stringify(record?.[1]??null)+'\n');
      trace.update(JSON.stringify(record)+'\n');
    }
    measured.add(signature.digest('hex'));patterns.push(pattern);
    const failed=pts.length-passed-undefinedPoints;
    return {label:c.label,verdict:failed?'COUNTEREXAMPLE':undefinedPoints?'UNDEFINED':'NO_COUNTEREXAMPLE_IN_GRID',
      passed,failed,undefinedPoints,firstUndefined,conditions:counts};
  });
  if(shared)check(formulas.size>1,'경쟁 경로의 예측값이 모두 같습니다.');
  const ties=[];
  for(let i=0;i<patterns.length;i++)for(let j=0;j<i;j++)if(patterns[i].join('/')===patterns[j].join('/'))ties.push([results[j].label,results[i].label]);
  const unresolved=[];
  if(measured.size===1)unresolved.push('모든 후보의 측정값이 같습니다. 판정식을 다시 설계해야 합니다.');
  if(ties.length)unresolved.push('같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다.');
  if(!results.some(c=>c.failed))unresolved.push('실패 사례를 찾지 못했습니다. 탐색 범위를 검토하세요.');
  if(results.some(c=>c.undefinedPoints))unresolved.push('정의되지 않은 입력을 판정에서 분리했습니다.');
  if(!results.some(c=>c.passed===pts.length))unresolved.push('모든 조건을 매번 만족한 후보가 없습니다.');
  return {id:h.id,points:pts.length,results,ties,unresolved,trace:trace.digest('hex')};
}
function compute(spec,g,shared=false){
  if(map(spec)&&str(spec.skip)&&keys(spec).length===1)return {scope:'SKIPPED',reason:spec.skip,trials:[]};
  check(list(spec,1,12)&&new Set(spec.map(h=>h.id)).size===spec.length,'중복 없는 경쟁 실험 1–12개 필요');
  const trials=spec.map(h=>{
    try{return probe(h,g,null,shared)}catch(e){throw Error(String(h.id)+' · '+e.message)}
  });
  const r=cp.spawnSync('python3',['-I',path.join(__dirname,'replay.py')],{encoding:'utf8',input:JSON.stringify(spec),timeout:45000});
  check(!r.error&&r.status===0,'독립 검산 실패 '+(r.error?.message||r.stderr?.slice(-600)));
  check(JSON.stringify(JSON.parse(r.stdout))===JSON.stringify(trials.map(x=>x.trace)),'두 계산기의 전수 계산 결과가 다릅니다.');
  return {scope:'FINITE_GRID_ONLY',replay:'BigInt + Fraction',trials};
}
function experiments(dir,g,create=false){
  const read=k=>fs.readFileSync(path.join(dir,k),'utf8');
  const raw=read('hypotheses.json');
  check(raw.length<262144,'실험 파일 크기 한도 초과');
  const spec=JSON.parse(raw), result={hypotheses:digest(raw),...compute(spec,g)};
  const report=JSON.stringify(result,null,2)+'\n';
  const file=path.join(dir,'results.json');
  if(create&&!fs.existsSync(file))fs.writeFileSync(file,report,{flag:'wx',mode:0o600});
  check(read('results.json')===report,'실험 재현 실패. 가설 또는 계산 기록이 변경되었습니다.');
  return {spec:Array.isArray(spec)?spec:[],result};
}
function checkPlanTrials(plan,spec){
  const covered=new Set();
  for(const p of plan){
    check(!p.trials||Array.isArray(p.trials),'trials 배열 필요');
    for(const id of p.trials||[]){
      check(spec.find(h=>h.id===id)?.refs.some(r=>p.refs.includes(r)),'계획의 실험 ID 또는 근거 불일치 '+id);
      covered.add(id);
    }
  }
  const missing=spec.filter(h=>!covered.has(h.id));
  check(!missing.length,'계획에 실험 누락 '+missing.map(h=>h.id).join(', '));
}
module.exports={probe,compute,experiments,checkPlanTrials};

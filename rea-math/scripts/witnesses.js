'use strict';
const path=require('node:path'),cp=require('node:child_process'),fs=require('node:fs');
const {experiments}=require('./trials'),{input,save,json}=require('./writer'),{digest}=require('./lean');
module.exports=function witnesses(dir,dest,axes,verify,strategic=false){
  const {graph}=input(dir);
  let spec,reports,hash;
  if(strategic){
    if(axes)throw Error('전략 검증은 사전에 고정한 두 표본을 사용합니다.');
    const api=require('./strategy'),r=api.verify(dir);
    if(r.scores.scope==='SKIPPED')throw Error('연구 전략 실험을 생략했습니다.');
    spec=api.spec(r.directions);reports=[r.scores.primary,r.scores.stress];hash=r.scores.directions;
  }else{
    const trials=experiments(dir,graph);
    spec=trials.spec;reports=[trials.result];hash=trials.result.hypotheses;
    if(axes)reports.push(require('./challenge').rerunReport(dir,axes));
  }
  const p=cp.spawnSync('python3',['-I',path.join(__dirname,'witnesses.py')],{encoding:'utf8',input:JSON.stringify({spec,reports}),timeout:30000,maxBuffer:32*1024*1024});
  if(p.status!==0||p.error)throw Error(p.error?.message||p.stderr.slice(-500));
  const {source,index}=JSON.parse(p.stdout);
  if(!index.length)throw Error('기록된 실패 증인이 없습니다.');
  const count=reports.flatMap(r=>r.trials.flatMap(t=>t.results.flatMap(c=>c.conditions.filter(k=>k.failures)))).length;
  if(index.length!==count)throw Error('실패 조건 개수 불일치');
  fs.mkdirSync(dest);
  const store=(f,s)=>save(path.join(dest,f),s);
  store('Witnesses.lean',source);
  store('witnesses.json',json(index));
  const audit={scope:'Concrete rational failures only',hypotheses:hash,...(strategic?{stage:"strategy"}:{}),axes:reports[1]?.axesHash,
    count,source:digest(source),kernel:'NOT_RUN'};
  if(verify){
    const run=args=>cp.spawnSync('lean',args,{cwd:dest,encoding:'utf8',timeout:180000,maxBuffer:8*1024*1024});
    const v=run(['--version']);
    if(v.status!==0||v.error)throw Error('Lean을 실행할 수 없습니다. 생성한 Witnesses.lean을 별도로 확인하세요.');
    const r=run(['-j2','Witnesses.lean']),log=(r.stdout||'')+(r.stderr||'');
    store('lean.log',log);
    if(r.status!==0||r.error||!index.every(x=>log.includes("'REA."+x.name+"' depends on axioms:")||log.includes("'REA."+x.name+"' does not depend on any axioms"))||/sorryAx|native_decide/.test(log))
      throw Error('수치 검증이 끝나지 않았습니다. '+(r.error?.message||log.slice(-500)));
    audit.kernel='PASS';audit.version=v.stdout.trim();audit.log=digest(log);
  }
  store('report.json',json(audit));return audit;
};

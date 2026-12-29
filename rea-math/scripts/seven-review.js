'use strict';
const {json}=require('./writer');
const {check}=require('./arithmetic');
const {digest}=require('./lean');
const {build,pathTo}=require('./six-graph');
function first(s,o,lab){
  const answer=[o.criterion,...o.choices.map(c=>[c.label,c.mechanism,c.comparison,c.obstacle].join(' ')),o.decision,o.limit,o.bridge].join('\n\n');
  const split=lab.kind==='basis';
  return {prompt:s.problem+' '+o.question,hint1:s.reduction,hint2:o.criterion,
    answer,transfer:split?'서로 독립인 길이 2와 3의 전진 이동 사슬을 나란히 놓는다. 닫힌 좌표 부분집합의 개수와 거듭제곱으로 닿는 기저벡터 순서쌍 수는 얼마인가? 길이 5의 한 사슬과 비교해 보자.':'문제만 보고 세운 후보 중 하나에서 장애를 찾아라. 어느 가정을 더 검사해야 이 후보로 돌아갈 수 있을까?\n\n'+s.routes[0].construction,
    solution:split?'각 사슬의 꼬리를 독립적으로 택하므로 3 × 4 = 12개다. 사슬을 건널 수 없으므로 0제곱까지 세어 3 + 6 = 9쌍이다. 한 사슬이면 6개와 15쌍이다. 두 사슬의 끝 벡터를 더한 벡터의 직선도 불변이다. 따라서 12는 좌표 부분공간만 센 값이다.':s.routes[0].obstacle+' '+s.uncertainty};
}
function review(api,ctx,draft,o,lab){
  const {scout,put,get,has,opts,src,stage,required,g,hashes,records}=api;
  const intro=first(scout,o,lab);
  const rows=[{unit:'entry',key:o.decision,exercise:intro},...draft.units.map(({m,u})=>({unit:m.id,key:m.key,exercise:u.exercise}))].map((r,i)=>({...r,id:'q'+String(i+1).padStart(2,'0')}));
  put('teaching.json',json(rows));
  put('questions.json',json(rows.map(({id,exercise})=>({id,prompt:exercise.prompt}))));
  const cycle=require('./seven-cycle');
  const extra=lab.kind==='basis'?['### '+cycle.challenge,...cycle.solution]:[];
  const preface=['## 출발점을 고르는 기준',intro.prompt,scout.reduction,intro.answer,'### 문제만 보고 세운 예상',
    ...scout.routes.map(r=>r.label+' · '+r.construction+' '+r.obstacle),scout.reason,scout.uncertainty,o.prior,...extra].join('\n\n');
  put('reading.md',draft.reading.replace('\n\n## ',()=> '\n\n'+preface+'\n\n## '));
  if(opts.until==='questions')return {questions:rows.length};
  function validate(a,judge=false){
    check(Array.isArray(a)&&a.length===rows.length,'검토 개수 불일치');
    a.forEach((v,i)=>{
      check(v.id===rows[i].id,'과제 순서 또는 식별자 확인 '+rows[i].id);
      if(!judge)return required(v,'answer');
      required(v,'note');
      check(['supported','uncertain','conflict'].includes(v.source)&&['yes','partial','no'].includes(v.recovered),'판정 확인 '+v.id);
      if(v.gap!==null)required(v,'gap');
    });
  }
  const reader=stage('reader',['questions.json'],v=>validate(v));
  if(opts.until==='reader')return {answered:reader.length};
  const referee=stage('referee',[...src,'reading.md','teaching.json','questions.json','reader.json','mapping.json','opening.json','lab.json','results.json'],v=>validate(v,true));
  if(opts.until==='referee')return {reviewed:referee.length};
  const trace=has('lean-check.json')?JSON.parse(get('lean-check.json')):null;
  for(const k of ['input.json',...(trace?['lean-check.json']:[])])hashes[k]=digest(get(k));
  const e=build(ctx,draft,trace,reader.slice(1),referee.slice(1));
  e.version='7.0';
  const edges=trace?.dependencies||Object.fromEntries(g.nodes.map(n=>[n.name,n.deps]));
  const usePath=pathTo(edges,o.consumer,o.anchor),targetPath=pathTo(edges,g.target,o.consumer);
  const {code,...anchor}=ctx.anchor(o.anchor);
  const openingIssues=[];
  if(!usePath||!targetPath)openingIssues.push('첫 전략의 사용 경로 미확인');
  if(referee[0].source!=='supported')openingIssues.push('원문 대조 '+referee[0].source);
  const exercises=[{id:'entry',review:{reader:reader[0],referee:referee[0],issues:openingIssues}},...e.units];
  exercises.forEach((u,i)=>{
    const {gap,recovered}=referee[i];
    u.review.issues=u.review.issues.filter(s=>!s.startsWith('동기 복원 '));
    if(gap)u.review.issues.push(gap);
    if(recovered!=='yes')u.review.issues.push('해설 전 응답 '+recovered);
    u.fingerprint=digest(json([u.fingerprint,rows[i],i===0?[anchor,o,scout,lab,usePath,targetPath]:null]));
  });
  e.entry={...exercises[0],anchor,consumer:o.consumer,usePath,targetPath,selected:o.selected,prior:scout.preferred};
  e.unresolved=e.units.filter(u=>u.review.issues.length).map(u=>u.id);
  e.trialIssues=ctx.trials.result.trials.flatMap(t=>t.unresolved.map(reason=>({trial:t.id,reason})));
  e.trialScope=ctx.trials.result.scope;
  const issues=exercises.flatMap(u=>u.review.issues.map(reason=>({id:u.id,reason})));
  issues.push(...e.trialIssues,...e.warnings.map(reason=>({target:g.target,reason})));
  e.state=issues.length?'REVIEW_REQUIRED':'REVIEWED';
  e.runs=records;
  // Never replace a tested question, reader response or verdict in the record.
  // Editorial context is shown separately, and is excluded from the first test.
  const notes=has('annotations.json')?JSON.parse(get('annotations.json')):null;
  if(notes){
    check(notes.teaching===hashes['teaching.json']&&notes.referee===hashes['referee.json'],'편집 메모의 원고 또는 검토 기록 불일치');
    hashes['annotations.json']=digest(get('annotations.json'));
    check(Array.isArray(notes.items),'편집 목록 누락');
    const seen=new Set();
    for(const item of notes.items){
      const idx=rows.findIndex(r=>r.id===item.id);
      check(idx!==-1&&!seen.has(item.id),'편집 문항 번호 확인');
      seen.add(item.id);required(item,'reason');
      check(item.context||item.clarification,'보충 내용 누락');
      for(const k of ['context','clarification'])if(item[k]!==undefined)required(item,k);
      rows[idx].editorial=item;
      const u=idx?e.units[idx-1]:e.entry;
      u.fingerprint=digest(json([u.fingerprint,item]));
    }
    e.annotated=[...seen];
    require('./seven-edition')(api,draft,rows);
    if(notes.retest===true){
      const revised=stage('reader',['edition-questions.json'],v=>validate(v),true);
      const verdict=stage('referee',[...src,'edition-reading.md','edition-teaching.json','edition-questions.json','edition-reader.json','mapping.json','opening.json','lab.json','results.json'],v=>validate(v,true),true);
      e.edition=verdict.map((v,i)=>({id:v.id,unit:rows[i].unit,reader:revised[i],referee:v}));
      put('initial-review.json',json(issues));
      const current=issues.filter(x=>!x.id);
      for(const item of e.edition){
        const v=item.referee;
        const u=item.unit==='entry'?e.entry:e.units.find(t=>t.id===item.unit);
        const add=reason=>current.push({id:item.unit,edition:true,reason});
        if(!u.usePath||!u.targetPath)add('사용 경로 미확인');
        if(v.gap)add(v.gap);
        if(v.source!=='supported')add('원문 대조 '+v.source);
        if(v.recovered!=='yes')add('해설 전 응답 '+v.recovered);
      }
      issues.splice(0,issues.length,...current);
      e.state=issues.length?'REVIEW_REQUIRED':'REVIEWED';
    }
  }
  if(opts.until==='edition')return {edited:e.annotated,retested:e.edition?.length};
  const files=require('./seven-render')({ctx,draft,e,rows,o,scout,lab,preface});
  for(const [k,v] of Object.entries({...files,'open.json':json(issues)}))put(k,v);
  e.hashes={...hashes};
  put('evidence.json',json(e));
  return {version:7,target:g.target,units:e.units.length,levels:6,exercises:rows.length,lab:lab.kind,
    basis:e.origin,paths:exercises.filter((u,i)=>{const r=i?u:e.entry;return r.usePath&&r.targetPath}).length,
    axioms:trace?.axioms,trials:ctx.trials.spec.length,issues:issues.length,status:e.state,semanticCheck:e.semantics,
    record:hashes['evidence.json']};
}
module.exports=review;

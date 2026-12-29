'use strict';
// Six views of a common claim. Narrative order, dependency edges and the
// display tree have different semantics. Never infer one from another.
const fs=require('node:fs'), path=require('node:path');
const {input,read,save,json}=require('./writer');
const {digest}=require('./lean');
const {check}=require('./arithmetic');
const {experiments}=require('./trials');
const normalize=s=>s.replace(/\s+/g,' ').trim();
const text=(v,name,min=1)=>check(typeof v==='string'&&v.trim().length>=min&&v.length<=32000,'필드 확인 '+name);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function ensure(dir,k,s){
  const f=path.join(dir,k);
  if(fs.existsSync(f))check(read(f)===s,'기록과 다시 계산한 값이 다릅니다. '+k);
  else save(f,s);
}
function context(dir,trials){
  const {graph,meta}=input(dir);
  const {g,proof}=require('./proof-index').load(dir,meta,graph);
  check([6,7,8].includes(meta.version),'6.0 입력이 필요합니다.');
  const get=k=>read(path.join(dir,k));
  const by=new Map(g.nodes.map(n=>[n.name,n]));
  const lines=new Map(g.modules.map(m=>[m.file,get('src/'+m.file).split(/\r\n?|\n/)]));
  const routes=Object.fromEntries(Object.keys(g.routes).map(name=>[name,[]]));
  for(const n of g.nodes)if(Object.hasOwn(routes,n.name))
    for(const d of n.deps)routes[d].push(n.name);
  const anchor=name=>{
    const n=by.get(name);
    check(n,'미등록 선언 '+name);
    const code=lines.get(n.file).slice(n.start-1,n.end).join('\n');
    return {name,file:n.file,start:n.start,end:n.end,sha256:digest(code),code};
  };
  return {dir,g,meta,get,by,routes,anchor,lines,proof,trials:trials||experiments(dir,g)};
}
function mapUnits(ctx,items){
  const {g,routes,anchor,trials}=ctx;
  const seen=new Set(), anchors=new Set(), pending=new Set(trials.spec.map(x=>x.id));
  check(Array.isArray(items)&&items.length>=1&&items.length<=150,'해설 단위 1–150개 필요');
  for(const item of items){
    const {id,title,key,anchor:a,quote,consumer:c,refs,trials:ids}=item;
    check(typeof id==='string'&&/^[a-zA-Z][a-zA-Z0-9_-]{0,49}$/.test(id)&&!seen.has(id),'중복 또는 잘못된 ID '+id);
    seen.add(id);text(title,id+'.title');text(key,id+'.key',8);
    check(Object.hasOwn(routes,a)&&!anchors.has(a),'경로에 없는 선언 또는 중복 '+a);
    anchors.add(a);
    check(a===g.target?c===a:routes[a].includes(c),id+' 도입과 사용처가 연결되지 않습니다. '+a+' → '+c+' 선택지 '+json(routes[a]));
    text(quote,id+'.quote',3);check(quote.length<=500,id+' 인용 길이 제한');
    const raw=normalize(anchor(a).code);
    check(raw.includes(normalize(quote)),id+' 원문 인용 오류 '+quote+' 실제 선언 '+raw.slice(0,650));
    check(Array.isArray(refs)&&Array.isArray(ids),id+' refs, trials 배열 필요');
    refs.forEach(anchor);
    for(const t of ids){
      const x=trials.spec.find(h=>h.id===t);
      check(pending.delete(t)&&x.refs.some(r=>[a,c,...refs].includes(r)),id+' 실험 중복 또는 근거 불일치 '+t);
    }
  }
  check(items.at(-1).anchor===g.target,'마지막 단위에서 목표 정리를 다루세요.');
  check(!pending.size,'실험 연결 누락 '+[...pending]);
  return items;
}
module.exports={context,mapUnits,ensure};

// Restricted transcription checks. Only compare whole, simple conjuncts,
// never arbitrary subexpressions or inequalities inside a negation.
function relation(s){
  const v=s.trim().replace(/\\(?:leq?|geq?|neq?)(?![a-zA-Z])/g,t=>({'l':'≤','g':'≥','n':'≠'})[t[1]])
    .replace(/\\(?:cdot|times)(?![a-zA-Z])/g,'*').replace(/\\\|/g,'‖')
    .replace(/\\(mu|tau|xi|eta|zeta|gamma)(?![a-zA-Z])/g,(_,x)=>({mu:'μ',tau:'τ',xi:'ξ',eta:'η',zeta:'ζ',gamma:'γ'})[x])
    .replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/!=/g,'≠');
  const m=v.match(/^([^=><≤≥≠]+)([=><≤≥≠])([^=><≤≥≠]+)$/u);
  if(!m)return null;
  function term(t){
    const a=t.trim().replace(/\s*([*+/])\s*/g,'$1').replace(/^(\d+)\s*(\p{L})$/u,'$1*$2');
    if(/^(?:\d+|[\p{L}_][\p{L}\p{N}_]*|‖\p{L}‖|\d+\/\d+|\d+\*\p{L}(?:\+\d+)?)$/u.test(a))return a;
  }
  const l=term(m[1]),r=term(m[3]),o=m[2];
  if(!l||!r||l===r)return null;
  const rev={'>':'<','<':'>','≤':'≥','≥':'≤','=':'=','≠':'≠'};
  return l<=r?[l,r,o]:[r,l,rev[o]];
}
function guard(quote,claim,statement=''){
  const pool=[quote,...statement.split(/[∧,:]/u)];
  const expected=pool.flatMap(x=>{
    const v=relation(x)||relation(x.match(/^\(\w+\s*:\s*([^()]+)\)$/u)?.[1]||'');
    return v?[v]:[];
  });
  const checked=[];
  for(const raw of [claim,...Array.from(claim.matchAll(/\$([^$]+)\$/g),m=>m[1])]){
    const found=relation(raw);
    if(!found)continue;
    const matches=expected.filter(v=>v[0]===found[0]&&v[1]===found[1]);
    if(!matches.length)continue;
    check(matches.some(v=>v[2]===found[2]),'핵심 관계식 방향 또는 등호 불일치 '+raw);
    checked.push(found);
  }
  return checked;
}
const kinds={loss:'추정 손실',sample:'유한 실험',counterexample:'대안의 반례',open:'남은 조건'};
function compose(ctx,doc){
  const t=ctx.meta?.lang?require('./locales').dict(ctx.meta.lang):null;
  const mapping=mapUnits(ctx,JSON.parse(ctx.get('mapping.json')));
  const {inline}=require('./publish');
  for(const k of ['title','abstract']){text(doc[k],k);inline(doc[k])}
  check(Array.isArray(doc.units)&&doc.units.length===mapping.length,'계획과 단위 수 불일치');
  const units=mapping.map((m,i)=>{
    const u=doc.units[i];
    for(const k of ['id','anchor','quote'])check(m[k]===u[k],m.id+' 계획과 '+k+' 불일치. 요구값 '+m[k]);
    const fields=['why','strategy','concept','given','claim','derivation','use'];
    for(const k of fields){text(u[k],m.id+'.'+k,3);inline(u[k])}
    check(!m.trials.length||u.alternative?.kind==='sample',m.id+' 표본 해석이 필요합니다.');
    if(u.alternative!==null){
      check(Object.hasOwn(kinds,u.alternative?.kind),m.id+' 대안의 종류를 확인하세요.');
      text(u.alternative.text,m.id+'.alternative',5);inline(u.alternative.text);
    }
    const controls=guard(m.quote,u.claim,ctx.by.get(m.anchor).statement);
    const observations=m.trials.map(id=>{
      const h=ctx.trials.spec.find(x=>x.id===id),result=ctx.trials.result.trials.find(x=>x.id===id);
      return require('./observations').observation({h,t:result},esc,t);
    });
    const alt=u.alternative?(t?require('./locales').kind(t,u.alternative.kind):kinds[u.alternative.kind])+' · '+u.alternative.text:'';
    const paragraphs=[u.why,u.strategy,u.concept,alt,u.given,u.claim,u.derivation,u.use].filter(Boolean);
    if(observations.length)for(const p of paragraphs)
      check(!/\d+\s*\/\s*\d+\s*(?:건|회|개|통과|성공|실패|위반)|(?:전부|모두|전원)\s*(?:통과|성공|실패|위반)/.test(p),m.id+' 표본 통계는 검산 기록에서만 삽입합니다.');
    const md=['## '+m.id+' · '+m.title,...paragraphs.slice(0,-4),...observations.map(o=>o.md.trim()),...paragraphs.slice(-4)].join('\n\n');
    return {m,u,md,observations,controls};
  });
  const reading=['# '+doc.title,doc.abstract,...units.map(u=>u.md)].join('\n\n')+'\n';
  return {title:doc.title,abstract:doc.abstract,units,reading};
}
function checkReader(draft,rows){
  check(Array.isArray(rows)&&rows.length===draft.units.length,'독자 응답 개수');
  for(const [i,r] of rows.entries()){
    const {m,md}=draft.units[i];
    check(r.id===m.id,'독자 ID 불일치 '+m.id);
    for(const k of ['choice','why','use','quote'])text(r[k],r.id+'.'+k,k==='quote'?8:1);
    check(normalize(md).includes(normalize(r.quote)),r.id+' 본문에 없는 인용 '+r.quote);
    if(r.gap!==null)text(r.gap,r.id+'.gap');
  }
}
function checkReferee(draft,rows){
  check(Array.isArray(rows)&&rows.length===draft.units.length,'검토 응답 개수');
  rows.forEach((r,i)=>{
    check(r.id===draft.units[i].m.id&&['supported','uncertain','conflict'].includes(r.source)&&
      ['yes','partial','no'].includes(r.recovered),'검토 판정 오류 '+draft.units[i].m.id);
    text(r.note,r.id+'.note',4);
  });
}
Object.assign(module.exports,{compose,checkReader,checkReferee,kinds,guard});

// A sealed report is reproducible without model calls. A supplied response
// lacking a receipt is explicitly distinguished from a recorded invocation.
function materialize(dir){
  const ctx=context(dir), {get,g,meta}=ctx;
  const has=k=>fs.existsSync(path.join(dir,k));
  const parse=k=>JSON.parse(get(k));
  const hashes={},runs={};
  const record=k=>hashes[k]=digest(get(k));
  for(const k of ['input.json','routes.json','results.json','reading.md'])record(k);
  check(get('routes.json')===json(ctx.routes),'사용처 색인 변경');
  const draft=compose(ctx,parse('exposition.json'));
  check(draft.reading===get('reading.md'),'검토 대상 본문이 다릅니다.');
  const reader=parse('reader.json'), referee=parse('referee.json');
  checkReader(draft,reader);checkReferee(draft,referee);
  const src=['index.txt',...g.modules.map(m=>'src/'+m.file)],materials=[...src,'hypotheses.json','results.json'];
  const sets={hypotheses:src,mapping:[...materials,'routes.json'],exposition:[...materials,'mapping.json'],
    reader:['reading.md'],referee:[...materials,'reading.md','reader.json','mapping.json']};
  for(const [name,files] of Object.entries(sets)){
    const k=name+'-run.json', out=name+'.json';
    record(out);
    if(!has(k)){runs[name]='supplied';continue}
    const r=parse(k);
    check(r.output===hashes[out]&&r.inputs.prompt===digest(get(name+'-prompt.txt'))&&
      json(r.inputs.files)===json(Object.fromEntries(files.map(f=>[f,digest(get(f))]))),'생성 입출력 기록과 불일치 '+name);
    record(k);runs[name]=r.provider;
  }
  const trace=has('lean-check.json')?parse('lean-check.json'):null;
  if(trace)record('lean-check.json');
  const evidence=require('./six-graph').build(ctx,draft,trace,reader,referee);
  evidence.trialIssues=ctx.trials.result.trials.flatMap(t=>t.unresolved.map(reason=>({trial:t.id,reason})));
  if(evidence.trialIssues.length)evidence.state='REVIEW_REQUIRED';
  const report=require('./six-render')(ctx,draft,evidence);
  for(const [k,v] of Object.entries(report))hashes[k]=digest(v);
  evidence.runs=runs;evidence.hashes=hashes;
  evidence.trialScope=ctx.trials.result.scope;
  const issues=evidence.units.flatMap(u=>u.review.issues.map(reason=>({id:u.id,reason})));
  issues.push(...evidence.trialIssues);
  for(const reason of evidence.warnings)issues.push({target:g.target,reason});
  if(issues.length)evidence.state='REVIEW_REQUIRED';
  const files={...report,'evidence.json':json(evidence),'open.json':json(issues)};
  const summary={version:6,target:g.target,units:draft.units.length,levels:6,groups:evidence.groups.length,
    sources:evidence.sources.length,paths:evidence.units.filter(x=>x.usePath&&x.targetPath).length,
    basis:evidence.origin,axioms:trace?.axioms,trials:ctx.trials.spec.length,issues:issues.length,
    status:evidence.state,semanticCheck:evidence.semantics,record:digest(files['evidence.json'])};
  return {files,summary};
}
function publish(dir,audit=false){
  const {files,summary}=materialize(dir);
  for(const [k,v] of Object.entries(files)){
    const f=path.join(dir,k);
    if(audit||fs.existsSync(f))check(read(f)===v,'기존 결과와 불일치 '+k);
  }
  if(!audit)for(const [k,v] of Object.entries(files))ensure(dir,k,v);
  return summary;
}
function preview(dir){
  const ctx=context(dir);
  ensure(dir,'routes.json',json(ctx.routes));
  if(!fs.existsSync(path.join(dir,'exposition.json')))return {index:'routes.json'};
  const draft=compose(ctx,JSON.parse(ctx.get('exposition.json')));
  ensure(dir,'reading.md',draft.reading);
  return {readerInput:'reading.md',units:draft.units.length};
}
Object.assign(module.exports,{preview,publish,audit:dir=>publish(dir,true)});

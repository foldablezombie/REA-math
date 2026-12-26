'use strict';
const path=require('node:path'),fs=require('node:fs');
const {digest}=require('./lean'),{input,read,checkPlan,json,save}=require('./writer');
const katex=require('../assets/katex/katex.min.js');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function inline(s){
  let output='',pos=0;
  for(const m of s.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$|`([^`\n]+)`|\*\*([^*\n]+)\*\*/g)){
    const t=s.slice(pos,m.index);
    if(t.includes('$'))throw Error('닫히지 않은 수식 '+t.slice(-80));
    output+=esc(t);
    if(m[3])output+='<code>'+esc(m[3])+'</code>';
    else if(m[4])output+='<strong>'+inline(m[4])+'</strong>';
    else output+=katex.renderToString((m[1]||m[2]).trim(),{displayMode:!!m[1],throwOnError:true,strict:'ignore',trust:false,maxSize:20,maxExpand:1000});
    pos=m.index+m[0].length;
  }
  if(s.slice(pos).includes('$'))throw Error('닫히지 않은 수식 '+s.slice(-80));
  return output+esc(s.slice(pos));
}
function htmlBody(s){
  return s.split(/\n\s*\n/).filter(x=>x.trim()).map(block=>{
    if(block.startsWith('### '))return '<h3>'+inline(block.slice(4))+'</h3>';
    if(block.startsWith('> '))return '<blockquote>'+inline(block.slice(2))+'</blockquote>';
    return '<p>'+inline(block)+'</p>';
  }).join('\n');
}
function validate(text,g,plan,trials,research){
  checkPlan(plan,g);
  const names=new Map(g.nodes.map(n=>[n.name,n])), used=new Set();
  const [head,...chunks]=text.trim().replaceAll('\r','').split(/^## /m);
  if(!head.startsWith('# ')||!chunks.length||!head.includes('\n')||/^@lean /m.test(head))throw Error('제목, 초록, ## 절을 확인하세요.');
  const [title,...intro]=head.slice(2).trim().split('\n');
  const abstract=intro.join('\n').trim();
  if(!abstract||!title.trim())throw Error('제목과 초록 필요');
  inline(title);htmlBody(abstract);
  const sections=chunks.map((s,i)=>{
    const [heading,...body]=s.trim().split('\n');
    const marker=body.pop()?.trim();
    if(!/^@lean\s+\S/.test(marker)||!body.join('').trim()||!heading.trim()||/^@lean\b/m.test(body.join('\n')))throw Error('절 '+(i+1)+'의 끝에 @lean 선언 목록 한 줄이 필요합니다.');
    const refs=[...new Set(marker.slice(5).trim().split(/\s+/))];
    for(const key of refs){
      if(!names.has(key))throw Error('근거로 적힌 이름이 색인에 없습니다. '+key);
      used.add(key);
    }
    const content=body.join('\n').trim();
    inline(heading);htmlBody(content);
    return {heading,content,refs};
  });
  if(!used.has(g.target))throw Error('본문의 @lean 목록 중 하나에 목표 정리 '+g.target+'가 필요합니다.');
  const uncovered=plan.filter(p=>!p.refs.some(ref=>used.has(ref)));
  if(uncovered.length)throw Error('본문에서 빠진 계획의 근거 '+uncovered.map(p=>p.refs[0]).join(', '));
  if(trials)require('./observations').connect(sections,plan,trials);
  if(research)require('./strategy-note').connect(sections,plan,research);
  return {title,abstract,sections,used:[...used]};
}
function render(dir,origin){
  const get=f=>read(path.join(dir,f)), {meta,graph:g}=input(dir);
  const plan=JSON.parse(get('plan.json')), draft=get('draft.md');
  const research=meta.version===5?require('./strategy').verify(dir):null;
  const trials=meta.version>=4?require('./trials').experiments(dir,g):null;
  const {title,abstract,sections,used}=validate(draft,g,plan,trials,research);
  const names=new Map(g.nodes.map(n=>[n.name,n]));
  const ref=key=>{
    const n=names.get(key),file=n.file.split('/').map(encodeURIComponent).join('/');
    return {name:key,file:n.file,start:n.start,end:n.end,url:(meta.base?meta.base+'/':'src/')+file+'#L'+n.start+'-L'+n.end,
      source:digest(get('src/'+n.file).split(/\r?\n/).slice(n.start-1,n.end).join('\n'))};
  };
  if(meta.base&&!/^https:\/\/[A-Za-z0-9._/-]+$/.test(meta.base))throw Error('잘못된 출처 URL');
  const evidence=sections.map(({heading,content,refs},i)=>({section:i+1,heading,body:digest(content),...(trials?{trials:sections[i].observations.map(o=>o.t.id)}:{}),anchors:refs.map(ref)}));
  const warning=g.warnings.length?'주의 · 원문에 증명 공백이나 추가 가정의 후보가 있습니다. '+g.warnings.map(w=>w.name+' ('+w.markers.join(', ')+')').join(', '):'';
  const note='교육을 위해 재구성한 발견 경로다. Lean 선언 링크는 근거 위치를 표시한다. 해설의 수학적 의미는 별도로 검토해야 한다.';
  const version=research?'5.0':trials?'4.0':'3.0';
  // Earlier paper.html files are part of byte-for-byte audit records.
  const tag=(meta.project==='REA-lean4'?'REA-lean4':'REA · TAO PROOF')+'　 /　 '+version;
  const rows=sections.map((s,i)=>{
    const refs=evidence[i].anchors;
    const obs=(s.observations||[]).map(x=>require('./observations').observation(x,esc));
    if(s.research)obs.unshift(require('./strategy-note').note(s.research,esc));
    const md='## '+(i+1)+'. '+s.heading+'\n\n'+s.content+obs.map(x=>x.md).join('')+'\n\n'+refs.map(a=>'[`'+a.name+'`]('+a.url+')').join(' · ');
    const html='<section id="s'+(i+1)+'"><h2><small>'+String(i+1).padStart(2,'0')+'</small>'+inline(s.heading)+'</h2>'+htmlBody(s.content)+obs.map(x=>x.html).join('')+'<aside><b>Lean 근거</b> '+refs.map(a=>'<a href="'+esc(a.url)+'" title="'+esc(a.file)+' '+a.start+'–'+a.end+'">'+esc(a.name.split('.').at(-1))+'</a>').join(' ')+'</aside></section>';
    return {html,md};
  });
  const md=['# '+title,abstract,warning,...rows.map(r=>r.md),'---',note].filter(Boolean).join('\n\n')+'\n';
  const vendor=path.join(__dirname,'../assets/katex');
  const css=read(path.join(vendor,'katex.min.css')).replace(/src:url\(fonts\/([A-Za-z0-9_-]+\.woff2)\)[^}]+/g,(_,name)=>'src:url(data:font/woff2;base64,'+fs.readFileSync(path.join(vendor,'fonts',name)).toString('base64')+') format("woff2")');
  const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><style>'+css+read(path.join(__dirname,'paper.css'))+(meta.layout===2?read(path.join(__dirname,'equations.css')):'')+(trials?read(path.join(__dirname,'trials.css')):'')+'</style></head><body><main><header><span>'+tag+'</span><code>'+esc(g.target)+'</code></header><h1>'+inline(title)+'</h1><div class="abstract">'+htmlBody(abstract)+'</div>'+(warning?'<blockquote>'+esc(warning)+'</blockquote>':'')+'<nav>'+sections.map((s,i)=>'<a href="#s'+(i+1)+'">'+(i+1)+'　'+inline(s.heading)+'</a>').join('')+'</nav>'+rows.map(r=>r.html).join('\n')+'<footer>'+esc(note)+'<details><summary>KaTeX 0.16.22 · MIT</summary><pre>'+esc(read(path.join(vendor,'LICENSE')))+'</pre></details></footer></main></body></html>';
  const strategy=research?{lock:research.hash,choice:research.decision.choice,scope:research.scores.scope,
    routes:research.directions.routes?.length||0,probes:research.directions.probes?.length||0,
    shortlist:research.scores.shortlist,unstable:research.scores.unstable,
    section:sections.findIndex(s=>s.research)+1,comparison:plan.find(p=>p.comparison).comparison}:undefined;
  const manifest={version,strategy,...(trials?{experiments:{scope:trials.result.scope,reason:trials.result.reason,
    forks:trials.spec.length,candidates:trials.spec.reduce((n,t)=>n+t.candidates.length,0),
    candidatePoints:trials.result.trials.reduce((n,t)=>n+t.points*t.results.length,0),
    withCounterexample:trials.result.trials.flatMap(t=>t.results).filter(c=>c.failed).length,
    replay:trials.result.replay}}:{}),origin,target:g.target,scope:'source anchors only; no semantic or kernel verdict',modules:g.modules.length,lines:g.modules.reduce((a,m)=>a+m.lines,0),declarations:g.nodes.length,lexicalReachable:Object.keys(g.routes).length,anchors:used.length,
    sha256:{...(trials?{hypotheses:digest(get('hypotheses.json')),results:digest(get('results.json'))}:{}),input:digest(get('input.json')),plan:digest(get('plan.json')),draft:digest(draft),markdown:digest(md),html:digest(html)},
    warnings:g.warnings,evidence};
  return {'paper.md':md,'paper.html':html,'evidence.json':json(manifest)};
}
function publish(dir,origin='session'){
  const files=render(dir,origin);
  for(const k in files)if(fs.existsSync(path.join(dir,k)))throw Error('이미 발행된 파일입니다. '+k);
  for(const k in files)save(path.join(dir,k),files[k]);
  return audit(dir);
}
function audit(dir){
  const get=k=>read(path.join(dir,k)),m=JSON.parse(get('evidence.json'));
  const files=render(dir,m.origin);
  for(const k in files)if(get(k)!==files[k])throw Error('입력 및 결과 재대조 실패 '+k);
  let record;
  if(fs.existsSync(path.join(dir,'lean-check.json'))){
    const k=JSON.parse(get('lean-check.json'));
    if(k.target!==m.target||k.graph!==JSON.parse(get('input.json')).graph||!Array.isArray(k.axioms)||
       !Object.hasOwn(k.dependencies,k.target))throw Error('별도 Lean 기록이 현재 원문과 대응하지 않습니다.');
    const cited=[...new Set(m.evidence.flatMap(s=>s.anchors.map(a=>a.name)))];
    record={sourceMode:k.sourceMode,mode:k.mode||'lake build',version:k.version,axioms:k.axioms,additionalAxioms:k.axioms.filter(a=>!['propext','Classical.choice','Quot.sound'].includes(a)),
      citedOutsideTrace:cited.filter(c=>!Object.hasOwn(k.dependencies,c)).sort(),scope:'Saved trace, not re-run by audit-paper'};
  }
  return {target:m.target,strategy:m.strategy,experiments:m.experiments,modules:m.modules,lines:m.lines,declarations:m.declarations,sections:m.evidence.length,uniqueCitations:m.anchors,warnings:m.warnings,sourceCheck:'PASS',semanticCheck:'NOT_CHECKED',kernelCheck:record?'SEPARATE_RECORD':'NOT_CHECKED',leanRecord:record,paper:m.sha256.markdown};
}
module.exports={validate,render,publish,audit};

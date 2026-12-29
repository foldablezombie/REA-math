'use strict';
const fs=require('node:fs'),path=require('node:path');
const {read}=require('./writer');
const {inline,esc,htmlBody}=require('./publish');
const labels=['원문','추론','보조정리','개념','전략','동기'];
function render(ctx,draft,record){
  const katex=path.join(__dirname,'../assets/katex');
  const css=read(path.join(katex,'katex.min.css')).replace(/src:url\(fonts\/([A-Za-z0-9_-]+\.woff2)\)[^}]+/g,(_,name)=>'src:url(data:font/woff2;base64,'+fs.readFileSync(path.join(katex,'fonts',name)).toString('base64')+') format("woff2")')
    +['paper','equations','trials','six'].map(f=>read(path.join(__dirname,f+'.css'))).join('\n');
  const {base}=ctx.meta;
  if(base&&!/^https:\/\/[A-Za-z0-9._/-]+$/.test(base))throw Error('원문 URL 확인');
  const url=n=>(base?base+'/':'src/')+n.file.split('/').map(encodeURIComponent).join('/')+'#L'+n.start+'-L'+n.end;
  const index=new Map(draft.units.map(({m},i)=>[m.id,{n:String(i+1).padStart(2,'0'),title:m.title}]));
  const link=id=>'<a href="#s-'+id+'">'+index.get(id).n+'　'+esc(index.get(id).title)+'</a>';
  const grouped=record.groups.map(ids=>'<div>'+ids.map(link).join('')+'</div>').join('');
  const trace=record.origin==='lean-constants'?'Lean 상수 추적':'이름 기반 추정';
  const notice='수학적 동기는 교육 목적으로 재구성했습니다. 원문의 선언 간 관계와 표본 계산을 검사했습니다. 자연어 해설은 형식 검증 대상에 포함되지 않습니다.';
  const review=(record.unresolved.length?'검토가 필요한 절　'+record.unresolved.map(id=>index.get(id).n).join(' · '):'독자 검토 기록 포함')+(record.trialIssues.length?'　 /　 유한 실험 미결 '+record.trialIssues.length+'건':'');
  const sections=draft.units.map(({m,u,observations,md},i)=>{
    const r=record.units[i], {reader,referee,issues}=r.review;
    const layer=(k,body)=>'<div class="layer" data-level="'+k+'"><b>L'+k+'　'+labels[k]+'</b>'+body+'</div>';
    const paths=(m.anchor===m.consumer?[r.targetPath]:[r.usePath,r.targetPath]).map(p=>p?[...p].reverse().map(esc).join(' → '):'경로 미확인');
    const sources=r.sources.map((name,j)=>{
      const n=ctx.anchor(name);
      const lines=n.code.split('\n').map((s,k)=>'<span'+(!j&&k+n.start>=r.span[0]&&k+n.start<=r.span[1]?' class="pin"':'')+'><i>'+(n.start+k)+'</i>'+esc(s)+'</span>').join('\n');
      const tag=!j?'핵심':name===m.consumer?'사용':'관련';
      return {html:'<details class="code"'+(!j?' open':'')+'><summary>'+tag+'　'+esc(name)+'</summary><a href="'+url(n)+'">'+esc(n.file)+' '+n.start+'–'+n.end+' ↗</a><pre>'+lines+'</pre></details>',md:'['+esc(name)+']('+url(n)+')'};
    });
    const comparisons=observations.map((o,j)=>{
      const h=ctx.trials.spec.find(x=>x.id===m.trials[j]);
      const lines=Object.entries(h.domain).map(([k,v])=>k+' ∈ {'+v.join(', ')+'}');
      const defs=values=>Object.entries(values).map(([k,v])=>k+' = '+v).join('\n');
      const candidates=h.candidates.map(c=>c.label+'\n'+defs(c.values));
      const tests=h.tests.map(t=>t.label+' · '+t.lhs+' '+t.op+' '+t.rhs);
      const math=[lines.join('\n'),...candidates,defs(h.metrics),tests.join('\n')].filter(Boolean);
      return o.html+'<details class="formula"><summary>표본 범위와 후보별 계산식</summary><pre class="exact">'+esc(math.join('\n\n'))+'</pre></details>';
    }).join('');
    const body=layer(5,htmlBody(u.why))+layer(4,htmlBody(u.strategy))+layer(3,htmlBody(u.concept)+
      (u.alternative?'<blockquote><strong>'+require('./six').kinds[u.alternative.kind]+'</strong>'+htmlBody(u.alternative.text)+'</blockquote>':'')+comparisons)+
      '<div class="invariant"><small>가정</small>'+htmlBody(u.given)+'<small>결론</small>'+htmlBody(u.claim)+'</div>'+
      layer(1,htmlBody(u.derivation))+
      layer(2,'<small>이 결과가 쓰이는 곳</small>'+htmlBody(u.use))+
      layer(0,'<small>'+trace+'</small><p class="path">'+paths.join('<br>')+'</p><small>대조한 원문 구간 · '+r.span.join('–')+'행</small><pre class="exact">'+esc(m.quote)+'</pre>'+sources.map(x=>x.html).join(''));
    const more=record.version==='8.0'?require('./eight-render').review(r,i+1):record.version==='7.0'?require('./seven-render').review(r.review,m.key)+'<a href="workshop.html#q'+(i+2)+'">직접 풀어 보기 ↗</a>':'<details class="review"><summary>'+(issues.length?'추가 검토 필요':'검토 기록')+'　·　'+esc(referee.recovered)+'</summary><h3>독자가 읽은 선택과 이유</h3><p>'+esc(reader.choice)+' '+esc(reader.why)+' '+esc(reader.use)+'</p><q>'+esc(reader.quote)+'</q><h3>숨겨 둔 핵심 질문과 원문 대조</h3><p>'+esc(m.key)+'</p><p>'+esc(referee.note)+'</p>'+issues.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>';
    const related=[['선행 결과',r.parents],['다음 사용처',r.children]].filter(([,v])=>v.length).map(([label,v])=>'<div>'+label+'　'+v.map(link).join(' ')+'</div>').join('');
    return {html:'<section id="s-'+m.id+'"><h2><small>'+index.get(m.id).n+'</small>'+esc(m.title)+'</h2>'+(record.version==='8.0'?require('./eight-render').pivot(r):'')+body+'<aside>'+related+'<button class="inspect">원문과 경로 보기</button>'+more+'</aside></section>',
      md:md+'\n\n'+sources.map(s=>s.md).join(' · ')+(issues.length?'\n\n> 검토 필요 · '+issues.map(esc).join(' / '):'')};
  });
  const buttons=labels.map((s,k)=>'<button data-depth="'+k+'" aria-pressed="'+(k===1)+'">L'+k+' '+s+'</button>').reverse().join('');
  const html='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(draft.title)+'</title><style>'+css+'</style></head><body><main id="top">'+
    '<header><span>'+require('./project').title(ctx.meta)+'　 /　 6.0</span><code>'+esc(record.target)+'</code></header><h1>'+inline(draft.title)+'</h1><div class="abstract">'+htmlBody(draft.abstract)+'</div><p class="meta">'+trace+'　 /　 '+sections.length+'개 단위　 /　 '+review+'</p>'+
    record.warnings.map(s=>'<blockquote>'+esc(s)+'</blockquote>').join('')+
    '<nav>'+grouped+'</nav><div class="controls" aria-label="읽기 깊이">'+buttons+'</div>'+
    '<p class="guide">왼쪽부터 한 단계씩 펼쳐 읽습니다. 가정과 결론은 모든 단계에서 유지됩니다.</p>'+
    sections.map(s=>s.html).join('\n')+
    '<footer>'+notice+'<details><summary>KaTeX 0.16.22 · MIT</summary><pre>'+esc(read(path.join(katex,'LICENSE')))+'</pre></details></footer></main><a class="up" href="#top">↑ 목차</a>'+
    '<script>'+read(path.join(__dirname,'six-ui.js'))+'</script></body></html>';
  const md=['# '+draft.title,draft.abstract,trace+' · '+review,...record.warnings,...sections.map(s=>s.md),notice].join('\n\n')+'\n';
  return {'paper.md':md,'paper.html':html};
}
module.exports=render;

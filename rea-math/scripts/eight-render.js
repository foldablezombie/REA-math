'use strict';
const path=require('node:path'),{json,read}=require('./writer'),{digest}=require('./lean');
const {htmlBody,esc}=require('./publish'),{labels}=require('./eight-proof');
const asset=f=>read(path.join(__dirname,f));
const p=s=>'<p>'+esc(s)+'</p>';
function pivot(u){
  return '<div class="pivot8">'+Object.entries(labels).map(([k,label])=>'<div><strong>'+label+'</strong>'+htmlBody(u.pivot[k])+'</div>').join('')+'</div>';
}
function review(u,i){
  const r=u.review,g=r.grade;
  return '<details class="review"><summary>근거와 독자 검토 · '+esc(r.referee.source)+(r.issues.length?' · 재검토':'')+'</summary>'+
    '<h3>원문 판정</h3>'+p(r.referee.note)+r.checks.map(x=>'<h3>확대 검토 · '+esc(x.status)+'</h3>'+p(x.anchor)+'<pre class="exact">'+esc(x.quote)+'</pre>'+p(x.check)+p(x.lesson)).join('')+
    '<h3>첫 풀이 · '+g.first+'</h3>'+p(r.reader.answer)+'<h3>발상 재구성 · '+g.rebuilt+'</h3>'+p(r.rebuild.answer)+
    '<h3>조건을 바꾼 풀이 · '+g.transfer+'</h3>'+p(r.rebuild.transfer)+p(g.note)+r.issues.map(p).join('')+'</details>'+
    '<a href="workshop.html#q'+(i+1)+'">이 발상을 직접 도출하기 ↗</a>';
}
function render({api,ctx,draft,e,o,rows,pre}){
  const name=require('./project').title(ctx.meta);
  const out=require('./six-render')(ctx,draft,e);
  if(e.entry.review.issues.length)for(const k of ['paper.md','paper.html'])
    out[k]=out[k].replace('검토가 필요한 절　','검토가 필요한 절　00 · ').replace('독자 검토 기록 포함','검토가 필요한 절　00');
  const s=api.prior,summary=s.experiment.skip?p(s.experiment.skip):require('./observations').observation({h:s.experiment,t:api.observations.trials[0]},esc).html;
  const pick=s.routes.find(x=>x.id===s.preferred)?.label||'선택 보류';
  const choices=o.choices.map(c=>'<div class="option"><h3>'+esc(c.label)+'</h3>'+p(c.mechanism)+p(c.comparison)+p(c.obstacle)+'</div>').join('');
  const entry='<div id="s-entry"><h2><small>00</small>어떤 성질을 먼저 시험할까</h2>'+p(s.problem)+p(s.reduction)+p(s.criterion)+
    '<h3>증명을 열기 전에 정한 기준</h3>'+p(s.observable)+p(s.reject)+s.routes.map(r=>'<strong>'+esc(r.label)+'</strong>'+p(r.construction)+p(r.obstacle)).join('')+summary+
    '<h3>첫 판정 · '+esc(pick)+'</h3>'+[s.reason,s.rival,s.falsifier,s.uncertainty].map(p).join('')+
    '<h2>증명에서 다시 찾은 출발점</h2>'+o.prior.split(/\n\n/).map(p).join('')+'<blockquote>'+p(o.question)+'</blockquote>'+p(o.criterion)+choices+
    '<div class="invariant"><small>선택과 대가</small>'+p(o.decision)+p(o.limit)+'</div>'+p(o.bridge)+
    '<aside><details><summary>첫 구성의 Lean 근거</summary>'+p(o.anchor+' → '+o.consumer)+'<pre class="exact">'+esc(o.quote)+'</pre></details>'+review(e.entry,0)+'</aside></div>';
  const banner='<div class="cta"><a href="workshop.html">먼저 풀어 보기 ↗</a>　'+rows.length+'가지 발상　·　<a href="PROOF.md">근거 색인 ↗</a></div>';
  const status=e.edited?'<div class="edit8"><strong>검토 후 편집본</strong>　초기 원고와 판정을 따로 보존했습니다. 처음과 지문이 달라진 과제 '+e.promptChanges.length+'개가 있습니다.<details><summary>편집 근거</summary>'+e.edits.map(x=>p(x.unit+' · '+x.reason)).join('')+'</details></div>':'';
  const exercises=rows.map(({exercise:x},i)=>'<div class="exercise"><h3>'+String(i).padStart(2,'0')+'　스스로 도출하기</h3>'+htmlBody(x.prompt)+'<details><summary>힌트와 풀이</summary>'+htmlBody(x.hint1)+htmlBody(x.hint2)+htmlBody(x.answer)+'</details><strong>조건을 바꾸면</strong>'+htmlBody(x.transfer)+'<details><summary>응용 풀이</summary>'+htmlBody(x.solution)+'</details></div>');
  const appendix='<div class="appendix"><h2>발상 연습</h2>'+exercises.join('')+'</div>';
  const css=asset('seven.css')+asset('eight.css');
  out['paper.html']=out['paper.html'].replace(' /　 6.0',' /　 8.0').replace('</style>',()=>css+'</style>').replace('</header>',()=>'</header>'+banner).replace('<nav>',()=>status+entry+'<nav>').replace('<footer>',()=>appendix+'<footer>');
  out['paper.md']=out['paper.md'].replace('\n\n## ',()=> '\n\n'+(e.edited?'[편집 이력](edits.json) · ':'')+'[발상별 전환](proof/timeline.md)\n\n'+pre+'\n\n## ')+
    '\n## 발상 연습\n\n'+rows.map(({unit,exercise:x})=>['### '+unit,x.prompt,'힌트 1　'+x.hint1,'힌트 2　'+x.hint2,'풀이　'+x.answer,'응용　'+x.transfer,'응용 풀이　'+x.solution].join('\n\n')).join('\n\n')+'\n';
  out['workshop.html']=require('./seven-render').workshop(rows,{kind:'none'},out['paper.html'].split('<style>')[1].split('</style>')[0],digest(json(rows)),ctx.meta)
    .replace(name+' 7.0',name+' 8.0').replace(' /　 7.0',' /　 8.0').replace("key='rea7:","key='rea8:").replace("a.download='rea7-","a.download='rea8-");
  return out;
}
module.exports=Object.assign(render,{review,pivot});

'use strict';
const {read,json}=require('./writer');
const {digest}=require('./lean');
const {esc,htmlBody}=require('./publish');
const asset=name=>read(require('node:path').join(__dirname,name));
const cycle=require('./seven-cycle');
const p=s=>'<p>'+esc(s)+'</p>';
function review(r,key){
  const {reader,referee,issues}=r;
  return '<details class="review"><summary>첫 검토 · 과제만 받은 AI의 답과 원문 대조　·　'+esc(referee.recovered)+'</summary>'+
    p(reader.answer)+'<h3>핵심 추론</h3>'+p(key)+p(referee.note)+issues.map(p).join('')+'</details>';
}
function proof(){
  return [
    '대각선의 고윳값이 서로 다르면 왜 좌표 부분공간만 남을까? 각 고윳값 하나에서 1이고 나머지에서는 0인 보간다항식을 대각 작용소에 대입하면 해당 좌표로의 사영을 얻는다. 불변부분공간은 다항식에도 불변이므로 자기 벡터의 각 좌표 성분을 모두 포함한다. 따라서 가능한 부분공간은 양 끝을 포함해 2ᵈ개다.',
    '한 줄로 잇는 이동에서는 영공간이 아닌 불변부분공간을 잡자. 그 안의 벡터들에서 0이 아닌 성분이 처음 나타날 수 있는 가장 이른 위치를 i라 하자. 그 위치를 달성한 벡터를 끝까지 이동하면 첫 비영 위치가 한 칸씩 밀린다. 이렇게 얻은 벡터들은 삼각행렬을 이루어 i부터 끝까지를 생성한다. 따라서 가능한 것은 꼬리들과 영공간, 모두 d+1개다.',
    '그런데 한 사슬에서도 마지막 벡터에서 첫 벡터로 돌아오는 길은 없다. 거듭제곱에서 기저벡터 쌍의 절반가량이 보인다는 계산은 임의의 두 벡터 사이의 상쇄나 작은 섭동 아래에서의 비용을 다루지 않는다.'
  ];
}
function table(lab){
  if(lab.kind!=='basis')return '';
  return '<div class="table7"><table><caption>0제곱 포함 · 두 끝 부분공간 포함</caption><thead><tr><th>차원</th><th>대각<br>불변공간</th><th>한 사슬<br>불변공간</th><th>대각<br>도달 쌍</th><th>한 사슬<br>도달 쌍</th></tr></thead><tbody>'+
    lab.cases.filter(t=>[2,3,4,8].includes(t.d)).map(t=>'<tr>'+[t.d,t.diag.count,t.shift.count,t.diag.reached,t.shift.reached].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+proof().map(p).join('');
}
function entry({scout:s,o,lab,e}){
  const path=e.entry.targetPath&&e.entry.usePath?[...e.entry.targetPath,...e.entry.usePath.slice(1)].reverse().map(esc).join(' → '):'사용 경로 미확인';
  const a=e.entry.anchor;
  const byId=(arr,id)=>esc(arr.find(x=>x.id===id)?.label||'선택 보류');
  const choices=o.choices.map(c=>'<div class="option"><h3>'+esc(c.label)+'</h3>'+p(c.mechanism)+p(c.comparison)+'<strong>남은 장애</strong>'+p(c.obstacle)+'</div>').join('');
  return '<div id="s-entry"><h2><small>00</small>첫 시도는 무엇을 개선해야 할까</h2>'+
    '<blockquote>'+p(s.problem)+p(o.question)+'</blockquote>'+p(s.reduction)+
    '<h3>문제만 보았을 때　·　'+byId(s.routes,s.preferred)+'</h3>'+
    s.routes.map(r=>'<strong>'+esc(r.label)+'</strong>'+p(r.construction)+p(r.obstacle)).join('')+
    p(s.reason)+p(s.uncertainty)+'<h3>증명을 읽고 다시 고른 기준</h3>'+p(o.prior)+p(o.criterion)+choices+
    table(lab)+'<div class="invariant"><small>출발점　 /　'+byId(o.choices,o.selected)+'</small>'+p(o.decision)+'</div>'+p(o.limit)+(lab.kind==='basis'?'<h3>'+cycle.challenge+'</h3>'+cycle.solution.map(p).join(''):'')+p(o.bridge)+
    '<aside><details><summary>출발점의 근거와 사용 경로</summary><p>'+esc(a.file)+'　'+a.start+'–'+a.end+'</p><pre class="exact">'+esc(o.quote)+'</pre><p class="path">'+path+'</p></details>'+review(e.entry.review,o.decision)+'</aside></div>';
}
function note(item,k){
  return item?.[k]?'<div class="note7"><strong>편집 보충　·　'+esc(item.reason)+'</strong>'+htmlBody(item[k])+'</div>':'';
}
function workshop(rows,lab,css,hash,meta){
  const name=require('./project').title(meta);
  function panel({exercise:x,unit,editorial},i){
    const aid=lab.kind==='basis'&&i===0?'<div id="bench"><label>차원　<select id="dimension">'+lab.cases.map(r=>'<option'+(r.d===3?' selected':'')+'>'+r.d+'</option>').join('')+'</select></label><p>행은 출발점, 열은 도착점입니다. 숫자는 처음 닿는 거듭제곱의 차수, 점은 도달 불가를 뜻합니다.</p><div id="matrices"></div>'+proof().map(p).join('')+'<details><summary>'+cycle.challenge+'</summary>'+cycle.solution.map(p).join('')+'</details></div>':'';
    // Show model-specific choices only after the unassisted attempt.
    // Avoid disclosing the last cyclic-subspace exercise in the opening hint.
    const hint=aid?'한 벡터에 작용소를 거듭 적용해 보세요. 얻어지는 벡터의 선형결합으로 처음에 없던 좌표를 만들 수 있을까요?':x.hint1;
    const predict=aid?'<fieldset id="predict"><legend>세 좌표에서 수로 예측하기</legend><p>대각 모형의 고윳값은 모두 다릅니다. 이동은 세 번째 좌표에서 멈춥니다. 0제곱도 허용하고 영공간과 전체 공간도 셉니다.</p>'+
      ['대각의 불변 좌표공간 수','이동의 불변 좌표공간 수','대각에서 닿는 순서쌍 수','이동에서 닿는 순서쌍 수'].map((s,j)=>'<label>'+s+'<input type="number" min="0" max="9" step="1" aria-label="'+s+'"></label>').join('')+
      '<button id="test">예측 확인</button><output id="feedback" aria-live="polite"></output></fieldset>':'';
    const attempt=(k,label)=>'<label for="'+k+i+'">'+label+'</label><textarea id="'+k+i+'" rows="4" maxlength="12000" placeholder="계산이나 막힌 지점도 좋습니다."></textarea>';
    return '<article hidden data-unit="'+unit+'"><h2 tabindex="-1">'+(i?'어떤 한 걸음이 필요한가':'어디에서 시작할까')+'</h2>'+htmlBody(x.prompt)+(aid?'':note(editorial,'context'))+
      '<div class="hints"><div hidden>'+htmlBody(hint)+(aid?note(editorial,'context'):'')+'</div><div hidden>'+htmlBody(x.hint2)+predict+'</div></div>'+
      attempt('draft','내가 생각한 이유')+
      '<div class="actions"><button class="hint">힌트 1</button><button class="reveal solid" disabled>내 답 고정 후 해설 보기</button></div>'+
      '<div class="answer" hidden><h3>한 가지 도출 과정</h3>'+htmlBody(x.answer)+note(editorial,'clarification')+aid+
      '<a href="paper.html#s-'+unit+'">본문과 Lean 근거 보기 ↗</a><h2>조건을 바꾸면</h2>'+htmlBody(x.transfer)+attempt('apply','바뀐 조건에서의 답')+
      '<button class="solve solid" disabled>응용 풀이 대조</button><div class="solution" hidden>'+htmlBody(x.solution)+
      '<label>두 답을 비교한 뒤 고르세요　<select class="rating"><option value="">기록 전</option><option>이유까지 도출</option><option>일부 도출</option><option>다시 시도</option></select></label></div></div></article>';
  }
  const data=json({hash,cases:lab.cases}).replaceAll('<','\\u003c');
  return '<!doctype html><html lang="ko"><head><meta name="viewport" content="width=device-width, initial-scale=1"><meta charset="utf-8"><title>발상 연습 · '+name+' 7.0</title><style>'+css+'</style></head><body><main data-work>'+
    '<header><span>'+name+'　 /　 7.0</span><span id="step"></span></header><h1>발상을 직접 찾아보기</h1>'+
    '<p class="guide7">먼저 답을 적어 보세요. 힌트를 쓰면 그 직전까지의 생각도 기록됩니다. 평가는 스스로 합니다.</p>'+
    '<div id="jump"></div><div id="score" role="status"></div>'+rows.map(panel).join('')+
    '<div class="actions"><button id="back">← 이전</button><button id="next">다음 →</button><button id="download">내 기록 저장</button></div>'+
    '<footer><span id="storage"></span>　<button id="reset">기록 초기화</button>　<a href="paper.html">해설 논문</a><p>풀이를 드러내는 연습용 화면입니다. 내보낸 파일에는 입력한 글이 담깁니다.</p><details><summary>KaTeX · MIT</summary><pre>'+esc(asset('../assets/katex/LICENSE'))+'</pre></details></footer></main>'+
    '<script type="application/json" id="payload">'+data+'</script><script>'+asset('seven-ui.js')+'</script></body></html>';
}
function render(info){
  const {ctx,draft,e,rows,lab,preface}=info;
  const out=require('./six-render')(ctx,draft,e);
  if(e.edition){
    for(const k of ['paper.html','paper.md'])out[k]=out[k].replace('검토가 필요한 절','초기 검토에서 지적된 절');
  }
  const panel=e.edition?'<details class="review"><summary>편집 보충과 재검토 기록</summary>'+p('첫 검토의 지적은 보존했습니다. 보충된 버전으로 독자와 원문 대조를 다시 실행했습니다.')+
    e.edition.map((v,i)=>'<a href="#s-'+v.unit+'">'+String(i).padStart(2,'0')+'　'+esc(v.referee.source)+' · '+esc(v.referee.recovered)+'</a>'+p(v.referee.note)+(v.referee.gap?p('추가 검토 · '+v.referee.gap):'')).join('')+'</details>':'';
  const banner='<div class="cta"><a href="workshop.html">제목과 해설을 가리고 먼저 풀기　↗</a>　'+rows.length+'개 과제와 응용 문제</div>';
  const exercises=rows.map(({exercise:x,editorial},i)=>'<div class="exercise"><h3>'+String(i).padStart(2,'0')+'　스스로 도출하기</h3>'+htmlBody(x.prompt)+note(editorial,'context')+'<details><summary>힌트와 풀이</summary>'+htmlBody(x.hint1)+htmlBody(x.hint2)+htmlBody(x.answer)+note(editorial,'clarification')+'</details><strong>응용</strong>'+htmlBody(x.transfer)+'<details><summary>응용 풀이</summary>'+htmlBody(x.solution)+'</details></div>');
  const append='<div class="appendix"><h2>발상 연습</h2>'+exercises.join('')+'</div>';
  const css=asset('seven.css');
  out['paper.html']=out['paper.html'].replace(' /　 6.0',' /　 7.0').replace('</style>',()=>css+'</style>').replace('</header>',()=>'</header>'+banner).replace('<nav>',()=>panel+entry(info)+'<nav>').replace('<footer>',()=>append+'<footer>');
  const surplus=lab.kind==='basis'?proof():[];
  out['paper.md']=out['paper.md'].replace('\n\n## ',()=> '\n\n'+[preface,...surplus].join('\n\n')+'\n\n## ')+
    '\n## 발상 연습\n\n'+rows.map(({unit,exercise:x,editorial})=>['### '+unit,x.prompt,editorial?.context?'편집 보충　'+editorial.context:'','힌트 1　'+x.hint1,'힌트 2　'+x.hint2,'풀이　'+x.answer,editorial?.clarification?'편집 보충　'+editorial.clarification:'','응용　'+x.transfer,'응용 풀이　'+x.solution].join('\n\n')).join('\n\n')+'\n';
  out['workshop.html']=workshop(rows,lab,out['paper.html'].split('<style>')[1].split('</style>')[0],digest(json(rows)),ctx.meta);
  return out;
}
module.exports=render;
module.exports.review=review;
module.exports.workshop=workshop;

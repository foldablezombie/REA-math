'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {questions,common}=require('./common');
const {esc}=require('../../rea-math/scripts/publish');
const base='output/v7/', read=k=>JSON.parse(fs.readFileSync(base+k));
const verify=read('verification.json'),ed=read('isp/edition-referee.json'),raw=read('isp/referee.json');
const sets=['v6','v7','tao'],names=['6.0','7.0 초고','타오 v2'];
const docs=sets.map(k=>common(k,null,false));
const lab=read('isp/lab.json');
const page=n=>'https://arxiv.org/pdf/2612.21477v2#page='+n;
const parts=[
 ['문제를 벡터 쌍으로 바꾸기','orth','target',5,'두 해설 모두 직교여공간으로 반례를 배제한다. 타오는 다항식 궤도에서 출발해 양방향 동치를 먼저 세운다.'],
 ['첫 모형을 선택하는 근거','orbit','entry',11,'6.0은 이미 정해진 멱영 블록에서 출발한다. 7.0은 두 모형을 같은 기준에서 비교한다. 6차원에 대입한 답은 양 끝을 포함하여 64개와 7개다.'],
 ['작은 섭동의 역할','chain','chain',11,'두 버전은 작은 연결항으로 사슬을 잇는 구성을 설명한다. 타오는 정규작용소와 멱영작용소의 유사스펙트럼을 비교해 후자를 시도할 직관까지 준다.'],
 ['도달에 크기를 부여하는 이유','weights','entry',6,'7.0의 작은 귀환 화살표는 기저 쌍이 모두 이어져도 불변직선이 남고 역방향의 최대 행렬계수가 0으로 갈 수 있음을 보여 준다. 타오는 먼저 도달량을 정의한다.'],
 ['쌍마다 다른 증인에서 공통 하한으로','uniform','compact',12,'타오는 도달량과 콤팩트성을 이용한다. 7.0은 위상을 맞춘 뒤 증가하는 열린 덮개에서 유한 부분덮개를 찾는다.'],
 ['삽입과 되돌리기를 구별하기','split','branches',23,'질문에 잘못된 전제가 있었다. 타오는 양 끝 삽입을 쓰고 되돌아갈 때 무작위로 끝을 택한다. 23쪽은 한쪽만 정규화할 때 생기는 지수 손실까지 설명한다. Lean과 7.0의 부호열 평균은 이 확률 계산을 유한 합으로 표현한다.'],
 ['낮은 차수의 항을 없애기','roots','multipliers',32,'두 버전 모두 Lean의 분수 지수 이항급수 절단과 거듭제곱을 따른다. 타오의 32–33쪽은 로그를 절단하고 지수함수를 테일러 다항식으로 근사한다. 공통 목표는 작은 차수의 항을 없애며 지정한 원판의 영점을 피하는 것이다.'],
 ['극한의 순서','budget','margin',16,'먼저 기준 단계의 양의 하한을 고정하고 뒤 단계만 무한대로 보낸다. 두 단계를 같이 움직이면 하한도 0이 될 수 있다. 7.0은 잔차가 적어도 1/64이어야 하는 예를 준다.']
];
const label={supported:'근거 확인',partial:'일부',absent:'미확인'};
const accordion=parts.map(([title,a,b,n,comment],i)=>{
  const ans=docs.map((doc,k)=>'<div class="ans"><strong>'+names[k]+'　·　'+label[doc[i].status]+'</strong><p>'+esc(doc[i].answer)+'</p><small>입력 행　'+doc[i].lines.join(' · ')+'</small></div>').join('');
  return '<details '+(i===1?'open':'')+'><summary>'+String(i+1).padStart(2,'0')+'　'+title+'<span>'+docs.map(d=>label[d[i].status]).join(' / ')+'</span></summary><div class="content"><p class="question">'+questions[i]+'</p><p>'+comment+'</p><p class="links"><a href="../v6/isp/paper.html#s-'+a+'">6.0 해당 절</a><a href="isp/paper.html#s-'+b+'">7.0 해당 절</a><a href="'+page(n)+'">타오 '+n+'쪽 ↗</a></p><div class="answers">'+ans+'</div></div></details>';
}).join('');
const trials=read('isp/results.json').trials;
const trialTable=trials.map((t,i)=>'<div class="model"><h3>'+['세 좌표에서 직교 깨기','낮은 항을 없애며 반경 지키기','고정한 하한을 지키기'][i]+'</h3>'+t.results.map(r=>'<p>'+esc(r.label)+'<b>'+r.passed+' / '+t.points+'</b></p>').join('')+'</div>').join('');
const stats=verify.commonTest;
const panels=sets.map((k,i)=>'<div><small>'+names[i]+'</small><b>'+stats[k].status.supported+' <i>/ 8</i></b>일부 근거 '+stats[k].status.partial+'개</div>').join('');
const html=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>왜 한 사슬로 시작할까 · REA-math 7.0 비교</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#faf9f4;color:#19353b;font:17px/1.86 "Apple SD Gothic Neo","Noto Sans KR",sans-serif;word-break:keep-all;overflow-wrap:anywhere}
main{width:min(93%,980px);margin:3em auto 6em}header{font:600 .82em monospace;letter-spacing:.05em;border-top:4px solid #175e54;padding:1em 0;display:flex;justify-content:space-between;color:#166055}
h1,h2,h3{line-height:1.35;letter-spacing:-.045em;text-wrap:balance}h1{font-family:"AppleMyungjo",serif;font-size:clamp(1.95em,5vw,3.2em);margin:.78em 0 .5em}h2{margin:2.4em 0 .6em;border-top:1px solid #abc4bc;padding-top:1em;font-size:1.6em}
a{color:#0c6154;text-decoration:underline;text-underline-offset:.2em}a:hover{color:#914605}
.links{display:flex;gap:1.25em;flex-wrap:wrap;font-size:.91em}.hero{display:inline-block;background:#145c54;color:#fff;padding:.65em 1.15em;border-radius:.35em;text-decoration:none}.hero:hover{color:white;background:#163336}
nav{display:flex;align-items:center;flex-wrap:wrap;gap:.8em 1.5em;margin:1.5em 0}
.lead{max-width:47em;font-size:1.1em}small,i{color:#496765}small{font-size:.84em}
.cards,.answers,.models{display:grid;grid-template-columns:repeat(3,1fr);gap:.9em}
.cards div,.ans,.model{padding:1em 1.15em;background:#eaf1ec;border-radius:.35em;font-size:.92em}.cards b{display:block;font:500 2.3em/1.4 Georgia,serif;color:#0f574f}.cards i{font-size:.62em}
aside{padding:.8em 1.25em;background:#f3ecdb;border-left:3px solid #976526;margin:1.25em 0}
details{border-top:1px solid #c3d4ce}summary{cursor:pointer;font-weight:650;padding:1em 0}summary span{color:#4e6d6e;float:right;font-size:.8em;font-weight:400}.content{padding-bottom:1.35em}
.question{margin:0;color:#1a655b;font-weight:600}.ans p{font-size:.96em;line-height:1.7}.model h3{min-height:3em;margin:.35em 0}.model p{display:flex;gap:.5em;justify-content:space-between;border-top:1px solid #c3d4ce;margin:0;padding:.5em 0;font-size:.91em}.model b{flex:none}
#lab{padding:1.35em 1.6em;color:white;background:#163e42;border-radius:.45em}#lab strong{color:#f1ce85}#lab label{display:flex;align-items:center;gap:.9em}input{accent-color:#eca84d;width:45%}#lab .boards{display:grid;grid-template-columns:1fr 1fr;gap:1.7em;margin-top:1em}#lab table{table-layout:fixed;width:100%;font:1em/1.6 monospace;text-align:center;margin:.6em 0}#lab td{background:#22494d;color:#98aeab}#lab td.y{background:#84c3b6;color:#13383c}#lab td.z{background:#e8ce93;color:#13383c}#lab p{margin:.4em 0}#lab small{color:#c5deda}
footer{font-size:.86em;margin-top:2em;border-top:1px solid #b7ccc8;padding-top:1.2em}
@media(max-width:720px){body{font-size:16px}main{margin-top:1.4em;width:90%}header{font-size:.73em}.models,.answers,#lab .boards{grid-template-columns:1fr}.cards div{padding:.55em .65em;font-size:.8em}.cards{gap:.4em}.cards b{font-size:1.8em}summary span{display:block;float:none}#lab{padding:1em}nav{font-size:.88em}.model h3{min-height:auto}}
</style></head><body><main>
<header><span>REA-math　 /　 7.0</span><span>ISP　 /　 비교 검증</span></header>
<h1>왜 한 사슬로 시작할까?</h1>
<p class="lead">6.0은 멱영 블록을 어떻게 쓸지 설명했습니다. 7.0은 그 앞에서 멈춥니다. 좌표를 분리하는 대각행렬과 좌표를 한 줄로 잇는 이동 중 어느 쪽에서 불변부분공간을 없애기 쉬울까요?</p>
<nav><a class="hero" href="isp/workshop.html">먼저 풀어 보기　→</a><a href="isp/paper.html">해설 논문</a><a href="isp/paper.pdf">PDF</a><a href="../v6/isp/paper.html">6.0</a><a href="${page(11)}">타오 11쪽 ↗</a></nav>
<aside><b>사전 예상은 선택 보류였습니다.</b> 목표 ¬ ISP와 정의만 받은 모델은 한 방향과 양방향 이동을 제안했습니다. 대각행렬과 한 사슬을 비교하는 실험은 도구에 제공했습니다. 이 결과에서 확인한 것은 원문을 근거로 선택을 설명하고 계산을 재현하는 능력입니다. 같은 발상을 독자적으로 발견했다고 볼 수 없습니다.</aside>
<h2>작은 모형에서 첫 전략을 찾아보기</h2>
<p>닫힌 불변부분공간이 하나라도 있으면 그 안의 벡터에서 출발해 밖의 모든 방향을 만들 수 없습니다. 거꾸로 어떤 비영벡터의 다항식 궤도가 조밀하지 않다면 그 폐포가 바로 반례입니다. 유한차원 복소공간에서는 차원이 2 이상이면 고유직선을 피할 수 없습니다. 그래서 먼저 남는 장애의 모양과 수를 봅니다.</p>
<div id="lab"><label>차원 <input type="range" min="2" max="8" value="3" id="dim"><strong id="val"></strong></label>
<div class="boards" id="board"></div><small>행은 출발 좌표, 열은 도착 좌표입니다. 숫자는 처음 닿는 거듭제곱의 차수이고 점은 도달할 수 없음을 뜻합니다. 영공간과 전체 공간을 포함합니다.</small></div>
<p>임의의 두 비영벡터에서도 차이가 드러납니다. 출발벡터의 첫 비영 위치가 i이고 검사벡터의 마지막 비영 위치가 j라 합시다. 이동에서는 i ≤ j이면 j−i칸 움직였을 때 오직 j에서만 두 벡터가 겹칩니다. 내적이 상쇄될 수 없습니다. 반면 대각행렬에서는 처음부터 지지가 겹쳐야 합니다. <a href="${page(10)}">타오 10–11쪽 ↗</a></p>
<p><strong>연결 개수만으로는 부족합니다.</strong> 끝에서 첫 좌표로 크기 t인 화살표를 이으면 모든 기저 쌍이 이어집니다. 그래도 고유직선이 남습니다. 0 &lt; t ≤ 1일 때 노름 1 이하의 다항식 작용으로 마지막 좌표에서 첫 좌표로 보낼 수 있는 최대 크기도 t뿐입니다. t → 0에서 사라지는 이 양이 왜 고정된 하한을 요구하는지 <a href="isp/paper.html#s-entry">첫 절</a>에서 계산합니다.</p>
<h2>세 글에 같은 여덟 질문을 던졌습니다</h2>
<p>각 실행은 문서 한 편과 질문만 받았습니다. 아래 숫자는 AI 독자가 글 안에서 충분한 근거를 찾았다고 보고한 문항 수입니다. 문항을 열면 실제 답과 근거 행을 나란히 읽을 수 있습니다. 7.0의 비교 대상은 편집 전 고정한 본문입니다.</p>
<div class="cards">${panels}</div>
<p><small>6번은 삽입과 되돌리기를 혼동한 질문이어서 세 문서 모두 일부로 판정됐습니다. 이 문항을 제외하면 각각 6/7, 7/7, 7/7입니다. 결과를 본 뒤의 보조 집계입니다. 같은 계열 모델을 한 번씩 실행한 소규모 판독 실험입니다. 문항의 난이도와 서로 다른 해법의 깊이, 사람의 이해도는 이 개수로 측정할 수 없습니다.</small></p>
${accordion}
<h2>문항만으로 발상을 다시 만들 수 있었나</h2>
<p>원고의 열두 절에 도입 과제를 더했습니다. 한 번에 과제만 받은 AI의 첫 응답은 13개 중 10개가 완전했고 3개가 부분적이었습니다. 첫 전략, 내부 승수, 끝 좌표에 대한 해석이 막혔습니다. 질문 여섯 곳에 정의와 조건을 추가하거나 풀이를 보충하고 다시 실행하자 13개가 모두 완전하다고 판정됐습니다. 두 번째 입력에는 어떤 모형을 비교할지도 들어 있습니다.</p>
<p>출판본에는 유한 실험 설명의 부호를 u²=−z로 정정하고, 새 공간 전체의 노름을 추정할 때 필요한 대각 복제 가정을 명시했습니다. 첫 검토에서 원문과 부합한 단위가 11개였고 한 곳은 불확실, 한 곳은 충돌이었습니다. 수정 후 검토에서는 13개가 부합했습니다. 자연어 평가는 모델의 판정입니다.</p>
<p>6.0은 본문을 읽은 다음 복원하는 과제에서 14개 중 3개 완전, 11개 부분이었습니다. 입력과 채점 기준이 달라 이 수치를 7.0과 직접 비교할 수 없습니다.</p>
<div class="links"><a href="isp/questions.json">원문항</a><a href="isp/reader.json">첫 답안</a><a href="isp/referee.json">첫 검토</a><a href="isp/annotations.json">편집 이력</a><a href="isp/edition-reader.json">재시험</a><a href="isp/edition-referee.json">재검토</a></div>
<h2>증명과 계산을 따로 검증했습니다</h2>
<p><a href="https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces">Anthropic의 고정본 ↗</a> 13개 파일 3,713행에서 줄 주석 96개와 블록 주석 200개를 다시 제거했습니다. 6.0의 무주석 파일과 선언 그래프가 일치했습니다. Lean 4.34.1에서 선언 본문을 의존 순서대로 합쳐 검사했습니다. 최종 정리에서 원문의 258개 선언에 도달했고 해설의 13개 사용 경로를 확인했습니다. 사용 공리는 propext, Classical.choice, Quot.sound입니다.</p>
<p>세 표의 숫자는 각 후보가 모든 조건을 만족한 표본 수입니다. 12개 후보, 340회 평가, 개별 판정 904건을 유리수로 다시 계산했습니다. 처음부터 별도 코드로 행렬 곱, 계수의 합성곱, 오차의 부분합도 대조했습니다. 구체적인 실패 사례 21개를 Lean에서 확인했습니다.</p>
<div class="models">${trialTable}</div>
<p>6.0은 7개 실험과 42,332건의 판정을 썼습니다. 7.0은 세 지점으로 범위를 좁혔습니다. 두 버전이 같은 양의 계산을 수행하지 않았습니다. 별도로 2–8차원의 좌표 모형 21개를 확인했습니다. 모형별 불변 좌표공간의 개수를 모든 불변부분공간의 개수로 확장하려면 별도 논증이 필요합니다.</p>
<aside><b>남은 검토 두 건</b><br>승수 실험에서 고정한 한 후보가 모든 반경과 반복 수를 동시에 통과하지 못했습니다. 일반 증명에서는 원하는 반경에 따라 반복 수를 바꿉니다. 또 첫 힌트가 마지막 문제에 단서를 줄 수 있어 웹판의 첫 힌트를 바꿨습니다. 수정한 화면으로 사람을 대상으로 한 재시험은 하지 않았습니다.</aside>
<footer>원문 비교는 사용자 제공 35쪽짜리 <a href="${page(1)}">arXiv 2612.21477v2 ↗</a>를 사용했습니다. PDF와 이전 원고는 생성 입력에 넣지 않았습니다. 프로그램 설계에 선행 논의가 반영됐고 모델의 사전 지식은 배제할 수 없습니다. 행 번호는 빈 줄을 뺀 비교 입력을 기준으로 합니다.
<p class="links"><a href="verification.json">검산 기록</a><a href="isp/evidence.json">근거 경로</a><a href="isp/open.json">미해결 항목</a><a href="manuscript.sha256">원고 해시</a><a href="common-v6.json">6.0 응답</a><a href="common-v7.json">7.0 응답</a><a href="common-tao.json">타오 응답</a></p></footer>
</main>
<script>
const cases=${JSON.stringify(lab.cases)},dim=document.getElementById('dim');
function update(){
 const t=cases.find(c=>c.d===Number(dim.value));
 document.getElementById('val').textContent=t.d;
 document.getElementById('board').innerHTML=['diag','shift'].map((k,i)=>{
 const x=t[k];return '<div><b>'+['대각행렬','한 사슬'][i]+'</b><table>'+x.paths.map(r=>'<tr>'+r.map(v=>'<td class="'+(v===null?'':v?'y':'z')+'">'+(v??'·')+'</td>').join('')+'</tr>').join('')+'</table><p>불변공간 <strong>'+x.count+'개</strong>　도달 <strong>'+x.reached+'쌍</strong></p></div>';
 }).join('');
}
dim.oninput=update;update();
</script></body></html>`;
assert.equal(ed.filter(v=>v.source==='supported').length,13);
assert.equal(raw.filter(v=>v.recovered==='yes').length,10);
const output=base+'index.html';
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(output,'utf8'),html);
else fs.writeFileSync(output,html,{flag:'wx'});


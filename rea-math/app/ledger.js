'use strict';
const demo=/* DEMO */;
const $=id=>document.getElementById(id),esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const L=Ledger, head=()=>L.latest(bundle),badge=s=>'<span class="badge '+s+'">'+s+'</span>';
const workerURL=URL.createObjectURL(new Blob([checkProof.toString(),'\nonmessage=e=>postMessage(checkProof(e.data));'],{type:'text/javascript'}));
let worker, bundle=L.blank(),tab=0,draft,dirty=false,editing=false,working=false,timer,example=true,note='';
function verify(spec){
 return new Promise((resolve,reject)=>{
   if(!worker)worker=new Worker(workerURL);
   const stop=()=>{clearTimeout(t);worker.terminate();worker=null;reject(Error('검증 실행 오류 또는 시간 초과'))};
   const t=setTimeout(stop,10000);
   worker.onerror=stop;worker.onmessage=e=>{clearTimeout(t);resolve(e.data)};worker.postMessage(spec);
 });
}
function message(text,error=false){
 $('msg').textContent=text;$('msg').className=error?'on error':'on';clearTimeout(timer);
 timer=setTimeout(()=>$('msg').className='',error?7000:3000);
}
async function task(fn){
 if(working)return;
 working=true;document.querySelector('main').inert=true;document.querySelector('header').inert=true;
 try{await fn()}catch(e){message(e.message,true);console.error(e)}
 finally{working=false;document.querySelector('main').inert=false;document.querySelector('header').inert=false}
}
const tabs=['해설과 근거','입력 편집','미해결 이력','회차 비교','사용법'];
const fresh=()=>({title:'새 증명',goal:'',sources:[{key:'S1',origin:'',text:''}],steps:[{key:'C1',kind:'question',claim:'',refs:[],deps:[]}]});
const clone=o=>JSON.parse(JSON.stringify(o));
function draw(t=0){
 tab=t;const r=head(),p=r?L.summary(r):null;
 $('title').textContent=r?r.spec.title:'새 증명';$('goal').textContent=r?r.spec.goal:'원문과 검증할 주장을 입력하세요.';
 $('rev').textContent=(example?'예제  /  ':'')+(r?'기록 '+bundle.rounds.length+'  ·  '+r.hash.slice(0,16):'아직 기록 없음')+(dirty?'  ·  저장 전':'');
 $('score').innerHTML=p?['PASS','FAIL','UNKNOWN'].map((k,i)=>'<div class="'+k+'"><b>'+p.counts[k]+'</b><span>'+['통과','불일치','미확인'][i]+'</span></div>').join(''):'';
 $('score').style.display=r?'flex':'none';
 $('save').disabled=$('md').disabled=!r;
 $('nav').innerHTML=tabs.map((x,i)=>'<button data-tab="'+i+'" class="'+(i===t?'active':'')+'" '+(!r&&![1,4].includes(i)?'disabled':'')+'>'+x+'</button>').join('');
 $('view').innerHTML=[overview,edit,issues,rounds,help][t]();
}
function makeSources(r){
 return r.spec.sources.map((s,i)=>'<div class="card" id="ref-'+s.key+'"><div class="eyebrow">SOURCE  /  '+s.key+'</div><p>'+esc(s.origin)+'</p><div class="source">'+s.text.split('\n').slice(0,350).map((l,j)=>'<div class="line"><code>'+(j+1)+'</code><span>'+esc(l)+'</span></div>').join('')+'</div>'+(s.text.split('\n').length>350?'<p class="hint">첫 350줄만 표시 · 전체는 입력 편집에서 확인</p>':'')+'<details><summary class="hint">원문 및 관찰 ID</summary><code>'+r.sources[i].content+'<br>'+r.sources[i].observation+'</code></details></div>').join('');
}
function overview(){
 const r=head();
 return '<div class="grid"><section><div class="note">판정은 명시한 검사에만 적용됩니다. 해설과 발견 동기는 별도로 검토하세요.</div>'+
 r.spec.steps.map((s,i)=>{
   const v=r.judgments[i];
   const links=s.refs.map(k=>'<button class="link" data-ref="'+k+'">'+k+'</button>').join(' ');
   return '<details '+(i<2?'open':'')+'><summary>'+badge(v.status)+'<small>'+s.key+' · '+L.scope[s.kind]+'</small><span style="flex:1 0 100%">'+esc(s.claim)+'</span></summary><div class="reason '+v.status+'">'+esc(v.reason)+'</div>'+
   [['남는 항',v.difference?'좌변 − 우변 = '+v.difference+' · 우변에 이 항을 더하면 항등식이 됩니다.':''],['문제',s.why],['다른 시도',s.attempt],['재구성',s.move],['다음 확인',v.status==='PASS'?'':L.advice(s,v)]].filter(x=>x[1]).map(x=>'<div class="row"><b>'+x[0]+'</b><span>'+esc(x[1])+'</span></div>').join('')+
   '<div class="foot">근거 '+(links||'직접 계산·분석')+' · 선행 '+(s.deps.join(', ')||'없음')+'<br><code title="'+v.evidence+'">'+v.evidence+'</code></div></details>';
 }).join('')+'<button data-tab="1">입력 편집 및 재검증 →</button></section><aside><h3 style="margin-bottom:10px">원문 기록</h3>'+makeSources(r)+'</aside></div>';
}
function field(obj,k,name,type='text'){
 const value=Array.isArray(obj[k])?obj[k].join(', '):obj[k]||'';
 return '<label>'+name+(type==='area'?'<textarea rows="'+(k==='text'?6:2)+'" data-key="'+k+'">'+esc(value)+'</textarea>':type==='select'?'<select data-key="kind">'+Object.entries(L.scope).map(([id,n])=>'<option value="'+id+'" '+(obj[k]===id?'selected':'')+'>'+n+'</option>').join('')+'</select>':'<input data-key="'+k+'" value="'+esc(value)+'">')+'</label>';
}
function edit(){
 if(!draft)draft=clone(head()?.spec||fresh());
 const make=(k,i,x)=>'<div class="card" data-section="'+k+'" data-i="'+i+'"><div class="actions"><b>'+(k==='sources'?'원문 ':'주장 ')+(i+1)+'</b><div class="grow"></div><button class="delete" data-remove="'+k+':'+i+'">삭제</button></div>'+
 (k==='sources'?field(x,'key','출처 키')+field(x,'origin','출처 · 저자, 절, 버전 등')+field(x,'text','원문 또는 발췌 메모','area'):
 '<div class="fields">'+field(x,'key','주장 키')+field(x,'kind','검사 범위','select')+'</div>'+
 field(x,'claim','검사할 문구, 등식 또는 질문','area')+'<div class="fields">'+field(x,'refs','근거 줄 · S1:1, S2:3-4')+field(x,'deps','선행 키 · C1, C2')+'</div>'+field(x,'why','해결할 문제','area')+field(x,'attempt','다른 시도와 한계','area')+field(x,'move','가능한 재구성','area')+field(x,'next','남은 문제와 다음 확인','area'))+'</div>';
 return '<div class="note">검사할 내용만 주장 칸에 입력하세요. 예를 들어 (x+y)^2 = x^2+2*x*y+y^2 · 출처 키와 선행 키는 쉼표로 구분합니다. <button class="link" data-tab="4">검사 규칙</button></div><div class="grid"><section><h2>주장과 재구성</h2><div id="steps">'+draft.steps.map((x,i)=>make('steps',i,x)).join('')+'</div><button data-add="steps">＋ 주장 추가</button></section><aside><div class="card"><h2>분석 대상</h2>'+field(draft,'title','제목')+field(draft,'goal','문제와 목표','area')+'</div><div id="sources">'+draft.sources.map((x,i)=>make('sources',i,x)).join('')+'</div><button data-add="sources">＋ 원문 추가</button> <button id="suggest">첫 원문에서 등식 찾기</button></aside></div><div class="bottom"><input aria-label="변경 메모" data-key="note" placeholder="이번 회차의 변경 사항 (선택)" value="'+esc(note)+'"><button id="inputSave">초안 저장</button><button class="primary" id="run">검증하고 기록하기</button></div>';
}
const stateName={OPEN:'열림',RESOLVED:'해결',REOPENED:'다시 열림',ARCHIVED:'교체·제거'};
function issues(){
 const history=L.history(bundle);
 return '<div class="note">미확인과 불일치 항목을 회차별로 추적합니다. 주장을 바꾸거나 지운 경우 해결로 세지 않습니다.</div>'+
 (history.map(q=>'<div class="card"><h3>'+q.key+' · '+stateName[q.state]+'  '+badge(q.status)+'</h3><p>'+esc(q.claim)+'</p>'+q.events.map(e=>'<p class="hint">'+e.round+'회 · '+stateName[e.state]+' — '+esc(e.reason)+'</p>').join('')+(q.next&&['OPEN','REOPENED'].includes(q.state)?'<p>'+esc(q.next)+'</p>':'')+'<code>'+q.id+'</code></div>').join('')||'<p>등록된 항목이 없습니다.</p>');
}
function rounds(){
 return bundle.rounds.map((r,i)=>'<div class="card"><h3>'+(i+1)+'회 · '+esc(r.note||r.spec.title)+'</h3><small>'+new Date(r.at).toLocaleString('ko-KR')+'</small><p><code>'+r.hash+'</code></p>'+(i?L.diff(bundle.rounds[i-1],r).changes.filter(x=>x.change!=='unchanged').map(x=>'<p>'+x.key+' · '+({added:'추가',replaced:'주장 교체',evidence:'근거 변경',explanation:'설명 변경',removed:'제거'})[x.change]+' · '+(x.before||'—')+' → '+(x.after||'—')+'</p>').join('')||'<p>주장별 판정 및 설명에 변동 없음</p>':'')+'<p><button data-round="'+i+'">이 입력으로 새 회차 준비</button></p></div>').reverse().join('');
}
function help(){return '<div class="card"><h2>원문에서 검증 기록까지</h2><p>1. 새 분석을 누르거나 불러오기에서 TXT, MD 또는 입력 JSON을 선택하세요. 텍스트에서 한 줄에 등식 하나가 있는 후보를 최대 30개까지 가져옵니다. 조건부 등식은 직접 분류하세요. 논문 전체를 읽어 해설을 작성할 때는 Codex, Claude Code 또는 Gemini CLI에서 rea-math 스킬을 호출하세요. 이 창에서는 직접 입력한 해설과 판정을 관리합니다.</p><p>2. 원문을 등록하고 S1:2처럼 줄을 지정하세요. 여러 줄은 S1:2-4입니다. 제목, 목표와 적어도 한 개의 주장을 작성하세요.</p><p>3. 입력 편집에서 검증하고 기록하기를 누르세요. 이후 자료를 보완하고 재검증하면 회차가 추가됩니다.</p><p>4. 기록 저장으로 원문을 포함한 JSON을 내려받으세요. 다시 열 때 모든 회차를 재검산합니다. 입력 편집 중에는 초안 저장도 가능합니다.</p></div><div class="card"><h2>무엇을 확인할 수 있나요?</h2><p>문자열 포함은 한 구간에 지정 문구가 있는지 확인합니다. 두 구간 대조는 두 원문 구간 전체와 입력 문구가 같은지 확인합니다. 원문 내용이나 출처가 같으면 독립성은 미확인입니다.</p><p>항등식은 정수 계수 가환 다항식만 지원합니다. 곱셈은 *, 거듭제곱은 ^, 지수는 0~12입니다. 각 변수 차수 24 이하, 최대 4096점에서 검사합니다. 예외 가정이 필요한 식은 해석·미확인으로 남겨 주세요.</p><p>해석·미확인은 원저자 의도 등 별도 근거가 필요한 질문입니다. 선행 주장이 통과하지 않으면 이에 의존하는 단계도 통과할 수 없습니다.</p><p>기록 ID는 데이터의 연결과 변경 확인에 쓰입니다. 문서 출처의 진위와 사람의 신원은 인증하지 않습니다. 총 50회차, 800개 검사, 8MiB 한도입니다.</p></div>'}
function download(value,ext){
 const a=document.createElement('a');a.download='rea-math-'+Date.now()+ext;
 a.href=URL.createObjectURL(new Blob([value],{type:ext.endsWith('.json')?'application/json':'text/markdown;charset=utf-8'}));
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
function discard(){return !(dirty||editing)||confirm('저장하지 않은 작업을 닫을까요?')}
async function start(input,isDemo){
 const temp=await L.add(L.blank(),input,verify,isDemo?'타오의 식 (10.1) · 교육용 재구성':'첫 검증');
 bundle=temp;example=isDemo;dirty=!isDemo;editing=false;draft=null;note='';draw(0);
}
$('view').oninput=e=>{
 const el=e.target,k=el.dataset.key;if(!k||!draft)return;
 const card=el.closest('[data-section]'),obj=card?draft[card.dataset.section][+card.dataset.i]:draft;
 if(k==='note')note=el.value;
 else obj[k]=['refs','deps'].includes(k)?el.value.split(/[,\s]+/).filter(Boolean):el.value;
 editing=true;
};
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn||working)return;
 const d=btn.dataset;
 if(d.tab!=null){draw(+d.tab);window.scrollTo(0,0);return}
 if(d.ref){
   const [k,r]=d.ref.split(':'),box=$('ref-'+k);
   if(!box)return message('원문 키가 없습니다.',true);
   const [a,b=a]=r.split('-').map(Number);
   document.querySelectorAll('.mark').forEach(x=>x.classList.remove('mark'));
   const lines=box.querySelectorAll('.line');
   lines.forEach((x,i)=>{if(i+1>=a&&i+1<=b)x.classList.add('mark')});
   if(!lines[a-1])return message('편집 탭에서 전체 원문을 확인하세요.');
   lines[a-1].scrollIntoView({block:'center'});return;
 }
 if(d.add){
   const list=draft[d.add];let n=list.length+1,key;
   do{key=(d.add==='steps'?'C':'S')+n++}while(list.some(x=>x.key===key));
   list.push(d.add==='steps'?{key,kind:'question',claim:'',refs:[],deps:[]}:{key,origin:'',text:''});
   editing=true;draw(1);$(d.add).lastElementChild.scrollIntoView({block:'center'});return;
 }
 if(d.remove){const [k,i]=d.remove.split(':');if(confirm('이 입력을 지울까요? 이전 회차에는 남아 있습니다.')){draft[k].splice(+i,1);editing=true;draw(1)}return}
 if(d.round!=null){if(!editing||confirm('현재 초안을 교체할까요?')){draft=clone(bundle.rounds[+d.round].spec);note='회차 '+(+d.round+1)+' 기준';editing=true;draw(1)}return}
 switch(btn.id){
   case 'suggest':task(async()=>{
     const s=draft.sources[0];
     if(!s?.text?.trim())throw Error('첫 원문을 입력하세요.');
     const equations=L.draft('등식 찾기','입력',s.text).steps.filter(x=>x.kind==='identity'&&!draft.steps.some(y=>y.claim===x.claim));
     if(!equations.length)throw Error('추가할 등식이 없습니다. 한 줄에 x+x=2*x 형식으로 입력하세요.');
     draft.steps=draft.steps.filter(x=>x.claim||x.why||x.move||x.attempt||x.next||x.deps?.length||x.refs?.length);
     let i=1;
     for(const eq of equations){
       while(draft.steps.some(x=>x.key==='C'+i))i++;
       eq.key='C'+i;eq.refs=[eq.refs[0].replace(/^S1:/,s.key+':')];draft.steps.push(eq);
     }
     editing=true;draw(1);message(equations.length+'개 후보 추가 · 원문의 가정을 확인하세요.');
   });break;
   case 'run':task(async()=>{
     if(!draft.steps.length)throw Error('주장을 하나 이상 추가하세요.');
     const target=clone(draft);target.sources=target.sources.filter(s=>s.origin||s.text);bundle=await L.add(bundle,target,verify,note);dirty=true;editing=false;draft=null;note='';example=false;draw(0);window.scrollTo(0,0);message('검증 완료 · 기록 저장으로 보관하세요.');
   });break;
   case 'save':if(editing&&!confirm('편집 중인 초안을 제외하고 마지막 검증 기록까지 저장할까요?'))break;
     download(L.canonical(bundle),'.json');dirty=false;draw(tab);message('저장한 파일을 확인하세요.');break;
   case 'md':if(!editing||confirm('마지막 검증 회차의 해설을 저장할까요?'))download(L.report(bundle),'.md');break;
   case 'inputSave':download(JSON.stringify(draft,null,2),'-input.json');break;
   case 'new':if(discard()){draft=fresh();note='';bundle=L.blank();example=dirty=editing=false;draw(1)}break;
   case 'load':$('file').value='';$('file').click();break;
   case 'reset':if(discard())task(()=>start(demo,true));break;
 }
});
$('file').onchange=()=>task(async()=>{
 const f=$('file').files[0];if(!f||!discard())return;
 if(f.size>L.limit*2)throw Error('파일이 너무 큽니다.');
 const s=await f.text();
 if(!/\.json$/i.test(f.name)){
   if(s.length>250000)throw Error('원문은 25만 자 이하로 나누어 주세요.');
   draft=L.draft(f.name,f.name,s);
   bundle=L.blank();note='';example=dirty=false;editing=true;draw(1);return;
 }
 const data=JSON.parse(s);
 if(!data.format){
   if(!data.title||!data.steps?.length||!data.goal||data.steps.some(x=>!x.claim)||data.sources?.some(x=>!x.text||!x.origin)){
     L.normalize({...data,title:data.title||'새 증명',goal:data.goal||'미입력',sources:data.sources.map(s=>({...s,text:s.text||'미입력',origin:s.origin||'미입력'})),steps:data.steps.map(s=>({...s,claim:s.claim||'미입력'}))});
     draft=data;note='';bundle=L.blank();editing=true;example=dirty=false;draw(1);
   }else await start(data,false);
 }else{bundle=await L.audit(data,verify);draft=null;note='';editing=dirty=example=false;draw(0);message('전체 회차의 연결과 재검산 결과가 일치합니다.')}
});
window.onbeforeunload=e=>{if(dirty||editing){e.preventDefault();e.returnValue=''}};
task(()=>start(demo,true));

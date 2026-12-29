'use strict';
(()=>{
  const $=id=>document.getElementById(id);
  const {hash,cases}=JSON.parse($('payload').textContent);
  const key='rea7:'+hash;
  const cards=Array.from(document.querySelectorAll('article'));
  const blank=()=>({hints:0,first:null,draft:'',apply:'',revealed:false,solved:false,rating:''});
  let notes=cards.map(blank);
  let saved=true;
  function record(){
    try{localStorage.setItem(key,JSON.stringify(notes))}catch{saved=false}
    $('storage').textContent=saved?'이 브라우저에만 저장됩니다.':'닫으면 기록이 사라집니다. 파일로 저장하세요.';
    const n=notes.filter(r=>r.solved).length;
    $('score').textContent='응용 대조 '+n+' / '+notes.length+'　·　힌트 없이 첫 답 고정 '+notes.filter(r=>r.revealed&&!r.hints).length+'　·　다시 시도 '+notes.filter(r=>r.rating==='다시 시도').length;
    [...$('jump').children].forEach((b,i)=>b.classList.toggle('done',!!notes[i].solved));
  }
  try{
    const value=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(value)&&value.length===cards.length&&value.every(r=>r&&typeof r.draft==='string'&&typeof r.apply==='string'&&[0,1,2].includes(r.hints)))notes=value;
  }catch{saved=false}
  let active=0;
  function show(){
    const m=/^#q(\d+)$/.exec(location.hash);
    active=m?Math.min(cards.length-1,Math.max(0,Number(m[1])-1)):0;
    cards.forEach((a,i)=>{
      a.hidden=i!==active;
      $('jump').children[i].setAttribute('aria-pressed',String(i===active));
    });
    $('step').textContent=(active+1)+' / '+cards.length;
    $('back').disabled=active===0;
    $('next').disabled=active===cards.length-1;
    scrollTo(0,0);
  }
  function move(i){location.hash='q'+(i+1)}
  $('back').onclick=()=>move(active-1);
  $('next').onclick=()=>move(active+1);
  addEventListener('hashchange',show);
  cards.forEach((card,i)=>{
    const b=document.createElement('button');
    b.textContent=String(i).padStart(2,'0');
    b.onclick=()=>move(i);$('jump').appendChild(b);
    const r=notes[i],find=q=>card.querySelector(q),draft=$('draft'+i),apply=$('apply'+i);
    const hint=find('.hint'),reveal=find('.reveal'),solve=find('.solve'),rating=find('.rating');
    draft.value=r.draft;apply.value=r.apply;rating.value=r.rating;
    function sync(){
      card.querySelectorAll('.hints>div').forEach((x,k)=>x.hidden=k>=r.hints);
      hint.hidden=r.revealed||r.hints===2;
      hint.textContent='힌트 '+(r.hints+1);
      reveal.disabled=!r.draft.trim();
      reveal.hidden=draft.readOnly=r.revealed;
      find('.answer').hidden=!r.revealed;
      solve.disabled=!r.apply.trim();
      solve.hidden=apply.readOnly=r.solved;
      find('.solution').hidden=!r.solved;
    }
    function commit(){sync();record()}
    draft.oninput=()=>{r.draft=draft.value;commit()};
    apply.oninput=()=>{r.apply=apply.value;commit()};
    hint.onclick=()=>{r.first??=r.draft;r.hints++;commit()};
    reveal.onclick=()=>{r.first??=r.draft;r.revealed=true;commit();find('.answer').scrollIntoView({block:'nearest'})};
    solve.onclick=()=>{r.solved=true;commit();find('.solution').scrollIntoView({block:'nearest'})};
    rating.onchange=()=>{r.rating=rating.value;record()};
    sync();
  });
  $('reset').onclick=()=>{
    if(confirm('모든 과제의 내 답과 평가를 지울까요?')){
      try{localStorage.removeItem(key)}catch{}
      location.reload();
    }
  };
  $('download').onclick=()=>{
    const data={hash,questions:notes.map((r,i)=>({item:i+1,unit:cards[i].dataset.unit,...r}))};
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download='rea7-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  if(cases){
    const inputs=[...document.querySelectorAll('#predict input')];
    const t=cases.find(c=>c.d===3);
    const values=[t.diag.count,t.shift.count,t.diag.reached,t.shift.reached];
    const r=notes[0];
    inputs.forEach((x,i)=>x.value=r.prediction?.[i]??'');
    $('test').onclick=()=>{
      if(inputs.some(x=>!x.value||!x.validity.valid)){
        $('feedback').textContent='네 칸에 각각 0~9 사이 정수를 적으세요.';return;
      }
      r.prediction=inputs.map(x=>Number(x.value));
      r.firstPrediction??=[...r.prediction];
      const wrong=values.map((v,i)=>v===r.prediction[i]?null:i+1).filter(Boolean);
      $('feedback').textContent=wrong.length?wrong.join(', ')+'번째 칸을 다시 보세요. 한 번 포함된 벡터가 다음에 어디로 가는지 추적해 보세요.':'네 값이 모두 맞습니다. 그래도 모든 벡터에서 출발할 수 있을까요?';
      record();
    };
    const select=$('dimension');
    select.onchange=()=>{
      const sample=cases.find(c=>c.d===Number(select.value));
      const grid=$('matrices');grid.replaceChildren();
      for(const [k,name] of [['diag','대각'],['shift','한 사슬']]){
        const x=sample[k],box=document.createElement('div'),table=document.createElement('table');
        box.textContent=name+'　·　'+x.reached+'쌍';
        for(const row of x.paths){
          const tr=table.insertRow();
          for(const v of row){
            const cell=tr.insertCell();
            cell.textContent=v??'·';
            if(v!==null)cell.className=v?'hit':'same';
          }
        }
        box.appendChild(table,document.createTextNode('불변공간 '+x.count+'개'));
        grid.appendChild(box);
      }
    };
    select.onchange();
  }
  show();record();
})();

'use strict';
(()=>{
  const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q));
  const {texts,lang,work,hash}=JSON.parse($('data').textContent);
  let t=texts[lang],refresh=()=>{};
  function change(k){
    t=texts[k];
    $('language').value=k;
    $('language').ariaLabel=t.uiHelp;
    all('[data-label]').forEach(el=>{
      el.textContent=t[el.dataset.label];
      el.lang=k==='zh'?'zh-Hans':k;
    });
    refresh();
  }
  $('language').onchange=()=>{
    const k=$('language').value;
    try{sessionStorage.setItem('rea8:ui:'+hash,k)}catch{}
    change(k);
  };
  let previous;
  try{previous=sessionStorage.getItem('rea8:ui:'+hash)}catch{}
  if(Object.hasOwn(texts,previous))change(previous);
  if(!work){
    const choose=i=>{
      const section=all('section').find(b=>b.getBoundingClientRect().bottom>90);
      const top=section?.getBoundingClientRect().top;
      all('[data-depth]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.depth===i)));
      all('[data-level]').forEach(b=>b.hidden=Number(b.dataset.level)<Number(i));
      all('section:not(#s-entry)>.source').forEach(d=>d.open=i==='0');
      if(section&&top<90)scrollBy(0,section.getBoundingClientRect().top-top);
    };
    all('[data-depth]').forEach(b=>b.onclick=()=>choose(b.dataset.depth));
    choose('1');
    return;
  }
  const key='rea8:'+hash,cards=all('article'),jump=all('#jump button');
  const blank=()=>({hints:0,first:null,draft:'',apply:'',revealed:false,solved:false,rating:''});
  let notes=cards.map(blank),stored=true,active=0;
  try{
    const saved=JSON.parse(localStorage.getItem(key));
    if(Array.isArray(saved)&&saved.length===cards.length&&saved.every(n=>n&&[0,1,2].includes(n.hints)&&typeof n.draft==='string'&&typeof n.apply==='string'))notes=saved;
  }catch{stored=false}
  refresh=()=>{
    $('storage').textContent=stored?t.saveLocal:t.saveFail;
    $('score').textContent=t.transfer+'　'+notes.filter(n=>n.solved).length+' / '+notes.length+'　·　'+t.first+'　'+notes.filter(n=>n.revealed&&!n.hints).length+' / '+notes.length;
    jump.forEach((b,i)=>b.classList.toggle('done',!!notes[i].solved));
  };
  function show(){
    const m=/^#q(\d+)$/.exec(location.hash);
    active=m?Math.min(cards.length-1,Math.max(0,Number(m[1])-1)):0;
    cards.forEach((c,i)=>{c.hidden=i!==active;jump[i].setAttribute('aria-pressed',String(i===active))});
    $('back').disabled=active===0;$('next').disabled=active===cards.length-1;
    scrollTo(0,0);
  }
  const move=i=>{location.hash='q'+(i+1)};
  $('back').onclick=()=>move(active-1);$('next').onclick=()=>move(active+1);
  addEventListener('hashchange',show);
  cards.forEach((card,i)=>{
    jump[i].onclick=()=>move(i);
    const f=k=>card.querySelector('.'+k),r=notes[i];
    for(const k of ['draft','apply','rating']){
      f(k).value=r[k];f(k).oninput=()=>{r[k]=f(k).value;save()};
    }
    function sync(){
      card.querySelectorAll('.hints>div').forEach((v,j)=>v.hidden=j>=r.hints);
      f('hint').hidden=r.hints===2||r.revealed;f('hint').lastElementChild.textContent=r.hints+1;
      f('reveal').disabled=!r.draft.trim();f('reveal').hidden=f('draft').readOnly=r.revealed;
      f('answer').hidden=!r.revealed;
      f('solve').disabled=!r.apply.trim();f('solve').hidden=f('apply').readOnly=r.solved;f('solution').hidden=!r.solved;
    }
    function save(){
      sync();try{localStorage.setItem(key,JSON.stringify(notes));stored=true}catch{stored=false}
      refresh();
    }
    f('hint').onclick=()=>{r.first??=r.draft;r.hints++;save()};
    f('reveal').onclick=()=>{r.first??=r.draft;r.revealed=true;save();f('answer').scrollIntoView({block:'nearest'})};
    f('solve').onclick=()=>{r.solved=true;save();f('solution').scrollIntoView({block:'nearest'})};
    sync();
  });
  $('erase').onclick=()=>{if(confirm(t.confirm)){try{localStorage.removeItem(key)}catch{}location.reload()}};
  $('notes').onclick=()=>{
    const data={lang,hash,questions:notes.map((n,i)=>({item:i+1,unit:cards[i].dataset.unit,...n}))};
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.download='rea8-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
  };
  show();refresh();
})();

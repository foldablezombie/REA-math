'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const choices=()=>Object.entries(LANG).map(([k,v])=>'<option value="'+k+'">'+esc(v.locale)+'</option>').join('');
let saved;
try{saved=localStorage.getItem('rea-math.locale')??localStorage.getItem('rea-lean4.locale')}catch{}
let lang=[(new URLSearchParams(location.search).get('lang')||'').split(/[-_]/)[0],saved,'en'].find(k=>Object.hasOwn(LANG,k));
const demo=sample(),mode=[0,0,0,0],lab={L:2,bound:64,both:false};
let work=demo,position=0,tab='read',depth=0,t;
function warn(message){$('notice').textContent=message;scrollTo(0,0)}
function setLanguage(k){
  function translate(report){
    if(!report?.inLanguage)return report;
    const copy=report.inLanguage(k);
    for(const field of ['checkFiles','fileStatus','kind','audit'])copy[field]=report[field];
    return copy;
  }
  const current=work===serverReport;
  serverReport=translate(serverReport);
  work=current?serverReport:translate(work);
  lang=k;t=LANG[k];document.documentElement.lang=k==='zh'?'zh-Hans':k;
  document.title=t.explorer+' · REA-math';
  $('language').innerHTML=choices();$('language').value=k;$('language').ariaLabel=t.language;
  $('old').textContent=t.legacy;$('privacy').textContent=session?t.session:t.dataNote;
  render();
}
$('language').onchange=e=>{
  const k=e.target.value;try{localStorage.setItem('rea-math.locale',k)}catch{}
  if(location.search)history.replaceState(null,'',location.pathname+location.hash);
  setLanguage(k);
};
function navigate(i,view=tab){
  if(i<0||i>=work.items.length)return;
  if(position!==i)depth=0;
  position=i;tab=view;
  history.replaceState(null,'',location.pathname+location.search+(work===demo?'#'+work.items[i].id+'/'+tab:tab==='summary'?'#summary':'#proof'));
  render();scrollTo(0,0);
}
function openReport(report){
  work=report;depth=0;
  navigate(0,work===demo?'read':'summary');
}
function isBudget(r){
  return work===demo?position===0:work.target===EXAMPLE.target&&r.anchor===EXAMPLE.steps[0].anchor&&r.quote.includes('24 * Lconst a.T');
}
function budgetPanel(){
  return '<div class="panel budget"><div class="board"><div class="row"><span class="kicker">'+t.commentary+'</span><div class="tabs"><button data-case="0">'+t.halve+'</button><button data-case="1">'+t.both+'</button></div></div>'+
    '<div id="drawing" class="drawing"></div><div class="controls"><label>'+t.amplify+' <input type="range" id="factor" min="1" max="8" value="'+lab.L+'"><b id="L"></b></label><label>'+t.allow+' <select id="bound"><option value="64">1/64</option><option value="128">1/128</option></select></label></div></div>'+
    '<div class="result" aria-live="polite" id="result"></div></div><div class="minor caption">'+t.hypo+' · τ₁ = 1/8</div>';
}
function paint(){
  const {L,bound,both}=lab,d=both?24*L*bound:16;
  const v=both?'1/'+bound:(24*L/16).toString();
  const status=both?t.inside:24*L*bound/16+t.excess;
  $('L').textContent='L = '+L;$('bound').value=bound;
  const accent=both?'#04765e':'#b24421';
  $('drawing').innerHTML='<svg viewBox="0 0 590 136" aria-hidden="true">'+
    '<path d="M140 69H438m-9-8 9 8-9 8" fill="none" stroke="#8887bf" stroke-width="1.6"/>'+
    '<g fill="white" stroke="#c2c2ef" stroke-width="1.5"><rect x="5" y="29" width="135" height="80" rx="12"/><rect x="448" y="29" width="135" height="80" rx="12" stroke="'+accent+'"/></g>'+
    '<rect x="238" y="48" width="110" height="41" rx="20" fill="#4035ae"/>'+
    '<g font-family="Georgia,serif" text-anchor="middle" fill="#282553"><text x="72" y="56" font-size="19">τ₂</text><text x="72" y="87" font-size="27">1/'+d+'</text>'+
    '<text x="293" y="76" font-size="22" fill="white">× '+(24*L)+'</text><text x="293" y="34" font-style="italic" font-size="19">24 L</text>'+
    '<text x="515" y="56" font-size="19">γ₂</text><text x="515" y="87" fill="'+accent+'" font-size="27">'+v+'</text></g></svg>';
  $('result').innerHTML=[[t.stepSize,'1/'+d],[t.estimate,v],[t.allow+' 1/'+bound,status]].map(([k,x])=>'<div><div class="minor">'+k+'</div><strong>'+x+'</strong></div>').join('');
  $('result').lastElementChild.lastElementChild.style.color=accent;
  document.querySelectorAll('[data-case]').forEach(b=>{b.setAttribute('aria-pressed',String(+b.dataset.case===Number(both)));b.onclick=()=>{lab.both=!!+b.dataset.case;paint()}});
  $('factor').oninput=e=>{lab.L=+e.target.value;paint()};
  $('bound').onchange=e=>{lab.bound=+e.target.value;paint()};
}
function model(i){
  return '<div class="panel"><div class="board"><div class="row"><span class="kicker">'+t.commentary+'</span><div class="tabs" role="group" aria-label="'+t.choice+'">'+['a','b'].map((v,j)=>'<button data-mode="'+j+'">'+t[v+i]+'</button>').join('')+'</div></div><div id="drawing" class="drawing"></div><div class="math" id="formula"></div></div><div class="result" id="result"></div></div><div class="insight"><h2>'+t.learn+'</h2><p id="why" aria-live="polite"></p></div>';
}
function strategies(r){
  if(!r.candidates || r.candidates.length < 2)return '';
  const i=r.choice||0,c=r.candidates[i];
  return '<div class="slab strategies"><h3>'+t.candidates+'</h3><div class="choices">'+
    r.candidates.map((o,j)=>'<button data-option="'+j+'" aria-pressed="'+(i===j)+'">'+esc(o.label)+'</button>').join('')+
    '</div>'+(c.id===r.chosen?'<p class="picked">'+t.picked+'</p>':'')+
    textBlock(t.reconstruction,c.mechanism)+(c.comparison?textBlock(t.try,c.comparison):'')+(c.obstacle?textBlock(t.failure,c.obstacle):'')+'</div>';
}
function readView(r,l){
  const levels=t.depths.split(' / ');
  const switcher='<div class="depths" role="group" aria-label="'+t.levels+'">'+levels.map((v,i)=>'<button data-depth="'+i+'" aria-pressed="'+(depth===i)+'"><small>L'+(5-i)+'</small> '+v+'</button>').join('')+'</div>';
  const view=depth===5?source(r):'<p class="intro">'+mathText(l.levels[depth])+'</p>';
  const comparison=work===demo?(position?model(position-1):budgetPanel()):
    strategies(r)+(isBudget(r)?budgetPanel():'')+'<div class="slab">'+(work.kind==='offline'?'<p>'+t.localHelp+'</p>'+(depth===5?'':source(r)):
      [['before',r.before],['temptation',r.temptation],['dCompare',r.fork?.comparison],['dPremise',r.fork?.reason],
       ['dPartial',r.fork?.partial],['failure',r.failure],['repair',r.repair],['dCost',r.fork?.cost],
       ['dNext',r.fork?.revisit],['after',r.after]].filter(([,v])=>v&&v!==l.levels[depth]).map(([k,v])=>textBlock(t[k],v)).join(''))+
      '<h3>'+t.path+'</h3>'+dependencies(r)+route(r)+'</div>'+
      (r.chart||[]).map(c=>'<div class="slab"><h3>'+esc(c.id)+' · '+t.finite+'</h3>'+c.bars.map(b=>'<div class="barline"><span>'+esc(b.label)+'</span><meter value="'+b.count+'" max="'+b.total+'"></meter><b>'+b.count+'/'+b.total+'</b></div>').join('')+'</div>').join('');
  return switcher+view+comparison+
    (work===demo&&position&&depth!==5?'<details class="source"><summary>'+t.source+'</summary>'+source(r)+'</details>':'')+
    (work===demo&&depth!==5&&position===0?'<div class="pair">'+source(r)+textBlock(t.reconstruction,t.idea)+'</div>':'')+
    '<div class="row continue"><button data-tab="trace">'+t.trace+' →</button><button class="primary" data-tab="verify">'+t.verify+' →</button></div>';
}
// Keep the compact reader separate from the detailed source controls.
function showOverview(){
  $('page').innerHTML=Brief.content(work,t,katex,'app');
  const tools=document.querySelector('.br-tools');
  const restore=document.createElement('button');
  restore.id='restore';
  restore.textContent=t.restore;
  restore.onclick=()=>openReport(demo);
  tools.append(restore);
  if(session&&work===serverReport&&work.audit?.page){
    const link=document.createElement('a');
    link.href='/report.html?lang='+lang;link.textContent=t.reconstructMode+' →';link.id='reconstruction';
    tools.prepend(link);
  }
  document.querySelectorAll('[data-jump]').forEach(el=>{
    el.onclick=()=>navigate(+el.dataset.jump,el.dataset.view);
  });
  $('save-report').onclick=()=>{
    const css=$('mathStyles').textContent+$('briefStyles').textContent;
    const html=Brief.page(work,t,document.documentElement.lang,katex,css,katexLicense,false,LANG);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
    a.download='report.html';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
  };
  document.querySelectorAll('a[href^="#br-"]').forEach(a=>{
    a.onclick=e=>{
      e.preventDefault();
      const block=$(a.hash.slice(1));
      if(block.tagName==='DETAILS')block.open=true;
      block.scrollIntoView({block:'start'});
    };
  });
}

function render(){
  $('notice').textContent='';
  const setup=location.hash==='#new';
  const summary=!setup&&work!==demo&&tab==='summary';
  document.body.classList.toggle('br-mode',summary);
  const pages=work===demo?[]:[['summary',t.shortTitle]];
  pages.push(['proof',t.explorer],['new','+ '+t.analyze]);
  const active=setup?'new':summary?'summary':'proof';
  $('nav').innerHTML=pages.map(([v,s])=>'<a href="#'+v+'"'+(v===active?' aria-current="page"':'')+'>'+s+'</a>').join('');
  jobs();
  if(setup)return configure();
  if(summary)return showOverview();
  const {items,target,issues}=work,r=items[position],l=lesson(r),num=i=>String(i+1).padStart(2,'0');
  const stat=work===demo?t.exampleNote:work.kind==='offline'?t.localHelp:work.audit?t.unverified:t.localNote;
  const report=work!==demo;
  const count=items.filter(x=>x.route?.length).length;
  $('page').innerHTML='<div class="workspace"><aside><div class="rail"><span class="kicker">'+t[work.kind]+'</span><h2>'+esc(work===demo?t.sample:target)+'</h2><code>'+esc(report?work.origin||r.file:target)+'</code>'+
    '<span class="kicker">'+t.outline+'</span><div class="steps">'+items.map((e,i)=>'<button data-i="'+i+'" aria-pressed="'+(position===i)+'"><span class="num">'+num(i)+'</span><span>'+esc(label(e,i))+'</span></button>').join('')+'</div>'+
    '<div class="tools"><button id="open" title="'+t.loadEvidence+'">'+t.open+'</button><button id="book">'+t.reports+'</button>'+(report?'<button id="restore">↩ '+t.restore+'</button>':'')+'</div><p>'+stat+'</p></div></aside>'+
    '<article class="article"><div class="row"><div class="progress">'+t.step+'　'+num(position)+' / '+num(items.length-1)+'</div><div class="arrows">'+
    '<button aria-label="'+t.back+'" data-i="'+(position-1)+'" '+(!position?'disabled':'')+'>←</button><button aria-label="'+t.next+'" data-i="'+(position+1)+'" '+(position===items.length-1?'disabled':'')+'>→</button></div></div>'+
    '<h1>'+mathText(l.title)+'</h1>'+
    (report?'<button data-tab="verify" class="stats">'+items.length+' '+(work.kind==='offline'?t.declarations:t.ideas)+'　·　'+count+'/'+items.length+' '+(work.kind==='offline'?t.inferred:t.paths)+'　·　'+issues.length+' '+(work.kind==='offline'?t.gaps:t.issues)+' ↗</button>':'')+
    '<div class="views">'+['read','trace','verify'].map(k=>'<button data-tab="'+k+'" aria-pressed="'+(k===tab)+'">'+t[k]+'</button>').join('')+'</div>'+
    (tab==='verify'?verification(r):tab==='trace'?trace(r):readView(r,l))+
    (work.abstract&&tab==='read'?'<details class="source"><summary>'+t.paperLabel+'</summary>'+textBlock(work.title,work.abstract)+items.filter(x=>x.essay).map(x=>textBlock(x.anchor,[x.essay.why,x.essay.strategy,x.essay.concept,x.essay.given,x.essay.claim,x.essay.derivation,x.essay.use].join('\n\n'))).join('')+'</details>':'')+
    '</article></div>';
  if(tab==='read'&&work===demo&&position)draw();
  if(tab==='read'&&isBudget(r))paint();
  document.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{r.choice=+b.dataset.option;render();document.querySelector('.choices [aria-pressed=true]').focus({preventScroll:true})});
  if(tab==='verify'){auditEvents();jobs()}
  $('open').onclick=()=>$('pick').click();$('book').onclick=()=>$('reports').click();
  if($('restore'))$('restore').onclick=()=>openReport(demo);
  document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>navigate(+b.dataset.i));
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>navigate(position,b.dataset.tab));
  document.querySelectorAll('[data-issue]').forEach(b=>b.onclick=()=>navigate(+b.dataset.issue,'trace'));
  document.querySelectorAll('[data-depth]').forEach(b=>b.onclick=()=>{depth=+b.dataset.depth;render();document.querySelector('.depths [aria-pressed=true]').focus({preventScroll:true})});
  document.querySelector('.steps [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'});
}
for(const k of ['lean','folder','pick','reports'])$(k).onchange=()=>{
  const files=[...$(k).files];$(k).value='';if(!files.length)return;
  if(k==='lean'||k==='folder')loadLean(files);else importReport(files);
};
function routeHash(){
  const [id,view]=location.hash.slice(1).split('/');
  if(work!==demo&&id==='summary')tab='summary';
  if(id==='proof'&&tab==='summary')tab='read';
  const i=demo.items.findIndex(r=>r.id===id);
  if(i>=0){work=demo;position=i;tab=['read','trace','verify'].includes(view)?view:'read';depth=0}
}
addEventListener('hashchange',()=>{routeHash();render();scrollTo(0,0)});
routeHash();setLanguage(lang);
if(session)runJob('status');

'use strict';
const edition=require('./language');
// Browser and CLI share the same report. No executable code from an analysis enters the export.
function esc(x){
  return String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function math(text,katex){
  return String(text??'').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+\$)/g).map((x,i)=>{
    if(i%2===0||x.length>3000)return esc(x);
    const n=x.startsWith('$$')?2:1;
    try{return katex.renderToString(x.slice(n,-n),{trust:false,throwOnError:true,displayMode:n===2,maxExpand:200,maxSize:10,strict:'ignore'})}
    catch{return esc(x)}
  }).join('');
}
function valid(overview,ids){
  const line=(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n;
  if(!line(overview?.result,320)||!line(overview.method,480)||!Array.isArray(overview.steps)||
    !overview.steps.length||overview.steps.length>4)return false;
  let previous=-1;
  return overview.steps.every(step=>{
    const index=ids.indexOf(step?.id);
    if(index<=previous||!line(step.title,100)||!line(step.detail,300))return false;
    previous=index;
    return true;
  });
}
function title(item,index,t){
  return item.heading||(index===0?t.firstChoice:item.demand?.length<=72?item.demand:item.anchor);
}
function shortForm(work,t){
  const {items,overview}=work;
  if(overview)return overview;
  // Older reports have no overview. Keep complete sentences and intact formulas.
  const parts=String(work.abstract||'').replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g,m=>m.replace(/\./g,'\uE000'))
    .split(/(?<=\.)\s+|(?<=[。！？])\s*/u).map(x=>x.replaceAll('\uE000','.').trim()).filter(Boolean);
  const start=items[0],end=items.at(-1);
  const result=parts[0]&&!/[?？]$/.test(parts[0])?parts[0]:work.title||end.claim||end.after||work.target;
  const method=parts[1]||start.use||start.repair;
  const picked=[...new Set([0,Math.floor(items.length/2),items.length-1])];
  return {result,method,steps:picked.map(i=>{
    const x=items[i];return {id:x.id,title:title(x,i,t),detail:i?x.after:x.repair};
  })};
}
function content(work,t,katex,mode='file'){
  const {items,issues,target,audit}=work;
  const live=mode==='app',local=work.kind==='offline';
  const text=s=>math(s,katex),idx=n=>String(n+1).padStart(2,'0');
  const links=items.filter(r=>r.route?.length).length;
  const head=local?{result:items[0].claim,method:t.localHelp,steps:[]}:shortForm(work,t);
  const trialCount=work.trialCount;
  const trials=work.trials||[];
  const sections=[['overview',t.overview],...(head.steps.length?[['flow',t.flow]]:[]),
    ['ideas',local?t.declarations:t.stepsLabel],['review',t.notesLabel]];
  const action=(label,tab,i=0)=>'<button type="button" data-jump="'+i+'" data-view="'+tab+'">'+esc(label)+' ↗</button>';
  const paper=mode==='book'?'<a href="paper.html">'+esc(t.readFull)+' ↗</a>':'';
  const tools=live?'<div class="br-tools">'+action(t.technical,'read')+'<button type="button" id="save-report">'+esc(t.saveHtml)+' ↓</button></div>':paper;
  const stats=[
    [items.length,local?t.declarations:t.ideasLabel,'ideas'],
    [links+'/'+items.length,local?t.inferred:t.pathLabel,'review'],
    ...(local?[[work.files.length,t.sampleInput,'ideas']]:trialCount==null?[]:[[trialCount,t.trialsLabel,trials.length?'trials':'review']]),
    [issues.length,local?t.gaps:t.openLabel,issues.length?'issues':'review']
  ];
  function card(step,i){
    const pos=items.findIndex(x=>x.id===step.id);
    return '<a class="br-card" href="#br-item-'+pos+'"><span class="br-num">'+idx(i)+'</span>'+
      '<strong>'+text(step.title)+'</strong><span>'+text(step.detail)+'</span></a>';
  }
  function row(r,i){
    const location=[r.file,r.line?'L'+r.line:''].filter(Boolean).join(' · ');
    const label=local?r.anchor:title(r,i,t);
    const values=local?[]:[['temptation',r.temptation],['dPartial',r.fork?.partial],['dCompare',r.fork?.comparison],['dPremise',r.fork?.reason],['failure',r.failure],['repair',r.repair],
      ['dCost',r.fork?.cost],['dNext',r.fork?.revisit],['after',r.after]].filter(([,x])=>x);
    return '<details class="br-item" id="br-item-'+i+'"><summary><span class="br-id">'+idx(i)+'</span><strong>'+text(label)+'</strong></summary>'+
      '<div class="br-body">'+values.map(([k,v])=>'<p><b>'+esc(t[k])+'</b> '+text(v)+'</p>').join('')+
      '<div class="br-source"><code>'+esc(r.anchor)+'</code> '+esc(location)+'<pre>'+esc(r.quote)+'</pre></div>'+
      '<p class="br-trail">'+esc(r.route?.length?r.route.join(' → '):t.emptyPath)+'</p>'+
      (live?action(t.technical,'read',i):'')+'</div></details>';
  }
  function issue(x){
    const i=items.findIndex(r=>r.id===x.id);
    const prefix=i>=0?'<a href="#br-item-'+i+'">'+idx(i)+' · '+text(local?items[i].anchor:title(items[i],i,t))+'</a>':
      '<strong>'+esc(x.trial||x.target||'')+'</strong>';
    return '<li>'+prefix+' '+text(x.reason)+'</li>';
  }
  const scope=local?t.localHelp:[work.origin==='lean-constants'?t.leanTrace:['compiled-local','export'].includes(work.origin)?work.origin:t.lexical,audit?t.examined:live?t.readerNote:t.raw].join(' · ');
  const tables=trials.map(c=>'<div class="br-trial"><strong>'+esc(c.id)+'</strong>'+
    c.bars.map(b=>'<div><span>'+text(b.label)+'</span><meter max="'+b.total+'" value="'+b.count+'"></meter><code>'+b.count+'/'+b.total+'</code></div>').join('')+'</div>').join('');
  return '<div class="brief"><div class="br-side"><span>'+esc(t.shortReport)+'</span>'+
    sections.map(([id,s])=>'<a href="#br-'+id+'">'+esc(s)+'</a>').join('')+tools+'</div>'+
    '<div class="br-main"><section id="br-overview" class="br-hero">'+
    '<div class="br-kicker"><b>'+esc(local?t.localClaim:t.oneLine)+'</b><code>'+esc(target)+'</code></div>'+
    '<h1>'+text(head.result)+'</h1>'+
    (local?'':'<div class="br-label">'+esc(t.how)+'</div>')+'<p>'+text(head.method)+'</p>'+
    '<div class="br-metrics">'+stats.map(([num,caption,section])=>'<a href="#br-'+section+'"><strong>'+num+'</strong><span>'+esc(caption)+'</span></a>').join('')+'</div>'+
    (local?'':'<div class="br-meta">'+esc(scope)+'<a href="#br-review">'+esc(t.showChecks)+' ↓</a></div>')+'</section>'+
    (head.steps.length?'<section id="br-flow" class="br-section"><h2>'+esc(t.flow)+'</h2><div class="br-cards">'+head.steps.map(card).join('')+'</div></section>':'')+
    '<section class="br-section" id="br-ideas"><h2>'+esc(local?t.declarations:t.stepsLabel)+'</h2>'+
    (local?'':'<p class="br-help">'+esc(t.fold)+'</p>')+items.map(row).join('')+'</section>'+
    '<section class="br-section" id="br-review"><h2>'+esc(t.notesLabel)+'</h2>'+
    '<p>'+esc(local?scope:t.formalNote)+'</p>'+
    (tables?'<details class="br-reveal" id="br-trials"><summary>'+esc(t.trialsLabel)+' · '+esc(t.finite)+'</summary>'+tables+'</details>':'')+
    (issues.length?'<details class="br-reveal" id="br-issues"><summary>'+esc(local?t.gaps:t.openLabel)+' ('+issues.length+')</summary>'+
      (local?'':'<p>'+esc(t.reviewNote)+'</p>')+'<ol>'+issues.map(issue).join('')+'</ol></details>':'<p>'+esc(t.noIssues)+'</p>')+
    (live?action(t.verify,'verify'):'')+
    (work.editorial?'<p class="br-help">'+esc(t.editorNote)+'</p>':'')+
    '</section><div class="br-end">'+esc(target)+'<a href="#br-overview">'+esc(t.returnTop)+' ↑</a></div></div></div>';
}
function page(work,t,lang,katex,styles,license,book=false,catalog){
  let body,script='';
  if(work.inLanguage&&catalog){
    const codes=work.languages;
    function render(k){
      return '<div class="br-brand"><b>REA-math</b>'+edition.chooser(codes,k,work.sourceLanguage)+'</div>'+
        content(work.inLanguage(k),catalog[k],katex,book?'book':'file');
    }
    t=catalog.en;lang='en';
    styles+=edition.style+'.br-brand .edition{color:inherit}';
    script='('+edition.switchLanguage.toString()+')();';
    body='<div id="edition-view" data-current="en">'+render('en')+'</div>'+
      codes.slice(1).map(k=>'<template data-lang="'+k+'" data-title="'+
        esc(work.target+' · '+catalog[k].shortReport+' · REA-math')+'">'+render(k)+'</template>').join('');
  }else{
    body='<div class="br-brand"><b>REA-math</b><span>'+esc(t.shortReport)+'</span><span>Lean 4</span></div>'+
      content(work,t,katex,book?'book':'file');
  }
  const code=lang==='zh'?'zh-Hans':lang;
  // Fixed script only. Inputs are escaped and cannot become markup or JS.
  const jump='('+function(){
    function open(id){
      const block=document.getElementById(id);
      if(block?.tagName==='DETAILS'){
        block.open=true;
        block.scrollIntoView();
      }
    }
    addEventListener('hashchange',()=>open(location.hash.slice(1)));
    document.addEventListener('click',e=>{
      const link=e.target.closest('a[href^="#br-"]');
      if(link)open(link.hash.slice(1));
    });
    open(location.hash.slice(1));
  }.toString()+')()';
  return '<!doctype html><html lang="'+code+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; font-src data:; script-src \'unsafe-inline\'; base-uri \'none\'">'+
    '<title>'+esc(work.target)+' · '+esc(t.shortReport)+' · REA-math</title><style>'+styles+'</style></head>'+
    '<body class="br-file">'+body+
    '<details class="br-license"><summary>KaTeX · MIT</summary><pre>'+esc(license)+'</pre></details>'+
    '<script>'+script+jump+'<\/script></body></html>';
}
module.exports={valid,content,page,math};

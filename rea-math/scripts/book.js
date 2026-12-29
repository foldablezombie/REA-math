'use strict';
// New multilingual publications. Old folders keep their byte-for-byte renderer.
const path=require('node:path'),fs=require('node:fs');
const {esc,inline,htmlBody:body}=require('./publish'),{read,json}=require('./writer');
const {htmlLang,locales,kind}=require('./locales'),{digest}=require('./lean');
const asset=f=>read(path.join(__dirname,f));
const num=i=>String(i).padStart(2,'0'),p=s=>'<p>'+esc(s)+'</p>';
const safe=x=>JSON.stringify(x).replaceAll('<','\\u003c');
function styles(){
  const css=asset('../assets/katex/katex.min.css').replace(/src:url\(fonts\/([A-Za-z0-9_-]+\.woff2)\)[^}]+/g,(_,name)=>
    'src:url(data:font/woff2;base64,'+fs.readFileSync(path.join(__dirname,'../assets/katex/fonts',name)).toString('base64')+') format("woff2")');
  return css+asset('equations.css')+asset('book.css');
}
function render(info){
  const {t,lang,e,ctx,draft,api,rows,o,open,pre}=info;
  const name=require('./project').title(api.meta);
  const prior=api.prior,css=styles(),ids=['entry',...e.units.map(r=>r.id)],units=[e.entry,...e.units];
  const titles=[t.firstTest,...draft.units.map(({m})=>m.title)];
  const fields=['before','temptation','failure','repair','after'];
  const ref=ctx.meta.base;
  if(ref&&!/^https:\/\/[A-Za-z0-9._/-]+$/.test(ref))throw Error('input.json · base');
  const src=(n,line,base='')=>(ref?ref+'/':base+'src/')+n.file.split('/').map(encodeURIComponent).join('/')+'#L'+line;
  const trail=p=>p?[...p].reverse().join(' → '):t.noPath;
  const lab=(k,tag='span')=>'<'+tag+' data-label="'+k+'">'+esc(t[k])+'</'+tag+'>';
  const links={report:'paper.html',workshop:'workshop.html',index:'PROOF.md'};
  const checks=e.origin==='lean-constants'?t.leanTrace:t.lexical;
  const url=id=>'<a href="#s-'+id+'">'+num(ids.indexOf(id))+'　'+esc(titles[ids.indexOf(id)])+'</a>';
  function shell(page,content){
    const data={lang,work:page==='workshop',hash:digest(json(rows)),texts:locales};
    return '<!doctype html><html lang="'+htmlLang(lang)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
      '<title>'+esc(page==='report'?draft.title:t.workshop)+' · '+name+'</title><style>'+css+'</style></head><body id="top">'+
      '<header><a class="brand" href="#top">'+asset('../app/mark.svg')+name+'</a><div class="links">'+
      Object.entries(links).filter(([k])=>k!==page).map(([k,f])=>'<a href="'+f+'">'+lab(k)+' ↗</a>').join('')+
      '<select id="language" aria-label="'+t.language+'">'+Object.entries(locales).map(([k,v])=>'<option value="'+k+'"'+(lang===k?' selected':'')+'>'+v.locale+'</option>').join('')+'</select></div></header>'+
      '<main>'+content+'</main><footer>'+p(t.disclaimer)+'<details><summary>KaTeX · MIT</summary><pre>'+esc(asset('../assets/katex/LICENSE'))+'</pre></details></footer>'+
      '<script type="application/json" id="data">'+safe(data)+'</script><script>'+asset('book-ui.js')+'</script></body></html>';
  }
  function review(r,i){
    const {reader,referee,rebuild,grade,checks,issues}=r.review;
    return '<aside><a href="workshop.html#q'+(i+1)+'">'+lab('workshop')+' ↗</a><details><summary>'+lab('review')+' · '+lab(referee.source)+'</summary>'+p(referee.note)+
      checks.map(x=>lab('zoom','h3')+p(x.anchor)+'<pre>'+esc(x.quote)+'</pre>'+p(x.check)+p(x.lesson)).join('')+
      [[reader.answer,'first','first'],[rebuild.answer,'reconstruction','rebuilt'],[rebuild.transfer,'transfer','transfer']].map(([answer,k,s])=>'<h3>'+lab(k)+' · '+lab(grade[s])+'</h3>'+p(answer)).join('')+
      p(grade.note)+issues.map(p).join('')+'</details></aside>';
  }
  function source(r){
    const pivot=r.pivot;
    return '<details class="source"><summary>'+lab('detail')+' · '+esc(pivot.anchor)+'</summary>'+p(checks)+p(trail(r.usePath))+p(trail(r.targetPath))+
      [...new Set([pivot.anchor,pivot.consumer,...pivot.refs])].map((k,j)=>{
        const n=ctx.anchor(k),span=j?null:r.span;
        const lines=n.code.split('\n').map((l,i)=>'<span'+(span&&span[0]<=n.start+i&&span[1]>=n.start+i?' class="pin"':'')+'>'+String(n.start+i).padStart(4,' ')+'  '+esc(l)+'</span>').join('\n');
        return '<details'+(j?'':' open')+'><summary>'+esc(k)+'</summary><a href="'+src(n,span?.[0]||n.start)+'">'+esc(n.file)+' L'+n.start+'–'+n.end+'</a><pre>'+lines+'</pre></details>';
      }).join('')+'</details>';
  }
  function trial(h,observation){
    return observation.html+'<details><summary>'+lab('formula')+'</summary><pre>'+esc(json({domain:h.domain,candidates:h.candidates,metrics:h.metrics,tests:h.tests}))+'</pre></details>';
  }
  const first=prior.experiment.skip?p(prior.experiment.skip):trial(prior.experiment,require('./observations').observation({h:prior.experiment,t:api.observations.trials[0]},esc,t));
  const entry='<section id="s-entry"><h2>00　'+lab('firstTest')+'</h2>'+[prior.problem,prior.reduction,prior.criterion,prior.observable,prior.reject].map(p).join('')+
    prior.routes.map(x=>'<h3>'+esc(x.label)+'</h3>'+p(x.construction)+p(x.obstacle)).join('')+first+
    '<h3>'+esc(prior.routes.find(x=>x.id===prior.preferred)?.label||t.hold)+'</h3>'+[prior.reason,prior.rival,prior.falsifier,prior.uncertainty].map(p).join('')+
    lab('afterProof','h2')+p(o.prior)+'<blockquote>'+esc(o.question)+'</blockquote>'+p(o.criterion)+
    o.choices.map(v=>'<h3>'+esc(v.label)+'</h3>'+p(v.mechanism)+p(v.comparison)+p(v.obstacle)).join('')+p(o.decision)+p(o.limit)+p(o.bridge)+source(e.entry)+review(e.entry,0)+'</section>';
  const levels=['sourceShort','derivation','lemma','concept','strategy','why'];
  const sections=draft.units.map(({m,u,observations},i)=>{
    const r=e.units[i];
    const layer=(n,s)=>'<div data-level="'+n+'"><h3>L'+n+'　'+lab(levels[n])+'</h3>'+s+'</div>';
    const results=observations.map((v,j)=>trial(ctx.trials.spec.find(h=>h.id===m.trials[j]),v)).join('');
    return '<section id="s-'+m.id+'"><h2>'+num(i+1)+'　'+esc(m.title)+'</h2><dl>'+fields.map(k=>'<dt>'+lab(k)+'</dt><dd>'+body(r.pivot[k])+'</dd>').join('')+'</dl>'+
      layer(5,body(u.why))+layer(4,body(u.strategy))+layer(3,body(u.concept)+(u.alternative?'<blockquote><strong>'+kind(t,u.alternative.kind)+'</strong>'+body(u.alternative.text)+'</blockquote>':'')+results)+
      '<div class="given">'+lab('given','strong')+body(u.given)+lab('claim','strong')+body(u.claim)+'</div>'+
      layer(1,body(u.derivation))+layer(2,body(u.use))+layer(0,'<pre>'+esc(m.quote)+'</pre>')+source(r)+
      (r.parents.length+r.children.length?'<div class="related">'+lab('related')+'　'+[...r.parents,...r.children].map(url).join(' · ')+'</div>':'')+review(r,i+1)+'</section>';
  }).join('');
  const depth='<nav aria-label="'+t.depth+'">'+levels.map((k,i)=>'<button data-depth="'+i+'" aria-pressed="'+(i===1)+'">L'+i+' '+lab(k)+'</button>').reverse().join('')+'</nav>';
  const warning=e.warnings.map(s=>'<blockquote>'+esc(s)+'</blockquote>').join('');
  const issues='<details class="issues"><summary>'+lab('issues')+' · '+open.length+'</summary>'+open.map(x=>p((x.id||x.trial||x.target)+' · '+x.reason)).join('')+'</details>';
  const edited=e.edited?'<details><summary>'+lab('edited')+'</summary>'+e.edits.map(x=>p(x.unit+' · '+x.reason)).join('')+'</details>':'';
  const tasks=rows.map(({exercise:x},i)=>'<div class="task"><h3>'+num(i)+'　'+esc(titles[i])+'</h3>'+body(x.prompt)+'<details><summary>'+t.answer+'</summary>'+body(x.hint1)+body(x.hint2)+body(x.answer)+'</details>'+body(x.transfer)+'<details><summary>'+t.transfer+'</summary>'+body(x.solution)+'</details></div>');
  const article='<div class="eyebrow">'+esc(e.target)+' · '+checks+'</div><h1>'+inline(draft.title)+'</h1>'+body(draft.abstract)+warning+issues+edited+
    '<div class="outline">'+ids.map(url).join('')+'</div>'+depth+entry+sections+'<div class="appendix">'+lab('questions','h2')+tasks.join('')+'</div><a href="#top" class="up">↑ '+lab('toc')+'</a>';
  const cards=rows.map(({unit,exercise:x},i)=>{
    const edit=(k,label)=>'<label>'+lab(label)+'<textarea rows="4" maxlength="12000" class="'+k+'"></textarea></label>';
    return '<article hidden data-unit="'+unit+'"><h2>'+num(i)+'　'+lab('questions')+'</h2>'+body(x.prompt)+
      '<div class="hints"><div hidden>'+body(x.hint1)+'</div><div hidden>'+body(x.hint2)+'</div></div>'+edit('draft','first')+
      '<div class="actions"><button class="hint">'+lab('hint')+' <span>1</span></button><button class="reveal primary" disabled>'+lab('reveal')+'</button></div>'+
      '<div class="answer" hidden>'+lab('answer','h3')+body(x.answer)+'<a href="paper.html#s-'+unit+'">'+lab('report')+' ↗</a>'+lab('variant','h2')+body(x.transfer)+
      edit('apply','transfer')+'<button class="solve primary" disabled>'+lab('compare')+'</button><div class="solution" hidden>'+body(x.solution)+
      '<label>'+lab('rate')+' <select class="rating"><option value="">—</option>'+['yes','partial','no'].map(k=>'<option value="'+k+'" data-label="'+k+'">'+t[k]+'</option>').join('')+'</select></label></div></div></article>';
  });
  const work=lab('workshop','h1')+lab('workNote','p')+'<div id="jump">'+rows.map((_,i)=>'<button>'+num(i)+'</button>').join('')+'</div><div id="score" role="status"></div>'+cards.join('')+
    '<div class="actions">'+['back','next','notes','erase'].map(k=>'<button id="'+k+'">'+lab(k)+'</button>').join('')+'</div><p id="storage"></p>';
  const markdown=['# '+draft.title,draft.abstract,checks,'['+t.index+'](PROOF.md)',...e.warnings,...open.map(r=>'> '+esc(r.reason)),pre,
    ...draft.units.flatMap(({md,m},i)=>[md,...e.units[i].sources.map(k=>'['+esc(k)+']('+src(ctx.anchor(k),ctx.anchor(k).start)+')')]),
    '## '+t.questions,...rows.flatMap(({exercise:x},i)=>['### '+num(i),x.prompt,x.hint1,x.hint2,x.answer,x.transfer,x.solution]),t.disclaimer].join('\n\n')+'\n';
  return {'paper.html':shell('report',article),'workshop.html':shell('workshop',work),'paper.md':markdown,
    ...require('./book-proof')({...info,fieldsOrder:fields,titles,src,trail,units,checks})};
}
module.exports=render;

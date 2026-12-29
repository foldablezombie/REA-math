async function importReport(files){
  try{
    const data={};
    async function read(key,prefix=''){
      const file=files.find(f=>relative(f)===prefix+key+'.json'||(files.length===1&&key==='evidence'));
      if(!file)return;
      if(file.size>16777216)throw Error();
      data[key]=JSON.parse(await file.text());
    }
    await read('evidence');
    await read('exposition',data.evidence.edited?'revision-':'');
    for(const k of ['results','observations','open','design','overview','editions'])await read(k);
    const report=asReport(data,undefined,undefined,lang);
    const manifest=Object.entries(data.evidence.hashes||{});
    if(files.length>1&&manifest.length>0&&manifest.length<=2500){
      const byPath=new Map(files.map(f=>[relative(f),f]));
      report.checkFiles=async()=>{
        const problems=[];
        let bytes=0;
        for(const [key,expected] of manifest){
          const f=byPath.get(key);
          if(!f||(bytes+=f.size)>64*1024*1024){problems.push(key);continue}
          const digest=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
          const value=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
          if(value!==expected)problems.push(key);
        }
        return 'SHA-256   '+(manifest.length-problems.length)+' / '+manifest.length+'\n'+problems.join('\n');
      };
    }
    openReport(report);
  }catch{warn(t.invalid)}
}
function sample(){
  return {target:EXAMPLE.target,kind:'demoLabel',items:EXAMPLE.steps,issues:[]};
}
function lesson(r){
  if(work.kind==='demoLabel'){
    if(!position)return {title:t.budgetQ,levels:[t.mot,t.strat,t.idea,t.lemma,t.calc+'  τ₂ ≤ min(1/16, 1/(64 · 48)).',r.quote]};
    const i=position-1;
    return {title:t['q'+i],levels:[t['d'+i],t['a'+i]+' ↔ '+t['b'+i],t['r'+i+'0'],r.anchor+' → '+r.consumer,t['r'+i+'1'],r.quote]};
  }
  if(work.kind==='offline'){
    const body=r.quote.includes(':=')?r.quote.slice(r.quote.indexOf(':=')+2).trim():r.quote;
    return {title:r.anchor,levels:[t.sourceRole+' '+r.claim,t.sourcePlan+' '+r.deps.join(', '),t.sourceUse+' '+r.consumer,r.claim,body,r.quote]};
  }
  const a=r.essay||{};
  return {title:label(r,position),
    levels:[a.why||r.before,a.strategy||r.repair,a.concept||r.failure||r.statement||a.derivation,r.statement||a.claim||r.claim||r.after,a.derivation||r.derivation||r.use||r.after,r.quote]};
}
function label(r,i){
  if(work.kind==='demoLabel')return i?t['s'+(i-1)]:t.budget;
  return r.heading||(r.id==='entry'?t.firstTest:r.demand?.length<=72?r.demand:r.anchor);
}
function mathText(s){return Brief.math(s,katex)}
function textBlock(label,value){
  return '<section class="block"><h3>'+esc(label)+'</h3><p>'+mathText(value)+'</p></section>';
}
function source(r){
  return '<div class="codebox"><div class="row"><span>Lean 4</span><span>'+esc(r.file||r.anchor)+(r.line?' · L'+esc(r.line):'')+'</span></div><pre>'+esc(r.quote)+'</pre></div>';
}
function dependencies(r){
  if(!r.deps?.length)return '';
  return '<p class="minor">'+t.traceHint+'</p><div class="route">'+r.deps.map(x=>'<button data-i="'+work.items.findIndex(y=>y.id===x)+'">'+esc(x)+'</button>').join('')+'<span>↓</span></div>';
}
function route(r){
  const nodes=r.route?.length?r.route:[...new Set([r.anchor,r.consumer])];
  return '<div class="route">'+nodes.map(n=>{
    const idx=work.items.findIndex(x=>x.anchor===n);
    return idx>=0?'<button data-i="'+idx+'" class="'+(n===r.anchor?'here':'')+'">'+esc(n)+'</button>':'<code>'+esc(n)+'</code>';
  }).join('<span>→</span>')+'</div>';
}
function trace(r){
  const demo=work.kind==='demoLabel';
  const details=r.edges?.map(x=>'<p class="minor">'+esc(x.from)+' → '+esc(x.to)+' · '+esc(x.role)+'</p>').join('')||'';
  const clauses=r.clauses?.map(c=>'<details><summary>'+esc(c.condition)+'</summary><pre>'+esc(c.quote)+'</pre><small>'+
    esc(c.file)+' L'+esc(String(c.start))+'–'+esc(String(c.end))+'</small></details>').join('')||'';
  return source(r)+(demo?'<a class="link" href="'+EXAMPLE.base+'/'+r.file+'#L'+r.line+'" rel="noreferrer" target="_blank">'+t.sourceLink+' ↗</a>':'')+
    '<h2>'+t.path+'</h2>'+dependencies(r)+route(r)+details+clauses+
    (r.reader?textBlock(t.dReview+' · '+r.reader.status,r.reader.note):'')+
    (r.use?textBlock(t.after,r.use):'')+(r.note?textBlock(t.review,r.note):'')+
    '<p class="minor">'+esc(work.origin||'')+' '+(demo?t.modelNote:work.kind==='offline'?t.localHelp:t.unverified)+'</p>';
}
function verification(r){
  const a=work.audit;
  if(work.kind==='demoLabel')return '<div class="slab"><h2>'+t.commentary+'</h2><p>'+t.modelNote+'</p>'+
    (position?textBlock(t.try,t['r'+(position-1)+'0']+' '+t['r'+(position-1)+'1']):'<button class="primary" id="check">'+t.sampleCheck+'</button><pre id="checks"></pre>')+'</div>'+trace(r);
  const local=work.kind==='offline';
  return '<div class="slab"><h2>'+esc(a?t.checked:local?t.offline:t.savedLabel)+'</h2><p>'+esc(a?.status||work.state||'')+' '+(local?t.localHelp:a?t.unverified:t.localNote)+'</p>'+
    (a?'<pre>'+esc(a.basis+' · '+a.paths+'/'+a.pivots+' · '+a.semanticCheck+'\n'+a.record+'\n'+work.dir)+'</pre><button class="primary" id="audit">'+t.audit+'</button>':
      local?'<button class="primary" id="check">'+t.checkLocal+'</button><pre id="checks"></pre>':'<pre>node rea-math/scripts/studio.js ./book</pre>')+
    (work.checkFiles?'<p class="minor">'+t.integrity+'</p><button id="hashes" class="primary">'+t.checkFiles+'</button><pre id="fileStatus" role="status">'+esc(work.fileStatus)+'</pre>':'')+
    '<h2>'+t.issues+' · '+work.issues.length+'</h2>'+work.issues.map(x=>{
      const i=work.items.findIndex(y=>y.id===x.id);
      return '<div class="issue">'+(i>=0?'<button data-issue="'+i+'">'+esc(label(work.items[i],i))+' ↗</button>':esc(x.trial))+' '+esc(x.reason)+'</div>';
    }).join('')+'</div>'+trace(r);
}
function auditEvents(){
  if($('hashes'))$('hashes').onclick=async()=>{
    const report=work,btn=$('hashes'),status=$('fileStatus');
    btn.disabled=true;status.textContent='…';
    try{status.textContent=report.fileStatus=await report.checkFiles()}
    catch{status.textContent=t.error}
    finally{btn.disabled=false}
  };
  if($('audit'))$('audit').onclick=()=>runJob('audit');
  if($('check'))$('check').onclick=()=>{
    if(work.kind==='demoLabel'){
      const {L,bound,both}=lab,d=both?24*L*bound:16;
      $('checks').textContent='1/'+d+' ≤ 1/16  '+(d>=16?'✓':'✗')+'\n'+24*L+' / '+d+' ≤ 1/'+bound+'  '+(24*L*bound<=d?'✓':'✗');
    }else{
      const matches=work.items.filter(x=>{
        const lines=work.files.find(f=>f.name===x.file).text.split('\n');
        return lines.slice(x.line-1,x.line-1+x.quote.split('\n').length).join('\n').trim()===x.quote;
      });
      $('checks').textContent=t.matched+'   '+matches.length+' / '+work.items.length+'\n'+t.gaps+'   '+work.issues.length;
    }
  };
}

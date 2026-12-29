// Use a single record shape for saved, audited and offline views.
function asReport(data,audit,dir){
  const {evidence:e}=data;
  if(e?.version!=='8.0'||typeof e.target!=='string'||!Array.isArray(e.units)||!e.units.length||e.units.length>150)throw Error();
  const fields=['anchor','consumer','quote','before','temptation','failure','repair','after'];
  const trials=[...(data.observations?.trials||[]),...(data.results?.trials||[])];
  const issues=[];
  const items=[e.entry,...e.units].map(u=>{
    if(typeof u.id!=='string'||!fields.every(k=>typeof u.pivot[k]==='string'))throw Error();
    const p=u.pivot,source=e.sources?.find(x=>x.name===p.anchor)||u.anchor;
    const essay=data.exposition?.units.find(x=>x.id===u.id);
    const sheet=data.teaching?.find(x=>x.unit===u.id);
    if(essay&&essay.anchor!==p.anchor)throw Error();
    for(const reason of u.review?.issues||[])issues.push({id:u.id,reason});
    const path=u.usePath?.length&&u.targetPath?.length?[...u.targetPath,...u.usePath.slice(1)].reverse():[];
    if(!path.every(x=>typeof x==='string'))throw Error();
    const linked=trials.filter(x=>u.id==='entry'?data.observations?.trials?.includes(x):u.trials?.includes(x.id));
    const chart=linked.map(x=>({id:x.id,bars:x.results.map(y=>{
      if(!Number.isInteger(y.passed)||!Number.isInteger(x.points)||x.points<1||y.passed<0||y.passed>x.points)throw Error();
      return {label:y.label,count:y.passed,total:x.points};
    })}));
    return {...p,id:u.id,heading:data.design?.units?.find(x=>x.id===u.id)?.title,essay,exercise:sheet?.exercise,chart,route:path,
      file:source?.file,line:u.span?.[0]||source?.start,note:u.review?.referee?.note,verdict:u.review?.referee?.source};
  });
  if(new Set(items.map(x=>x.id)).size!==items.length)throw Error();
  const candidates=data.design?.opening?.choices;
  if(Array.isArray(candidates)&&candidates.length&&candidates.length<=5&&candidates.every(c=>typeof c?.label==='string')){
    items[0].candidates=candidates;items[0].chosen=data.design.opening.selected;
  }
  const pending=data.open||issues.concat(e.trialIssues||[]);
  if(!Array.isArray(pending)||pending.some(x=>typeof x?.reason!=='string'))throw Error();
  return {kind:audit?'aiLabel':'savedLabel',dir,target:e.target,items,issues:pending,
    origin:e.origin,state:e.state,audit,title:data.exposition?.title,abstract:data.exposition?.abstract};
}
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
    for(const k of ['teaching','exposition'])await read(k,data.evidence.edited?'revision-':'');
    for(const k of ['results','observations','open','design'])await read(k);
    const report=asReport(data);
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
  return {target:EXAMPLE.target,kind:'demoLabel',items:EXAMPLE.steps,issues:[],notes:new Map()};
}
function lesson(r){
  if(work.kind==='demoLabel'){
    if(!position)return {title:t.budgetQ,levels:[t.mot,t.strat,t.idea,t.lemma,t.calc+'  τ₂ ≤ min(1/16, 1/(64 · 48)).',r.quote],
      exercise:{prompt:t.task,hint1:t.calc,answer:'min(1/16, 1/(64 × 48)) = 1/3072',transfer:t.variant,solution:'min(1/16, 1/(128 × 48)) = 1/6144'}};
    const i=position-1;
    return {title:t['q'+i],levels:[t['d'+i],t['a'+i]+' ↔ '+t['b'+i],t['r'+i+'0'],r.anchor+' → '+r.consumer,t['r'+i+'1'],r.quote],
      exercise:{prompt:t['q'+i]+' '+t['d'+i],hint1:t['x'+i],answer:t['r'+i+'0'],transfer:t['b'+i]+' — '+t['y'+i]+'?',solution:t['r'+i+'1']}};
  }
  if(work.kind==='offline'){
    const body=r.quote.includes(':=')?r.quote.slice(r.quote.indexOf(':=')+2).trim():r.quote;
    return {title:r.anchor,levels:[t.sourceRole+' '+r.claim,t.sourcePlan+' '+r.deps.join(', '),t.sourceUse+' '+r.consumer,r.claim,body,r.quote],
      exercise:{prompt:t.recover+'\n'+r.claim,hint1:r.deps.join(', ')||body.split(/\s+/)[0],answer:r.quote,transfer:t.perturb,solution:r.claim}};
  }
  const a=r.essay||{};
  return {title:label(r,position),
    levels:[a.why||r.before,a.strategy||r.repair,a.concept||r.failure,a.claim||r.claim||r.after,a.derivation||r.derivation||r.use||r.after,r.quote],
    exercise:r.exercise||{prompt:r.before+' '+t.derive,hint1:r.temptation,answer:r.repair,transfer:t.perturb,solution:r.failure+' '+r.after}};
}
function label(r,i){
  if(work.kind==='demoLabel')return i?t['s'+(i-1)]:t.budget;
  return r.heading||(r.id==='entry'?t.firstTest:r.demand?.length<=72?r.demand:r.anchor);
}
function mathText(s){
  return String(s||'').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+\$)/g).map((x,i)=>{
    if(i%2===0||x.length>3000)return esc(x);
    const n=x.startsWith('$$')?2:1;
    try{return katex.renderToString(x.slice(n,-n),{trust:false,throwOnError:true,displayMode:n===2,maxExpand:200,maxSize:10,strict:'ignore'})}
    catch{return esc(x)}
  }).join('');
}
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
  return source(r)+(demo?'<a class="link" href="'+EXAMPLE.base+'/'+r.file+'#L'+r.line+'" rel="noreferrer" target="_blank">'+t.sourceLink+' ↗</a>':'')+
    '<h2>'+t.path+'</h2>'+dependencies(r)+route(r)+
    (r.use?textBlock(t.after,r.use):'')+(r.note?textBlock(t.review,r.note):'')+
    '<p class="minor">'+esc(work.origin||'')+' '+(demo?t.modelNote:work.kind==='offline'?t.localHelp:t.unverified)+'</p>';
}
function numeric(value,denominator){
  if(work!==demo||position!==0)return '';
  const parts=/^\s*(\d{1,15})\s*\/\s*([1-9]\d{0,14})\s*$/.exec(value||'');
  if(!parts)return '<p class="minor">'+t.numeric+'</p>';
  return '<p class="feedback">'+esc(value)+(BigInt(parts[1])*BigInt(denominator)===BigInt(parts[2])?' = ':' ≠ ')+'1/'+denominator+'</p>';
}
function exercise(x,n){
  const locked=n.answer!==undefined,done=n.solution!==undefined;
  return '<div class="slab practice"><h2>'+t.answer+'</h2><p>'+mathText(x.prompt)+'</p>'+
    '<textarea id="draft" aria-label="'+t.answer+'" '+(locked?'readonly':'')+'>'+esc(n.draft)+'</textarea>'+
    (n.hint?textBlock(t.hint,x.hint1):'')+
    (!locked?'<div class="row"><button id="hint" '+(n.hint?'disabled':'')+'>'+t.hint+'</button><button id="reveal" class="primary">'+t.reveal+'</button></div>':
      numeric(n.draft,3072)+textBlock(t.solution,n.answer)+'<h2>'+t.apply+'</h2><p>'+mathText(x.transfer)+'</p><textarea id="attempt" aria-label="'+t.apply+'" '+(done?'readonly':'')+'>'+esc(n.attempt)+'</textarea>'+
      (done?numeric(n.attempt,6144)+textBlock(t.solution,n.solution)+'<label>'+t.gradeSelf+' <select id="rating">'+t.ratings.split(' / ').map((v,i)=>'<option value="'+i+'" '+(i===n.rating?'selected':'')+'>'+v+'</option>').join('')+'</select></label>':
      '<button id="solve" class="primary">'+t.solution+'</button>'))+'</div><div class="row noteActions"><button id="retry">'+t.retry+'</button><button id="notes">'+t.exportNotes+' ↓</button></div><p class="minor">'+t.record+'</p>';
}
function practiceEvents(r,x,n){
  function edit(id,key,button){
    if(!$(button))return;
    const save=()=>{n[key]=$(id).value;$(button).disabled=!n[key].trim()};
    $(id).oninput=save;save();
  }
  edit('draft','draft','reveal');edit('attempt','attempt','solve');
  if($('hint'))$('hint').onclick=()=>{n.first=n.draft;n.hint=true;render()};
  if($('reveal'))$('reveal').onclick=()=>{n.first??=n.draft;n.answer=x.answer;n.lang=lang;render();$('attempt').focus()};
  if($('solve'))$('solve').onclick=()=>{n.solution=x.solution;render();$('rating').focus()};
  if($('rating'))$('rating').onchange=()=>{n.rating=Number($('rating').value)};
  $('retry').onclick=()=>{
    const {history,...last}=n;
    work.notes.set(r.id,{history:[...(history||[]),last]});render();
  };
  $('notes').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify({target:work.target,record:work.audit?.record,
      selfAssessment:true,questions:[...work.notes].map(([id,v])=>({id,...v}))},null,2)],{type:'application/json'}));
    a.download='rea-math-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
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

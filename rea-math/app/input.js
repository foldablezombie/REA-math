// The local pass uses names, never Lean evaluation or a provider.
const session=document.querySelector('meta[name=rea-session]')?.content;
let loaded=null, job=null, pollTimer, serverReport=null;
const form={root:'./project',file:'Solution.lean',target:'Solution.main',dir:'./book',lang:'en',provider:'codex',reviewer:'same'};
const relative=f=>f.webkitRelativePath?.split('/').slice(1).join('/')||f.name;
const leaf=s=>s.split('.').at(-1);
function references(index,n){
  const names=new Set();
  for(const word of n.words){
    const other=index.full.get(word)||index.full.get(n.name.split('.').slice(0,-1).concat(word).join('.'))||index.short.get(word);
    if(other&&other!==n&&(other.file===n.file?other.start<n.start:index.reachable.get(n.file)?.has(other.file)&&!other.private))names.add(other);
  }
  return [...names];
}
async function loadLean(files){
  try{
    const input=files.filter(f=>f.name.endsWith('.lean')&&!relative(f).split('/').some(x=>x.startsWith('.')));
    if(!input.length)throw Error();
    if(input.length>1200||input.reduce((s,f)=>s+f.size,0)>16777216)return warn(t.limitFile);
    const index={files:[],nodes:[],full:new Map(),short:new Map(),reachable:new Map(),comments:0};
    const modules=new Map();
    for(const f of input){
      const name=relative(f),clean=strip(await f.text()),text=clean.text.replace(/\r\n?/g,'\n');
      index.files.push({name,text});index.comments+=clean.line+clean.block;
      const parsed=parser.parse(name,text),lines=text.split('\n');
      modules.set(name,parsed.imports.map(x=>x.replaceAll('.','/')+'.lean'));
      for(const n of parsed.nodes){
        n.quote=lines.slice(n.start-1,n.end).join('\n').trim();
        index.full.set(n.name,n);
        const key=leaf(n.name);
        index.short.set(key,index.short.has(key)?null:n);
        if(['theorem','lemma'].includes(n.kind)){
          // A failed split must not show proof text in the question preview.
          try{n.statement=declarations.declaration(n.quote).header}
          catch{n.statement=n.name}
          index.nodes.push(n);
        }
      }
    }
    if(!index.nodes.length)return warn(t.noLean);
    for(const f of modules.keys()){
      const seen=new Set([f]);
      for(const x of seen)for(const dep of modules.get(x)||[])seen.add(dep);
      index.reachable.set(f,seen);
    }
    const used=new Set(),imported=new Set([...modules.values()].flat());
    for(const n of index.full.values()){
      n.deps=references(index,n);
      for(const dep of n.deps)used.add(dep);
    }
    function score(n){
      return (imported.has(n.file)?0:20)+(n.private?0:8)+(n.kind==='theorem'?5:0)+(used.has(n)?0:5)+
        Math.min(12,n.deps.length*2)+Math.min(10,n.end-n.start)+(n.gaps.length?-20:0);
    }
    index.nodes.sort((a,b)=>score(b)-score(a));
    const first=index.nodes[0];
    loaded=index;form.file=first.file;form.target=first.name;
    form.root=input[0].webkitRelativePath?'./'+input[0].webkitRelativePath.split('/')[0]:'./project';
    render();
  }catch{warn(t.badLean)}
}
function chosen(){return loaded?.nodes.find(n=>n.name===form.target&&n.file===form.file)}
function outline(){
  const node=chosen(),queue=new Map([[node,[node.name]]]),items=[];
  for(const [n,route] of queue){
    items.push({id:n.name,anchor:n.name,file:n.file,line:n.start,quote:n.quote,claim:n.statement,
      consumer:route.at(-2)||n.name,route:[...route].reverse(),deps:n.deps.map(x=>x.name),gaps:n.gaps});
    for(const d of n.deps)if(!queue.has(d))queue.set(d,[...route,d.name]);
  }
  const issues=items.filter(r=>r.gaps.length).map(r=>({id:r.id,reason:r.gaps.join(', ')}));
  openReport({kind:'offline',target:node.name,items,issues,files:loaded.files});
}
async function api(action,body={}){
  const reply=await fetch('/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-REA-Session':session},body:JSON.stringify(body)});
  const data=await reply.json();
  if(!reply.ok)throw Error(data.error||t.error);
  return data;
}
function jobs(){
  $('jobs').innerHTML='';
  if(!job||job.state==='idle')return;
  const running=job.state==='running';
  if($('audit'))$('audit').disabled=running||work!==serverReport;
  if($('generate'))$('generate').disabled=running||!chosen()||!$('consent').checked;
  if(running)$('jobs').innerHTML='<progress></progress>'+t.running+' · '+esc(job.stage);
  if(job.state==='error'){
    if(work===serverReport&&work.audit){work.audit=null;work.kind='savedLabel';render();return}
    $('jobs').innerHTML='<strong>'+t.error+'</strong> '+esc(job.error)+' '+esc(job.dir)+
      (job.generation||job.stage?.startsWith('audit')?'<button id="resume">'+(job.stage?.startsWith('audit')?t.audit:t.resume)+'</button>':'');
    if($('resume'))$('resume').onclick=()=>runJob(job.stage?.startsWith('audit')?'audit':'resume');
  }
  if(job.state==='ready'&&serverReport&&serverReport!==work){
    $('jobs').innerHTML='<button id="current">'+t.showReport+' · '+esc(serverReport.target)+'</button>';
    $('current').onclick=()=>openReport(serverReport);
  }
}
async function runJob(action,body){
  clearTimeout(pollTimer);
  try{
    if(action!=='status'){
      job={state:'running',stage:action};jobs();
      await api(action,body);
    }
    job=await api('status');
    if(job.state==='running')pollTimer=setTimeout(()=>runJob('status'),900);
    if(job.state==='ready'){
      const next=asReport(job.data,job.audit,job.dir,lang);
      if(work.dir===job.dir&&work.audit?.record===job.audit.record){
        serverReport=work=next;render();
      }else{serverReport=next;openReport(next)}
    }
  }catch(e){job={state:'error',error:e.message}}
  jobs();
}
function generate(){
  const n=chosen();
  if(!n||!$('consent').checked||job?.state==='running')return;
  $('consent').checked=false;
  runJob('generate',{files:loaded.files,entry:n.file,target:n.name,lang:form.lang||'en',writer:form.provider,
    reviewer:form.reviewer==='same'?form.provider:form.reviewer});
}
function configure(){
  const providers={codex:'Codex CLI',claude:'Claude Code',gemini:'Gemini CLI'};
  const options=Object.entries(providers).map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('');
  const field=k=>'<label>'+t[k]+'<input id="'+k+'" required autocomplete="off" spellcheck="false"></label>';
  $('page').innerHTML='<article class="setup"><span class="progress">LEAN 4　→　PROOF.md</span><h1>'+t.newTitle+'</h1><p class="intro">'+t.inputHelp+'</p>'+
    '<div class="drop" id="drop"><button id="choose" class="primary">'+t.localFile+'</button> <button id="directory">'+t.folder+'</button><p id="summary">'+t.orDrop+'</p></div>'+
    '<label>'+t.target+(loaded?'<select id="target"></select>':'<input id="target" autocomplete="off">')+'</label><p id="recommend" class="minor"></p><pre id="snippet"></pre>'+
    '<div class="row"><button class="primary" id="preview">'+t.preview+' →</button><button id="import">'+t.reports+'</button></div>'+
    '<div class="slab"><h2>'+t.generate+'</h2><div class="fields">'+
    '<label>'+t.writerLabel+'<select id="provider">'+options+'</select></label>'+
    '<label>'+t.reviewerLabel+'<select id="reviewer"><option value="same">'+t.sameProvider+'</option>'+options+'</select></label>'+
    '<label class="wide">'+t.editionsLabel+'<select id="lang"><option value="all">'+t.allLanguages+'</option>'+
    ['en','ko','ja','zh'].map(k=>'<option value="'+k+'">'+(k==='en'?'English':'English + '+esc(LANG[k].locale))+'</option>').join('')+
    '</select><small>'+t.translationNote+'</small></label></div>'+
    (session?'<label class="consent"><input type="checkbox" id="consent">'+t.consent+'</label><button class="primary" id="generate" disabled>'+t.generate+' →</button>':
      '<p>'+t.startServer+'</p><pre>node rea-math/scripts/studio.js</pre>')+'</div>'+
    '<details class="source" '+(session?'':'open')+'><summary>'+t.runCommand+'</summary><div class="fields">'+['root','file','dir'].map(field).join('')+
    '</div><button id="copy">'+t.copy+'</button><pre id="command"></pre><div class="minor">'+t.runNote+'</div></details></article>';
  if(loaded){
    $('summary').textContent=loaded.files.length+' × .lean　·　'+t.declarations+' '+loaded.nodes.length+'　·　'+t.comments+' '+loaded.comments;
    for(const n of loaded.nodes)$('target').add(new Option(n.name+'  ·  '+n.file,n.name));
  }
  for(const [k,v] of Object.entries(form)){
    $(k).value=v??lang;
    $(k).oninput=()=>{
      form[k]=$(k).value;
      if(k==='target'&&loaded)form.file=$('file').value=loaded.nodes[$('target').selectedIndex].file;
      if($('consent'))$('consent').checked=false;
      update();
    };
  }
  function update(){
    const quote=s=>"'"+s.replaceAll("'","'\\''")+"'";
    const vals=['root','file','target','dir'].map(k=>form[k].trim());
    const valid=vals.every(s=>s&&!s.startsWith('--')&&!/[\u0000-\u001f]/.test(s))&&vals[1].endsWith('.lean');
    $('copy').textContent=t.copy;$('copy').disabled=!valid;
    $('command').textContent=valid?'node rea-math/scripts/cli.js decompile '+vals.map(quote).join(' ')+' --provider '+form.provider+(form.reviewer==='same'?'':' --reviewer '+form.reviewer)+' --lang '+(form.lang||'en')+' --ui-lang '+lang:'…';
    $('snippet').textContent=chosen()?.statement||'';
    $('recommend').textContent=loaded&&chosen()===loaded.nodes[0]?t.suggest:'';
    $('preview').disabled=!chosen();
    if(session)$('generate').disabled=!chosen()||!$('consent').checked||job?.state==='running';
  }
  if(session){
    $('consent').onchange=update;
    $('generate').onclick=generate;
  }
  update();
  $('preview').onclick=outline;
  $('import').onclick=()=>$('reports').click();
  $('directory').onclick=()=>$('folder').click();
  $('copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('command').textContent);$('copy').textContent=t.copied}
    catch{getSelection().selectAllChildren($('command'));$('copy').textContent=t.manual}
  };
  $('choose').onclick=()=>$('lean').click();
  $('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('hot')};
  $('drop').ondragleave=()=>$('drop').classList.remove('hot');
  $('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('hot');loadLean([...e.dataTransfer.files])};
}

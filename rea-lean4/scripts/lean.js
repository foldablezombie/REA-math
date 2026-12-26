'use strict';
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const digest = text => crypto.createHash('sha256').update(text).digest('hex');
const ident = /(?:«[^»\n]+»|[\p{L}_][\p{L}\p{M}\p{N}_'!?₀-₉]*)(?:\.(?:«[^»\n]+»|[\p{L}_][\p{L}\p{M}\p{N}_'!?₀-₉]*))*/gu;
const plain = name => name.replace(/[«»]/g,'');
const strip=require('./strip');
function mask(s){return strip(s,true).text}
function parse(file,raw){
  const clean=mask(raw.replace(/\r\n?/g,'\n')).split('\n');
  const nodes=[], imports=[], scopes=[];
  let current;
  function finish(i){
    if(!current)return;
    while(i>current.start&&!clean[i-1].trim())i--;
    const body=clean.slice(current.start-1,i).join('\n');
    const eq=body.indexOf(':=');
    current.end=i;
    current.statement=(eq<0?body:body.slice(0,eq)).replace(/\s+/g,' ').trim();
    current.gaps=[...new Set(body.match(/\b(sorry|admit|axiom|unsafe)\b/g)||[])];
    const code=body.slice(body.indexOf(current.rawName)+current.rawName.length);
    current.words=[...code.matchAll(ident)].filter(m=>{
      if (/^\s*:=/.test(code.slice(m.index+m[0].length)) && /^\s*$/.test(code.slice(0,m.index).split('\n').at(-1))) return false;
      if(code[m.index-1]==='.' && code.slice(m.index+m[0].length).split('\n')[0].trim()==='') return false;
      return true;
    }).map(m=>plain(m[0]));
    delete current.rawName;
    current=undefined;
  }
  for(const [i,line] of clean.entries()){
    let l=line.trim().replace(/^(?:@\[[^\]]+\]\s*)+/,'').replace(/^(?:(?:noncomputable|private|public|protected|unsafe|partial|meta|local|nonrec)\s+)+/,'');
    if(!l || !/^(?:namespace|section|end|import|open|variable|include|omit|attribute|set_option|universe|export|theorem|lemma|def|abbrev|axiom|opaque|class|structure|inductive|instance|example|notation|macro|#\w+)\b/.test(l))continue;
    if(current && line.search(/\S/)>current.indent && !/^(namespace|section|end)\b/.test(l)) continue;
    finish(i);
    const [type,rawName]=l.split(/\s+/);
    if(type==='import'){imports.push(...l.slice(7).trim().split(/\s+/).filter(x=>x!=='all'));continue}
    if(type==='namespace'||type==='section'){scopes.push(type==='namespace'?plain(rawName||''):'');continue}
    if(type==='end'){scopes.pop();continue}
    if(!/^(theorem|lemma|def|abbrev|axiom|opaque|class|structure|inductive|instance)$/.test(type))continue;
    const name=l.slice(type.length).trim().match(ident)?.[0];
    if(!name||!l.slice(type.length).trim().startsWith(name))continue;
    const ns=scopes.filter(Boolean).join('.');
    const full=name.startsWith('_root_.')?name.slice(7):[ns,name].filter(Boolean).join('.');
    current={name:plain(full),rawName:name,kind:type,file,start:i+1,indent:line.search(/\S/),private:/\bprivate\b/.test(line)};
    nodes.push(current);
  }
  finish(clean.length);
  return {file,nodes,imports,lines:clean.length-(clean.at(-1)===''?1:0),sha256:digest(raw)};
}
function scan(root,entry,target,changes){
  root=fs.realpathSync(root);
  const files=new Map(), sources={}, external=new Set(), vertices=new Map(), byLeaf=new Map(), warnings=[];
  function load(rel,required){
    const file=path.resolve(root,rel);
    if(!file.startsWith(root+path.sep)||!file.endsWith('.lean'))throw Error('잘못된 경로 '+rel);
    if(!fs.existsSync(file)&&!required)return false;
    if(!fs.realpathSync(file).startsWith(root+path.sep))throw Error('프로젝트 바깥의 심볼릭 링크');
    if(files.has(rel))return true;
    let raw=fs.readFileSync(file,'utf8');
    if(changes){
      const {text,...counts}=strip(raw);
      changes.push({file:rel,original:digest(raw),stripped:digest(text),...counts});
      raw=text;
    }
    const m=parse(rel,raw);
    sources[rel]=raw;
    files.set(rel,m);
    m.local=[];
    for (const name of m.imports) {
      const child=name.replaceAll('.','/')+'.lean';
      if(load(child,false))m.local.push(child);
      else external.add(name);
    }
    for(const n of m.nodes){
      const leaf=n.name.split('.').at(-1);
      if(vertices.has(n.name))throw Error('같은 이름의 선언이 여러 개입니다. 입력 범위를 좁혀 주세요. '+n.name);
      vertices.set(n.name,n);
      if(!byLeaf.has(leaf))byLeaf.set(leaf,[]);
      byLeaf.get(leaf).push(n);
    }
    return true;
  }
  load(entry,true);
  const visible=new Map();
  function scope(f){
    if(visible.has(f))return visible.get(f);
    const s=new Set([f]);visible.set(f,s);
    for(const local of files.get(f).local)for(const m of scope(local))s.add(m);
    return s;
  }
  for(const n of vertices.values()){
    const deps=new Set(), ns=n.name.split('.').slice(0,-1);
    const terms=new Set(n.words);
    for(const t of n.words){
      const parts=t.split('.');
      while(parts.length>1){ parts.pop(); terms.add(parts.join('.')); }
    }
    for(const term of terms){
      const parts=term.split('.');
      const options=byLeaf.get(parts.at(-1));
      if(!options)continue;
      const valid=options.filter(x=>x.file===n.file?x.start<n.start:!x.private&&scope(n.file).has(x.file));
      if(!valid.length)continue;
      let chosen;
      for(let k=ns.length;k>=0&&!chosen;k--)chosen=valid.find(x=>x.name===[...ns.slice(0,k),term].join('.'));
      if(!chosen && valid.length===1 && (parts.length===1 || /^\p{Ll}|^[^A-Za-z]/u.test(term) || valid[0].name.endsWith('.'+term)))chosen=valid[0];
      if(chosen)deps.add(chosen.name);
    }
    n.deps=[...deps]; delete n.words;delete n.indent;
  }
  if(!vertices.has(target))throw Error('목표 정리를 찾지 못했습니다. 완전한 이름을 확인하세요. '+target);
  const goal=vertices.get(target);
  if(!['theorem','lemma'].includes(goal.kind))throw Error('목표는 theorem 또는 lemma여야 합니다.');
  const route=new Map([[target,[target]]]);
  for(const [name,steps] of route){
    for(const d of vertices.get(name).deps)if(!route.has(d))route.set(d,[...steps,d]);
  }
  for(const n of vertices.values()){
    if(n.gaps.length)warnings.push({name:n.name,markers:n.gaps,onPath:route.has(n.name)});
  }
  const modules=[...files.values()].map(({nodes,...m})=>({...m,count:nodes.length}));
  const graph={version:3,mode:'source-lexical',entry,target,modules,external:[...external],warnings,
    nodes:[...vertices.values()],routes:Object.fromEntries(route)};
  return {graph,sources};
}
function brief(g) {
  const map=new Map(g.nodes.map(n=>[n.name,n]));
  const lines=['Target '+g.target, map.get(g.target).statement,
    'Candidate dependencies from source, not a Lean kernel trace. Read the actual .lean files. Shortest backward routes:'];
  const hits=new Map();
  for(const [key,chain] of Object.entries(g.routes)){
    const n=map.get(key);
    if(chain.length<=3||!hits.has(n.file))lines.push(chain.join(' → ')+'  ['+n.file+':'+n.start+']');
    hits.set(n.file,1);
  }
  lines.push('Index with file positions. * indicates reachability inferred from names. ? means not resolved.');
  for(const m of g.modules){
    lines.push('\n'+m.file);
    for(const n of g.nodes.filter(n=>n.file===m.file))
      lines.push((Object.hasOwn(g.routes,n.name)?'*':'?')+n.start+'-'+n.end+' '+n.name+'  '+n.kind);
  }
  if(g.warnings.length)lines.push('Gaps to disclose: '+JSON.stringify(g.warnings));
  return lines.join('\n')+'\n';
}
module.exports={parse,scan,brief,digest,mask};

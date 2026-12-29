'use strict';
// Shared by the browser import preview and CLI dependency scanner.
module.exports=function parser(strip,digest){
// Lean allows the Weierstrass symbol ℘ (Unicode category Sm) in names.
const ident = /(?:«[^»\n]+»|[\p{L}℘_][\p{L}\p{M}\p{N}℘_'!?₀-₉]*)(?:\.(?:«[^»\n]+»|[\p{L}℘_][\p{L}\p{M}\p{N}℘_'!?₀-₉]*))*/gu;
const plain = name => name.replace(/[«»]/g,'');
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
    let head=l.slice(type.length).trim();
    if(type==='class')head=head.replace(/^(?:abbrev|inductive)\s+/,'');
    const name=head.match(ident)?.[0];
    if(!name||!head.startsWith(name))continue;
    const ns=scopes.filter(Boolean).join('.');
    const full=name.startsWith('_root_.')?name.slice(7):[ns,name].filter(Boolean).join('.');
    current={name:plain(full),rawName:name,kind:type,file,start:i+1,indent:line.search(/\S/),private:/\bprivate\b/.test(line)};
    nodes.push(current);
  }
  finish(clean.length);
  return {file,nodes,imports,lines:clean.length-(clean.at(-1)===''?1:0),sha256:digest(raw)};
}
return {parse,mask};
};

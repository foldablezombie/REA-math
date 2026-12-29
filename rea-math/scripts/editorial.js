'use strict';
const {check}=require('./arithmetic'),{digest}=require('./lean'),{requireText}=require('./discovery-stage');
const {json}=require('./writer');
const normalize=s=>s.replace(/\s+/gu,' ').trim();
// Additions made after review retain a separate identity. Do not upgrade
// any source or reader verdict, or silently replace the reviewed paragraph.
function notes(ctx,list){
  if(!ctx.meta.editorial)return [];
  const raw=ctx.get('editorial.json');
  check(digest(raw)===ctx.meta.editorial.hash,'Changed editorial supplement');
  const items=JSON.parse(raw);
  check(Array.isArray(items)&&items.length>0&&items.length<=60,'Invalid editorial items');
  return items.map(x=>{
    requireText(x,'id title body');
    check(list.some(m=>m.id===x.id)&&Array.isArray(x.sources)&&x.sources.length>0,'Unknown editorial unit or missing source');
    const sources=x.sources.map(c=>{
      requireText(c,'file quote');
      const lines=ctx.lines.get(c.file);
      check(lines&&Number.isInteger(c.start)&&Number.isInteger(c.end)&&c.start>0&&c.start<=c.end&&
        c.end<=lines.length&&c.end-c.start<120&&normalize(c.quote).length>=6&&
        normalize(lines.slice(c.start-1,c.end).join('\n')).includes(normalize(c.quote)),'Missing editorial source '+c.file+' L'+c.start);
      return {file:c.file,start:c.start,end:c.end,quote:c.quote};
    });
    return {id:x.id,title:x.title,body:x.body,sources};
  });
}
function amend(previous,out,file,receipt){
  const fs=require('node:fs'),path=require('node:path'),lang=require('./report-language');
  const raw=json(JSON.parse(fs.readFileSync(file,'utf8')));
  check(require('./release').locked(receipt.version),'Expected a statement-locked book');
  const editorial={hash:digest(raw),parent:receipt.record};
  lang.copyAnalysis(previous,out,'en',receipt.record,editorial);
  require('./writer').save(path.join(out,'editorial.json'),raw);
}
module.exports={notes,amend};

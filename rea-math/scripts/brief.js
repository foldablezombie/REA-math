'use strict';
const path=require('node:path'),fs=require('node:fs');
const brief=require('../app/brief'),asReport=require('../app/records');
const locale=require('./locales'),katex=require('../assets/katex/katex.min.js');
const names=['evidence','editions','exposition','open','results','observations','design','overview','spine','clause-map'];
function book(dir){
  const data={};
  for(const name of names){
    const prefix=name==='exposition'&&data.evidence.edited?'revision-':'';
    const f=path.join(dir,prefix+name+'.json');
    if(fs.existsSync(f))data[name]=JSON.parse(fs.readFileSync(f,'utf8'));
    if(!data.evidence)throw Error('Missing evidence.json');
  }
  return data;
}
function render(data,withLinks=true){
  const work=asReport(data),lang=data.editions?'en':locale.normalize(data.evidence.lang||'ko');
  const labels=k=>({...locale.dict(k),...require('../app/workspace.json')[k],...require('../app/brief.json')[k],...require('../app/discovery.json')[k]});
  const catalog=data.editions&&Object.fromEntries(work.languages.map(k=>[k,labels(k)]));
  const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
  const css=require('../app/fonts')()+read('../app/brief.css');
  return brief.page(work,labels(lang),locale.htmlLang(lang),katex,css,read('../assets/katex/LICENSE'),withLinks,catalog);
}
// A report is a derived reading aid. It does not change the archived evidence
// manifest. audit8 remains read-only and works with pre-report analyses.
function write(dir,output){
  const file=output||path.join(dir,'report.html');
  if(!/\.html$/i.test(file))throw Error('Expected an HTML output path');
  const body=render(book(dir),!output);
  if(fs.existsSync(file)){
    if(fs.readFileSync(file,'utf8')!==body)throw Error('A different report already exists. Use report8 <dir> <new-file.html>.');
  }else require('./writer').save(file,body);
  return file;
}
module.exports={book,write,render};

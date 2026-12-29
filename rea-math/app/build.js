'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const legacy=read('ledger.js').replace('/* DEMO */',()=>read('demo.json').trim());
const ledger=read('ledger.html').replace('/* ENGINE */',()=>read('../scripts/verifier.js')+'\n'+read('../scripts/ledger.js')).replace('/* APP */',()=>legacy);
const pack=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const moduleBody=f=>'(()=>{const module={exports:{}};\n'+read('../scripts/'+f+'.js')+'\nreturn module.exports})()';
const {locales,defaultLang}=require('../scripts/locales');
// Keep explorer-only labels out of the catalogs embedded in archived books.
const labels=JSON.parse(read('providers.json'));
const extra=JSON.parse(read('workspace.json')),brief=require('./brief.json');
const appLocales=Object.fromEntries(Object.entries(locales).map(([code,t])=>[code,{...t,...labels[code],...extra[code],...brief[code],...require('./discovery.json')[code]}]));
const shared="const Edition="+moduleBody('../app/language')+";\nconst Brief="+moduleBody('../app/brief').replace("require('./language')","Edition")+";\n"+
  "const asReport=("+moduleBody('../app/records').replace("require('./brief')","Brief").replace("require('../versions.json')",()=>pack(require('../versions.json')))+");\n"+
  "const katexLicense="+pack(read('../assets/katex/LICENSE'))+";\n";
const data=shared+'const LANG='+pack(appLocales)+',EXAMPLE='+pack(JSON.parse(read('sample.json')))+';\n'+
  'const strip='+moduleBody('strip')+';\nconst parser='+moduleBody('lean-parser')+'(strip,()=>null);\n'+
  'const declarations='+moduleBody('declaration').replace("require('./lean')","parser")+';';
const katex=require('./fonts')();
const html=read('shell.html').replace('{{DEFAULT_LANG}}',defaultLang).replace('/* KATEX CSS */',()=>katex).replace('/* BRIEF CSS */',()=>read('brief.css')).replace('/* CSS */',()=>read('style.css')).replace('<!-- MARK -->',()=>read('mark.svg').trim())
  .replace('/* KATEX */',()=>read('../assets/katex/katex.min.js')).replace('/* DATA */',()=>data).replace('/* APP */',()=>['models','input','report','ui'].map(file=>read(file+'.js')).join('\n'));
for(const [file,body] of Object.entries({'REA-math.html':html,'ledger.html':ledger})){
  if(process.argv.includes('--check'))require('node:assert/strict').equal(read('../'+file),body);
  else fs.writeFileSync(path.join(__dirname,'..',file),body);
}

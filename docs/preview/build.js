'use strict';
// Publish only the gallery, offline explorer and audited HTML, never a user's work folder.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..');
const dest=path.resolve(process.argv[2]||path.join(root,'.work/pages'));
fs.mkdirSync(dest,{recursive:true});
if(fs.readdirSync(dest).some(k=>k!=='.git'))throw Error('Build into an empty folder');
function write(file,bytes){
  fs.mkdirSync(path.dirname(path.join(dest,file)),{recursive:true});
  fs.writeFileSync(path.join(dest,file),bytes,{flag:'wx'});
}
const result=JSON.parse(fs.readFileSync(path.join(root,'benchmarks/recovery/results.json')));
const {modes,enumerate}=require('./colour');
for(const mode of modes){
  const rows=enumerate(mode);
  const stats=result.colour[mode];
  if(stats.triples!==rows.length || stats.violations!==rows.filter(r=>r.bad).length)
    throw Error('Colour benchmark mismatch');
}
const excerpts=[['Blocks',42,44],['Lemma2Setup',429,430],['Lemma2Reach',90,91]].map(([name,first,last])=>{
  const source=fs.readFileSync(path.join(root,'output/v8/isp/src/Minimal',name+'.lean'),'utf8');
  return source.split('\n').slice(first-1,last).map(line=>line.trim()).join('\n');
});
execFileSync('python3',[path.join(__dirname,'rh.py'),dest],{stdio:'inherit'});
require('./site')(write,result,excerpts);
write('googlee59e98f70cf7f7d3.html','google-site-verification: googlee59e98f70cf7f7d3.html');
const license=fs.readFileSync(path.join(root,'LICENSE'));
if(!license.equals(fs.readFileSync(path.join(root,'rea-math','LICENSE'))))throw Error('Standalone license differs from root LICENSE');
write('license.txt',license);
write('.nojekyll','');
for(const file of ['kaprekar.css','kaprekar-motion.js','kaprekar-demo.js','gallery.js','style.css','colour.js','social.png','landau.css','landau.png'])write(file,fs.readFileSync(path.join(__dirname,file)));
for(const [file,src] of Object.entries({'mark.svg':'app/mark.svg','studio.html':'REA-math.html','ledger.html':'ledger.html'})){
  write(file,fs.readFileSync(path.join(root,'rea-math',src)));
}
for(const name of ['palette','chain']){
  const book=path.join(root,'output/i18n-test',name+'-fixed');
  const audit=JSON.parse(execFileSync(process.execPath,[path.join(root,'rea-math/scripts/cli.js'),'audit-reverse',book]));
  if(!result.books.some(b=>b.target===audit.target && b.record===audit.record))throw Error('Stale benchmark');
  fs.mkdirSync(path.join(dest,name));
  for(const [file,key] of [['report.html','page'],['paper.html','paper']]){
    const bytes=fs.readFileSync(path.join(book,file));
    if(crypto.createHash('sha256').update(bytes).digest('hex')!==audit[key])throw Error(file);
    write(name+'/'+file,bytes);
  }
}
// Publish the two audited articles and the source attribution.
const matches = require('./kaprekar-inputs')();
write('kaprekar/inputs.txt',matches.join('\n')+'\n');
write('kaprekar/LICENSE.txt',fs.readFileSync(path.join(__dirname,'kaprekar/LICENSE')));
const kaprekar = require('./kaprekar/audit.json');
if (kaprekar.target !== 'PalomarKaprekar.kaprekar_ten_6174') throw Error('Wrong Kaprekar example');
for (const [file,key] of [['paper.html','paper'],['report.html','page']]) {
  const html = fs.readFileSync(path.join(__dirname,'kaprekar',file));
  if (crypto.createHash('sha256').update(html).digest('hex') !== kaprekar[key])
    throw Error('Kaprekar publication differs from its audit: '+file);
  write('kaprekar/'+file,html);
}
console.log(dest);

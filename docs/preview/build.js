'use strict';
// Publish only the gallery, offline explorer and audited HTML, never a user's work folder.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'../..');
const dest=path.resolve(process.argv[2]||path.join(root,'.work/pages'));
fs.mkdirSync(dest,{recursive:true});
if(fs.readdirSync(dest).some(k=>k!=='.git'))throw Error('Build into an empty folder');
function write(file,bytes){
  fs.writeFileSync(path.join(dest,file),bytes,{flag:'wx'});
}
write('.nojekyll','');
for(const file of ['index.html','gallery.js','style.css'])write(file,fs.readFileSync(path.join(__dirname,file)));
for(const [file,src] of Object.entries({'mark.svg':'app/mark.svg','studio.html':'REA-math.html','ledger.html':'ledger.html'})){
  write(file,fs.readFileSync(path.join(root,'rea-math',src)));
}
for(const name of ['palette','chain']){
  const book=path.join(root,'output/i18n-test',name+'-fixed');
  const audit=JSON.parse(execFileSync(process.execPath,[path.join(root,'rea-math/scripts/cli.js'),'audit-reverse',book]));
  fs.mkdirSync(path.join(dest,name));
  for(const [file,key] of [['report.html','page'],['paper.html','paper']]){
    const bytes=fs.readFileSync(path.join(book,file));
    if(crypto.createHash('sha256').update(bytes).digest('hex')!==audit[key])throw Error(file);
    write(name+'/'+file,bytes);
  }
}
console.log(dest);

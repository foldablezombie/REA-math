'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const {digest}=require('../../rea-math/scripts/lean');
const {run}=require('../../rea-math/scripts/eight-eval');
const test=require('./protocol.json');
const home='output/v8/';
const pdfHash='08a82a66badfbb56f174eed9198f1e60180f77b9efa1207241fe1e97cdb11780';
const read=f=>fs.readFileSync(f,'utf8');
function compare(k,audit=true){
  assert(['v7','v8','tao','control'].includes(k));
  const inputs=JSON.parse(read(home+'isp/manuscript.json'));
  for(const [name,h] of Object.entries(inputs))assert.equal(digest(read(home+'isp/'+name)),h);
  const out=home+'test-'+k+'.json';
  let article=null;
  if(k==='tao'){
    const pdf=process.env.TAO_PDF;
    if(!pdf&&audit)return JSON.parse(read(out)).summary;
    assert.equal(digest(fs.readFileSync(pdf)),pdfHash);
    article=cp.execFileSync('pdftotext',['-layout',pdf,'-'],{encoding:'utf8'}).replaceAll('\f','\n');
  }
  if(k==='v7'||k==='v8')article=read('output/'+k+'/isp/'+(k==='v7'?'edition-':'')+'reading.md');
  return run(test,article,out,{audit});
}
if(require.main===module)console.log(process.argv[2],compare(process.argv[2],false));
module.exports=compare;

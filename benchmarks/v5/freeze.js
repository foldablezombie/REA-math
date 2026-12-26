'use strict';
// Run once with --create before opening the comparison text. With no flag this is read-only.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {createHash}=require('node:crypto');
const cli='../../rea-lean4/scripts/';
const {audit}=require(cli+'publish'),contest=require(cli+'contest'),sides=require(cli+'sides');
const home=path.resolve(__dirname,'../..');
process.chdir(home);
const file='output/v5/freeze.json';
const sha=f=>createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const get=f=>JSON.parse(fs.readFileSync(f));
const dirs=['isp','targeted','referee','sides/prove','sides/refute','sides/referee'];
const paths=['benchmarks/v5/rubric.md','output/v4/freeze.json'];
for(const [f,h] of Object.entries(get('output/v4/freeze.json').sha256)){
  if(f.startsWith('isp/'))assert.equal(sha('output/v4/'+f),h);
}
audit('output/v4/isp');
for(const d of ['isp','targeted'])audit('output/v5/'+d);
contest('output/v5/isp','output/v5/targeted','output/v5/referee',null,true);
sides(null,null,null,'output/v5/sides',null,null,false,true);
for(const name of dirs){
  const dir='output/v5/'+name;
  if(name==='sides/referee'&&!fs.existsSync(dir))continue;
  for(const f of fs.readdirSync(dir).sort()){
    if(/\.json$|\.txt$|\.md$|^paper\.html$/.test(f)&&f!=='lean-check.json')paths.push(dir+'/'+f);
  }
}
const sha256=Object.fromEntries(paths.map(f=>[f,sha(f)]));
if(process.argv[2]==='--create')fs.writeFileSync(file,JSON.stringify({utc:new Date().toISOString(),sha256},null,2)+'\n',{flag:'wx'});
const freeze=get(file);
assert.deepEqual(freeze.sha256,sha256);
console.log(freeze.utc,paths.length,'frozen artifacts checked');
module.exports={sha,get,cli};

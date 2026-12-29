'use strict';
// Negative checks run on a disposable copy. Never edit the checkout under test.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const source = path.join(__dirname, '..');
const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-releases-'));
const file = name => path.join(cwd,name);
const read = name => fs.readFileSync(file(name),'utf8');
const write = (name,s) => fs.writeFileSync(file(name),s);
const check = (success,...args) => {
  const p = spawnSync(process.execPath,['tools/versions.js',...args],{cwd, encoding:'utf8'});
  assert.equal(p.status===0,success,args.join(' ')+' '+p.stderr.slice(0,400));
};
try {
  for(const name of ['rea-math','.codex-plugin','.claude-plugin','gemini-extension.json','CITATION.cff',
      'README.md','CHANGELOG.md','i18n','tools/versions.js']) {
    fs.cpSync(path.join(source,name),file(name),{recursive:true});
  }
  check(true,'check');
  check(false,'check','v0.0.0');
  const versions=JSON.parse(read('rea-math/versions.json'));
  const current=versions.at(-1);
  const next=current.endsWith('-dev')?current.slice(0,-4):current.replace(/\d+$/,v=>String(Number(v)+1));
  if(!current.endsWith('-dev'))versions.push(next+'-dev');
  write('rea-math/versions.json',JSON.stringify(versions));
  check(true,'sync');
  check(false,'check','v'+next+'-dev');
  check(false,'check','v'+next);
  const citation=read('CITATION.cff');
  write('CITATION.cff',citation.replace(/^version: .+$/m,'version: "0.0.0"'));
  check(false,'check');
  check(true,'sync');
  assert.equal(read('CITATION.cff'),citation);
  versions.push(next);
  write('rea-math/versions.json',JSON.stringify(versions));
  check(false,'check');
  for(const doc of ['CHANGELOG.md','README.md',...['en','ko','ja','zh'].map(k=>'i18n/README_'+k+'.md')]) {
    const prefix=doc==='CHANGELOG.md'?'## ['+next:'- [v'+next;
    write(doc,read(doc)+'\n'+prefix+'](https://github.com/foldablezombie/REA-math/releases/tag/v'+next+')\n');
  }
  check(true,'sync');
  check(true,'check','v'+next);
  assert(read('README.md').includes('download/v0.2.3/REA-math-RH-0.2.3-en.zip'));
  assert(!read('README.md').includes('**v'+next+'-dev**'));
  console.log('Version drift, development tag rejection, stable promotion and historical links OK');
} finally {
  fs.rmSync(cwd,{recursive:true,force:true});
}

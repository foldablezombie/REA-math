#!/usr/bin/env node
'use strict';
// Run from a source checkout. Historical reports, benchmark pins and old release
// entries are deliberately excluded from synchronization.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
process.chdir(path.join(__dirname, '..'));
const [mode='check', tag, ...rest] = process.argv.slice(2);
assert(['check','sync'].includes(mode) && !rest.length && !(tag && mode==='sync'),
       'Usage: node tools/versions.js check [vX.Y.Z] | sync');
const versions = require('../rea-math/versions.json');
const {version, stable} = require('../rea-math/scripts/release');
const read = p => fs.readFileSync(p,'utf8');
const run = (...args) => execFileSync(process.execPath,args,{encoding:'utf8'}).trim();
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(-dev)?$/;
const key = v => [...v.split('-')[0].split('.').map(Number),Number(!v.endsWith('-dev'))];
assert.equal(versions[0],'0.2.5','Keep the original forecast policy');
for (const [i,v] of versions.entries()) {
  assert.match(v,semver);
  if(i) {
    const prev=key(versions[i-1]), current=key(v);
    const first=current.findIndex((n,j)=>n!==prev[j]);
    assert(first>=0 && current[first]>prev[first],'Versions must increase');
  }
}
assert.equal(version,versions.at(-1));
assert.equal(stable,versions.findLast(v=>!v.endsWith('-dev')));
if (tag !== undefined) {
  assert.equal(tag,'v'+version,'Wrong tag for this checkout');
  assert.equal(stable,version,'Development builds cannot be released');
}
const base='https://github.com/foldablezombie/REA-math/releases/';
const notes=read('CHANGELOG.md');
assert(notes.includes('## ['+stable+']('+base+'tag/v'+stable+')'),'Add stable release notes in CHANGELOG.md');
assert.equal(run('rea-math/scripts/cli.js','--version'),'REA-math v'+version);
const changes = new Map();
function patch(file,pattern,replace) {
  const s=changes.get(file)??read(file);
  assert(pattern.test(s),file+' missing '+pattern);
  changes.set(file,s.replace(pattern,replace));
}
for (const file of ['.claude-plugin/plugin.json','.codex-plugin/plugin.json','gemini-extension.json']) {
  patch(file,/^  "version": "[^"]+",/m,'  "version": "'+version+'",');
  assert.equal(JSON.parse(changes.get(file)).version,version);
}
patch('CITATION.cff',/^version: .+$/m,'version: "'+stable+'"');
patch('rea-math/SKILL.md',/^# REA-math v.*$/m,'# REA-math v'+version);
patch('rea-math/agents/openai.yaml',/^  display_name: .+$/m,'  display_name: "REA-math v'+version+'"');
for (const file of ['motivated','reconstruction']) {
  patch('rea-math/references/'+file+'.md',/^# REA-math [\d.]+(?:-dev)? /m,'# REA-math '+version+' ');
}
const labels={en:'Source',ko:'소스',ja:'ソース',zh:'源码'};
for (const lang of ['root','en','ko','ja','zh']) {
  const file=lang==='root'?'README.md':'i18n/README_'+lang+'.md';
  const dev=version===stable?'':' · '+(labels[lang]||labels.en)+' **v'+version+'**';
  const badge='[\x60v'+stable+'\x60]('+base+'tag/v'+stable+')';
  patch(file,/^\[\x60v[^\n]+?(?= · \x60Lean 4\x60)/m,badge+dev);
  patch(file,/^## [^\n]*\d+\.\d+\.\d+.*$/m,line=>line.replace(/\d+\.\d+\.\d+/,stable));
  patch(file,/^(?:REA-math )?\d+\.\d+\.\d+.*--lang.*$/m,line=>line.replace(/\d+\.\d+\.\d+/,stable));
  const link=/^.*\/releases\/download\/v[^/\n]+\/REA-math-v.*$/gm;
  patch(file,link,line=>line.replace(/v\d+\.\d+\.\d+(?:-dev)?/g,'v'+stable));
  const doc=changes.get(file);
  for(const ext of ['.zip','-skill.zip','-plugin.zip','SHA256SUMS.txt']) {
    const name=ext.startsWith('SHA')?ext:'REA-math-v'+stable+ext;
    assert(doc.includes(base+'download/v'+stable+'/'+name+')'),file+' needs '+name);
  }
  assert(doc.includes('- [v'+stable+']('+base+'tag/v'+stable+')'),file+' needs a localized release entry');
}
const drift = [...changes].filter(([file,content])=>content!==read(file));
if(mode==='sync') {
  for(const [file,content] of drift) fs.writeFileSync(file,content);
  run('rea-math/app/build.js');
} else {
  assert(!drift.length,'Version mismatch in '+drift.map(([file])=>file).join(', ')+'. Run npm run versions:sync');
  run('rea-math/app/build.js','--check');
}
console.log('REA-math source '+version+' · stable v'+stable+' · '+mode);

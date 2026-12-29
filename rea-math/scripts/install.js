#!/usr/bin/env node
'use strict';
// Install the self-contained skill. Never install a model CLI, change auth or
// overwrite local edits. A fresh install is assembled outside the skills tree.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const roots={codex:'.codex',claude:'.claude',gemini:'.gemini'};
const source=path.resolve(__dirname,'..');
const usage='node rea-math/scripts/install.js codex|claude|gemini|all [--project]';
function install(host,project){
  const base=path.resolve(project?process.cwd():os.homedir(),roots[host]);
  const dir=path.join(base,'skills'),dest=path.join(dir,'rea-math');
  fs.mkdirSync(dir,{recursive:true});
  if(fs.readdirSync(dir).includes('rea-math')){
    console.log(host+' · existing skill kept: '+dest);
    return;
  }
  const temp=fs.mkdtempSync(path.join(base,'rea-math-install-'));
  try{
    fs.cpSync(source,temp,{recursive:true,filter:file=>{
      if(file===source)return true;
      if(file===base||path.basename(file).startsWith('.')||['node_modules','__pycache__'].includes(path.basename(file)))return false;
      if(fs.lstatSync(file).isSymbolicLink())throw Error('Unexpected symlink: '+file);
      return true;
    }});
    fs.renameSync(temp,dest);
  }finally{fs.rmSync(temp,{force:true,recursive:true})}
  console.log(host+' · '+dest);
}
const [target,scope,...rest]=process.argv.slice(2);
if(target==='--help')console.log(usage);
else if(![...Object.keys(roots),'all'].includes(target)||scope&&scope!=='--project'||rest.length){
  console.error(usage);process.exitCode=1;
}else for(const host of target==='all'?Object.keys(roots):[target]){
  try{install(host,scope==='--project')}catch(e){console.error(e.message);process.exitCode=1}
}

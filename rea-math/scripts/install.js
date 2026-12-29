#!/usr/bin/env node
'use strict';
// Install the self-contained skill. Never install a model CLI, change auth or
// overwrite local edits. A fresh install is assembled outside the skills tree.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const roots={codex:'.codex',claude:'.claude',gemini:'.gemini'};
const source=path.resolve(__dirname,'..');
const {version}=require('./release');
const usage='node rea-math/scripts/install.js codex|claude|gemini|all [--project] [--check|--update]';
function install(host,project){
  const base=path.resolve(project?process.cwd():os.homedir(),roots[host]);
  const dir=path.join(base,'skills'),dest=path.join(dir,'rea-math');
  const exists=fs.existsSync(dest);
  let current='missing';
  if(exists){
    if(!fs.lstatSync(dest).isDirectory())throw Error('Expected a skill directory: '+dest);
    const text=fs.readFileSync(path.join(dest,'SKILL.md'),'utf8');
    current=text.match(/^# REA-math v([0-9.]+(?:-dev)?)$/m)?.[1]||'unknown';
  }
  const status=host+' · installed '+current+' · source '+version;
  if(flags.has('--check')){
    console.log(status);
    if(current!==version)process.exitCode=1;
    return;
  }
  if(exists&&(!flags.has('--update')||current===version)){
    console.log(status+' · existing skill kept: '+dest);
    return;
  }
  if(exists&&current==='unknown')throw Error('Unrecognized local skill kept: '+dest);
  if(exists&&source===dest)throw Error('Run the updater from a separate release folder');
  fs.mkdirSync(dir,{recursive:true});
  const temp=fs.mkdtempSync(path.join(base,'rea-math-install-'));
  try{
    fs.cpSync(source,temp,{recursive:true,filter:file=>{
      if(file===source)return true;
      if(file===base||path.basename(file).startsWith('.')||['node_modules','__pycache__'].includes(path.basename(file)))return false;
      if(fs.lstatSync(file).isSymbolicLink())throw Error('Unexpected symlink: '+file);
      return true;
    }});
    if(exists){
      const backup=path.join(fs.mkdtempSync(path.join(base,'rea-math-backup-'+current+'-')),'rea-math');
      fs.renameSync(dest,backup);
      try{fs.renameSync(temp,dest)}catch(e){fs.renameSync(backup,dest);throw e}
      console.log('Previous skill saved at '+backup);
    }else fs.renameSync(temp,dest);
  }finally{fs.rmSync(temp,{force:true,recursive:true})}
  console.log(host+' · '+dest);
}
const [target,...args]=process.argv.slice(2),flags=new Set(args);
if(target==='--help')console.log(usage);
else if(![...Object.keys(roots),'all'].includes(target)||args.some(f=>!['--project','--check','--update'].includes(f))||flags.has('--check')&&flags.has('--update')){
  console.error(usage);process.exitCode=1;
}else for(const host of target==='all'?Object.keys(roots):[target]){
  try{install(host,flags.has('--project'))}catch(e){console.error(e.message);process.exitCode=1}
}

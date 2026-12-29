'use strict';
// Exercise actual subprocess routing against local stand-ins. No CLI login or network.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os');
const path=require('node:path'),cp=require('node:child_process');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'rea-providers-'));
const cli=path.resolve(__dirname,'../scripts/cli.js'),install=path.resolve(__dirname,'../scripts/install.js');
const env={HOME:root,PATH:root+path.delimiter+process.env.PATH};
const run=(script,...args)=>cp.execFileSync(process.execPath,[script,...args],{cwd:root,env,encoding:'utf8',stdio:'pipe'});
const exec=(...args)=>JSON.parse(run(cli,...args));
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
function fake(){
  const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
  const kind=path.basename(process.argv[1]),args=process.argv.slice(2);
  const raw=fs.readFileSync(0,'utf8');
  if(kind==='codex'){
    assert(args.includes('--sandbox')&&args.includes('read-only'));
    assert.equal(fs.readdirSync('.').join(','),'problem.txt');
    fs.writeFileSync(args[args.indexOf('--output-last-message')+1],JSON.stringify(sample.scout));
    return;
  }
  assert.equal(args[args.indexOf('--output-format')+1],'json');
  assert.deepEqual(fs.readdirSync('.'),[]);
  const req=JSON.parse(raw.slice(raw.indexOf('{')));
  if(kind==='claude'){
    assert(args.includes('--print')&&args.includes('--no-session-persistence'));
    assert.equal(args[args.indexOf('--tools')+1],'');
  }else{
    assert(kind==='gemini'&&args.includes('--prompt'));
    assert(fs.readFileSync(args[args.indexOf('--policy')+1],'utf8').includes('decision = "deny"'));
  }
  if(req.stage==='scout')assert.deepEqual(Object.keys(req.files),['problem.txt']);
  if(req.stage==='reader')assert.deepEqual(Object.keys(req.files),['questions.json']);
  if(req.stage==='test')assert(!Object.keys(req.files).includes('expected'));
  if(process.env.FAIL==='exit')process.exit(4);
  if(process.env.FAIL==='json')return console.log('not JSON');
  if(process.env.FAIL==='provider')return console.log('{"is_error":true,"error":{"message":"mock error"}}');
  const body='```json\n'+JSON.stringify(sample[req.stage])+'\n```';
  console.log(JSON.stringify(kind==='claude'?{type:'result',subtype:'success',is_error:false,result:body}:{response:body,stats:{}}));
}
try{
  const sample=require('./sample-provider')('en');
  for(const name of ['codex','claude','gemini']){
    fs.writeFileSync(path.join(root,name),'#!/usr/bin/env node\nconst sample='+JSON.stringify(sample)+';\n('+fake.toString()+')()', {mode:0o700});
  }
  const input=['.','Demo.lean','Demo.chain'];
  fs.writeFileSync(path.join(root,'Demo.lean'),'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n');
  assert.throws(()=>exec('decompile8',...input,'bad','--provider','typo'),/--provider/);
  assert.throws(()=>exec('decompile8',...input,'bad','--provider','claude','--writer','gemini'));
  assert(!fs.existsSync(path.join(root,'bad')));
  run(install,'all');
  assert(run(install,'all').includes('existing skill kept'));
  const installed=path.join(root,'.codex/skills/rea-math/SKILL.md');
  run(install,'codex','--check');
  fs.writeFileSync(installed,'# REA-math v0.2.1\nlocal edits');
  assert.throws(()=>run(install,'codex','--check'));
  assert(run(install,'codex').includes('existing skill kept'));
  run(install,'codex','--update');
  const backup=fs.readdirSync(path.join(root,'.codex')).find(f=>f.startsWith('rea-math-backup-'));
  assert(fs.readFileSync(path.join(root,'.codex',backup,'rea-math/SKILL.md'),'utf8').includes('local edits'));
  run(install,'codex','--check');
  for(const name of ['codex','claude','gemini']){
    const local=path.join(root,'.'+name,'skills/rea-math/scripts/cli.js');
    run(local,'decompile8',...input,'run-'+name,'--until','scout');
    assert.equal(read('run-'+name+'/input.json').providers.writer,name);
    assert.equal(read('run-'+name+'/scout-run.json').provider,{codex:'codex-exec',claude:'claude-code',gemini:'gemini-cli'}[name]);
  }
  exec('decompile8',...input,'book','--provider=claude','--reviewer','gemini','--until','decide');
  env.REA_PROVIDER='codex';
  const report=exec('resume8','book');
  assert.deepEqual(read('book/input.json').providers,{writer:'claude',reviewer:'gemini'});
  const {runs}=read('book/evidence.json');
  assert.equal(Object.keys(runs).length,10);
  for(const [stage,id] of Object.entries(runs)){
    assert.equal(id,['reader','source','grade','zoom','rebuild'].includes(stage)?'gemini-cli':'claude-code');
  }
  for(const fail of ['exit','json','provider']){
    env.FAIL=fail;
    assert.throws(()=>exec('decompile8',...input,'bad-'+fail,'--provider','gemini','--until','scout'),/gemini/);
    assert(!fs.existsSync(path.join(root,'bad-'+fail,'scout-run.json')));
  }
  env.REA_PROVIDER='claude';
  exec('prepare8',...input,'preview');
  assert.equal(read('preview/input.json').providers.writer,'claude');
  const meta=read('preview/input.json');
  meta.providers.writer='/untrusted/path';
  fs.writeFileSync(path.join(root,'preview/input.json'),JSON.stringify(meta));
  assert.throws(()=>exec('resume8','preview','--until','scout'),/--provider/);
  const offline=path.join(root,'python-only');
  fs.mkdirSync(offline);
  fs.symlinkSync(cp.execFileSync('python3',['-c','import sys;print(sys.executable)'],{encoding:'utf8'}).trim(),path.join(offline,'python3'));
  env.PATH=offline;
  assert.deepEqual(exec('audit8','book'),report);
  assert.throws(()=>exec('decompile8',...input,'missing','--provider','claude'),/executable not found: claude/);
  console.log('OK · host installs, three CLI transports, stage isolation, cross-review, resume, failure paths and offline audit');
}finally{fs.rmSync(root,{recursive:true,force:true})}

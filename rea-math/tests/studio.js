'use strict';
// Test the real server, CLI, receipt, and UI with deterministic local responses.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {studio,validate}=require('../scripts/studio');
const project={entry:'Demo.lean',target:'Demo.chain',writer:'claude',reviewer:'gemini',lang:'en',
  files:[{name:'Demo.lean',text:'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n'}]};
async function run(){
  validate(project);
  validate({...project,files:project.files.concat(Array.from({length:793},(_,i)=>({name:'X'+i+'.lean',text:''})))});
  for(const name of ['../Demo.lean','/Demo.lean','C:\\Demo.lean','--writer.lean','Demo.js','foo/./Demo.lean'])
    assert.throws(()=>validate({...project,files:[{name,text:project.files[0].text}],entry:name}));
  assert.throws(()=>validate({...project,writer:'/tmp/other'}));
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'rea-ui-test-'));
  const b=await chromium.launch();
  const server=studio({root});
  try{
    const p=await b.newPage();p.setDefaultTimeout(13000);
    const errors=[];p.on('pageerror',e=>errors.push(e.message));
    for(const exe of ['claude','gemini'])fs.writeFileSync(path.join(root,exe),
      '#!/usr/bin/env node\nconst fs=require("fs"),raw=fs.readFileSync(0,"utf8"),req=JSON.parse(raw.slice(raw.indexOf("{")));'+
      'const body=JSON.stringify(req.stage.startsWith("translate-")?('+require('./reverse-provider').translate+')(req.stage,req.files):('+JSON.stringify(require('./reverse-provider')())+')[req.stage]);'+
      'console.log(JSON.stringify({result:body,response:body}));',{mode:0o700});
    process.env.PATH=root+path.delimiter+process.env.PATH;
    await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
    const url='http://127.0.0.1:'+server.address().port;
    assert.equal((await fetch(url+'/generate',{method:'POST'})).status,403);
    await p.goto(url);
    await p.click('a[href="#new"]');
    await p.setInputFiles('#lean',{name:project.entry,buffer:Buffer.from(project.files[0].text),mimeType:'text/plain'});
    await p.waitForSelector('#preview:enabled');
    assert.match(await p.textContent('#command'),/cli.js decompile /);
    assert.equal(await p.inputValue('#lang'),'en');await p.selectOption('#lang','all');
    await p.selectOption('#provider','claude');await p.selectOption('#reviewer','gemini');
    assert(await p.isDisabled('#generate'));
    await p.check('#consent');
    await p.click('#generate');
    await p.waitForFunction(()=>document.querySelector('.br-hero')||document.querySelector('#jobs strong'));
    assert(!await p.locator('#jobs strong').count(),await p.innerText('#jobs'));
    assert.equal(await p.textContent('.br-kicker code'),'Demo.chain');
    assert.equal(await p.locator('.br-item').count(),2);
    assert((await p.textContent('.br-hero h1')).includes('⇒'));
    const reportDownload=p.waitForEvent('download');
    await p.click('#save-report');
    const file=await reportDownload;
    assert.equal(file.suggestedFilename(),'report.html');
    const compact=await b.newPage({viewport:{width:375,height:812}});
    await file.saveAs(path.join(root,'report.html'));
    await compact.goto(require('node:url').pathToFileURL(path.join(root,'report.html')).href);
    assert.equal(await compact.inputValue('#language'),'en');
    await compact.selectOption('#language','ja');
    assert.match(await compact.textContent('.br-hero h1'),/日本語/);
    await compact.click('.br-card');
    await compact.waitForSelector('#br-item-1[open]');
    await compact.click('.br-metrics a:last-child');
    await compact.waitForSelector('#br-issues[open]');
    assert(await compact.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await compact.close();
    assert.equal(await p.locator('textarea,[data-view=practice],#br-exercise').count(),0);
    const reverse=await b.newPage();
    await reverse.goto(url+'/report.html');
    assert.equal(await reverse.locator('#structure article').count(),2);
    assert.equal(await reverse.locator('input,form,textarea').count(),0);
    assert.equal(await reverse.inputValue('#language'),'en');
    await reverse.selectOption('#language','zh');
    assert.match(await reverse.textContent('h1'),/简体中文/);
    await reverse.click('a[href^="paper.html"]');
    assert.equal(await reverse.inputValue('#language'),'zh');
    await reverse.close();
    await p.selectOption('#language','ko');
    assert.match(await p.textContent('.br-hero h1'),/한국어/);
    assert.equal(await p.getAttribute('#reconstruction','href'),'/report.html?lang=ko');
    await p.selectOption('#language','en');
    await p.click('.br-tools [data-view=read]');
    assert.equal(await p.textContent('.rail h2'),'Demo.chain');
    await p.click('.steps [data-i="1"]');
    await p.click('.views [data-tab=verify]');await p.click('#audit');
    await p.waitForFunction(()=>document.querySelector('#jobs').innerText.trim()==='');
    assert.deepEqual(errors,[]);
    console.log('Studio generation, source audit and automatic reconstruction OK');
  }finally{server.close();await b.close();fs.rmSync(root,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});

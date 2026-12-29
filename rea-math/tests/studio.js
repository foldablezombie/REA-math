'use strict';
// Test the real server, CLI, receipt, and UI with deterministic local responses.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {studio,validate}=require('../scripts/studio');
const project={entry:'Demo.lean',target:'Demo.chain',writer:'claude',reviewer:'gemini',lang:'en',
  files:[{name:'Demo.lean',text:'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n'}]};
async function run(){
  validate(project);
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
      'const body=JSON.stringify(('+JSON.stringify(require('./sample-provider')('en'))+')[req.stage]);'+
      'console.log(JSON.stringify({result:body,response:body}));',{mode:0o700});
    process.env.PATH=root+path.delimiter+process.env.PATH;
    await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
    const url='http://127.0.0.1:'+server.address().port;
    assert.equal((await fetch(url+'/generate',{method:'POST'})).status,403);
    await p.goto(url);
    await p.click('a[href="#new"]');
    await p.setInputFiles('#lean',{name:project.entry,buffer:Buffer.from(project.files[0].text),mimeType:'text/plain'});
    await p.waitForSelector('#preview:enabled');
    await p.selectOption('#provider','claude');await p.selectOption('#reviewer','gemini');
    assert(await p.isDisabled('#generate'));
    await p.check('#consent');
    await p.click('#generate');
    await p.waitForFunction(()=>document.querySelector('.stats')||document.querySelector('#jobs strong'));
    assert(!await p.locator('#jobs strong').count(),await p.innerText('#jobs'));
    assert.equal(await p.textContent('.rail h2'),'Demo.chain');
    await p.click('.steps [data-i="1"]');
    await p.click('.views [data-tab="practice"]');
    await p.fill('#draft','first');await p.click('#hint');await p.fill('#draft','next');await p.click('#reveal');
    await p.fill('#attempt','variation');await p.click('#solve');await p.selectOption('#rating','1');
    await p.click('.views [data-tab=verify]');await p.click('#audit');
    await p.waitForFunction(()=>document.querySelector('#jobs').innerText.trim()==='');
    await p.click('.views [data-tab=practice]');
    assert.equal(await p.inputValue('#draft'),'next');
    assert.equal(await p.inputValue('#rating'),'1');
    const download=p.waitForEvent('download');await p.click('#notes');
    const notes=JSON.parse(fs.readFileSync(await (await download).path()));
    assert.equal(notes.questions[0].first,'first');assert(notes.record);
    assert.deepEqual(errors,[]);
    console.log('Studio generation, audit, rediscovery and notes OK');
  }finally{server.close();await b.close();fs.rmSync(root,{recursive:true,force:true})}
}
run().catch(e=>{console.error(e);process.exitCode=1});

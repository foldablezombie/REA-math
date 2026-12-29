'use strict';
// Fixed provider to test routing, rendering, replay and audit without a model.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process'),os=require('node:os');
const {locales,normalize,htmlLang}=require('../scripts/locales');
const temp=process.env.REA_TEST_OUT||fs.mkdtempSync(path.join(os.tmpdir(),'rea-locales-'));
const cli=path.resolve(__dirname,'../scripts/cli.js');
const env={...process.env};
delete env.REA_PROVIDER;delete env.REA_LANG;delete env.REA_UI_LANG;
const run=(...args)=>cp.execFileSync(process.execPath,[cli,...args],{encoding:'utf8',stdio:'pipe',env});
const provider=require('./sample-provider');
try{
  fs.mkdirSync(temp,{recursive:true});
  fs.writeFileSync(path.join(temp,'Demo.lean'),'namespace Demo\n-- comment\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n');
  assert.equal(normalize(),'en');
  assert(run('--help').startsWith('REA-math v0.2'));
  assert(run('--help').includes(locales.en.usage));
  const init=(name,...flags)=>{
    const dest=path.join(temp,name);
    run('prepare8',temp,'Demo.lean','Demo.chain',dest,...flags);
    return JSON.parse(fs.readFileSync(path.join(dest,'input.json'))).lang;
  };
  assert.equal(init('default'),'en');
  env.REA_UI_LANG='ko';env.REA_LANG='ja';
  assert(run('--help').includes(locales.ko.usage));
  assert(run('--ui-lang','en','--help').includes(locales.en.usage));
  assert.equal(init('from-env'),'ja');
  assert.equal(init('explicit','--lang','zh'),'zh');
  delete env.REA_PROVIDER;delete env.REA_LANG;delete env.REA_UI_LANG;
  assert.throws(()=>run('prepare8',temp,'Demo.lean','Demo.chain',path.join(temp,'bad'),'--lang','zz'));
  assert(!fs.existsSync(path.join(temp,'bad')));
  for(const [tag,name] of [['ko-KR','Korean'],['en_US','English'],['ja','Japanese'],['zh-Hans','Simplified Chinese']]){
    const lang=normalize(tag),t=locales[lang],d=path.join(temp,lang);
    assert.deepEqual(Object.keys(t),Object.keys(locales.ko));
    assert(Object.values(t).every(x=>x.trim()));
    assert(run('--ui-lang',tag,'--help').includes(t.usage));
    const exe=path.join(temp,'writer-'+lang);
    fs.writeFileSync(exe,'#!/usr/bin/env node\nconst data=JSON.parse(require("fs").readFileSync(0));if(!data.prompt.includes("in '+name+'. Preserve"))throw Error("locale");console.log(JSON.stringify(('+JSON.stringify(provider(lang))+')[data.stage]));',{mode:0o700});
    const get=k=>fs.readFileSync(path.join(d,k),'utf8');
    const report=JSON.parse(run('decompile8',temp,'Demo.lean','Demo.chain',d,'--writer',exe,...(lang==='en'?[]:['--lang',tag,'--ui-lang','en']),'--until','decide'));
    assert.equal(report.preferred,'p0');
    assert.throws(()=>run('resume8',d,'--lang',lang==='en'?'ja':'en','--until','scout'));
    const done=JSON.parse(run('resume8',d,'--writer',exe,'--ui-lang','ja'));
    assert.equal(done.lang,lang);assert.deepEqual(JSON.parse(run('audit8',d)),done);
    assert.equal(JSON.parse(get('input.json')).project,'REA-math');
    assert(get('PROOF.md').includes('REA-math 8.0'));
    assert(get('report.html').includes('<html lang="'+htmlLang(lang)+'"'));
    assert(get('report.html').includes('<h1>a ≤ b, b ≤ c  ⇒  a ≤ c</h1>'));
    assert(get('reading.md').includes('a ≤ b, b ≤ c  ⇒  a ≤ c'));
    const compact=JSON.parse(run('report8',d));
    assert.equal(compact.record,done.record);
    assert.equal(compact.report,path.join(d,'report.html'));
    run('report8',d,path.join(d,'portable.html'));
    assert(!get('portable.html').includes('<a href="paper.html"'));
    for(const f of ['paper.html','workshop.html']){
      const text=get(f);
      assert(text.includes('REA-math</a>'));
      assert(text.includes('<html lang="'+htmlLang(lang)+'"'));
      assert(!text.includes('>undefined<'));
      if(lang!=='ko')assert(!/[가-힣]/.test(text.split('<script')[0].replace('<option value="ko">한국어</option>','')));
    }
    for(const f of ['PROOF.md','proof/01-step.md','proof/timeline.md','paper.md','reading.md','questions.json','lesson.md','challenges.json','open.json']){
      if(lang!=='ko')assert(!/[가-힣]/.test(get(f)),lang+' '+f);
    }
    assert(get('paper.md').includes(t.firstTest));
    assert(get('paper.md').includes(t.finiteNote));
    assert(get('open.json').includes(t.noWinner));
    assert(get('PROOF.md').includes(t.index)||get('PROOF.md').includes(t.toc));
    const original=get('input.json'),input=JSON.parse(original);
    input.lang=lang==='ko'?'en':'ko';
    fs.writeFileSync(path.join(d,'input.json'),JSON.stringify(input));
    assert.throws(()=>run('audit8',d));
    fs.writeFileSync(path.join(d,'input.json'),original);
    console.log(lang,'OK');
  }
}finally{if(!process.env.REA_TEST_OUT)fs.rmSync(temp,{recursive:true,force:true})}

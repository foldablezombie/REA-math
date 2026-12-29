'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const S = require('./study');
const { load } = require('./material');

async function test() {
  const browser = await chromium.launch();
  try {
    const study = S.assign({ A: '<img src=x onerror=alert(1)> Some mathematical text. '.repeat(70), F: '' }, '7'.repeat(64));
    const previews = S.readers(study,true);
    const p = Object.values(previews)[0];
    const page = await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const url = pathToFileURL(require.resolve('./form.html')).href;
    const put = (id, value) => page.setInputFiles('#'+id, {name:'one.json', mimeType:'application/json',buffer:Buffer.from(JSON.stringify(value))});
    async function download(id) {
      const [file] = await Promise.all([page.waitForEvent('download',{timeout:5000}),page.click('#'+id)]);
      return load(await file.path());
    }
    await page.goto(url);
    await put('packet',p);
    await page.fill('#identity input','reader01');
    await page.fill('#response textarea','A mathematical answer');
    assert.equal(await page.locator('img').count(),0);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.locator('#source').evaluate(el=>{
      const range = document.createRange();
      range.setStart(el.firstChild,29); range.setEnd(el.firstChild,51);
      window.getSelection().removeAllRanges(); window.getSelection().addRange(range);
    });
    await page.click('#cite');
    assert.equal(await page.locator('blockquote').count(),1);
    const draft = await download('save');
    await page.fill('#response textarea','');
    await put('draft',draft);
    const reader=await download('finish');
    S.validateReaders({[p.id]:p},{[p.id]:reader});
    assert.equal(reader.answers[0].answer,'A mathematical answer');
    await page.setViewportSize({width:1280,height:840});
    await page.goto(url);
    const single = { ...study, cases: [study.cases[0]] };
    const review=S.expertPackets(single,{[p.id]:reader},{[p.id]:S.readers(single,false)[p.id].response}).one;
    await put('packet',review);
    await page.locator('#identity input').first().fill('reviewer01');
    await page.locator('#identity input').nth(1).fill('Analysis');
    await page.check('input[type=checkbox]');
    for (const el of await page.locator('article select').all()) await el.selectOption('0');
    for (const el of await page.locator('article textarea').all()) await el.fill('No support');
    const marks=await download('finish');
    assert.equal(marks.evaluations[0].marks.length,6);
    assert.equal(marks.ticket,review.ticket);
    assert.deepEqual(errors,[]);
    console.log('Offline reading and review forms, quotes, draft recovery and response export OK');
  } finally { await browser.close(); }
}
test().catch(e=>{console.error(e);process.exitCode=1});

'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const url=f=>pathToFileURL(path.resolve('output/v7/'+f)).href;
(async()=>{
 const b=await chromium.launch({headless:true});
 try{
  const page=await b.newPage();
  const problems=[];
  page.on('pageerror',e=>problems.push(e.message));
  await page.route(/^https?:/,route=>{problems.push(route.request().url());return route.abort()});
  for(const width of [1100,375]){
    await page.setViewportSize({width,height:850});
    await page.goto(url('isp/paper.html'));
    const n=await page.locator('section').count();
    assert(n>0);
    for(const d of [5,4,3,2,1,0]){
      await page.click('[data-depth="'+d+'"]');
      const row=await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelectorAll('.invariant').length,document.querySelectorAll('.layer:not([hidden])').length,document.querySelectorAll('.pin').length,document.querySelectorAll('.katex-error').length]);
      assert(row[0]<=width+1,JSON.stringify(row));
      assert.equal(row[1],n+1);
      assert.equal(row[2],n*(6-d));
      assert(row[3]>=n);assert.equal(row[4],0);
    }
    await page.click('[data-depth="1"]');
    await page.locator('.inspect').first().click();
    assert(await page.locator('section').first().locator('.pin').first().isVisible());
    await page.locator('.review summary').first().click();
    assert(await page.locator('.review p').first().isVisible());
    assert.equal(await page.evaluate(()=>[...document.links].filter(a=>a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).length),0);
    if(process.env.PREVIEWS){
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:process.env.PREVIEWS+'/paper-'+width+'.png'});
    }
    await page.goto(url('isp/workshop.html'));
    await page.evaluate(()=>localStorage.clear());
    await page.reload();
    const a=page.locator('article').first();
    assert.equal(await page.locator('article').count(),13);
    assert(!await a.locator('.answer').isVisible());
    assert(!await a.locator('#predict').isVisible());
    assert(!await a.locator('.reveal').isEnabled());
    if(process.env.PREVIEWS)await page.screenshot({path:process.env.PREVIEWS+'/guide-'+width+'.png'});
    await a.locator('textarea').first().fill('첫 시도');
    await a.locator('.hint').click();await a.locator('.hint').click();
    const values=[8,4,3,6];
    for(const [i,x] of values.entries())await a.locator('#predict input').nth(i).fill(String(x));
    await page.click('#test');
    assert((await page.locator('#feedback').textContent()).includes('모두 맞'));
    await a.locator('textarea').first().fill('두 번째 시도');
    await a.locator('.reveal').click();
    assert(await a.locator('.answer').isVisible());
    assert(!await a.locator('.solution').isVisible());
    await page.selectOption('#dimension','8');
    assert.equal(await page.locator('#matrices td').count(),128);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await page.fill('#apply0','새 조건');await a.locator('.solve').click();
    await a.locator('.rating').selectOption({label:'일부 도출'});
    assert(await a.locator('.solution').isVisible());
    const capture=page.waitForEvent('download');
    await page.click('#download');
    const data=JSON.parse(require('fs').readFileSync(await (await capture).path()));
    assert.equal(data.questions[0].first,'첫 시도');
    assert.equal(data.questions[0].draft,'두 번째 시도');
    assert.deepEqual(data.questions[0].firstPrediction,values);
    await page.reload();assert(await a.locator('.solution').isVisible());
    for(let i=1;i<13;i++){
      await page.locator('#jump button').nth(i).click();
      await page.waitForSelector('#draft'+i);
      assert(!await page.locator('article').nth(i).locator('.answer').isVisible());
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    await page.click('#back');await page.waitForSelector('#draft11');
    assert.equal(await page.locator('.katex-error').count(),0);
    if(process.argv.includes('--report')){
      await page.goto(url('index.html'));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      if(process.env.PREVIEWS)await page.screenshot({path:process.env.PREVIEWS+'/report-'+width+'.png'});
    }
    console.log(width,n,'OK');
  }
  assert.deepEqual(problems,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

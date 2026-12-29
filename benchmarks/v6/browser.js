'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const url=f=>pathToFileURL(path.resolve('output/v6/'+f)).href;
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
      assert.equal(row[1],n);
      assert.equal(row[2],n*(6-d));
      assert(row[3]>=n);assert.equal(row[4],0);
    }
    await page.click('[data-depth="1"]');
    await page.locator('.inspect').first().click();
    assert(await page.locator('section').first().locator('.pin').first().isVisible());
    await page.locator('.review summary').first().click();
    assert(await page.locator('.review q').first().isVisible());
    assert.equal(await page.evaluate(()=>[...document.links].filter(a=>a.getAttribute('href').startsWith('#')&&!document.getElementById(a.hash.slice(1))).length),0);
    if(process.env.PREVIEWS){
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:process.env.PREVIEWS+'/paper-'+width+'.png'});
    }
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

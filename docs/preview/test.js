'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=process.argv[2]||'https://foldablezombie.github.io/REA-math/';
async function test(){
  const browser=await chromium.launch();
  try{
    for(const width of [1280,390,320]){
      const page=await browser.newPage({viewport:{width,height:840},locale:'ko-KR'});
      page.setDefaultTimeout(10000);
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])});
      const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
      await page.goto(root);
      assert.equal(await page.inputValue('#lang'),'en');
      for(const k of ['en','ko','ja','zh']){
        if(await page.inputValue('#lang')!==k)await page.selectOption('#lang',k);
        await page.waitForURL(new URL(k==='en'?'./':k+'/',root).href);
        await fit();
        assert(await page.isVisible('#k-film'));
        if (width===1280 && k==='en') {
          const at = () => page.$eval('#k-progress',p=>p.value);
          await page.waitForFunction(()=>document.querySelector('#k-progress').value>0);
          await page.click('#k-play');
          const paused = await at();
          await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
          assert.equal(await at(),paused);
          await page.click('#k-play');
          await page.waitForFunction(n=>document.querySelector('#k-progress').value>n,paused);
          await page.emulateMedia({reducedMotion:'reduce'});
          await page.waitForFunction(()=>document.querySelector('#k-progress').value===7800);
          await page.reload();
          assert.equal(await at(),7800);
          await page.click('#k-play');
          await page.waitForFunction(()=>{
            const p=document.querySelector('#k-progress');
            return p.value>0 && p.value<p.max;
          });
          await page.emulateMedia({reducedMotion:'no-preference'});
        }
        const result = page.locator('#k-value');
        assert.equal(await result.textContent(),'6174');
        assert.equal(await page.textContent('#k-outer'),'8 − 2 = 6');
        assert.equal(await page.textContent('#k-inner'),'5 − 3 = 2');
        const seed = page.locator('#k-seed');
        const choose = n => page.locator('#k-presets button').filter({hasText:n}).click();
        await choose('8531');
        assert.equal(await result.textContent(),'7173');
        assert.equal(await page.textContent('#k-outer.miss'),'8 − 1 = 7');
        assert.match(await page.innerText('#k-feedback'),/999/);
        await choose('0062');
        assert.equal(await page.textContent('#k-sub'),'6200 − 0026');
        assert.equal(await result.textContent(),'6174');
        await choose('9753');
        assert.equal(await result.textContent(),'6174');
        assert.equal(await page.locator('#k-result .miss').count(),0);
        assert.equal(await page.textContent('#k-presets [aria-pressed=true]'),'9753');
        assert.equal(await page.innerText('.k-identity'),'999 × 6 + 90 × 2 = 6174');
        assert.equal(await page.getAttribute('#kaprekar .primary','href'),'guide/#setup');
        await seed.fill('12a3');
        await page.click('#k-form button');
        assert.equal(await seed.getAttribute('aria-invalid'),'true');
        for (const [input,difference,answer] of [
          ['6174','7641 − 1467','6174'],['3524','5432 − 2345','3087'],
          ['0014','4100 − 0014','4086'],['1111','1111 − 1111','0000'],
          ['８５３２','8532 − 2358','6174']
        ]) {
          await seed.fill(input);
          await seed.press('Enter');
          assert.equal(await seed.getAttribute('aria-invalid'),null);
          assert.equal(await page.textContent('#k-sub'),difference);
          assert.equal(await result.textContent(),answer);
        }
        const contrast = page.locator('#why-this-step');
        const t = require('./kaprekar-copy')[k];
        const method = page.locator('.k-method');
        assert.equal(await method.locator('strong').textContent(),t.focus);
        assert.deepEqual(await method.locator('li b').allTextContents(),t.workflow.map(([name])=>name));
        assert.deepEqual(await method.locator('li span').allTextContents(),t.workflow.map(([,action])=>action));
        assert.equal(await method.locator('a').evaluate(a=>a.href),new URL('kaprekar/report.html#discovery-path',root).href);
        assert.deepEqual(await contrast.locator('dd').allTextContents(), [t.step,t.insight]);
        assert.equal(await contrast.locator('.k-equation span').textContent(),'111x + 10y = 686');
        await contrast.locator('summary').click();
        assert(await contrast.getByText(t.studyNote).isVisible());
        assert.match(await contrast.locator('details').innerText(),/999x \+ 90y/);
        await fit();
        await contrast.locator('summary').click();
        await page.click('.k-panel summary');
        assert.match(await page.innerText('.k-panel details'),/999x \+ 90y/);
        await fit();
        assert.equal(await page.locator('#grid i').count(),220);
        await page.click('#off');
        assert.equal(await page.locator('#grid .bad').count(),40);
        assert.equal(await page.locator('#grid .bad').first().getAttribute('title'),'0, 1, 4');
        await page.click('#low');
        assert.equal(await page.locator('#grid .bad').count(),12);
        assert.equal(await page.locator('#grid .bad').first().getAttribute('title'),'0, 2, 8');
        assert.equal(await page.textContent('#value'),'2');
        await page.click('#on');
        assert.equal(await page.locator('#grid .bad').count(),0);
        assert.deepEqual(await page.locator('#scores b').allTextContents(),['6 / 8','8 / 8','8 / 8']);
        assert.equal(await page.locator('#records tr').count(),3);
        for(const [index,number] of [10,9,12].entries()){
          await page.locator('.switch button').nth(index).click();
          assert.equal(await page.locator('#readings article').count(),4);
          assert((await page.textContent('#readings small')).includes(['aeval','lift','∃ μ'][index]));
          assert.equal(await page.getAttribute('#readings article:last-child a','href'),'https://arxiv.org/pdf/2612.21477v2#page='+number);
          await fit();
        }
        assert.equal(await page.textContent('#count'),'0');
        assert.equal(await page.textContent('#value'),'0');
        await fit();
        const start=page.url();
        for(const sample of ['palette','chain']){
          const dir=path.resolve(__dirname,'../../output/i18n-test/'+sample+'-fixed');
          const edition=require(dir+'/editions.json');
          for(const file of ['report','paper']){
            const link=page.locator('[data-page="'+sample+'/'+file+'.html"]');
            assert.equal(await link.getAttribute('href'),(k==='en'?'':'../')+sample+'/'+file+'.html?lang='+k);
          }
          const response=page.waitForResponse(r=>r.url().includes('/'+sample+'/report.html'));
          await page.click('[data-page="'+sample+'/report.html"]');
          assert((await (await response).body()).equals(fs.readFileSync(dir+'/report.html')));
          assert.equal(await page.inputValue('#language'),k);
          assert.equal(await page.textContent('h1'),edition.texts[k][0]);
          await fit();
          const paper=page.waitForResponse(r=>r.url().includes('/'+sample+'/paper.html'));
          await page.click('a[href^="paper.html"]');
          assert((await (await paper).body()).equals(fs.readFileSync(dir+'/paper.html')));
          assert.equal(await page.inputValue('#language'),k);
          assert.equal(await page.textContent('.hero p'),edition.texts[k][1]);
          await fit();
          await page.goto(start);
          assert.equal(await page.inputValue('#lang'),k);
        }
        console.log(width,k,'OK');
      }
      await page.click('[data-page="studio.html"]');
      await page.waitForSelector('#language option[value="zh"]',{state:'attached'});
      assert.equal(await page.inputValue('#language'),'zh');
      assert.deepEqual(errors,[]);
      await page.close();
    }
  }finally{await browser.close()}
}
test().catch(e=>{console.error(e);process.exitCode=1});

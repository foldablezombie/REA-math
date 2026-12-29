'use strict';
// Optional Playwright integration tests. REA_TEST_OUT points to locales.js fixtures.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright'),{locales}=require('../scripts/locales');
const local=f=>pathToFileURL(path.resolve(f)).href;
const words=require('../app/workspace.json');
const home=local(path.join(__dirname,'../REA-math.html'));
const upload=(name,body)=>({name,mimeType:'text/plain',buffer:Buffer.from(body)});
async function run(){
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage();
    page.setDefaultTimeout(5500);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
    const fit=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
    await page.goto(home);
    assert.equal(await page.getAttribute('html','lang'),'en');
    assert.equal(await page.textContent('.brand'),'REA-math');
    assert((await page.title()).endsWith(' · REA-math'));
    assert.equal(await page.inputValue('#language'),'en');
    assert.equal(await page.textContent('h1'),words.en.budgetQ);
    await page.click('a[href="#new"]');
    assert.equal(await page.inputValue('#lang'),'en');
    assert.equal(await page.inputValue('#provider'),'codex');
    assert.equal(await page.inputValue('#reviewer'),'same');
    assert(!(await page.textContent('#command')).includes('--reviewer'));
    assert((await page.textContent('#command')).startsWith('node rea-math/scripts/cli.js decompile '));
    assert((await page.textContent('#command')).includes('--lang en --ui-lang en'));
    await page.evaluate(()=>localStorage.setItem('rea-lean4.locale','ja'));
    await page.reload();
    assert.equal(await page.inputValue('#language'),'ja');
    await page.selectOption('#language','ko');
    await page.reload();
    assert.equal(await page.inputValue('#language'),'ko');
    await page.evaluate(()=>localStorage.clear());
    for(const width of [1200,375]){
      await page.setViewportSize({width,height:870});
      for(const [lang,t] of Object.entries(locales)){
        await page.goto(home+'?lang='+lang);
        assert.equal(await page.textContent('h1'),words[lang].budgetQ);
        assert((await page.innerText('#result')).includes('192'));
        await page.click('[data-case="1"]');
        assert((await page.innerText('#result')).includes('1/3072'));
        await page.selectOption('#bound','128');assert((await page.innerText('#result')).includes('1/6144'));
        await page.click('.views [data-tab=verify]');await page.click('#check');assert.equal((await page.innerText('#checks')).split('✓').length,3);
        await page.click('.views [data-tab=read]');await page.selectOption('#bound','64');await page.click('[data-case="0"]');
        await fit();
        
        if(process.env.PREVIEWS&&width===1200){
          await page.evaluate(()=>{document.activeElement.blur();scrollTo(0,0)});
          await page.screenshot({path:path.join(process.env.PREVIEWS,'explorer-'+lang+'.png')});
        }
        await fit();
        for(let i=0;i<4;i++){
          await page.click('.steps [data-i="'+(i+1)+'"]');
          assert.equal(await page.textContent('h1'),t['q'+i]);
          await page.click('[data-mode="1"]');
          assert.equal(await page.textContent('#why'),t['r'+i+'1']);
          await page.click('summary');await fit();
        }
        await page.selectOption('#language',lang==='ko'?'en':'ko');
        assert.equal(await page.textContent('#why'),locales[lang==='ko'?'en':'ko'].r31);
        await page.selectOption('#language',lang);
        await page.click('a[href="#new"]');
        await page.setInputFiles('#lean',upload("O'Brien.lean","namespace Demo\n/- one /- two -/ -/\n-- theorem hidden : False := by sorry\ntheorem chain : True := by trivial\nlemma second : let p := True; p := chain\nend Demo"));
        await page.waitForSelector('#target option[value="Demo.second"]',{state:'attached'});
        assert.equal(await page.locator('#target option').count(),2);
        await page.selectOption('#target','Demo.second');
        assert.equal(await page.textContent('#snippet'),'lemma second : let p := True; p');
        await page.fill('#root',"folder's name");
        await page.selectOption('#provider','claude');
        await page.selectOption('#reviewer','gemini');
        const cmd=await page.textContent('#command');
        assert(cmd.includes('--provider claude --reviewer gemini'));
        const labels=require('../app/providers.json')[lang];
        assert.equal(await page.textContent('#reviewer option[value="same"]'),labels.sameProvider);
        await page.selectOption('#language',lang==='ja'?'en':'ja');
        assert((await page.textContent('#command')).includes('--provider claude --reviewer gemini'));
        await page.selectOption('#language',lang);
        await page.selectOption('#provider','gemini');
        await page.selectOption('#reviewer','same');
        assert((await page.textContent('#command')).includes('--provider gemini --lang'));
        assert(cmd.includes('Demo.second')&&cmd.includes("--lang en --ui-lang "+lang)&&cmd.includes("'folder'\\''s name'"));
        await fit();
        await page.reload();await page.waitForSelector('#choose');
        assert.equal(await page.inputValue('#language'),lang);
        await page.click('a[href="#proof"].brand');
        await page.setInputFiles('#pick',upload('bad.json','{}'));await page.waitForSelector('#notice:not(:empty)');
        await page.setInputFiles('#pick',upload('evidence.json',JSON.stringify({version:'8.0',target:'<img src=x onerror=alert(1)>',entry:{...mock(),id:'entry'},units:[mock()]})));
        function mock(){return {id:'test',pivot:Object.fromEntries(['anchor','consumer','quote','before','temptation','failure','repair','after'].map(k=>[k,'<img src=x>']))}}
        await page.waitForSelector('#restore');assert.equal(await page.locator('img').count(),0);
        await page.click('#restore');await fit();
        const dir=process.env.REA_TEST_OUT;
        if(dir){
          await page.goto(local(path.join(dir,lang,'paper.html')));
          for(const n of [5,2,0]){
            await page.click('[data-depth="'+n+'"]');
            assert.equal(await page.locator('[data-level]:visible').count(),6-n);await fit();
          }
          assert.equal(await page.locator('.katex-error').count(),0);
          await page.goto(local(path.join(dir,lang,'workshop.html')));
          await page.evaluate(()=>localStorage.clear());await page.reload();
          await page.fill('article:visible .draft','A');
          await page.click('article:visible .hint');await page.fill('article:visible .draft','B');
          await page.click('article:visible .reveal');
          await page.fill('article:visible .apply','C');await page.click('article:visible .solve');
          await page.selectOption('.rating:visible','yes');
          await page.selectOption('#language',lang==='zh'?'ja':'zh');
          assert.equal(await page.inputValue('.draft:visible'),'B');
          const download=page.waitForEvent('download');await page.click('#notes');
          const data=JSON.parse(fs.readFileSync(await (await download).path()));
          assert.equal(data.questions[0].first,'A');assert.equal(data.questions[0].rating,'yes');
          await page.click('#next');await page.waitForSelector('article:nth-of-type(2):visible');
          await fit();
        }
        console.log(width,lang,'OK');
      }
      const evidence=path.resolve(__dirname,'../../output/v8/isp/evidence.json');
      await page.goto(home+'?lang=ko');
      if(fs.existsSync(evidence)){
        await page.setInputFiles('#pick',evidence);await page.waitForSelector('#restore');
        assert.equal(await page.locator('.br-item').count(),11);
        await page.click('.br-tools [data-view=read]');
        assert.equal(await page.locator('.steps button').count(),11);
        await page.click('.steps [data-i="4"]');await fit();
      }
      await page.click('#old');await page.waitForSelector('#nav button');
    }
    await page.goto(home+'?lang=en#budget/practice');
    assert.equal(await page.locator('textarea,[data-tab=practice],#draft').count(),0);
    const sample=path.resolve(__dirname,'../../output/v8/isp');
    if(fs.existsSync(sample)){
      await page.setInputFiles('#reports',sample);await page.waitForSelector('#restore');
      assert((await page.innerText('.br-metrics')).includes('11/11'));
      await page.click('.br-tools [data-view=read]');
      assert((await page.innerText('.stats')).includes('11/11'));
      await page.click('[data-option="2"]');
      await page.waitForSelector('.picked');
      await page.click('.steps [data-i="5"]');await page.waitForSelector('#factor');
      await page.click('.views [data-tab=verify]');
      assert.equal(await page.locator('.issue').count(),1);
      await page.click('#hashes');await page.waitForFunction(()=>document.querySelector('#fileStatus').textContent.includes('87 / 87'));
      await page.click('.views [data-tab=trace]');assert((await page.innerText('.codebox')).includes('L107'));await fit();
      await page.click('a[href="#new"]');await page.setInputFiles('#folder',path.join(sample,'src'));
      await page.waitForSelector('#preview:enabled');
      assert.equal(await page.inputValue('#target'),'Solution.not_ISP');
      await page.click('#preview');await page.click('.br-section [data-view=verify]');await page.click('#check');
      const [m,total]=(await page.innerText('#checks')).match(/\d+/g);
      assert(+m>1&&m===total);await fit();
    }
    const order=path.resolve(__dirname,'../../examples/order');
    if(fs.existsSync(order)){
      await page.goto(home+'?lang=en#new');await page.setInputFiles('#folder',order);
      await page.waitForSelector('#preview:enabled');await page.click('#preview');
      assert.equal(await page.locator('.br-item').count(),2);
      await page.click('.br-tools [data-view=read]');
      assert.equal(await page.locator('.steps button').count(),2);
      await page.click('.route [data-i="1"]');assert.equal(await page.textContent('h1'),'Example.bridge');
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});

'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base='https://foldablezombie.github.io/REA-math/';
const root=process.argv[2]||base;
const {stable}=require('../../rea-math/scripts/release');

async function check(){
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:800}});
    const get=async path=>{
      const r=await page.request.get(root+path);
      assert.equal(r.status(),200,path);
      return r.text();
    };
    assert.match(await get('kaprekar/LICENSE.txt'),/Rustem Galyavin/);
    const paper=await get('kaprekar/paper.html');
    assert(paper.includes(require('./kaprekar-copy').en.quote.replace(/…$/,'')));
    const inputs=(await get('kaprekar/inputs.txt')).trim().split('\n');
    assert.deepEqual(inputs,require('./kaprekar-inputs')());
    assert(paper.includes('id="unit-entry"'));
    assert((await get('kaprekar/report.html')).includes('id="discovery-path"'));
    const xml=await get('sitemap.xml');
    const urls=new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
    assert.equal(urls.size,29);
    const titles=new Set();
    for(const url of urls){
      assert(url.startsWith(base));
      const dest=root+url.slice(base.length);
      assert.equal((await page.goto(dest)).status(),200,dest);
      if(url.endsWith('.html'))continue; // immutable audited books
      const value=(selector,attr)=>page.locator(selector).getAttribute(attr);
      assert.equal(await value('link[rel=canonical]','href'),url);
      assert.equal(await value('meta[property="og:url"]','content'),url);
      assert.equal(await value('meta[property="og:image"]','content'),base+(url.endsWith('riemann-hypothesis/demo/')?'landau.png':'social.png'));
      assert.equal(await page.locator('h1').count(),1);
      const [software,metadata]=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent())['@graph'];
      assert.equal(software.version,stable,url);
      assert.equal(await page.locator('.brand small').textContent(),stable,url);
      assert.equal(software.license,base+'license.txt');
      assert.equal(await page.locator('a[rel=license]').evaluate(a=>a.href),root+'license.txt');
      assert.equal(metadata.url,url);
      assert.equal(metadata.name,await page.title());
      assert.equal(metadata.description,await value('meta[name=description]','content'));
      assert.equal(metadata.inLanguage,await value('html','lang'));
      titles.add(metadata.name);
      const alternates=await page.locator('link[hreflang]').evaluateAll(nodes=>Object.fromEntries(nodes.map(n=>[n.hreflang,n.href])));
      assert.equal(Object.keys(alternates).length,5);
      assert.equal(alternates[metadata.inLanguage],url);
      assert.equal(alternates.en,alternates['x-default']);
      for(const link of Object.values(alternates))assert(urls.has(link),link);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url);
      for(const link of await page.locator('a').evaluateAll(nodes=>nodes.map(n=>n.href))){
        if(new URL(link).origin!==new URL(root).origin)continue;
        const path=link.split(/[?#]/)[0];
        assert(path.startsWith(root),link);
        assert(urls.has(base+path.slice(root.length))||[root+'studio.html',root+'llms.txt',root+'license.txt',root+'kaprekar/LICENSE.txt',root+'kaprekar/inputs.txt'].includes(path),link);
      }
      if (url.endsWith('/guide/')) assert.equal(await page.locator('#setup').count(),1);
      if(await page.locator('#grid').count()){
        assert.equal(await page.isVisible('#k-film'),false);
        assert(await page.isVisible('.k-still'));
        assert.equal(await page.locator('.k-method li:visible').count(),4);
        assert.match(await page.innerText('.k-method a'),/7641 − 1467/);
        assert.equal(await page.locator('#why-this-step dd:visible').count(),2);
        assert.match(await page.innerText('#why-this-step'),/111x \+ 10y = 686/);
        assert.match(await page.innerText('.k-count'),/384/);
        assert.equal(await page.locator('#k-presets').isVisible(),false);
        assert.equal(await page.innerText('.k-check'),'7641 − 1467 = 6174');
        assert.equal(await page.innerText('.k-identity'),'999 × 6 + 90 × 2 = 6174');
        assert.equal(await page.locator('#records tr').count(),3);
        assert.equal(await page.textContent('#k-value'),'6174');
        assert.equal(await page.textContent('#k-sub'),'8532 − 2358');
        assert.equal(await page.locator('#k-form').isVisible(),false);
        assert((await page.innerText('body')).includes('40 → 12 → 0'));
      }
    }
    assert.equal(titles.size,20);
    assert.equal(await get('license.txt'),require('node:fs').readFileSync(require('node:path').join(__dirname,'../../LICENSE'),'utf8'));
    assert((await get('llms-full.txt')).startsWith(await get('llms.txt')));
    const js=await browser.newPage();
    await js.goto(root+'?lang=ko#tao');
    await js.waitForURL(root+'ko/#tao');
    console.log('29 sitemap URLs, 20 static documents, language links, metadata, text indexes and legacy URL OK');
  }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1});

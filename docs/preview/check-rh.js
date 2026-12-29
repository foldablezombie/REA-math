'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {chromium}=require('playwright');
const {prefix}=require('./rh');
const landau=require('./landau');
const {books}=require('../../output/rh-0.2.3-comparison/comparison.json');
const root=process.argv[2]||'https://foldablezombie.github.io/REA-math/';
const base=root+prefix;
async function main(){
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:390,height:920}});
    const errors=[];
    page.setDefaultTimeout(15000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
    async function visit(url){
      const response=await page.goto(url);
      assert.equal(response.status(),200,url);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url);
      return response;
    }
    const demo=await browser.newPage({javaScriptEnabled:false});
    for(const k of ['','ko/','ja/','zh/']){
      const text=landau.copy[k.slice(0,2)||'en'];
      const url=root+k+landau.slug;
      await demo.goto(url);
      assert.equal(await demo.locator('.result:visible .phi').textContent(),'Φ(s) = −1 / (s − 7/8)');
      for(const width of [320,1280]){
        await demo.setViewportSize({width,height:860});
        for(const sign of [-1,1])for(const pole of [5,6,7]){
          await demo.locator('input[name=sign][value="'+sign+'"]').check();
          await demo.locator('input[name=a][value="'+pole+'"]').check();
          const result=demo.locator('.result:visible');
          assert.equal(await result.count(),1);
          const expected=[pole!==7||sign===-1,pole!==7||sign===1,pole===7];
          assert.deepEqual(await result.locator('.test b').allTextContents(),expected.map(x=>x?text.yes:text.no));
          const path=await result.locator('.error').getAttribute('d');
          assert(Math.abs(parseFloat(path.split(' ').at(-1))-(119-100*sign*Math.exp(pole-8)))<0.01);
          assert(await demo.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),url);
        }
      }
      await visit(root+k);
      assert.equal(await page.locator('#riemann .primary').evaluate(a=>a.href),url);
      assert.deepEqual(await page.locator('#riemann li b').allTextContents(),['6 / 12','8 / 12','9 / 12']);
      assert.deepEqual(await page.locator('#riemann a[hreflang]').evaluateAll(a=>a.map(x=>x.href)),
        ['report','paper','comparison'].map(f=>base+f+'.html'));
    }
    await page.locator('#riemann a[href$="comparison.html"]').click();
    await page.waitForURL(base+'comparison.html');
    assert.equal(await page.locator('details').count(),6);
    for(const el of await page.locator('details summary').all())await el.click();
    assert.equal(await page.locator('details[open] section').count(),18);
    const files=new Set(),anchors=new Map();
    async function collect(){
      for(const link of await page.locator('a').evaluateAll(a=>a.map(x=>x.href))){
        if(!link.startsWith(root))continue;
        const [url,frag]=link.split('#'),file=url.split('?')[0];
        assert(file.startsWith(base),link);
        files.add(file);
        if(frag){
          if(!anchors.has(file))anchors.set(file,new Set());
          anchors.get(file).add(decodeURIComponent(frag));
        }
      }
    }
    await collect();
    const remaining=new Set(files);
    remaining.delete(base+'comparison.html');
    for(const b of books){
      const dir=base+(b.name==='rh-0.2.3-auto'?'':b.name+'/');
      const receipt=await page.request.get(dir+'audit.json');
      assert.equal(receipt.status(),200);
      const audit=await receipt.json();
      assert.equal(audit.record,b.record);
      remaining.delete(dir+'audit.json');
      for(const [name,key] of [['report','page'],['paper','paper']]){
        const file=dir+name+'.html';
        assert(remaining.delete(file),file);
        const response=await visit(file);
        assert.equal(createHash('sha256').update(await response.body()).digest('hex'),audit[key]);
        if(!dir.endsWith('rh-0.2.2-auto/'))assert.equal(await page.locator('#language').count(),0);
        if(dir===base)assert.equal(await page.locator('#structure article').count(),12);
        await collect();
        for(const id of anchors.get(file)||[])assert(await page.evaluate(id=>!!document.getElementById(id),id),file+'#'+id);
      }
    }
    const queue=Array.from(remaining);
    async function next(){
      while(queue.length){
        const url=queue.pop(),resp=await page.request.get(url);
        assert.equal(resp.status(),200,url);
        if(url.endsWith('.json'))await resp.json();
      }
    }
    await Promise.all(Array.from({length:4},next));
    await page.setViewportSize({width:320,height:800});
    await visit(base+'comparison.html');
    for(const id of anchors.get(base+'comparison.html')||[])
      assert(await page.evaluate(id=>!!document.getElementById(id),id),id);
    assert.deepEqual(errors,[]);
    console.log('Six demo states in four languages without scripts at both widths OK');
    console.log('All four galleries, six published HTML hashes, six tasks, article anchors and '+files.size+' linked resources OK');
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

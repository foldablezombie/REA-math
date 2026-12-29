'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL,fileURLToPath}=require('node:url');
const {output,dest}=require('./read');
async function main(){
  const browser=await chromium.launch(),root=path.join(output,'rh-0.2.3-auto');
  try{
    for(const width of [1280,390])for(const [dir,name] of [[root,'report.html'],[root,'paper.html'],[dest,'comparison.html']]){
      if(!fs.existsSync(path.join(dir,name))&&process.argv.includes('--paper-only')&&dir===dest)continue;
      const page=await browser.newPage({viewport:{width,height:960}}),errors=[];
      page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(9000);
      await page.goto(pathToFileURL(path.join(dir,name)).href);
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.equal(await page.locator('#language').count(),0);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      if(dir===root){
        const model=JSON.parse(fs.readFileSync(path.join(root,'exposition.json'),'utf8'));
        assert.equal(await page.locator('#structure article').count(),model.units.length);
        for(const u of model.units){
          const visible=await page.locator('#unit-'+u.id).innerText();
          for(const part of require('../../rea-math/scripts/hybrid-analysis').paragraphs(u)){
            const flat=s=>s.replace(/\s+/g,' ').trim();
            assert(flat(visible).includes(flat(part)),u.id+' hidden or missing: '+part.slice(0,60));
          }
        }
        assert.equal(await page.locator('#unit-entry details').count(),5);
        await page.locator('#unit-entry summary').last().click();
        assert(await page.locator('#unit-entry details').last().evaluate(x=>x.open));
      }else{
        assert.equal(await page.locator('details').count(),6);
        await page.locator('details summary').nth(4).click();
        assert.equal(await page.locator('details[open] section').count(),3);
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
      const links=await page.locator('a').evaluateAll(a=>a.map(x=>x.href));
      for(const href of links){
        const url=new URL(href);
        if(url.protocol!=='file:')continue;
        const f=fileURLToPath(url);
        assert(fs.existsSync(f),href);
        if(url.hash&&f.endsWith('html'))assert(fs.readFileSync(f,'utf8').includes('id="'+decodeURIComponent(url.hash.slice(1))+'"'),href);
      }
      assert.deepEqual(errors,[]);
      console.log(width,name,links.length,'links OK');
      await page.close();
    }
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

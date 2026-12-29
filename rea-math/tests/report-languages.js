'use strict';
// Integration test for an actual multilingual publication. The editorial comparison is optional.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../../output/i18n-test/palette-fixed'));
const url=file=>pathToFileURL(path.join(root,file+'.html')).href;
const edition=JSON.parse(fs.readFileSync(path.join(root,'editions.json'),'utf8'));
const langs=['en','ko','ja','zh'];
assert.deepEqual(edition.languages,langs);
const pages=['report','paper'];
if(fs.existsSync(path.join(root,'comparison.html')))pages.push('comparison');
const titles=new Map();
async function run(){
  const browser=await chromium.launch();
  try{
    for(const width of [1280,390]){
      const p=await browser.newPage({viewport:{width,height:820},locale:'ko-KR'});
      const errors=[];
      p.setDefaultTimeout(7000);
      p.on('pageerror',e=>errors.push(e.message));
      p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
      await p.route(/^https?:/,r=>{errors.push(r.request().url());return r.abort()});
      for(const file of pages){
        await p.goto(url(file));
        assert.equal(await p.inputValue('#language'),'en');
        assert.deepEqual(await p.locator('#language option').evaluateAll(a=>a.map(x=>x.value)),langs);
        const quotes=await p.locator('pre').allTextContents();
        const headings=new Set();
        if(file!=='comparison')await p.locator('details summary').first().click();
        for(const lang of langs){
          await p.selectOption('#language',lang);
          assert.equal(await p.getAttribute('html','lang'),lang==='zh'?'zh-Hans':lang);
          const title=await p.textContent('h1');
          headings.add(title);
          titles.set(file+lang,title);
          const body=await p.locator('#edition-view').evaluate(el=>{const copy=el.cloneNode(true);copy.querySelector('select').remove();return copy.textContent});
          if(lang!=='ko')assert.doesNotMatch(body,/[가-힣]/,body.match(/.{0,60}[가-힣].{0,60}/)?.[0]);
          if(lang==='en')assert.doesNotMatch(body,/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u);
          assert(!/⟦|⟧/.test(body));
          assert(!await p.getByText('undefined',{exact:true}).count());
          assert.deepEqual(await p.locator('pre').allTextContents(),quotes);
          if(file!=='comparison'){
            assert.equal(title,edition.texts[lang][0]);
            assert(await p.locator('details').first().evaluate(x=>x.open));
            assert(body.includes(edition.texts[lang][file==='paper'?1:4]));
          }
          const links=await p.locator('nav a').evaluateAll(x=>x.map(a=>a.getAttribute('href')));
          assert(links.filter(x=>x.includes('.html')).every(x=>x.endsWith('?lang='+lang)));
          assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),file+' '+lang+' at '+width);
        }
        assert.equal(headings.size,4);
      }
      for(const lang of langs){
        await p.goto(url('report')+'?lang='+lang);
        await p.click('a[href^="paper.html"]');
        assert.equal(await p.textContent('h1'),titles.get('paper'+lang));
        await p.click('a[href^="report.html"]');
        assert.equal(await p.inputValue('#language'),lang);
      }
      for(const [tag,lang] of [['zh-CN','zh'],['invalid','en'],['KO_kr','ko']]){
        await p.goto(url('paper')+'?lang='+tag);
        assert.equal(await p.inputValue('#language'),lang);
      }
      assert.deepEqual(errors,[]);
      await p.close();
      console.log(width+' px · '+pages.join(', ')+' · '+langs.join(', ')+' OK');
    }
    const plain=await browser.newPage({javaScriptEnabled:false});
    await plain.goto(url('report'));
    assert.equal(await plain.textContent('h1'),titles.get('reporten'));
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1});

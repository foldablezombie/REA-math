'use strict';
// Optional UI smoke test (Playwright with Chromium). No HTTP.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const folder=path.resolve(__dirname,'../../output/v5');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
   const page=await browser.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));await page.route(/^https?:/,route=>route.abort());
   for(const width of [1230,390]){
     await page.setViewportSize({width,height:885});
     for(const file of ['isp/pathways.html','targeted/pathways.html','sides/prove/pathways.html','sides/refute/pathways.html','isp/experiments.html','targeted/experiments.html','isp/reading.html','targeted/reading.html','index.html']){
       if(!fs.existsSync(path.join(folder,file))&&process.argv.includes('--partial'))continue;
       await page.goto(pathToFileURL(path.join(folder,file)).href);
       await page.evaluate(()=>document.fonts.ready);
       const result=await page.evaluate(()=>{
         const $=id=>document.getElementById(id);
         let cases=0,overflow=0;
         const inspect=()=>{overflow=Math.max(overflow,document.documentElement.scrollWidth-window.innerWidth)};
         if($('routes')&&$('experiments')){
           for(const key of ['routes','modes','experiments'])for(const b of $(key).querySelectorAll('button')){
             b.click();inspect();cases++;
             if(key==='experiments'){
               for(const button of [...$('results').querySelectorAll('button')])if(!button.disabled)button.click();
               $('next').click();$('prev').click();
               for(const sel of $('axes').querySelectorAll('select')){
                 sel.selectedIndex=sel.options.length-1;sel.dispatchEvent(new Event('change'));
               }
               if(!$('results').children.length||!$('where').textContent)throw Error('Missing panel');
             }
           }
         }
         inspect();
         const overlaps=[...document.querySelectorAll('.katex-html>.tag')].filter(tag=>
            [...tag.parentElement.querySelectorAll(':scope>.base')].some(x=>x.getBoundingClientRect().right>tag.getBoundingClientRect().left-3));
         if(overlaps.length)throw Error('Equation numbers overlap');
         return {cases,overflow,math:document.querySelectorAll('.katex-error').length};
       });
       if(file.endsWith('pathways.html'))assert(result.cases>=10);
       console.log(width,file,result);
       assert(result.overflow<=1&&result.math===0);
       if(file==='index.html'){
         for(const link of await page.locator('a[href]').evaluateAll(all=>all.map(a=>a.getAttribute('href')))){
           if(link.startsWith('https:'))continue;
           const [name,frag]=link.split('#');
           const p=path.resolve(folder,decodeURIComponent(name)||'index.html');
           assert(fs.existsSync(p),link);
           if(frag)assert(fs.readFileSync(p,'utf8').includes('id="'+frag+'"'),link);
         }
       }
     }
   }
   assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

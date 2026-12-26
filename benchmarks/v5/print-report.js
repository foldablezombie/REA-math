'use strict';
const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url');
const dir=path.resolve(__dirname,'../../output/v5');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
   const page=await browser.newPage({viewport:{width:1110,height:885}});
   await page.route(/^https?:/,r=>r.abort());
   await page.goto(pathToFileURL(path.join(dir,'index.html')).href);
   // A published PDF must not contain the build machine's file:// paths.
   const targets={};
   for(const work of ['../v4/isp','isp','targeted']){
     const md=path.resolve(dir,work,'paper.md');
     const file=path.relative(path.resolve(dir,'../..'),md).split(path.sep).join('/');
     const html=work.startsWith('..')?'paper.html':'reading.html';
     require('node:fs').readFileSync(md,'utf8').split('\n').forEach((line,i)=>{
       const heading=/^## (\d+)\. /.exec(line);
       if(heading)targets[work+'/'+html+'#s'+heading[1]]=
         'https://github.com/foldablezombie/REA-lean4/blob/v0.1/'+file+'?plain=1#L'+(i+1);
     });
   }
   await page.evaluate(links=>{
     for(const a of document.querySelectorAll('a[href]')){
       const href=a.getAttribute('href');
       if(links[href])a.href=links[href];
       else if(a.protocol==='file:'&&!href.startsWith('#'))a.removeAttribute('href');
     }
   },targets);
   await page.evaluate(()=>document.fonts.ready);
   await page.emulateMedia({media:'print'});
   await page.addStyleTag({content:'main{width:664px!important;margin:0 auto} .item h3 span{float:right} .item p{grid-template-columns:5em 1fr}.pivot{grid-template-columns:repeat(6,1fr)}'});
   const stats=await page.evaluate(()=>{
     const scales=[];
     for(const s of document.querySelectorAll('section')){
       const height=s.offsetHeight;
       let pt=parseFloat(getComputedStyle(s).fontSize)*.75;
       while(s.offsetHeight>976&&pt>9){pt-=.1;s.style.fontSize=pt+'pt'}
       scales.push([height,s.offsetHeight,pt]);
     }
     return scales;
   });
   console.log(stats);
   await page.pdf({path:path.join(dir,'comparison.pdf'),format:'A4',preferCSSPageSize:true,printBackground:true,displayHeaderFooter:true,headerTemplate:'<div></div>',footerTemplate:'<div style="width:100%;margin:0 17mm;display:flex;justify-content:space-between;font:9px Arial;color:#43645c"><span>REA-lean4　/　5.0</span><span><span class="pageNumber"></span>　/　<span class="totalPages"></span></span></div>'});
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

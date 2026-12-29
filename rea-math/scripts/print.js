#!/usr/bin/env node
'use strict';
// Optional print integration. Playwright and its Chromium browser are external.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
async function print(dir,pdf){
  const meta=JSON.parse(fs.readFileSync(path.join(dir,'input.json')));
  const v=meta.version, v6=v===6;
  const info=v===8?require('./eight-run')(dir,{audit:true}):v===7?require('./seven-run')(dir,{audit:true}):require(v6?'./six':'./publish').audit(dir);
  const version=v===8?'8.0':v===7?'7.0':v6?'6.0':info.strategy?'5.0':info.experiments?'4.0':'3.0';
  if(fs.existsSync(pdf))throw Error('새 PDF 경로가 필요합니다.');
  const {chromium}=require('playwright');
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:660,height:950}});
    await page.route(/^https?:/,route=>route.abort());
    await page.goto(pathToFileURL(path.resolve(dir,'paper.html')).href);
    await page.emulateMedia({media:'print'});
    await page.addStyleTag({content:'main{width:646px!important;max-width:100%} body{margin:0 auto} '+fs.readFileSync(path.join(__dirname,'equations.css'),'utf8')+' .katex-display{text-align:center} nav a{break-inside:avoid}'});
    const stats=await page.evaluate(async()=>{
      await document.fonts.ready;
      const blocks=Array.from(document.querySelectorAll('.katex-display'));
      const measure=e=>Math.max(e.scrollWidth,e.getBoundingClientRect().width);
      const long=[];
      for(const block of blocks){
        const child=block.querySelector('.katex'), box=block.getBoundingClientRect();
        const ratio=box.width/measure(child);
        if(ratio<1) {
          child.style.fontSize=(ratio*0.99*parseFloat(getComputedStyle(child).fontSize))+'px';
          if(ratio<.67)long.push(child.querySelector('annotation')?.textContent);
        }
      }
      const out=[...document.querySelectorAll('.katex,aside a')].filter(el=>el.getBoundingClientRect().right>650);
      const overlaps=blocks.filter(block=>{
        const tag=block.querySelector('.katex-html>.tag');
        if(!tag)return false;
        const edge=tag.getBoundingClientRect().left;
        return Array.from(block.querySelectorAll('.katex-html>.base')).some(x=>x.getBoundingClientRect().right>edge-3);
      });
      return {equations:blocks.length,overlaps:overlaps.length,long,overflow:out.map(el=>el.textContent.slice(0,60))};
    });
    console.log(JSON.stringify(stats));
    if(stats.overlaps)throw Error('식 번호가 겹칩니다. 인쇄용 폭을 확인하세요.');
    const data=await page.pdf({format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:true,
      headerTemplate:'<div></div>',footerTemplate:'<div style="width:100%;margin:0 19mm;display:flex;justify-content:space-between;font:9px Arial;color:#43645c"><span>'+require('./project').title(meta)+'　/　'+version+'</span><span><span class="pageNumber"></span>　/　<span class="totalPages"></span></span></div>'});
    fs.writeFileSync(pdf,data,{flag:'wx'});
  }finally{await browser.close()}
}
if(process.argv.length!==4){console.error('node print.js 분석폴더 결과.pdf');process.exitCode=1}
else print(...process.argv.slice(2)).catch(e=>{console.error(e.message);process.exitCode=1});

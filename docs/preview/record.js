'use strict';
// Usage: node docs/preview/record.js <built-site-directory> <demo.gif> [--workspace]
// Records the real static viewer and published HTML with a visible mouse pointer.
const {chromium}=require('playwright');
const sharp=require('sharp'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const width=1060,height=640;
async function capture(){
  const browser=await chromium.launch();
  try{
    const p=await browser.newPage({viewport:{width,height},locale:'en-US'});
    p.setDefaultTimeout(5500);
    await p.addInitScript(()=>{
      addEventListener('DOMContentLoaded',()=>{
        const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.style.cssText='position:fixed;pointer-events:none;display:none;z-index:10000;width:32px;height:36px;filter:drop-shadow(0 2px 2px #1116)';
        svg.innerHTML='<path d="M3 2L4 28L11 21L17 33L22 30L16 19L27 19Z" fill="#17182f" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>';
        document.body.append(svg);
        addEventListener('mousemove',e=>Object.assign(svg.style,{display:'block',left:e.clientX-3+'px',top:e.clientY-2+'px'}));
        addEventListener('mousedown',()=>svg.firstChild.setAttribute('fill','#f97431'));
        addEventListener('mouseup',()=>svg.firstChild.setAttribute('fill','#17182f'));
      });
    });
    const images=[],delay=[];
    const frame=async ms=>{
      const shot=await p.screenshot();
      images.push(await sharp(shot).removeAlpha().raw().toBuffer());
      delay.push(ms);
    };
    let x=846,y=472;
    async function move(selector,n=6){
      const box=await p.locator(selector).first().boundingBox();
      const dx=box.x+box.width*.64-x,dy=box.y+box.height*.65-y;
      for(let i=1;i<=n;i++){
        const t=(1-Math.cos(i/n*Math.PI))/2;
        await p.mouse.move(x+t*dx,y+t*dy);
        await frame(70);
      }
      x+=dx;y+=dy;
    }
    async function press(selector,wait=1500,n){
      await move(selector,n);
      await p.mouse.down();await frame(140);await p.mouse.up();
      await p.waitForTimeout(160);await frame(wait);
    }
    if(process.argv.includes('--workspace')){
      const dir=path.resolve(__dirname,'../../output/i18n-test/palette-fixed');
      const choose=async(selector,file)=>{
        await p.locator(selector).scrollIntoViewIfNeeded();
        await move(selector);
        const next=p.waitForEvent('filechooser');
        await p.mouse.down();await frame(120);await p.mouse.up();
        await (await next).setFiles(file);
      };
      await p.goto(pathToFileURL(path.resolve(process.argv[2],'studio.html')).href+'#new');
      await frame(1100);
      await choose('#choose',dir+'/src/Example.lean');
      await p.waitForSelector('select#target');
      await move('#target');
      await p.selectOption('#target','SmallPalette.no_monochromatic');
      await frame(1450);
      await p.locator('#preview').evaluate(x=>x.scrollIntoView({block:'center'}));
      await press('#preview',1700);
      await press('.br-tools [data-view=read]',1150);
      await press('.steps [data-i="1"]',1500);
      await choose('#book',dir);
      await p.waitForSelector('.br-hero');
      await frame(1900);
      await p.locator('.br-card').first().evaluate(x=>x.scrollIntoView({block:'center'}));
      await frame(1200);
      await press('.br-card',2300);
      await p.waitForSelector('.br-item[open]');
    }else{
      await p.goto(pathToFileURL(path.resolve(process.argv[2],'index.html')).href);
      assert.equal(await p.textContent('#count'),'40');
      await frame(2000);
      await press('#low',2200);
      assert.equal(await p.textContent('#count'),'12');
      await press('#on',2150);
      assert.equal(await p.textContent('#count'),'0');
      await press('a.primary',1600,9);
      await p.waitForSelector('#overview');
      await p.locator('#overview').evaluate(el=>el.scrollIntoView());
      await frame(1100);
      await press('a[href="#unit-edges"]',1250);
      await press('#unit-edges summary',700);
      assert.equal(await p.locator('#unit-edges details').evaluate(el=>el.open),true);
      await p.locator('#unit-edges pre').evaluate(el=>el.scrollIntoView({block:'center'}));
      await frame(1850);
      await p.keyboard.press('Home');await p.waitForTimeout(200);
      await press('a[href^="paper.html"]',1650);
      await move('#language',4);
      await p.selectOption('#language','ko');
      await frame(1550);
      await p.selectOption('#language','en');
      await frame(750);
    }
    console.log('Frames',images.length,'Duration',delay.reduce((a,b)=>a+b,0));
    await sharp(Buffer.concat(images),{raw:{width,height:height*images.length,channels:3,pageHeight:height}})
      .gif({loop:0,delay,dither:0,effort:5,reuse:false}).toFile(process.argv[3]);
  }finally{await browser.close()}
}
capture().catch(e=>{console.error(e);process.exitCode=1});

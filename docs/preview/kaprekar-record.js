'use strict';
// Dev-only export. No codec, model, browser automation or GIF is loaded by the site.
const {chromium} = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const {draw,duration,captions} = require('./kaprekar-motion');

async function record() {
  const encoder = path.join(path.dirname(require.resolve('gifenc')),'gifenc.esm.js');
  const url = 'data:text/javascript;base64,'+fs.readFileSync(encoder).toString('base64');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.addScriptTag({content:draw.toString()});
    for (const [lang,labels] of Object.entries(captions)) {
      const result = await page.evaluate(async ({url,labels,duration}) => {
        const {GIFEncoder,quantize,applyPalette} = await import(url);
        const width = 720, height = 320, interval = 40;
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d',{willReadFrequently:true});
        function pixels(ms) {
          draw(ctx,ms,labels);
          return ctx.getImageData(0,0,width,height).data;
        }
        // Use a single palette to keep the moving digits the same color across frames.
        const samples = [0,1200,1800,2400,3400,4600,4800,5400];
        const samplesRGBA = new Uint8ClampedArray(width*height*4*samples.length);
        samples.forEach((ms,i) => samplesRGBA.set(pixels(ms),i*width*height*4));
        const palette = quantize(samplesRGBA,191);
        const transparentIndex = palette.length;
        const gif = GIFEncoder();
        let previous, pending, delay = 0;
        function flush() {
          const frame = previous ? pending.map((pixel,i) => previous[i]===pixel ? transparentIndex : pixel) : pending;
          gif.writeFrame(frame,width,height,{
            palette:previous ? undefined : [...palette,[0,0,0]],
            delay, repeat:0, dispose:1, transparent:!!previous, transparentIndex
          });
        }
        for (let t=0;t<duration;t+=interval) {
          const next = applyPalette(pixels(t),palette);
          if (pending && next.every((pixel,i) => pixel===pending[i])) {
            delay += interval;
            continue;
          }
          if (pending) {
            flush();
            previous = pending;
          }
          pending = next;
          delay = interval;
        }
        flush();
        return await new Promise(resolve => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(new Blob([gif.bytes()]));
        });
      },{url,labels,duration});
      const file = path.join(__dirname,'..','kaprekar-384-'+lang+'.gif');
      fs.writeFileSync(file,Buffer.from(result,'base64'));
      console.log(file,fs.statSync(file).size);
    }
  } finally {
    await browser.close();
  }
}
record().catch(error=>{console.error(error);process.exitCode=1;});

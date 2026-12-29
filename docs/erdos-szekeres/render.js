// Offline README art. Use Playwright Chromium and gifenc 1.0.3 (dev only).
'use strict';
const { chromium } = require('playwright');
const { GIFEncoder, quantize, applyPalette } = require('gifenc');
const fs = require('node:fs');
const path = require('node:path');

const captions = {
  en: ['Count smaller terms + 1', 'Require adjacent terms', 'Longest increasing subsequence ending at the last number?',
       '4 > 2. We can’t use both.', 'Skip 5. We can go from 1 to 3.', 'Keep the order. Allow gaps.'],
  ko: ['앞의 작은 수 개수 + 1', '연속된 수만 고르기', '마지막 수에서 끝나는 최장 증가 부분수열의 길이는?',
       '4에서 2로 내려가므로 둘 다 쓸 수 없습니다.', '5를 건너뛰면 1에서 3으로 이어집니다.', '순서를 지키되, 중간의 수는 건너뛸 수 있습니다.'],
  ja: ['前の小さい数の個数 ＋ 1', '連続する数だけを選ぶ', '最後の数で終わる最長増加部分列の長さは？',
       '4 から 2 に下がるので、両方は使えません。', '5 を飛ばすと、1 から 3 に進めます。', '順序を保てば、途中の数は飛ばせます。'],
  zh: ['前面较小的数的个数 ＋ 1', '只选连续的数', '以最后一个数结尾的最长递增子序列有多长？',
       '从 4 到 2 是下降，不能两个都选。', '跳过 5，就能从 1 到 3。', '保持原有顺序，允许跳过中间的数。']
};
const width = 800, height = 350;
const fonts = { en:'Arial', ko:'Apple SD Gothic Neo', ja:'Hiragino Sans', zh:'PingFang SC' };
const ink = '#142946', teal = '#006c61', red = '#b03624', violet = '#4940bb';
const clamp = x => Math.max(0,Math.min(x,1));
function scene(lang, ms) {
  const words = captions[lang];
  const rect = (x,y,w,h,r,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const text = (x,y,size,s,c=ink) => `<text x="${x}" y="${y}" font-weight="700" font-size="${size}" fill="${c}">${s}</text>`;
  const line = (d,c,t=1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${t} 2"/>`;
  function card(i) {
    const start = i ? 3650 : 850;
    const phase = ms-start, active = phase>=0, bad = phase>=300;
    const trace = clamp((phase-1280)/480);
    const solved = trace===1;
    const digits = i ? [1,5,3] : [4,2,6];
    const guess = i ? 1 : 3;
    let out = rect(0,0,373,226,18,'#ffffff');
    out += text(186,34,22,words[i],active ? violet : ink);
    // First show the proposed rule. Then draw the valid subsequence across the gap.
    if (active && !i && !trace) {
      out += line('M99 115H151 M221 115H273',bad ? red : violet,clamp(phase/300));
      if (bad) out += line('M117 107L133 123 M117 123L133 107',red);
    }
    if (trace>0) out += line('M79 89 Q186 14 293 89',teal,trace);
    if (solved) out += line('M278 89L293 89L289 74',teal);
    digits.forEach((v,k)=>{
      const x = 66+120*k;
      const picked = trace>0 ? k!==1 : active && (!i || k===2);
      const color = trace>0 ? teal : bad ? red : violet;
      out += `<circle cx="${x}" cy="115" r="31" fill="${picked ? color : '#edf0fa'}"/>`;
      out += text(x,128,38,v,picked ? '#fff' : trace>0 ? '#78859d' : ink);
    });
    if(bad) {
      out += rect(91,166,63,45,12,'#ffebe5') + text(122,199,30,guess,red);
      out += line('M106 201L138 175',red);
      if(solved) out += line('M172 188H200L190 178 M200 188L190 198',ink)
        + rect(218,166,75,45,12,'#cff6e8') + text(244,199,30,2,teal) + line('M263 188L269 194L280 181',teal);
    } else out += text(186,200,30,'?',violet);
    return `<g transform="translate(${18+i*391} 56)">${out}</g>`;
  }
  const note = ms<1150 ? 'Lean 4   /   maxIncSequencesTo' : ms<3650 ? words[3] : ms<6150 ? words[4] : words[5];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" lang="${lang}" text-anchor="middle" font-family="Arial, ${fonts[lang]}, sans-serif">
    ${rect(0,0,width,height,23,'#e9ecfd')}${text(400,37,25,words[2])}
    ${card(0)}${card(1)}
    ${rect(18,293,764,45,13,ms>=6150 ? teal : ink)}${text(400,324,23,note,'#fff')}
    </svg>`;
}

async function record() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const canvas = await page.evaluateHandle(([w,h])=>{
      const c=document.createElement('canvas');
      c.width=w; c.height=h;
      return c.getContext('2d',{willReadFrequently:true});
    },[width,height]);
    for(const lang of Object.keys(captions)) {
      const frames=[];
      for(let ms=0;ms<8000;ms+=50) {
        const svg=scene(lang,ms);
        if(frames.at(-1)?.svg===svg) frames.at(-1).delay+=50;
        else frames.push({svg,delay:50});
      }
      const name=path.join(__dirname,lang);
      fs.writeFileSync(name+'.svg',frames.at(-1).svg+'\n');
      // Rasterize the same vector scene for GitHub's animated and reduced-motion views.
      for(const frame of frames) {
        const data=await page.evaluate(async ({ctx,svg})=>{
          const img=new Image();
          img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
          await img.decode();
          ctx.fillStyle='#ffffff';
          ctx.fillRect(0,0,img.width,img.height);
          ctx.drawImage(img,0,0);
          const bytes=ctx.getImageData(0,0,img.width,img.height).data;
          let raw='';
          for(let i=0;i<bytes.length;i+=16384) raw+=String.fromCharCode(...bytes.subarray(i,i+16384));
          return btoa(raw);
        },{ctx:canvas,svg:frame.svg});
        frame.pixels=new Uint8Array(Buffer.from(data,'base64'));
      }
      const palette=quantize(new Uint8Array(Buffer.concat([frames[0].pixels,frames[Math.floor(frames.length/2)].pixels,frames.at(-1).pixels])),191);
      const gif=GIFEncoder();
      let prev;
      for(const {pixels,delay} of frames) {
        const next=applyPalette(pixels,palette);
        const diff=prev ? next.map((v,i)=>prev[i]===v ? palette.length : v) : next;
        gif.writeFrame(diff,width,height,{delay,repeat:0,dispose:1,transparent:!!prev,
          transparentIndex:palette.length,palette:prev ? undefined : [...palette,[0,0,0]]});
        prev=next;
      }
      gif.finish();
      fs.writeFileSync(name+'.gif',gif.bytes());
      console.log(lang,frames.length,gif.bytes().length);
    }
  } finally { await browser.close(); }
}
record().catch(e=>{console.error(e);process.exitCode=1;});

'use strict';
// A self-contained README illustration. All labels remain legible with motion disabled.
const fs = require('node:fs');
const path = require('node:path');
const copy = require('./kaprekar-copy');

function picture(t) {
  const tiles = [...'8532'].map((n,i) => `<g transform="translate(${655+i*90} 86)">
    <rect width="76" height="84" rx="12" fill="${i===0||i===3?'#7ee9cc':'#ffad70'}"/>
    <text x="38" y="60" font-size="54" fill="#112f36">${n}</text></g>`).join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="312" viewBox="0 0 1100 312" role="img" aria-labelledby="desc">
  <title id="desc">${t.alt}</title>
  <rect width="1100" height="312" rx="22" fill="#112f36"/>
  <g font-family="system-ui,sans-serif" font-size="26" font-weight="600" fill="#a6e8d9">
    <text x="44" y="53">${t.input}</text>
    <text x="828" y="53" text-anchor="middle">${t.output}</text>
  </g>
  <g font-family="ui-monospace,monospace" font-weight="500" fill="#f8faf6">
    <text x="44" y="124" font-size="24"><tspan fill="#a9bdff">theorem</tspan> kaprekar_ten_6174 :</text>
    <text x="44" y="172" font-size="29">kaprekar 10 6174 = 6174</text>
    <text x="44" y="220" font-size="29">:= <tspan fill="#ffcd99">by decide</tspan></text>
    <path d="M478 156h82m-19-19 19 19-19 19" fill="none" stroke="#7ee9cc" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g text-anchor="middle" font-weight="600">
      ${tiles}
      <text x="724" y="213" fill="#7ee9cc" font-size="30">8 − 2 = 6</text>
      <text x="932" y="213" fill="#ffad70" font-size="30">5 − 3 = 2</text>
      <text x="828" y="268" font-size="34">8532 − 2358 = <tspan fill="#7ee9cc">6174</tspan></text>
    </g>
  </g>
</svg>\n`;
}
for (const [lang,t] of Object.entries(copy)) {
  const file = path.join(__dirname,'..','kaprekar-'+lang+'.svg');
  if (process.argv.includes('--check')) {
    if (picture(t)!==fs.readFileSync(file,'utf8')) throw new Error('Outdated '+file);
  } else fs.writeFileSync(file,picture(t));
}

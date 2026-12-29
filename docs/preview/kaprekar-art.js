'use strict';
// Keep the code in Markdown so it remains readable and selectable on small screens.
const fs = require('node:fs');
const path = require('node:path');
const copy = require('./kaprekar-copy');

function picture(t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="580" height="230" viewBox="0 0 580 230" role="img" aria-labelledby="desc">
  <title id="desc">${t.alt}</title>
  <rect width="580" height="230" rx="20" fill="#112f36"/>
  <g text-anchor="middle" font-family="ui-monospace,monospace" font-weight="600" fill="#f8faf6">
    <text x="290" y="51" font-size="34">6174 = 999 × <tspan fill="#7ee9cc">x</tspan> + 90 × <tspan fill="#ffad70">y</tspan></text>
    <g font-family="system-ui,sans-serif" font-size="24">
      <text x="155" y="101" fill="#7ee9cc">${t.outer}  x = 6</text>
      <text x="425" y="101" fill="#ffad70">${t.inner}  y = 2</text>
    </g>
    <path d="M42 127h496" stroke="#426067" stroke-width="2"/>
    <text x="290" y="173" font-size="39"><tspan fill="#7ee9cc" font-family="system-ui,sans-serif">${t.total}</tspan> → 6174</text>
    <text x="290" y="211" font-size="21" font-family="system-ui,sans-serif" fill="#bad6d5">${t.check} · 0000–9999</text>
  </g>
</svg>\n`;
}
for (const [lang,t] of Object.entries(copy)) {
  const file = path.join(__dirname,'..','kaprekar-384-'+lang+'.svg');
  if (process.argv.includes('--check')) {
    if (picture(t)!==fs.readFileSync(file,'utf8')) throw new Error('Outdated '+file);
  } else fs.writeFileSync(file,picture(t));
}

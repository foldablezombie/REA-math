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
    <text x="290" y="51" font-size="35"><tspan fill="#7ee9cc">7</tspan><tspan fill="#ffad70">64</tspan><tspan fill="#7ee9cc">1</tspan> − <tspan fill="#7ee9cc">1</tspan><tspan fill="#ffad70">46</tspan><tspan fill="#7ee9cc">7</tspan> = 6174</text>
    <g font-family="system-ui,sans-serif" font-size="23">
      <text x="155" y="96" fill="#7ee9cc">${t.outer}</text>
      <text x="425" y="96" fill="#ffad70">${t.inner}</text>
    </g>
    <text x="155" y="135" font-size="30" fill="#7ee9cc">7 − 1 = 6</text>
    <text x="425" y="135" font-size="30" fill="#ffad70">6 − 4 = 2</text>
    <path d="M42 157h496" stroke="#426067" stroke-width="2"/>
    <text x="290" y="203" font-size="32">999 × <tspan fill="#7ee9cc">6</tspan> + 90 × <tspan fill="#ffad70">2</tspan> = 6174</text>
  </g>
</svg>\n`;
}
for (const [lang,t] of Object.entries(copy)) {
  const file = path.join(__dirname,'..','kaprekar-'+lang+'.svg');
  if (process.argv.includes('--check')) {
    if (picture(t)!==fs.readFileSync(file,'utf8')) throw new Error('Outdated '+file);
  } else fs.writeFileSync(file,picture(t));
}

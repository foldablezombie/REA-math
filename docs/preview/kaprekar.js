'use strict';
const copy = require('./kaprekar-copy');
const lean = 'https://github.com/galyavin/kaprekar-cycles-lean/blob/da1c63f6fe2a221f102261a7407690255cbe143a/Solution.lean#L54-L58';
const study = 'https://github.com/foldablezombie/REA-math/blob/main/docs/preview/6174-comparison.md';

function feature(k,root) {
  const t = copy[k];
  const lang = k === 'en' ? '' : ' (EN)';
  const paper = root+'kaprekar/paper.html';
  return `<section id="kaprekar" aria-labelledby="k-title">
<div class="k-story">
<h1 id="k-title">${t.slogan[0]}<br><span>${t.slogan[1]}</span></h1>
<div class="k-method">
<p>${t.summary} <strong>${t.focus}</strong></p>
<ol>${t.workflow.map(([name,action])=>`<li><b>${name}</b><span>${action}</span></li>`).join('')}</ol>
<a href="${root}kaprekar/report.html#discovery-path" hreflang="en">${t.record}${lang} ↗</a>
</div>
<div class="k-contrast" id="why-this-step">
<h2>${t.question}</h2>
<div class="k-equation"><span>111<b>x</b> + 10y = 68<b>6</b></span> <small>${t.digits}</small></div>
<dl>
<dt>${t.direct}</dt><dd>${t.step}</dd>
<dt>${t.approach}</dt><dd>${t.insight}</dd>
</dl>
<details><summary>${t.study}</summary><p>${t.studyNote}</p>
<p><b>${t.linkStep}</b> ${t.bridge}</p>
<a href="${study}" hreflang="en">${t.readStudy}${lang} ↗</a> · <a href="#tao">${t.taoLink} ↓</a></details>
</div>
<div class="links"><a class="primary" href="guide/#setup">${t.start} →</a>
<a hreflang="en" href="${paper}">${t.article}${lang} ↗</a></div>
</div>
<div class="k-panel">
<div class="k-source">
<a class="tag" href="${lean}">${t.input} ↗</a> · <a href="${root}kaprekar/LICENSE.txt">MIT</a>
<pre>kaprekar 10 6174 = 6174 := <span>by decide</span></pre>
<p>${t.lead}</p><div class="k-check">7641 − 1467 = <b>6174</b></div>
</div>
<h2>${t.headline}</h2>
<div class="k-player" hidden>
<canvas id="k-film" width="1440" height="640" aria-hidden="true"></canvas>
<div class="k-controls"><progress id="k-progress" max="7800" value="0" aria-hidden="true"></progress>
<button type="button" id="k-play" aria-controls="k-film"></button></div>
</div>
<div class="k-still">
<div class="k-digits" aria-hidden="true"><b>7</b><b>6</b><b>4</b><b>1</b></div>
<div class="k-gaps">
<div>${t.outer}<strong>7 − 1 = 6</strong></div>
<div>${t.inner}<strong>6 − 4 = 2</strong></div>
</div>
<div class="k-identity">999 × <b>6</b> + 90 × <b>2</b> = 6174</div>
</div>
<p>${t.rule}</p>
<p class="k-count">${t.check} · 0000–9999　<a href="${root}kaprekar/inputs.txt">${t.list} ↗</a></p>
<details><summary>${t.why}</summary><p>${t.output}</p>
<blockquote cite="${paper}">“${t.quote}”</blockquote>
<p>${t.method} ${t.reason}</p><p>${t.count} ${t.scope}</p><p>12 × 24 + 8 × 12 = 384</p>
<a href="${paper}#unit-entry" hreflang="en">${t.evidence}${lang} ↗</a><br>
<a href="${root}kaprekar/report.html#discovery-path" hreflang="en">${t.trace}${lang} ↗</a></details>
<a href="${root}kaprekar/report.html" hreflang="en">${t.report}${lang} ↗</a>
</div>
<div id="k-try" data-changed="${t.changed}" data-yes="${t.yes}" data-no="${t.no}" data-same="${t.same}" data-error="${t.error}">
<div class="k-compare">
<h2>${t.apply}</h2><p>${t.extra}</p>
<div id="k-presets" role="group" aria-label="${t.examples}" hidden>
${['6174','8532','9753','0062','8531'].map(n=>`<button type="button" aria-pressed="${n==='8532'}">${n}</button>`).join('')}
</div>
</div>
<div class="k-output">
<div id="k-result" aria-live="polite" aria-atomic="true">
<div class="k-values"><span id="k-outer">8 − 2 = 6</span><span id="k-inner">5 − 3 = 2</span></div>
<div class="k-sum"><span id="k-sub">8532 − 2358</span> = <b id="k-value">6174</b></div>
</div>
<form id="k-form" hidden>
<label for="k-seed">${t.label}</label><input id="k-seed" inputmode="numeric" value="8532" autocomplete="off" spellcheck="false" aria-describedby="k-feedback">
<button type="submit">${t.run}</button>
</form>
<div id="k-feedback" role="status"></div>
</div></div></section>`;
}
module.exports = { feature, copy };

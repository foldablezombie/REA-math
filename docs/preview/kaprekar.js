'use strict';
const copy = require('./kaprekar-copy');
const lean = 'https://github.com/galyavin/kaprekar-cycles-lean/blob/da1c63f6fe2a221f102261a7407690255cbe143a/Solution.lean#L54-L58';

function feature(k,root) {
  const t = copy[k];
  const lang = k === 'en' ? '' : ' (EN)';
  return `<section id="kaprekar" aria-labelledby="k-title">
<div class="k-story">
<h1 id="k-title">${t.slogan[0]}<br><span>${t.slogan[1]}</span></h1>
<p>${t.summary}</p>
<div class="k-source"><a href="${lean}">${t.input} · Solution.lean ↗</a> · <a href="${root}kaprekar/LICENSE.txt">MIT</a>
<pre><span>theorem</span> kaprekar_ten_6174 :
  kaprekar 10 6174 = 6174 := <span>by decide</span></pre></div>
<p class="k-lead">${t.lead}</p>
<div class="links"><a class="primary" hreflang="en" href="${root}kaprekar/paper.html">${t.article}${lang} →</a>
<a hreflang="en" href="${root}kaprekar/report.html">${t.report}${lang} ↗</a></div>
</div>
<div class="k-panel" data-yes="${t.yes}" data-no="${t.no}" data-same="${t.same}" data-error="${t.error}">
<div class="tag">${t.output}</div>
<h2>${t.question}</h2><p>${t.rule}</p>
<div id="k-result" aria-live="polite" aria-atomic="true">
<div class="k-digits" aria-hidden="true"><b>8</b><b>5</b><b>3</b><b>2</b></div>
<div class="k-gaps">
<div>${t.outer}<strong id="k-outer">8 − 2 = 6</strong></div>
<div>${t.inner}<strong id="k-inner">5 − 3 = 2</strong></div>
</div>
<div class="k-sum"><span id="k-sub">8532 − 2358</span> = <b id="k-value">6174</b></div>
</div>
<form id="k-form" hidden>
<label for="k-seed">${t.label}</label><input id="k-seed" inputmode="numeric" value="8532" autocomplete="off" spellcheck="false" aria-describedby="k-feedback">
<button type="submit">${t.run}</button>
</form>
<div id="k-feedback" role="status"></div>
<details><summary>${t.why}</summary><p>${t.reason}</p><p>${t.scope}</p></details>
</div></section>`;
}
module.exports = { feature, copy };

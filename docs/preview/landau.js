'use strict';
const copy=require('./landau-copy');
const slug='riemann-hypothesis/demo/';
const lean='https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/';
const fractions={5:'5/8',6:'3/4',7:'7/8'};
const powers={5:'−3v/8',6:'−v/4',7:'−v/8'};

function line(sign,n){
  // Map 0 ≤ v ≤ 8 and −1 ≤ E ≤ 1 to the plot. The tests below use the exact exponents.
  return Array.from({length:113},(_,i)=>{
    const y=sign*Math.exp((n/8-1)*i/14);
    return (i?'L':'M')+(41+4*i)+' '+(119-100*y).toFixed(2);
  }).join('');
}

function state(t,sign,n){
  const a=fractions[n],minus=sign<0?'−':'';
  const expression=minus+'e<sup>'+powers[n]+'</sup>';
  const why=n===5?t.left:n===6?t.equal:sign<0?t.failSign:t.failBound;
  // β = 6/8. A positive error meets the ceiling iff a ≤ β.
  // The only nonzero residue is sign, at a. The sign test excludes the boundary.
  const checks=[sign<0||n<=6,sign>0||n<=6,n>6].map((pass,i)=>
    `<div class="test">${t.checks[i]}<b class="${pass===(i!==2)?'ok':'warn'}">${pass?t.yes:t.no}</b></div>`).join('');
  return `<div class="result ${sign<0?'negative':'positive'} a${n}">
<div class="plot">
<div class="legend"><span>E(v) = ${expression}</span><span>${t.bound} e<sup>−v/4</sup></span></div>
<svg viewBox="0 0 516 246" role="img"><title>E(v) = ${minus}exp(${powers[n]}). ${why}</title>
<path d="M41 19H489M41 219H489M41 119H489M41 19V219" class="axis" fill="none"/>
<text x="23" y="25">1</text><text x="23" y="124">0</text><text x="21" y="224">−1</text>
<text x="41" y="240">0</text><text x="153" y="240">2</text><text x="265" y="240">4</text><text x="377" y="240">6</text><text x="489" y="240">8</text><text x="504" y="111">v</text>
<path d="${line(sign,n)}" class="error" fill="none" stroke-width="4"/>
<path d="${line(1,6)}" class="ceiling" fill="none" stroke-dasharray="7 5" stroke-width="3"/></svg>
</div>
<div class="panel"><small>${t.transform} &nbsp; · &nbsp; β = 3/4</small>
<div class="phi">Φ(s) = ${minus}1 / (s − ${a})</div>${checks}<p>${why}</p></div>
</div>`;
}

function render(k,root){
  const t=copy[k],poles=[5,6,7];
  return `<div class="landau">
<div class="controls">
<div role="group" aria-label="${t.sign}"><small>${t.sign}</small>
<label><input name="sign" type="radio" value="1"><span>+ ${t.pos}</span></label>
<label><input name="sign" type="radio" value="-1" checked><span>− ${t.neg}</span></label></div>
<div role="group" aria-label="${t.pole}"><small>${t.pole}</small>
${poles.map(n=>`<label><input name="a" type="radio" value="${n}"${n===7?' checked':''}><span>${fractions[n]}</span></label>`).join('')}
</div></div>
<div aria-live="polite" aria-atomic="true">${[-1,1].flatMap(s=>poles.map(n=>state(t,s,n))).join('\n')}</div>
<div class="tip"><b>${t.tip}</b> &nbsp; ${t.tryIt}</div>
</div>
<section class="explain">
<div><div class="tag">01 · ${t.model}</div><h2>${t.why}</h2><p>${t.integral}</p><p>${t.example}</p></div>
<div><div class="tag">02 · ${t.trace}</div><h2>${t.zeros}</h2><p>${t.call}</p><p>${t.twist}</p>
<div class="links"><a href="${lean}New/Endgame/OneSidedCriterion.lean#L28-L36">${t.caller} ↗</a>
<a href="${lean}Lib/Analytic/Landau/PolarLandau.lean#L88-L93">IsPolar.landau ↗</a></div></div></section>
<div class="links"><a class="primary" href="${root}riemann-hypothesis/paper.html#unit-criterion" hreflang="en">${t.read} →</a>
<a href="https://math.mit.edu/~drew/shortgrh/">${t.verify} ↗</a>
<a href="https://github.com/foldablezombie/REA-math/blob/v0.2.3/output/rh-0.2.3-auto/open.json">${t.open} ↗</a></div>`;
}
module.exports={copy,slug,render};

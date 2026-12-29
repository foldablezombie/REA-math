'use strict';
const {stable:version}=require('../../rea-math/scripts/release');
const entries=[
  ['Blocks.lean#L42-L44','IsBlock','47-L55','10','§8 · pp. 10–11'],
  ['Lemma2Setup.lean#L427-L430','exists_S','51-L57','9','§7 · pp. 9–10'],
  ['Lemma2Reach.lean#L86-L96','reach_of_qual','113-L125','12','8.4 · p. 12']
];
const fs=require('node:fs'),path=require('node:path');
const cases=require('./cases'),labels=require('./labels'),copy=require('./copy');
const base='https://foldablezombie.github.io/REA-math/';
const github='https://github.com/foldablezombie/REA-math';
const code=github+'/blob/main/';
const repo=code+'output/v8/';
const names={en:'English',ko:'한국어',ja:'日本語',zh:'简体中文'};
const languages=Object.keys(names);
const locale={en:'en_US',ko:'ko_KR',ja:'ja_JP',zh:'zh_CN'};
const tag=k=>k==='zh'?'zh-Hans':k;
const dir=k=>k==='en'?'':k+'/';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const json=x=>JSON.stringify(x).replaceAll('<','\\u003c');
const rh=require('./rh');
const landau=require('./landau');
const kaprekar=require('./kaprekar');
const gallery=fs.readFileSync(path.join(__dirname,'gallery.html'),'utf8');
const studio='node rea-math/scripts/studio.js';
const check='python3 benchmarks/recovery/check.py';

function reading(t,i,excerpts,interactive){
  const [src,decl,lines,page,section]=entries[i];
  const [question,literal,draft,tao,verdict]=t.views[i];
  const links=[repo+'isp/src/Minimal/'+src,null,repo+'isp/reading.md#L'+lines,'https://arxiv.org/pdf/2612.21477v2#page='+page];
  const cards=[decl,literal,draft,tao].map((text,n)=>{
    const label=[src.split('#')[0],'','8.0 · 한국어',section][n];
    const body=n?`<p>${escape(text)}</p>`:`<code>${decl}</code><small>${escape(excerpts[i])}</small>`;
    const link=links[n]?`<a href="${links[n]}">${label} ↗</a>`:'';
    return `<article><b>${t.heads[n+1]}</b>${body}${link}</article>`;
  }).join('\n');
  const h=interactive?'h3':'h2';
  return `<${h}>${escape(question)}</${h}><div class="cards readings"${interactive?' id="readings"':''}>${cards}</div>
<p class="verdict">${escape(verdict)}</p>`;
}

function benchmark(t,result,detail){
  const scores=['v8','tao','edited'].map((key,i)=>{
    const score=result.archivedReading[key];
    return `<a href="${repo}test-${key}.json">${t.scores[i]} ↗<b>${score.supported} / ${score.total}</b></a>`;
  }).join('');
  const table=[t.columns,...result.books.map(b=>[b.target,b.paths+'/'+b.pivots,b.anchorsFound+'/'+b.anchorsTotal,b.issues])].map((row,i)=>{
    const cell=i?'td':'th';
    return '<tr>'+row.map(x=>`<${cell}>${escape(x)}</${cell}>`).join('')+'</tr>';
  }).join('');
  return `<div class="tag">REA-math Bench / 01</div><h2>${detail?t.chart:t.what}</h2>
<p>${t.history}</p><div id="scores" class="cards">${scores}</div>
<p>${t.current}</p><div id="records"><table>${table}</table></div>
${detail?`<h2>${t.replay}</h2><p>Node.js ≥ 22 · Python ≥ 3.9 · <a href="${github}">GitHub</a></p><pre>${check}</pre>`:''}
<div class="links">${detail?'':`<a class="primary" href="benchmarks/">${t.bench} →</a>`}
<a href="${github}/tree/main/benchmarks/recovery">${t.protocol} ↗</a>
<a href="${code}benchmarks/recovery/results.json">${t.data} ↗</a></div>`;
}

function demo(t,k,root,result,excerpts){
  const readings=entries.map((_,i)=>reading(t,i,excerpts,true));
  const slots={
    firstReading:readings[0],
    templates:readings.map((s,i)=>`<template id="reading-${i}">${s}</template>`).join(''),
    tabs:t.tabs.map((s,i)=>`<button aria-pressed="${i===0}">${s}</button>`).join(''),
    ispLink:`<div class="links"><a href="invariant-subspace-problem/">${t.cross} →</a></div>`,
    rules:`<script type="application/json" id="rules">${json({modes:t.modes,reasons:t.reasons})}</script>`,
    outcome:`${t.count} &nbsp; <b>40 → 12 → 0</b>`,
    bench:benchmark(t,result,false)
  };
  return rh.feature(k,root)+gallery.replace(/\{\{(\w+)\}\}/g,(_,key)=>slots[key])
    .replace(/data-t="(\w+)">([^<]*)/g,(_,key,fallback)=>`data-t="${key}">${escape(t[key]??fallback)}`)
    .replace(/id="(field|compare|about|limit|growth|archive)"([^>]*)>/g,(match,key)=>match+escape(t[key]))
    .replace(/data-page="([^"]+)" href="[^"]+"/g,(_,file)=>`data-page="${file}" href="${root}${file}?lang=${k}"`)
    .replace('id="reason">','id="reason">'+escape(t.reasons[0]))
    .replace(/<button id="(off|low|on)">/g,(match,id)=>match+t.modes[['off','low','on'].indexOf(id)]);
}

function guide(t,k,root){
  const sample=code+'output/i18n-test/palette-fixed/';
  return `<article class="guide">${rh.guide(k,root)}
<h2>${t.method}</h2><p>${t.explanation}</p>
<h2>${t.example}</h2><p>${t.inspect}</p>
<div class="links"><a href="../#colour">${t.modes[0]} → ${t.modes[1]} → ${t.modes[2]}</a>
<a href="${root}palette/paper.html?lang=${k}">${t.paper||'Read article'}</a></div>
<h2>${t.local}</h2><p>${t.privacy}</p>
<h2 id="setup">${t.setup}</h2><p>${t.run}</p><pre>${studio}</pre>
<div class="links"><a href="${github}/releases">GitHub Releases ↗</a>
<a href="${code}rea-math/references/providers.md">Codex · Claude Code · Gemini CLI ↗</a></div>
<h2>${t.check}</h2><p>${t.limits}</p>
<div class="links"><a href="${sample}PROOF.md">PROOF.md ↗</a>
<a href="${sample}src/Example.lean#L7-L31">Example.lean ↗</a>
<a href="${sample}open.json">open.json ↗</a><a href="../benchmarks/">${t.bench} →</a></div></article>`;
}

function head(k,slug,title,description,root){
  const url=base+dir(k)+slug;
  const isDemo=slug===landau.slug;
  const image=base+(isDemo?'landau.png':'social.png');
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'SoftwareSourceCode','@id':base+'#software',name:'REA-math',version,url:base,codeRepository:github,license:base+'license.txt',
      programmingLanguage:['JavaScript','Lean 4','Python'],description:copy[k].summary},
    {'@type':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:tag(k),about:{'@id':base+'#software'},image}
  ]};
  return `<!doctype html>
<html lang="${tag(k)}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${url}">
${languages.map(l=>`<link rel="alternate" hreflang="${tag(l)}" href="${base+dir(l)+slug}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${base+slug}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="REA-math">
<meta property="og:locale" content="${locale[k]}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="${isDemo?escape(title):escape(kaprekar.copy[k].alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">${json(schema)}</script>
<link rel="icon" href="${root}mark.svg">
<link rel="stylesheet" href="${root}style.css?v=${version}">
${isDemo?`<link rel="stylesheet" href="${root}landau.css">
`:''}${slug?'':`<link rel="stylesheet" href="${root}kaprekar.css">
<script src="${root}kaprekar-motion.js" defer></script>
<script src="${root}kaprekar-demo.js" defer></script>
<script src="${root}colour.js" defer></script>`}
<script src="${root}gallery.js" defer></script>
</head>`;
}

function publish(write,result,excerpts){
  const notices={en:'Third-party notices',ko:'외부 자료 고지',ja:'第三者の著作物に関する表示',zh:'第三方声明'};
  const urls=[];
  for(const k of languages){
    const t={...labels[k],...cases[k],...copy[k],title:cases[k].title};
    const study=landau.copy[k];
    const pages=[
      ['',copy[k].title,t.heading,t.summary],
      [landau.slug,study.title,study.heading,study.intro],
      ['guide/',t.guideTitle,t.guideTitle,t.intro],
      ['invariant-subspace-problem/',t.isp+' · Terence Tao',t.isp,t.about],
      ['benchmarks/',t.bench+' · Lean 4',t.bench,t.status]
    ];
    for(const [slug,title,heading,summary] of pages){
      const route=dir(k)+slug;
      const root='../'.repeat(route.split('/').length-1);
      const isDemo=slug===landau.slug;
      const home=isDemo?'../../':slug?'../':'./';
      const body=isDemo?landau.render(k,root):!slug?demo(t,k,root,result,excerpts):slug==='guide/'?guide(t,k,root):
        slug==='benchmarks/'?rh.feature(k,root)+`<section class="wide">${benchmark(t,result,true)}<p class="context">${t.limits}</p><a href="../invariant-subspace-problem/">${t.cross} →</a></section>`:
        entries.map((_,i)=>`<section class="wide" id="q${[2,3,5][i]}">${reading(t,i,excerpts,false)}</section>`).join('')+`<div class="links"><a href="../benchmarks/">${t.bench} →</a></div>`;
      const nav=[['',t.home],['guide/',t.guide],['benchmarks/',t.bench],['invariant-subspace-problem/',t.isp]]
        .filter(([s])=>s!==slug).map(([s,name])=>`<a href="${home+s}">${name}</a>`).join('');
      const html=`${head(k,slug,title+' | REA-math',summary,root)}
<body><header><nav>
<a class="brand" href="${home}"><img width="32" height="32" src="${root}mark.svg" alt="">REA-math <small>${version}</small></a>
<a href="${slug==='guide/'?home:home+'guide/'}">${slug==='guide/'?t.home:t.guide}</a>
<a data-page="studio.html" href="${root}studio.html?lang=${k}">${t.workspace}</a>
<a href="${github}">GitHub ↗</a>
<select id="lang" aria-label="${t.language}">${languages.map(l=>`<option value="${l}" lang="${tag(l)}"${k===l?' selected':''}>${names[l]}</option>`).join('')}</select>
</nav></header>
<main>${!slug?kaprekar.feature(k,root):`<div class="hero">${isDemo?`<div class="tag">${study.tag}</div>`:''}<h1>${escape(heading)}</h1><p>${escape(summary)}</p></div>`}
${body}
<footer>${isDemo?`<b>${study.scope}</b><p>${study.note}</p><a href="${root}${rh.prefix}report.html" hreflang="en">${rh.copy[k].report} →</a>`:`<b>${t.scope}</b><p>${t.note}</p><a href="${github}/blob/v0.2.3/output/i18n-test/verification.json">${t.record} ↗</a>`}
<div class="links">${nav}</div>
<div class="links">${languages.map(l=>`<a lang="${tag(l)}" data-lang="${l}" href="${root+dir(l)+slug||'./'}">${names[l]}</a>`).join('')}
<a rel="license" href="${root}license.txt">MIT</a>
<a href="${code}THIRD-PARTY-NOTICES.md">${notices[k]} ↗</a>
<a href="${root}llms.txt">llms.txt</a></div></footer>
</main></body></html>\n`;
      if(/undefined|\{\{/.test(html))throw Error('Missing translation in '+route);
      write(route+'index.html',html);
      urls.push(base+route);
    }
  }
  for(const proof of ['kaprekar','palette','chain'])for(const file of ['paper','report'])urls.push(base+proof+'/'+file+'.html');
  for(const file of ['report','paper','comparison'])urls.push(base+rh.prefix+file+'.html');
  write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url=>`  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>\n`);
  const t=copy.en;
  const links=languages.map(k=>`- [${names[k]}](${base+dir(k)}): ${copy[k].title}`).join('\n');
  const index=`# REA-math

> ${t.summary}

${t.explanation}

## Start here

- [Kaprekar’s constant 6174](${base}#kaprekar) — How REA-math works backwards from 6174 to recover the two digit gaps.
- [Automatic explanation](${base}kaprekar/paper.html) and [Lean evidence](${base}kaprekar/report.html) for PalomarKaprekar.kaprekar_ten_6174.

- [Guide and FAQ](${base}guide/): Local Studio, supported providers and verification scope.
- [Source and installation](${github}): Codex, Claude Code and Gemini CLI.
- [MIT License](${base}license.txt) for REA-math software and documentation. See [third-party notices](${code}THIRD-PARTY-NOTICES.md) for external materials.
- [Releases](${github}/releases): Studio, agent plugins and skills.
- [Proof index format](${code}docs/proof-index.md): How to follow evidence back to Lean.

## REA-math ${version}

On fresh runs the system compares predictions from the statement with the Lean proof. New reports are in English. Translations require an explicit language selection. The 0.2.3 Riemann hypothesis case study has three open review items. The scores measure model readings of explanations. No independent kernel check was run.

- [Interactive Riemann hypothesis demo](${base}${landau.slug}) — Change a pole and a sign to test the one-sided Landau criterion.
- [Riemann hypothesis report](${base}${rh.prefix}report.html)
- [English article](${base}${rh.prefix}paper.html)
- [Three editions and six reading tasks](${base}${rh.prefix}comparison.html)
- [Version ${version}](${rh.release})

## Examples and evidence

- [Triangle colouring](${base}palette/paper.html): Why comparing parity leaves 12 of 220 triangles monochromatic.
- [Triangle evidence](${base}palette/report.html): Compare strategies and open review items.
- [Order theory](${base}chain/paper.html): Why the intermediate inequality must end at c.
- [Invariant subspaces](${base}invariant-subspace-problem/): Compare the archived REA 8 draft with Terence Tao’s exposition.
- [Benchmarks](${base}benchmarks/): Archived judgments on one proof, replay instructions and limitations.
- [Results JSON](${code}benchmarks/recovery/results.json): Stored counts and review status.

## Languages

${links}
`;
  write('llms.txt',index);
  write('llms-full.txt',index+`
## ${t.guideTitle}

${t.intro}

${t.local}

${t.privacy}

${t.setup}

${t.run}

    ${studio}

${t.check}

${t.limits}

## Riemann hypothesis demo

${landau.copy.en.intro}

${landau.copy.en.integral}

${landau.copy.en.example}

${landau.copy.en.note}

## Why 6174 is a fixed point

Sort four decimal digits as a ≥ b ≥ c ≥ d, preserving leading zeros. One step gives 999(a − d) + 90(b − c). It gives 6174 exactly when a − d = 6 and b − c = 2. Both 7641 − 1467 and 8532 − 2358 give 6174. The Lean theorem checks K(6174) = 6174. A separate enumeration of 0000–9999 confirms [384 matching inputs](${base}kaprekar/inputs.txt), including 27 with a leading zero. Convergence from other inputs is a separate question.

## Triangle colouring

${t.inspect}

## ${t.isp}

${cases.en.about}

${cases.en.views.map(([question,literal,draft,tao,verdict])=>[`### ${question}`,literal,'REA draft — '+draft,'Tao — '+tao,verdict].join('\n\n')).join('\n\n')}

## Benchmarks

${cases.en.history} ${cases.en.current}

    ${check}
`);
}
module.exports=publish;

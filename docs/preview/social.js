// Regenerate with the same Chromium installation used by record.js.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const {modes,enumerate}=require('./colour');
(async()=>{
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:1280,height:640}});
    const logo=fs.readFileSync(path.join(__dirname,'../../rea-math/app/mark.svg'),'utf8');
    const columns=modes.map((m,i)=>{
      const rows=enumerate(m);
      return '<div><b>'+rows.filter(r=>r.bad).length+'</b><div class="grid">'+rows.map(r=>r.bad?'<i class="hit"></i>':'<i></i>').join('')+'</div><small>'+['No test','Low bit','By block'][i]+'</small></div>';
    }).join('');
    await page.setContent(`<style>
      body{background:#102f35;margin:0;color:#faf9ee;font:600 31px system-ui}
      header{display:flex;gap:15px;align-items:center;letter-spacing:-1px}svg{width:50px}
      h1{font:normal 78px/1.04 Georgia;letter-spacing:-3px;margin:50px 0 26px}
      main{display:flex;align-items:center;height:100vh;justify-content:space-between;padding:0 80px}
      p{color:#b2d7cf;margin:0;font-size:25px;font-weight:400;line-height:1.45}
      aside{display:flex;gap:34px;text-align:center}
      .grid{display:grid;grid-template-columns:repeat(11,10px);gap:4px;margin:19px 0}
      i{background:#40666a;border-radius:100%;aspect-ratio:1}
      .hit{background:#ffad70}
      b{font:normal 66px Georgia;color:#ffad70}
      aside>div:last-child b{color:#7ee9cc}
      small{font-size:21px;color:#d3eee8}
    </style><main><div><header>${logo}REA-math</header><h1>How does a<br>Lean 4 proof<br>work?</h1><p>Three rules. 220 triangles.<br>See why the last rule works.</p></div>
    <aside>${columns}</aside></main>`);
    await page.screenshot({path:path.join(__dirname,'social.png')});
    const svg=require('./landau').render('en','').match(/<div class="result negative a7">[\s\S]*?(<svg[\s\S]*?<\/svg>)/)[1];
    await page.setContent(`<style>
    body{background:#102f35;color:#faf9ee;font:600 31px system-ui;margin:0}main{display:flex;align-items:center;justify-content:space-between;height:100vh;padding:0 72px}header{display:flex;gap:14px;align-items:center}svg{width:50px}h1{font:normal 70px/1.1 Georgia;letter-spacing:-2px;margin:50px 0 38px}p{font-size:24px;color:#92e3d2;margin:0}aside{width:500px;background:#f7f6ee;border-radius:26px;color:#16434a;padding:30px;font:normal 32px Georgia}svg .axis{stroke:#c3d2ce}svg .error{stroke:#007869}svg .ceiling{stroke:#bc5023}aside svg{width:100%;margin-top:23px}text{font:18px monospace;text-anchor:middle;fill:#16393e}b{color:#007869}span{color:#a34420;float:right}</style>
    <main><div><header>${logo}REA-math</header><h1>What does an<br>upper bound<br>miss?</h1><p>Riemann hypothesis · Lean 4</p></div>
    <aside><b>−e<sup>−v/8</sup></b><span>e<sup>−v/4</sup></span>${svg}</aside></main>`);
    await page.screenshot({path:path.join(__dirname,'landau.png')});
  }finally{await browser.close()}
})();

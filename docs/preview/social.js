// Regenerate with the same Chromium installation used by record.js.
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
(async()=>{
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({viewport:{width:1280,height:640}});
    const logo=fs.readFileSync(path.join(__dirname,'../../rea-math/app/mark.svg'),'utf8');
    const diagram=fs.readFileSync(path.join(__dirname,'../kaprekar-en.svg'),'utf8');
    await page.setContent(`<style>
      body{background:#faf9f4;margin:0;color:#16393e;font:700 34px system-ui}
      header{display:flex;gap:16px;align-items:center;letter-spacing:-1px}header svg{width:52px}
      h1{font:600 52px/1.15 Georgia;letter-spacing:-2.5px;margin:38px 0 60px}
      h1 span{color:#00695f}
      main{padding:48px 76px}
      section{display:flex;align-items:center;gap:46px}
      section svg{display:block;flex:none;width:618px;height:auto}
      p{font:500 30px/1.4 system-ui;color:#36575b;margin:15px 0}
      small{color:#00695f;font-size:23px}
    </style><main><header>${logo}REA-math</header>
    <h1>Lean proves it. <span>REA-math explains why.</span></h1>
    <section><div><small>LEAN 4 → REA-MATH</small>
    <p>Lean checks one subtraction. REA&#8209;math explains why just two digit gaps determine the answer.</p>
    </div>${diagram}</section></main>`);
    await page.screenshot({path:path.join(__dirname,'social.png')});
    const svg=require('./landau').render('en','').match(/<div class="result negative a7">[\s\S]*?(<svg[\s\S]*?<\/svg>)/)[1];
    await page.setContent(`<style>
    body{background:#102f35;color:#faf9ee;font:600 31px system-ui;margin:0}main{display:flex;align-items:center;justify-content:space-between;height:100vh;padding:0 72px}header{display:flex;gap:14px;align-items:center}svg{width:50px}h1{font:normal 70px/1.1 Georgia;letter-spacing:-2px;margin:50px 0 38px}p{font-size:24px;color:#92e3d2;margin:0}aside{width:500px;background:#f7f6ee;border-radius:26px;color:#16434a;padding:30px;font:normal 32px Georgia}svg .axis{stroke:#c3d2ce}svg .error{stroke:#007869}svg .ceiling{stroke:#bc5023}aside svg{width:100%;margin-top:23px}text{font:18px monospace;text-anchor:middle;fill:#16393e}b{color:#007869}span{color:#a34420;float:right}</style>
    <main><div><header>${logo}REA-math</header><h1>What does an<br>upper bound<br>miss?</h1><p>Riemann hypothesis · Lean 4</p></div>
    <aside><b>−e<sup>−v/8</sup></b><span>e<sup>−v/4</sup></span>${svg}</aside></main>`);
    await page.screenshot({path:path.join(__dirname,'landau.png')});
  }finally{await browser.close()}
})();

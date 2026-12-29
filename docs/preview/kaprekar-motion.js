'use strict';
// The site and the README recorder use the same clock and drawing commands.
(() => {
  const duration = 7800;
  const captions = {
    en: ['Work backwards','Outer gap','Inner gap','384 inputs','Separate check','Pause','Play','Replay'],
    ko: ['거꾸로 찾은 규칙','양 끝 차이','가운데 차이','입력 384개','별도 전수 검사','일시정지','재생','다시 보기'],
    ja: ['逆算した規則','両端の差','中央の差','384 通り','別途全件を確認','一時停止','再生','もう一度'],
    zh: ['从结果反推','首尾之差','中间之差','384 组输入','单独枚举验证','暂停','播放','重播']
  };

  // The theorem checks one fixed point. The two gaps come from the explanation.
  // The count in the last shot comes from a separate enumeration at site build time.
  function draw(ctx, time, labels) {
    const mint = '#7ee9cc', peach = '#ffad70', paper = '#faf9f4';
    const ink = '#112f36', muted = '#bad6d5', sans = 'system-ui,sans-serif';
    const mix = (a,b,t) => a+(b-a)*t;
    const step = (from,to) => {
      const u = Math.max(0,Math.min(1,(time-from)/(to-from)));
      return u*u*(3-2*u);
    };
    ctx.setTransform(ctx.canvas.width/720,0,0,ctx.canvas.height/320,0,0);
    ctx.fillStyle = ink;
    ctx.fillRect(0,0,720,320);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    function text(value,x,y,size,color,alpha=1,face='ui-monospace,monospace') {
      if(alpha<=0)return;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.font = '600 '+size+'px '+face;
      ctx.fillText(value,x,y);
    }
    function tile(n,x,y,w,h,color,opacity) {
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x-w/2,y-h/2,w,h,Math.min(w*.2,13));
      ctx.fill();
      text(n,x,y+2,h*.67,ink,opacity);
    }
    const out = 1-step(3440,3680);
    const expand = step(850,1410);
    const equation = step(1310,1510)*out;
    const x = step(2180,2470), y = step(2750,3040);
    const lift = step(3610,4040);

    // Keep the known result anchored on the left while introducing two unknowns.
    text('Lean 4   ·   by decide',360,40,29,muted,1-step(840,1000),sans);
    text('7641 − 1467 = 6174',360,259,48,paper,1-step(850,1130));
    text('REA-math   ·   '+labels[0],360,32,28,muted,step(1030,1240)*out,sans);
    for (const [i,d] of [...'6174'].entries()) {
      const left = mix(360,103,expand);
      tile(d,left+(i-1.5)*mix(109,41,expand),mix(145,106,expand),
           mix(92,37,expand),mix(104,60,expand),paper,out);
    }
    // Dividing by 9 yields 686 = 111x + 10y. The units digit forces x.
    const row = (yy,first,second,opacity) => {
      text('=',221,yy,42,muted,opacity);
      text(first,309,yy,42,paper,opacity);
      text('×',379,yy,38,paper,opacity);
      text('+',497,yy,42,muted,opacity);
      text(second,562,yy,42,paper,opacity);
      text('×',614,yy,38,paper,opacity);
      for (const [n,letter,value,color,phase] of [[435,'x','6',mint,x],[670,'y','2',peach,y]]) {
        text(letter,n,yy-phase*17,46,color,opacity*(1-phase));
        text(value,n,yy+17*(1-phase),48,color,opacity*phase);
      }
    };
    row(108,'999','90',equation);
    const divide = step(1450,1780)*out;
    text('÷9',42,183,27,muted,divide);
    text('68',125,184,42,paper,divide);
    text('6',166,184,42,mint,divide);
    row(184,'111','10',divide);
    function gaps(label,left,letter,value,phase,color) {
      const yy = mix(271,40,lift);
      const alpha = step(1150,1490);
      text(label,left-44,yy,30,color,alpha,sans);
      text(letter,left+83,yy+1,40,color,alpha*(1-phase));
      text('= '+value,left+95,yy+1,41,color,phase);
    }
    gaps(labels[1],180,'x','6',x,mint);
    gaps(labels[2],540,'y','2',y,peach);

    // All three examples are already sorted. Every permutation has the same gaps.
    for (let i=0;i<3;i++) {
      const delay = i*145;
      const u = step(3960+delay,4270+delay);
      if (!u) continue;
      const center = 129+231*i;
      const top = mix(99,121,u);
      [...['7641','8532','9753'][i]].forEach((n,j) => {
        tile(n,center+(j-1.5)*48,top,43,61,j===0||j===3?mint:peach,u);
      });
      const branch = step(4300+delay,4710+delay);
      ctx.strokeStyle = '#85afa9';
      ctx.lineWidth = 3;
      ctx.globalAlpha = branch;
      ctx.beginPath();
      ctx.moveTo(center,161);
      ctx.lineTo(center,181);
      ctx.lineTo(mix(center,360,branch),181);
      ctx.stroke();
    }
    const count = step(4550,5000);
    text(labels[3],220,236+12*(1-count),53,mint,count,sans);
    text('→',420,237,53,muted,count,sans);
    text('6174',568,240,66,paper,count);
    text(labels[4]+'   ·   0000–9999',360,298,26,muted,count,sans);
    ctx.globalAlpha = 1;
  }


  if (typeof module !== 'undefined') {
    module.exports = {draw, duration, captions};
    return;
  }
  const canvas = document.getElementById('k-film');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx || !ctx.roundRect) return;
  const labels = captions[document.documentElement.lang.split('-')[0]] || captions.en;
  const control = document.getElementById('k-play');
  const progress = document.getElementById('k-progress');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0, last = 0, frame = 0, visible = false;
  let playing = !motion.matches;

  function paint() {
    draw(ctx,elapsed,labels);
    progress.value = elapsed;
  }
  function tick(now) {
    if (last) elapsed = Math.min(duration,elapsed+now-last);
    last = now;
    paint();
    if (elapsed < duration) frame = requestAnimationFrame(tick);
    else {
      playing = false;
      update();
    }
  }
  function update() {
    cancelAnimationFrame(frame);
    last = 0;
    control.textContent = playing ? 'Ⅱ  '+labels[5] : elapsed===duration ? '↻  '+labels[7] : '▶  '+labels[6];
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function still() {
    playing = false;
    elapsed = duration;
    paint();
    update();
  }
  control.addEventListener('click',() => {
    if (elapsed===duration) elapsed = 0;
    playing = !playing;
    update();
  });
  if (motion.matches) still();
  else paint();
  motion.addEventListener('change',e => { if (e.matches) still(); });
  document.addEventListener('visibilitychange',update);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .7;
    update();
  },{threshold:.7}).observe(canvas);
  canvas.parentElement.hidden = false;
  update();
})();

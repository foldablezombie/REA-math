'use strict';
// The site and the README recorder use the same clock and drawing commands.
(() => {
  const duration = 7800;
  const captions = {
    en: ['Descending − ascending', 'Two digit gaps', 'Pause', 'Play', 'Replay'],
    ko: ['내림차순 − 오름차순', '두 쌍의 숫자 차이', '일시정지', '재생', '다시 보기'],
    ja: ['降順 − 昇順', '二組の数字の差', '一時停止', '再生', 'もう一度'],
    zh: ['降序 − 升序', '两对数字的差', '暂停', '播放', '重播']
  };

  // Positions use a 720 × 320 grid. Each tile keeps its identity while it moves.
  function draw(ctx, time, labels) {
    const mint = '#7ee9cc', peach = '#ffad70', paper = '#faf9f4';
    const ink = '#112f36', muted = '#bad6d5';
    const mix = (a,b,t) => a+(b-a)*t;
    const step = (from,to) => {
      const u = Math.max(0,Math.min(1,(time-from)/(to-from)));
      return u*u*(3-2*u);
    };
    const sort = step(1060,1630), pair = step(2740,3300);
    const sorting = step(950,1150)*(1-step(1560,1730));
    const pairing = step(2630,2810)*(1-step(3220,3450));
    const split = step(3250,3630), weight = step(3930,4370);
    const combine = step(4960,5840), answer = step(5780,6240);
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
    function line(x,y,w,h,opacity) {
      ctx.globalAlpha = opacity;
      ctx.fillStyle = '#57757b';
      ctx.fillRect(x,y,w,h);
    }
    const title = (s,opacity) => text(s,360,29,27,muted,opacity,'system-ui,sans-serif');
    title('Lean 4   ·   by decide',1-step(900,1090));
    title('Lean 4   ·   '+labels[0],step(1090,1310)*(1-step(2550,2750)));
    title('REA-math   ·   '+labels[1],step(2750,3020));
    line(36,59,648,2,.55);
    line(359,86,2,125,split*.62);

    const initial = [418,186,534,302];
    const grouped = [54,414,528,168];
    const digits = ['7','6','4','1'];
    digits.forEach((digit,i) => {
      const before = mix(initial[i],186+116*i,sort);
      const x = mix(before,grouped[i],pair);
      // Opposing arcs keep crossing digits from covering each other.
      const y = 153 + (i%2 ? 47 : -47)*sorting
        + [0,-29,-29,62][i]*pairing - 40*pair;
      const crossing = sorting+pairing;
      const size = 88-20*pair-21*crossing;
      ctx.globalAlpha = 1;
      ctx.fillStyle = i===0||i===3 ? mint : peach;
      ctx.beginPath();
      ctx.roundRect(x-size/2,y-size/2,size,size,13);
      ctx.fill();
      text(digit,x,y+3,58-12*pair-10*crossing,ink);
    });
    const open = 1-step(910,1090);
    text('kaprekar 10 6174 = 6174',360,261,42,paper,open);
    const subtraction = step(1450,1770)*(1-step(2520,2800));
    text('7641 − 1467 = 6174',360,261,49,paper,subtraction);
    for (const x of [111,471]) {
      text('−',x,115,39,paper,split);
      text('=',x+114,115,36,muted,split);
    }
    text('6',285,117,56,mint,split);
    text('2',645,117,56,peach,split);
    text('1000 − 1 =',135,193,31,muted,weight);
    text('100 − 10 =',495,193,31,muted,weight);
    text('999',285,194,37,mint,weight);
    text('90',645,194,37,peach,weight);

    line(36,230,648,2,.55*weight);
    if (combine>0) {
      // Carry the place weights and the gaps into their two products.
      const products = step(5530,5880);
      const fly = (value,x,end,color) => {
        text(value,mix(x,end,combine),mix(194,278,combine),mix(36,43,combine),color,step(4960,5260));
      };
      fly('999',285,78,mint);
      fly('90',645,341,peach);
      text('6',204,264+14*products,43,mint,products);
      text('2',451,264+14*products,43,peach,products);
      for (const x of [154,403]) text('×',x,277,38,paper,products);
      text('+',266,277,39,muted,products);
      text('=',511,277,40,muted,answer);
      text('6174',620,278+10*(1-answer),48,paper,answer);
    }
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
    control.textContent = playing ? 'Ⅱ  '+labels[2] : elapsed===duration ? '↻  '+labels[4] : '▶  '+labels[3];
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

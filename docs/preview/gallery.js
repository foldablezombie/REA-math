'use strict';
const el=id=>document.getElementById(id);
const english=Object.fromEntries([...document.querySelectorAll('[data-t]')].map(node=>[node.dataset.t,node.textContent]));
const labels={
 en:{...english,language:'Language',titlePage:'Proof gallery',before:'On vertices 0, 1 and 4 every edge has colour 1. Each orange dot marks a single-colour triangle.',after:'Vertices 0 and 1 have different low bits. Only one matches vertex 4, so edge 1–4 changes to colour 0.'},
 ko:{workspace:'작업 공간',language:'언어',titlePage:'증명 갤러리',first:'01 / 조합론',title:'왜 비트 하나를 비교할까?',lead:'꼭짓점 12개를 서로 잇는 모든 변을 세 가지 색으로 칠합니다. 세 변의 색이 같은 삼각형이 생길까요?',why:'Lean은 유한한 목록이 비었는지 검사합니다. 비트 비교를 켜고 꼭짓점 1과 4를 잇는 변이 어떻게 바뀌는지 살펴보세요.',report:'보고서 열기 →',paper:'해설 논문',count:'단색 삼각형',before:'꼭짓점 0, 1, 4를 잇는 세 변의 색은 모두 1입니다. 주황색 점 하나가 단색 삼각형 한 개를 나타냅니다.',after:'0과 1의 최하위 비트가 달라서 한쪽만 꼭짓점 4의 비교 비트와 일치합니다. 변 1–4의 색이 0으로 바뀝니다.',second:'02 / 순서론',chain:'어떤 부등식이 빠졌을까?',middle:'마지막에 c ≤ d를 쓰려면 첫 부등식의 오른쪽 끝이 c여야 합니다. 보조정리가 a ≤ b와 b ≤ c에서 필요한 전제 a ≤ c를 만듭니다.',scope:'검증 범위',note:'저장된 분석 결과입니다. 그림은 브라우저에서 삼각형 220개를 다시 계산합니다. 두 분석 모두 Lean 커널을 새로 실행하지 않았으며 검토할 항목이 남아 있습니다.',record:'검증 기록 ↗'},
 ja:{workspace:'作業画面',language:'言語',titlePage:'証明ギャラリー',first:'01 / 組合せ論',title:'なぜ 1 ビットを比べるのか',lead:'12 個の頂点を結ぶすべての辺を 3 色で塗ります。3 辺が同じ色の三角形はできるでしょうか。',why:'Lean は有限リストが空かどうかを判定します。ビット比較を有効にして、頂点 1 と 4 を結ぶ辺に注目してください。',report:'報告書を開く →',paper:'解説論文',count:'単色三角形',before:'頂点 0、1、4 を結ぶ 3 辺はすべて色 1 です。オレンジの点はそれぞれ単色三角形を表します。',after:'0 と 1 の下位ビットは異なり、片方だけが頂点 4 の比較ビットと一致します。辺 1–4 は色 0 に変わります。',second:'02 / 順序論',chain:'足りない不等式は何か',middle:'最後に c ≤ d を使うには、最初の不等式の右辺が c である必要があります。補題は a ≤ b と b ≤ c から必要な前提 a ≤ c を導きます。',scope:'検証範囲',note:'保存済みの分析です。図ではブラウザが 220 個の三角形を再計算します。どちらも Lean カーネルによる再検証は行っておらず、未確認の項目が残っています。',record:'検証記録 ↗'},
 zh:{workspace:'工作区',language:'语言',titlePage:'证明示例',first:'01 / 组合数学',title:'为什么要比较一个比特？',lead:'用三种颜色给 12 个顶点之间的所有边着色。会出现三条边同色的三角形吗？',why:'Lean 判定一个有限列表是否为空。打开比特比较，观察连接顶点 1 和 4 的边如何变化。',report:'打开报告 →',paper:'解说论文',count:'单色三角形',before:'顶点 0、1、4 之间的三条边都是颜色 1。每个橙色圆点代表一个单色三角形。',after:'0 和 1 的最低位不同，只有一个与顶点 4 的比较位一致。边 1–4 变成颜色 0。',second:'02 / 序理论',chain:'缺少哪个不等式？',middle:'若最后要使用 c ≤ d，第一个不等式的右端必须是 c。引理从 a ≤ b 和 b ≤ c 推出所需的前提 a ≤ c。',scope:'验证范围',note:'这里展示的是已保存的分析。浏览器会重新计算图中的 220 个三角形。两项分析均未重新运行 Lean 内核，仍有待审查的项目。',record:'验证记录 ↗'}
};
// Direct transcription of SmallPalette.edge for u < v.
const block=u=>Math.floor(u/4);
const bit=(u,j)=>j===(block(u)+1)%3?u%2:Math.floor(u/2)%2;
function edge(u,v,on){
  const i=block(u),j=block(v);
  if(i===j)return (i+(u%2===v%2?2:1))%3;
  return !on||bit(u,j)===bit(v,i)?j:i;
}
let enabled=false,lang='en';
function draw(on){
  enabled=on;
  const dots=[];
  for(let u=0;u<12;u++)for(let v=u+1;v<12;v++)for(let w=v+1;w<12;w++){
    const dot=document.createElement('i'),c=edge(u,v,on);
    if(edge(u,w,on)===c&&edge(v,w,on)===c)dot.className='bad';
    dot.title=[u,v,w].join(', ');
    dots.push(dot);
  }
  el('grid').replaceChildren(...dots);
  el('count').textContent=dots.filter(x=>x.className).length;
  el('value').textContent=edge(1,4,on);
  el('reason').textContent=labels[lang][on?'after':'before'];
  el('triangle').textContent=el('reason').textContent;
  el('off').setAttribute('aria-pressed',String(!on));
  el('on').setAttribute('aria-pressed',String(on));
  document.querySelector('figure').classList.toggle('enabled',on);
}
function language(tag){
  const k=(tag||'en').toLowerCase().split(/[-_]/)[0];
  lang=Object.hasOwn(labels,k)?k:'en';
  document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
  document.title=labels[lang].titlePage+' · REA-math';
  el('lang').value=lang;
  el('lang').setAttribute('aria-label',labels[lang].language);
  document.querySelectorAll('[data-t]').forEach(x=>x.textContent=labels[lang][x.dataset.t]);
  document.querySelectorAll('[data-page]').forEach(x=>x.href=x.dataset.page+'?lang='+lang);
  draw(enabled);
}
el('on').onclick=()=>draw(true);
el('off').onclick=()=>draw(false);
el('lang').onchange=()=>{
  language(el('lang').value);
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  try{history.replaceState(null,'',url)}catch{}
};
language(new URL(location.href).searchParams.get('lang'));

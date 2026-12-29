'use strict';
const el=id=>document.getElementById(id);
const english=Object.fromEntries([...document.querySelectorAll('[data-t]')].map(node=>[node.dataset.t,node.textContent]));
const labels={
 en:{...english,language:'Language',titlePage:'Proof gallery'},
 ko:{workspace:'작업 공간',language:'언어',titlePage:'증명 갤러리',first:'01 / 조합론',lead:'꼭짓점 12개를 서로 잇는 모든 변을 세 가지 색으로 칠합니다. 세 변의 색이 같은 삼각형이 생길까요?',report:'보고서 열기 →',paper:'해설 논문',count:'단색 삼각형',second:'03 / 순서론',chain:'어떤 부등식이 빠졌을까?',middle:'마지막에 c ≤ d를 쓰려면 첫 부등식의 오른쪽 끝이 c여야 합니다. 보조정리가 a ≤ b와 b ≤ c에서 필요한 전제 a ≤ c를 만듭니다.',scope:'검증 범위',note:'저장된 분석 결과입니다. 그림은 브라우저에서 삼각형 220개를 다시 계산합니다. 두 분석 모두 Lean 커널을 새로 실행하지 않았으며 검토할 항목이 남아 있습니다.',record:'검증 기록 ↗'},
 ja:{workspace:'作業画面',language:'言語',titlePage:'証明ギャラリー',first:'01 / 組合せ論',lead:'12 個の頂点を結ぶすべての辺を 3 色で塗ります。3 辺が同じ色の三角形はできるでしょうか。',report:'報告書を開く →',paper:'解説論文',count:'単色三角形',second:'03 / 順序論',chain:'足りない不等式は何か',middle:'最後に c ≤ d を使うには、最初の不等式の右辺が c である必要があります。補題は a ≤ b と b ≤ c から必要な前提 a ≤ c を導きます。',scope:'検証範囲',note:'保存済みの分析です。図ではブラウザが 220 個の三角形を再計算します。どちらも Lean カーネルによる再検証は行っておらず、未確認の項目が残っています。',record:'検証記録 ↗'},
 zh:{workspace:'工作区',language:'语言',titlePage:'证明示例',first:'01 / 组合数学',lead:'用三种颜色给 12 个顶点之间的所有边着色。会出现三条边同色的三角形吗？',report:'打开报告 →',paper:'解说论文',count:'单色三角形',second:'03 / 序理论',chain:'缺少哪个不等式？',middle:'若最后要使用 c ≤ d，第一个不等式的右端必须是 c。引理从 a ≤ b 和 b ≤ c 推出所需的前提 a ≤ c。',scope:'验证范围',note:'这里展示的是已保存的分析。浏览器会重新计算图中的 220 个三角形。两项分析均未重新运行 Lean 内核，仍有待审查的项目。',record:'验证记录 ↗'}
};
let lang='en',mode='off',view=0;
const repo='https://github.com/foldablezombie/REA-math/blob/main/output/v8/';
const entries=[
  ['Blocks.lean#L42-L44','IsBlock','47-L55','10','§8 · pp. 10–11'],
  ['Lemma2Setup.lean#L427-L430','exists_S','51-L57','9','§7 · pp. 9–10'],
  ['Lemma2Reach.lean#L86-L96','reach_of_qual','113-L125','12','8.4 · p. 12']
];
function element(tag,text){
  const x=document.createElement(tag);
  x.textContent=text;
  return x;
}
function draw(next){
  mode=next;
  const t=Cases[lang], key=Colour.modes.indexOf(mode);
  const rows=Colour.enumerate(mode);
  const example=mode==='off'?rows.find(x=>x.bad):rows.find(x=>x.vertices.join()==='0,2,8');
  el('grid').replaceChildren(...rows.map(row=>{
    const dot=document.createElement('i');
    dot.title=row.vertices.join(', ');
    dot.classList.toggle('bad',row.bad);
    return dot;
  }));
  el('count').textContent=rows.filter(row=>row.bad).length;
  el('mid').textContent=example.vertices[1];
  el('end').textContent=example.vertices[2];
  [...document.querySelectorAll('.values text')].forEach((x,i)=>x.textContent=example.colours[i]);
  el('triangle').textContent=el('reason').textContent=t.reasons[key];
  document.querySelector('figure').classList.toggle('enabled',mode==='on');
  Colour.modes.forEach((id,i)=>{
    el(id).textContent=t.modes[i];
    el(id).setAttribute('aria-pressed',id===mode);
    el(id).onclick=()=>draw(id);
  });
}
function compare(next){
  view=next;
  const t=Cases[lang],line=t.views[view];
  document.querySelectorAll('.switch button').forEach((x,i)=>{
    x.textContent=t.tabs[i];
    x.setAttribute('aria-pressed',i===view);
    x.onclick=()=>compare(i);
  });
  const [src,decl,lines,page,section]=entries[view];
  const links=[repo+'isp/src/Minimal/'+src,null,repo+'isp/reading.md#L'+lines,'https://arxiv.org/pdf/2612.21477v2#page='+page];
  el('question').textContent=line[0];
  el('verdict').textContent=line[4];
  el('readings').replaceChildren(...[decl,line[1],line[2],line[3]].map((text,i)=>{
    const card=document.createElement('article');
    card.append(element('b',t.heads[i+1]),element(i?'p':'code',text));
    if(i===0)card.append(element('small',Excerpts[view]));
    if(links[i]){
      const a=element('a',([src.split('#')[0],'','8.0 · 한국어',section])[i]+' ↗');
      a.href=links[i];
      card.append(a);
    }
    return card;
  }));
}
function render(){
  const t=Cases[lang];
  for(const id of ['field','compare','about','limit','growth','archive','protocol','data','what','history','current'])el(id).textContent=t[id];
  draw(mode);
  compare(view);
  el('scores').replaceChildren(...['v8','tao','edited'].map((key,i)=>{
    const score=Results.archivedReading[key],card=element('a',t.scores[i]+' ↗');
    card.href=repo+'test-'+key+'.json';
    card.append(element('b',score.supported+' / '+score.total));
    return card;
  }));
  const table=document.createElement('table');
  for(const [i,items] of [t.columns,...Results.books.map(b=>[b.target,b.paths+'/'+b.pivots,b.anchorsFound+'/'+b.anchorsTotal,b.issues])].entries()){
    const row=table.insertRow();
    row.append(...items.map(x=>element(i?'td':'th',x)));
  }
  el('records').replaceChildren(table);
}

function language(tag){
  const k=(tag||'en').toLowerCase().split(/[-_]/)[0];
  lang=Object.hasOwn(labels,k)?k:'en';
  document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
  document.title=labels[lang].titlePage+' · REA-math';
  el('lang').value=lang;
  el('lang').setAttribute('aria-label',labels[lang].language);
  document.querySelectorAll('[data-t]').forEach(x=>x.textContent=Cases[lang][x.dataset.t]??labels[lang][x.dataset.t]);
  document.querySelectorAll('[data-page]').forEach(x=>x.href=x.dataset.page+'?lang='+lang);
  render();
}


el('lang').onchange=()=>{
  language(el('lang').value);
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  try{history.replaceState(null,'',url)}catch{}
};
language(new URL(location.href).searchParams.get('lang'));

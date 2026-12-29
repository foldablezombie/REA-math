'use strict';
const landau=require('./landau');
const {books,topics}=require('../../output/rh-0.2.3-comparison/comparison.json');
const release='https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3';
const prefix='riemann-hypothesis/';
const copy={
  en:{
    title:'The Riemann hypothesis',label:'Interactive case study',
    intro:'How does a bound on a weighted sum over primes rule out zeros? Change the sign and move the pole, then trace the argument back to Lean.',
    report:'Open report',paper:'Read paper',compare:'Compare three editions',
    chart:'Six reading tasks',auto:'Automatic',edited:'Edited',
    limit:'Model scores for the explanations. Three review items remain open in 0.2.3. No independent Lean kernel check was run.',
    guide:'Version 0.2.3 plans the exposition around the mathematical choices, checks sources, reasoning and motivation separately and can revise difficult sections twice. New reports are in English. Request a translation with an explicit language flag.'
  },
  ko:{
    title:'리만가설',label:'인터랙티브 사례 연구',
    intro:'소수에 가중치를 준 합의 상계로 어떻게 영점의 존재를 배제할까요? 부호와 극점의 위치를 바꿔 보고, 그 조건이 Lean 증명에서 어디에 쓰이는지 확인하세요.',
    report:'영문 보고서',paper:'영문 해설',compare:'세 판 비교',
    chart:'독해 과제 6개',auto:'자동판',edited:'편집판',
    limit:'모델이 해설을 평가한 점수입니다. 0.2.3에는 검토 항목 3건이 남았습니다. Lean 커널로 증명을 별도 검증하지 않았습니다.',
    guide:'0.2.3은 수학적 선택의 이유에 따라 설명 순서를 정합니다. 출처와 추론, 발상의 동기를 각각 검토하고 필요한 단원을 최대 두 번 다시 씁니다. 기본 결과물은 영어판 하나이며, 언어를 지정할 때만 번역합니다.'
  },
  ja:{
    title:'リーマン予想',label:'体験型の解説',
    intro:'素数の重み付き和の上界から、なぜ零点の存在を排除できるのでしょうか。符号と極の位置を変えて、Lean 証明のどこで条件を使うか調べてみましょう。',
    report:'英語レポート',paper:'英語解説',compare:'3 版を比較',
    chart:'読解課題 6 問',auto:'自動版',edited:'編集版',
    limit:'モデルによる解説の評価です。0.2.3 では 3 件が未解決です。Lean カーネルでの独立検証は行っていません。',
    guide:'0.2.3 は数学的な選択の理由に沿って説明を構成します。出典、推論、動機を個別に検討し、該当箇所を最大 2 回書き直します。既定では英語版のみを生成し、言語を指定したときだけ翻訳します。'
  },
  zh:{
    title:'黎曼猜想',label:'交互式案例',
    intro:'为什么素数加权和的上界能排除零点的存在？改变符号和极点的位置，看看 Lean 证明在哪里用到了这些条件。',
    report:'英文报告',paper:'英文解说',compare:'三版对比',
    chart:'六项阅读任务',auto:'自动版',edited:'编辑版',
    limit:'分数来自模型对讲解的评估。0.2.3 仍有三项待审阅，未用 Lean 内核独立验证证明。',
    guide:'0.2.3 根据数学选择的动机安排讲解顺序，分别审阅来源、推理和动机，最多重写相关章节两次。默认只生成英文版，指定语言时才翻译。'
  }
};
function links(t,root,k){
  const path=root+prefix;
  return `<div class="links rh-links"><a class="primary" href="${root}${k==='en'?'':k+'/'}${landau.slug}">${landau.copy[k].link} →</a>
<a href="${path}report.html" hreflang="en">${t.report}</a>
<a href="${path}paper.html" hreflang="en">${t.paper}</a>
<a href="${path}comparison.html" hreflang="en">${t.compare} →</a></div>`;
}
function feature(k,root){
  const t=copy[k],max=topics.length*2;
  const bars=books.map(b=>`<li><span>${b.label.split(' ')[0]} ${b.corrections?t.edited:t.auto}</span><span class="track" aria-hidden="true"><i style="width:${100*b.score/max}%"></i></span><b>${b.score} / ${max}</b></li>`).join('');
  return `<section id="riemann" aria-labelledby="rh-title">
<div><div class="tag"><a href="${release}">v0.2.3 ↗</a>　${t.label}</div>
<h2 id="rh-title">${t.title}</h2><p>${t.intro}</p>${links(t,root,k)}</div>
<div class="rh-chart"><h3>${t.chart}</h3><ul>${bars}</ul><p>${t.limit}</p></div>
</section>`;
}
function guide(k,root){
  const t=copy[k];
  return `<h2><a href="${release}">REA-math 0.2.3 ↗</a></h2><p>${t.guide}</p>
<pre>--lang ko  |  --lang ja  |  --lang zh  |  --lang all</pre>
<h2>${t.title} · ${t.label}</h2><p>${t.intro}</p>${links(t,root,k)}`;
}
module.exports={copy,feature,guide,prefix,release};

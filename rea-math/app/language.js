'use strict';
const labels={
  en:['English','Language','English edition'],
  ko:['한국어','언어','한국어 번역본'],
  ja:['日本語','言語','日本語訳'],
  zh:['简体中文','语言','简体中文译本']
};
const style=`
.edition{display:inline-flex;align-items:center;gap:.55rem;margin-left:auto;font:500 .85rem/1.35 system-ui,sans-serif;color:#daeee9}
.edition select{appearance:auto;color:white;background:#20494f;border:1px solid #80b5aa;border-radius:7px;font:inherit;padding:.52rem .6rem;min-height:38px;max-width:100%;cursor:pointer}
.edition select:focus-visible{outline:3px solid #ffbc84;outline-offset:3px}
html:lang(en),html:lang(zh),html:lang(ja),html:lang(en) main,html:lang(zh) main,html:lang(ja) main{word-break:normal}
@media(max-width:620px){.edition{margin-left:0}nav{row-gap:12px}}
@media print{.edition{display:none}}`;
// Only the fixed, hashed script can run. No HTML or URLs from the query.
function switchLanguage(){
  const view=document.getElementById('edition-view');
  const pages=new Map([...document.querySelectorAll('template[data-lang]')].map(t=>[t.dataset.lang,t]));
  const english=document.createElement('template');
  english.content.append(...[...view.childNodes].map(x=>x.cloneNode(true)));
  english.dataset.title=document.title;
  pages.set('en',english);
  function apply(requested,user){
    const code=String(requested||'en').toLowerCase().split(/[-_]/)[0];
    const lang=pages.has(code)?code:'en';
    const template=pages.get(lang);
    const opened=[...view.querySelectorAll('details')].map(d=>d.open);
    if(view.dataset.current!==lang){
      view.replaceChildren(template.content.cloneNode(true));
      view.dataset.current=lang;
      view.querySelectorAll('details').forEach((d,i)=>{if(i<opened.length)d.open=opened[i]});
    }
    document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
    document.title=template.dataset.title;
    const menu=view.querySelector('select[data-language]');
    menu.value=lang;
    menu.onchange=()=>apply(menu.value,true);
    for(const link of view.querySelectorAll('a[href]')){
      const file=link.getAttribute('href');
      const sibling=/^(report|paper|comparison)\.html(?:\?lang=[a-z]+)?(#.*)?$/.exec(file);
      if(sibling)link.setAttribute('href',sibling[1]+'.html?lang='+lang+(sibling[2]||''));
      if(file==='PROOF.md'&&lang!=='en')link.setAttribute('href','PROOF.'+lang+'.md');
    }
    if(user){
      const url=new URL(location.href);
      url.searchParams.set('lang',lang);
      try{history.replaceState(null,'',url.href)}catch{}
      menu.focus({preventScroll:true});
    }
  }
  function load(){apply(new URL(location.href).searchParams.get('lang'),false)}
  addEventListener('popstate',load);load();
}
function chooser(codes,lang,source='en'){
  const original={ko:'한국어 원문',ja:'日本語原文',zh:'简体中文原文'};
  const translated={ko:'English from Korean',ja:'English from Japanese',zh:'English from Chinese'};
  const label=source!=='en'&&Object.hasOwn(original,source)&&lang===source?original[source]:
    lang==='en'&&Object.hasOwn(translated,source)?translated[source]:labels[lang][2];
  const option=k=>'<option value="'+k+'" lang="'+(k==='zh'?'zh-Hans':k)+'">'+labels[k][0]+'</option>';
  return '<label class="edition"><span>'+label+'</span><select data-language id="language" aria-label="'+labels[lang][1]+'">'+codes.map(option).join('')+'</select></label>';
}
module.exports={switchLanguage,chooser,style,labels};

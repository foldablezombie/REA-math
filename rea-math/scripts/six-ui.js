'use strict';
const all=s=>Array.from(document.querySelectorAll(s));
function depth(n){
  const current=all('section').find(s=>s.getBoundingClientRect().bottom>85);
  const before=current?.getBoundingClientRect().top;
  all('[data-level]').forEach(x=>x.hidden=Number(x.dataset.level)<n);
  all('[data-depth]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.depth)===n)));
  all('.inspect').forEach(x=>x.textContent=n?'원문과 경로 보기':'원문 접기');
  if(current&&before<=100)scrollBy(0,current.getBoundingClientRect().top-before);
}
all('[data-depth]').forEach(x=>x.onclick=()=>depth(Number(x.dataset.depth)));
all('.inspect').forEach(x=>x.onclick=()=>{
  const s=x.closest('section').querySelector('[data-level="0"]');
  s.hidden=!s.hidden;
  x.textContent=s.hidden?'원문과 경로 보기':'원문 접기';
  if(!s.hidden)s.scrollIntoView({block:'start'});
});
depth(1);

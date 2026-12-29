'use strict';
const el=id=>document.getElementById(id);
const lang=el('lang').value;
const current=new URL(location.href);
function switchTo(code){
  const link=document.querySelector('footer a[data-lang="'+code+'"]');
  if(!link)return;
  const target=new URL(link.href);
  current.searchParams.delete('lang');
  target.search=current.search;
  target.hash=current.hash;
  location.replace(target);
}
const legacy=current.searchParams.get('lang');
if(legacy)switchTo(legacy.toLowerCase().split(/[-_]/)[0]);
el('lang').onchange=e=>{if(e.target.value!==lang)switchTo(e.target.value)};
window.addEventListener('pageshow',()=>{el('lang').value=lang});
function draw(next){
  const mode=next;
  const t=JSON.parse(el('rules').textContent), key=Colour.modes.indexOf(mode);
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

if(el('grid')){
  draw('off');
  const tabs=document.querySelectorAll('.switch button');
  tabs.forEach((tab,i)=>tab.onclick=()=>{
    tabs.forEach(other=>other.setAttribute('aria-pressed',other===tab));
    el('comparison').replaceChildren(el('reading-'+i).content.cloneNode(true));
  });
}

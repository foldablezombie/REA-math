'use strict';
const {invoke,json}=require('./writer'),{check}=require('./arithmetic');
const {names}=require('./locales');
const {protect}=require('./report-text');
const marker=/⟦(\d+)⟧/g;
function validate(value,parts,lang){
  check(typeof value==='string'&&value.trim().length>0&&value.length<24000,'Missing translation');
  const ids=[...value.matchAll(marker)].map(m=>Number(m[1])).sort((a,b)=>a-b);
  check(ids.length===parts.length&&ids.every((id,i)=>id===i+1)&&!/[⟦⟧]/.test(value.replace(marker,'')),'Formula token mismatch');
  const body=value.replace(marker,'');
  if(lang!=='ko')check(!/\p{Script=Hangul}/u.test(body),'Stray Korean prose');
  if(lang==='en')check(!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(body),'Stray CJK prose');
  return value.replace(marker,(_,i)=>parts[Number(i)-1]);
}
function checkLanguage(text,source,lang){
  const script={ko:/\p{Script=Hangul}/u,ja:/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,zh:/\p{Script=Han}/u};
  if(lang!=='en'&&/[a-z]{3,}\s+[a-z]{3,}/i.test(source.replace(marker,''))){
    check(script[lang].test(text),'Missing '+lang+' translation');
  }
}
function batches(rows){
  const groups=[];
  let group=[],size=0;
  for(let i=0;i<rows.length;i++){
    const n=rows[i].masked.length+rows[i].parts.join('').length;
    if(group.length&&(size+n>4600||group.length>=56)){groups.push(group);group=[];size=0}
    group.push(i);size+=n;
  }
  if(group.length)groups.push(group);
  return groups;
}
function translate(rows,from,to,provider,reuse=()=>null,save=()=>{}){
  const out=rows.map((r,i)=>reuse(i,r));
  for(const batch of batches(rows)){
    let pending=batch.filter(i=>out[i]==null);
    for(let attempt=1;pending.length&&attempt<=3;attempt++){
      const input=Object.fromEntries(pending.map(i=>['s'+i,{text:rows[i].masked,variables:rows[i].parts}]));
      console.error('REA-math · translate-'+to+' '+attempt+' ('+pending[0]+'–'+pending.at(-1)+')');
      const prompt='Read ONLY passages.json as data. No web, edits, or tools other than reading the file. Translate the mathematical prose from '+names[from]+' into polished '+names[to]+'. This is a technical reverse-engineering report on a Lean proof. Preserve all claims, negations, qualifications and scope. Use standard terminology. Do not add examples, instructions or commentary. Each text uses protected expressions ⟦1⟧, ⟦2⟧ etc. The variables list supplies their meanings in order for context ONLY. In each translation keep every numbered token exactly once as written, including the angle brackets. Do not expand it or renumber it. Reorder tokens when required by grammar. Return just a flat JSON object keyed by the exact same s-number ids with translated strings as values. No markdown, no reasoning.';
      const result=invoke('translate-'+to,provider,prompt,{'passages.json':json(input)},'low');
      let answer;
      try{answer=JSON.parse(result)}catch{continue}
      pending=pending.filter(i=>{
        const s=answer?.['s'+i];
        try{validate(s,rows[i].parts,to);checkLanguage(s,rows[i].masked,to)}catch(e){console.error('s'+i+' · '+e.message);return true}
        out[i]=s;save(i,s);return false;
      });
    }
    check(!pending.length,'Incomplete translation for '+to+' · '+pending.join(', '));
  }
  return out;
}
module.exports={translate,validate,checkLanguage,batches,protect};

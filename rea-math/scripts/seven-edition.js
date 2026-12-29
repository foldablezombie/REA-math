'use strict';
const {check}=require('./arithmetic');
const {esc,inline}=require('./publish');
const {json}=require('./writer');
// Preserve the first reading and assessments verbatim. Apply only bounded,
// uniquely targeted amendments to the publication and the new test inputs.
module.exports=function edition({get,put,required},draft,rows){
  let reading=get('reading.md');
  for(const [i,row] of rows.entries()){
    const a=row.editorial;
    if(!a)continue;
    const section=draft.units[i-1];
    if(a.correction){
      const c=a.correction;
      required(c,'before after');
      check(section&&section.md.split(c.before).length===2&&reading.split(c.before).length===2,'정정할 실험 설명의 위치 확인');
      const obs=section.observations.find(x=>x.html.includes(esc(c.before)));
      check(obs,'정정은 유한 실험의 설명에만 적용할 수 있습니다.');
      obs.html=obs.html.replace(esc(c.before),()=>esc(c.after));
      section.md=section.md.replace(c.before,()=>c.after);
      reading=reading.replace(c.before,()=>c.after);
    }
    if(a.addendum){
      required(a,'addendum');
      check(section&&reading.split(section.md).length===2,'보충할 본문 위치 확인');
      inline(a.addendum);
      const text='\n\n**편집 보충**　'+a.addendum;
      reading=reading.replace(section.md,()=>section.md+text);
      section.md+=text;
      section.u.use+=text;
    }
  }
  const tasks=rows.map(({editorial,...row})=>{
    const exercise={...row.exercise};
    if(editorial?.context)exercise.prompt+='\n\n'+editorial.context;
    if(editorial?.clarification)exercise.answer+='\n\n'+editorial.clarification;
    return {...row,exercise};
  });
  put('edition-reading.md',reading);
  put('edition-questions.json',json(tasks.map(({id,exercise})=>({id,prompt:exercise.prompt}))));
  put('edition-teaching.json',json(tasks));
};

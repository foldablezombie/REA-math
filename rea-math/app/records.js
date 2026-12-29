'use strict';
const brief=require('./brief');
// Use a single record shape for saved, audited and offline views.
function asReport(data,audit,dir,lang='en'){
  const {evidence:e}=data;
  if(e?.version!=='8.0'||typeof e.target!=='string'||!Array.isArray(e.units)||!e.units.length||e.units.length>150)throw Error();
  const fields=['anchor','consumer','quote','before','temptation','failure','repair','after'];
  const trials=[...(data.observations?.trials||[]),...(data.results?.trials||[])];
  const bars=trials.map(x=>({id:x.id,bars:x.results.map(y=>{
    if(!Number.isInteger(y.passed)||!Number.isInteger(x.points)||x.points<1||y.passed<0||y.passed>x.points)throw Error();
    return {label:y.label,count:y.passed,total:x.points};
  })}));
  const issues=[];
  const items=[e.entry,...e.units].map(u=>{
    if(typeof u.id!=='string'||!fields.every(k=>typeof u.pivot[k]==='string'))throw Error();
    const p=u.pivot,source=e.sources?.find(x=>x.name===p.anchor)||u.anchor;
    const essay=data.exposition?.units.find(x=>x.id===u.id);
    if(essay&&essay.anchor!==p.anchor)throw Error();
    for(const reason of u.review?.issues||[])issues.push({id:u.id,reason});
    const path=u.usePath?.length&&u.targetPath?.length?[...u.targetPath,...u.usePath.slice(1)].reverse():[];
    if(!path.every(x=>typeof x==='string'))throw Error();
    const linked=trials.filter(x=>u.id==='entry'?data.observations?.trials?.includes(x):u.trials?.includes(x.id));
    const chart=linked.map(x=>bars[trials.indexOf(x)]);
    const extra=['0.2.2','0.2.3','0.2.4',...require('../versions.json')].includes(e.release)?{statement:data.spine?.find(x=>x.id===u.id)?.statement,
      clauses:data['clause-map']?.filter(x=>x.claimId===u.id),reader:u.review?.reader,edges:u.references}:{};
    return {...p,...extra,id:u.id,heading:u.heading||data.design?.units?.find(x=>x.id===u.id)?.title,essay,chart,route:path,
      file:source?.file,line:u.span?.[0]||source?.start,note:u.review?.referee?.note,verdict:u.review?.referee?.source};
  });
  if(new Set(items.map(x=>x.id)).size!==items.length)throw Error();
  const candidates=data.design?.opening?.choices;
  if(Array.isArray(candidates)&&candidates.length&&candidates.length<=5&&candidates.every(c=>typeof c?.label==='string')){
    items[0].candidates=candidates;items[0].chosen=data.design.opening.selected;
  }
  const pending=data.open||issues.concat(e.trialIssues||[],(e.warnings||[]).map(reason=>({reason})));
  if(!Array.isArray(pending)||pending.some(x=>typeof x?.reason!=='string'))throw Error();
  const ids=items.map(x=>x.id);
  const supplement=data.overview;
  const editorial=!!(e.graph && supplement?.graph===e.graph && supplement.target===e.target && brief.valid(supplement,ids));
  const overview=editorial?supplement:brief.valid(data.exposition?.overview,ids)?data.exposition.overview:null;
  const trialCount=data.observations&&data.results?trials.length:audit?.trials;
  const report={overview,editorial,trials:bars,trialCount,kind:audit?'aiLabel':'savedLabel',dir,target:e.target,items,issues:pending.filter(x=>!['clue','transfer','rebuild'].includes(x.kind)),
    origin:e.origin,state:e.state,audit,title:data.exposition?.title,abstract:data.exposition?.abstract};
  const editions=data.editions;
  if(!editions)return report;
  const {passages,texts,languages}=editions;
  if(!Array.isArray(passages)||!Array.isArray(languages)||languages[0]!=='en'||
    languages.length>4||new Set(languages).size!==languages.length||
    languages.some(k=>!['en','ko','ja','zh'].includes(k)||!Array.isArray(texts[k])||
      texts[k].length!==passages.length||texts[k].some(s=>typeof s!=='string')))throw Error();
  function edition(requested){
    const copy=structuredClone(report);
    const values=texts[languages.includes(requested)?requested:'en'];
    const byText=new Map(passages.map((s,i)=>[s,values[i]]));
    function fields(obj,keys){
      for(const k of keys.split(' '))if(byText.has(obj?.[k]))obj[k]=byText.get(obj[k]);
    }
    fields(copy,'title abstract');
    fields(copy.overview,'result method');
    for(const s of copy.overview?.steps||[])fields(s,'title detail');
    for(const r of copy.items){
      fields(r,'heading before temptation failure repair after derivation demand claim use note');
      fields(r,'statement');fields(r.fork,'partial cost revisit comparison reason');fields(r.reader,'note gap');
      for(const c of r.clauses||[])fields(c,'condition');
      fields(r.essay,'why strategy concept claim derivation before temptation failure repair after');
      for(const c of r.candidates||[])fields(c,'label mechanism comparison obstacle');
    }
    for(const trial of copy.trials)for(const bar of trial.bars)fields(bar,'label');
    for(const issue of copy.issues)fields(issue,'reason');
    copy.languages=languages;
    copy.sourceLanguage=editions.source;
    copy.inLanguage=edition;
    return copy;
  }
  return edition(lang);
}
module.exports=asReport;

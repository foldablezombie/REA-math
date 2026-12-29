'use strict';
// Conservative lexical review flags. No model calls. Neither a positive nor
// a negative match establishes that a translation is mathematically faithful.
const {digest}=require('./lean');
const terms=[
  ['shared',/\b(?:same|common|simultaneously)\b/i,/같|동일|공통|한꺼번|동시|하나의|하나로/,/同|共|一つ|一斉/,/同|共|一[个起]|一致/],
  ['eventual',/\b(?:sufficiently large|eventually|large enough)\b/i,/충분|결국|궁극|이후|커지|크면/,/十分|充分|いずれ|やがて|以降/,/足够|充分|最终|以后|终将/],
  ['disjunction',/\bor\b/i,/또는|혹은|거나|아니면|중 하나|중 적어도|∨/,/または|又は|もしくは|か、|あるいは|いずれか|∨/,/或|还是|之一|∨/],
  ['universal',/\b(?:every|for all|each)\b/i,/각|모든|마다|임의|전부|어느|어떤|전체|∀/,/それぞれ|各|任意|すべて|全て|ごと|いかなる|∀/,/每|各|任意|所有|一切|∀/]
];
function inspect(lang,source,values,paragraphs){
  const pos=['ko','ja','zh'].indexOf(lang)+2,flags=[];
  const passages=source.map((s,i)=>{
    const t=values[i],ids=paragraphs.get(s)||[];
    if(ids.length){
      for(const row of terms)if(row[1].test(s)&&!row[pos].test(t))flags.push({index:i,ids,term:row[0]});
      const relations=text=>Array.from(text.matchAll(/[≤≥≠∤∣=<>]/gu),x=>x[0]).join('');
      if(relations(s)!==relations(t))flags.push({index:i,ids,term:'relation order'});
    }
    return {index:i,ids,from:digest(s),to:digest(t)};
  });
  return {lang,scope:'Heuristic checks on published prose. Inspect flags in context. Not a semantic certificate.',passages,flags};
}
function index(data){
  const map=new Map();
  for(const v of data.model.units){
    const parts=require('./pipeline/review').paragraphs(v);
    parts.forEach((s,i)=>map.set(s,[...map.get(s)||[],v.id+'.'+(i+1)]));
  }
  return map;
}
module.exports={inspect,index};

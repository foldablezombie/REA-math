'use strict';
// Only these prose fields can vary. Lean quotations, file names, IDs,
// inequalities, sample points and the verification record stay canonical.
function visit(data,change){
  const {model,rows,review,open,list,strategy:s,lesson:v,chain,critique}=data;
  function edit(obj,keys){
    for(const k of keys.split(' '))if(typeof obj?.[k]==='string'&&obj[k].trim())obj[k]=change(obj[k]);
  }
  edit(model,'title abstract limits');edit(model.overview,'result method');
  for(const x of model.overview.steps)edit(x,'title detail');
  edit(v,'problem need comparison derivation');
  edit(s,'assumption criterion reason');
  for(const x of s.routes)edit(x,'title construction partial obstruction next');
  if(data.forecast){
    for(const x of s.routes)edit(x,'prediction');
    edit(v.turn,'constraint retained obstacle idea cost');
    if(data.assessment){
      edit(v.turn.validity,'argument refutation gap');
      edit(v.turn.alignment,'reason');
    }
  }
  if(data.variation){
    const {removal,common,searches}=data.variation;
    edit(data.variation,'goal');
    edit(removal,'condition retained effect argument refutation gap');
    if(common){
      edit(common,'bridge');
      for(const step of common.shared)edit(step,'need lean forecast');
      for(const step of [...common.leanOnly,...common.forecastOnly])edit(step,'need reason');
    }
    const conditions=new Set();
    for(const {query} of searches){
      edit(query,'bridge');
      if(query.kind==='grid'){
        const rule=data.all.findLast(t=>t.id===query.trial).results[query.candidate-1];
        for(const n of [...query.keep,...query.drop,query.target])conditions.add(rule.conditions[n-1]);
      }
    }
    for(const condition of conditions)edit(condition,'label');
  }
  edit(v.caseStudy,'attempt step1 step2 salvage breaks oldDefinition newDefinition repair price use');
  edit(v.contrast,'old repair bridge');edit(v.contrast?.witness,'test');
  edit(v.inverse,'unknown scope derivation');edit(v.affine,'skip');
  for(const x of v.inverse.rows||[])edit(x,'why');
  for(const x of chain.path)edit(x,'need failed move use');
  edit(chain,'boundary');edit(v.simplify,'old proposal proof scope obligation');
  for(const x of Object.values(critique))edit(x,'reason next');
  for(let k=0;k<rows.length;k++){
    if(k||data.supplement?.plan)edit(list[k],'title');
    edit(rows[k].pivot,'before temptation failure repair after derivation');
    edit(review[k],'note gap');
    if(data.supplement?.agents){
      const {semantic,challenger}=rows[k].review;
      for(const row of semantic)edit(row,'note gap');
      edit(challenger,'note test gap');
    }
    if(data.supplement){
      const fork=rows[k].pivot.fork;
      edit(fork,fork && 'partial' in fork ? 'partial cost revisit' : 'comparison reason cost');
      edit(data.supplement.reader[k],'note gap');
      if(data.supplement.plan){
        for(const key of ['motivation','holdout'])edit(data.supplement[key][k],'note gap');
      }
      edit(data.supplement.spine[k],'statement use');
    }
  }
  for(const x of data.supplement?.clauses||[])edit(x,'condition');
  for(const x of data.supplement?.notes||[])edit(x,'title body');
  for(const x of open)edit(x,'reason');
  // The same strings also power the Studio detail view.
  for(const x of rows)edit(x.pivot,'demand');
  for(const x of list[0].choices||[])edit(x,'label mechanism comparison obstacle');
  for(const x of data.all)for(const r of x.results)edit(r,'label');
}
function strings(data){
  const set=new Set();
  visit(structuredClone(data),s=>{set.add(s);return s});
  return [...set];
}
function translated(data,source,values){
  const byText=new Map(source.map((key,i)=>[key,values[i]]));
  const copy=structuredClone(data);
  visit(copy,s=>byText.get(s));
  return copy;
}
// Keep symbolic runs, code and declaration names out of the translation.
const englishTokens=new RegExp([
  /\${1,2}[^$\n]+\${1,2}|\x60[^\x60\n]+\x60/,
  /\b[A-Za-z_][\w']*(?:\.[A-Za-z_][\w']*)+/,
  /\b[A-Za-z]*_[A-Za-z0-9_]+|\b[A-Za-z]+[a-z][A-Z]\w*/,
  /(?:\b(?:log|exp|sin|cos|Re|Im|lim|sup|inf|[B-HJ-Zb-z]|[AaI](?=\s*[\p{Sm}^([]))\b|[α-ωΑ-Ωℂℝℕℤℚ])(?:\([^()\n]{1,75}\))?/,
  /[−-]?\d+(?:[./,]\d+)*|[⁰¹²³⁴⁵⁶⁷⁸⁹₀-₉]+/,
  /[\p{Sm}·^%]+/
].map(rx=>rx.source).join('|'),'gu');
function protect(value,lang,tokenizer=2){
  const parts=[];
  // Separate inline formulae from surrounding East Asian prose, including
  // case particles attached directly to the final variable.
  const pattern=lang==='en'
    ? englishTokens
    : /[^\p{Script=Hangul}\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}。、「」；！？：，\n]+/gu;
  const masked=value.replace(pattern,(x,offset)=>{
    // The English possessive in "theorem’s" is prose. A standalone s,
    // including a quoted 's', is still a mathematical variable.
    if(lang==='en'&&tokenizer>=2&&/^[stdm]$/i.test(x)&&
       /[\p{L}\p{N}]['’]$/u.test(value.slice(Math.max(0,offset-3),offset)))return x;
    let piece=x.trim().replace(/^[,.;:?!“”‘’—]+\s*|\s*[,.;:?!“”‘’—]+$/gu,'');
    if(lang==='en'&&tokenizer>=2)piece=piece.replace(/'s$/,'');
    if(!/[\p{L}\p{N}\p{Sm}]/u.test(piece))return x;
    return x.replace(piece,'⟦'+parts.push(piece)+'⟧');
  });
  return {masked,parts};
}
module.exports={strings,translated,protect};

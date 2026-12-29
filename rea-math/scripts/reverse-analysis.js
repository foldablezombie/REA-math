'use strict';
const {json}=require('./writer');
const {windowOf}=require('./discovery-case');
const {check}=require('./arithmetic');
const {requireText}=require('./discovery-stage');
function reconstruct(run,ctx){
  const plan=JSON.parse(ctx.get('design.json'));
  const list=[{...plan.opening,id:'entry'},...plan.units],ids=list.map(x=>x.id);
  const keys=[...new Set([ctx.g.target,...list.flatMap(x=>[x.anchor,x.consumer]),...list.flatMap(x=>x.refs||[])])];
  const excerpts=keys.slice(0,140).map(k=>windowOf(ctx,k,6200));
  const files={'problem.txt':ctx.get('problem.txt'),'plan.json':json(plan),'sources.json':json(excerpts),'results.json':ctx.get('results.json')};
  const model=run.request('reconstruction',
    'Reverse-engineer the Lean proof as a mathematical argument. Provide the conclusion and actual global strategy up front. Decompile each step into its mathematical role, the quantitative obstruction to a simpler alternative, the construction that handles it, and the exact downstream use. Give mathematical derivations in declarative prose. No exercises, advice, questions, hints, learning goals, grades or simulated dialogue. Distinguish the proof from conjectural motivation and finite probes. Do not infer the actual route from mere failure of another. Identify omitted arguments, qualifications and quantifiers. Only trust literal proof excerpts as evidence, never certify a whole proof. Use plain Unicode math. Return {title,abstract,overview:{result,method,steps:[{id,title,detail}]},units:[{id,before,temptation,failure,repair,after,derivation}],limits}. overview must state the exact conclusion in <=320 characters, the method in <=480, 1 to 4 ordered highlights using distinct unit ids, each title <=100 and detail <=300 characters. Include one unit for entry followed by all units in plan order, 70 to 150 words each, shorter for simple proofs. Each unit derivation is a coherent article paragraph with an actual calculation or formal implication and all necessary symbols defined. All non-array leaves are strings.',
    files,v=>{
      requireText(v,'title abstract limits');
      check(require('../app/brief').valid(v.overview,ids),'Invalid summary or step order');
      check(Array.isArray(v.units)&&v.units.length===ids.length,'Missing unit');
      for(const [i,x] of v.units.entries()){
        check(x.id===ids[i],'Expected step '+ids[i]);
        requireText(x,'before temptation failure repair after derivation');
      }
    });
  const review=run.request('source-review',
    'Independently audit the proposed mathematical reconstruction against actual Lean excerpts. Check each implication, hypotheses, signs, estimates, uniformity, alternative and downstream use. Distinguish a valid local citation from an unsupported extrapolation. Do not judge readers or give exercises. Return an array [{id,status,note,gap}] in reconstruction unit order including entry. Use status supported, uncertain, or conflict. Give a specific mathematical justification in note, and put a precise correction or missing premise in gap or null if none. Flag incomplete excerpts explicitly where material. Do not claim a kernel check. Limit 90 words per unit.',
    {'reconstruction.json':json(model),'plan.json':json(plan),'sources.json':json(excerpts)},v=>{
      check(Array.isArray(v)&&v.length===ids.length,'Review all units');
      for(const [i,x] of v.entries()){
        check(x.id===ids[i]&&['supported','uncertain','conflict'].includes(x.status),'Invalid review '+ids[i]);
        requireText(x,'note');
        if(x.gap!==null)requireText(x,'gap');
        if(x.status!=='supported')check(x.gap,'Explain the gap for '+x.id);
      }
    },true);
  const disputed=review.filter(x=>x.status!=='supported');
  if(disputed.length){
    const inspect=list.filter(x=>disputed.some(y=>y.id===x.id));
    const keys=[...new Set(inspect.flatMap(x=>[x.anchor,x.consumer,...(x.refs||[])]))].slice(0,65);
    const wider=keys.map(k=>windowOf(ctx,k,16000));
    const revisions=run.request('reconcile',
      'Recheck disputed claims using enlarged Lean excerpts and the actual finite trial records. State each exact numerical result with scope. Correct the mathematical argument wherever an alternative is overstated. Return an array [{id,status,note,gap,unit}] in the order of disputes. Use supported, uncertain, or conflict for the revised local argument and explain your decision in note. gap is a concrete remaining uncertainty or null if none. unit is a complete corrected replacement {id,before,temptation,failure,repair,after,derivation} with the same id. Be precise about symbols and hypotheses. No advice, exercises or questions. Limit each unit to 180 words. A finite computation can never establish the limiting claim.',
      {'disputes.json':json(disputed),'original.json':json(model.units.filter(x=>disputed.some(y=>y.id===x.id))),
        'sources.json':json(wider),'hypotheses.json':ctx.get('hypotheses.json'),'results.json':ctx.get('results.json'),'observations.json':ctx.get('observations.json')},v=>{
        check(Array.isArray(v)&&v.length===disputed.length,'One revision per dispute');
        for(const [i,r] of v.entries()){
          check(r.id===disputed[i].id&&r.unit.id===r.id&&['supported','uncertain','conflict'].includes(r.status),'Invalid revision');
          requireText(r,'note');requireText(r.unit,'before temptation failure repair after derivation');
          if(r.gap!==null||r.status!=='supported')requireText(r,'gap');
        }
      },true);
    for(const {unit,...r} of revisions){
      const k=ids.indexOf(r.id);model.units[k]=unit;review[k]=r;
    }
  }
  return {model,review,list};
}
module.exports=reconstruct;

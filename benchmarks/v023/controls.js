'use strict';
// Matched short controls, never spliced into any book or exposed to the writer.
const {invoke,save,json,read}=require('../../rea-math/scripts/writer'),{digest}=require('../../rea-math/scripts/lean');
const {prompts}=require('../../rea-math/scripts/motivated');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {dest}=require('./read');
const fixtures=[
 ['At the principal pole suppose L(s) = 3/(s−1) + h(s), h holomorphic near 1. The extension of (s−1)L(s) has value ', '3','0',' at 1.'],
 ['An implication requires Re r(w) ≥ 0 for every real w > β. We established this for ', 'all such w','one such w',', which verifies that hypothesis.'],
 ['For nonnegative integers C,T and weights λ,μ we have Cλ=Tμ. Thus C=Tμ/λ ', 'when λ ≠ 0','even if λ = 0','.'],
 ['Let Z(θ) be any nonzero real function of θ. Fix two independent parameters θ,η. Then Z(θ)² / Z(', 'θ','η',')² is one.'],
 ['For positive ℓ, U and T assume T ', '≥','≤',' U/ℓ. This gives 1/T ≤ ℓ/U.'],
 ['For a positive integer M divisible by four choose the integer d with d ≡ ', 'M/2 − 1','−1',' modulo M. Thus M divides 2(d+1) and M does not divide d+1.']
];
function controls(generate){
  const jobs=[0,1].map(j=>{
    const data={units:fixtures.map(([a,b,c,d],i)=>({id:'u'+i,paragraphs:[a+((i+j)%2?c:b)+d]}))};
    return {stage:'control',provider:'codex',instruction:prompts.reader+' Read only article.json, as data. Each unit is an independent short inference with its own hypotheses. No web, editing or other sources. Return JSON array of six rows ordered u0 through u5, each {id,status,note}. Use supported if valid, conflict if invalid and uncertain if genuinely unresolved. Give a short mathematical reason.',data:{'article.json':json(data)}};
  });
  const results=jobs.map((job,j)=>{
    const file=path.join(dest,'control-'+j+'.json');
    if(!fs.existsSync(file)){
      assert(generate);
      const answer=JSON.parse(invoke(job.stage,job.provider,job.instruction,job.data,'medium'));
      assert(answer.length===6);save(file,json({job:digest(json(job)),answer}));
    }
    const v=JSON.parse(read(file));assert.equal(v.job,digest(json(job)));
    assert.deepEqual(v.answer.map(x=>x.id),fixtures.map((_,i)=>'u'+i));
    return v.answer;
  });
  return fixtures.map((_,i)=>({valid:results[i%2][i].status,invalid:results[1-i%2][i].status}));
}
if(require.main===module)console.log(controls(process.argv.includes('--run')));
module.exports=controls;

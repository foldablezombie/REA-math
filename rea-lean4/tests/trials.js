'use strict';
const assert=require('node:assert/strict');
const strip=require('../scripts/strip'),{compute,checkPlanTrials}=require('../scripts/trials');
const raw=['/-! a /- b -/ c -/','def a := "hi \\" -- /- -/" -- x', 'def b := r##" "--/-"## -- y','def c := \'"\'','def «x--y» := 3/- gap -/+2','-- end'].join('\r\n');
const cleaned=strip(raw);
assert.equal(cleaned.line,3);assert.equal(cleaned.block,2);assert.equal(cleaned.nested,1);
assert.ok(cleaned.text.includes('r##" "--/-"##'));
assert.ok(cleaned.text.includes('«x--y» := 3         +2'));
assert.equal(strip(cleaned.text).text,cleaned.text);
assert.equal(raw.length,cleaned.text.length);
assert.throws(()=>strip('a /- b /- c -/'));
const refs=['Theorem'],g={nodes:[{name:'Theorem'}]};
const h={id:'P',question:'Can we preserve size?',bridge:'Scalar stress test',refs,
 domain:{n:[0,1,2],x:['-1/3',0,1]},metrics:{s:'abs(y)**2'},
 candidates:[{label:'signed',values:{y:'(-1)**n*x'}},{label:'sum',values:{y:'x+x'}},{label:'normalized',values:{y:'x/n'}}],
 tests:[{label:'size',lhs:'s',op:'<=',rhs:'min(1,max(x**2, -x**2))'}]};
function run(o={}){return compute([{...h,...o}],g).trials[0]}
const t=run();
assert.deepEqual(t.results.map(c=>[c.passed,c.failed,c.undefinedPoints]),[[9,0,0],[3,6,0],[6,0,3]]);
assert.deepEqual(t.results[1].conditions[0].witness,{point:{n:'0',x:'-1/3'},lhs:'4/9',op:'<=',rhs:'1/9'});
assert.equal(t.results[2].verdict,'UNDEFINED');
assert.equal(run().trace,t.trace);
assert.equal(run({candidates:[h.candidates[0],{label:'x',values:{y:'x'}}]}).ties.length,1);
assert.throws(()=>run({candidates:[h.candidates[0],{...h.candidates[0],label:'same'}]}));
const {observation}=require('../scripts/observations');
const diagonal={...h,domain:{x:[1,2],y:[2,1]},candidates:[{label:'one',values:{d:'5*x**2/2'}},{label:'two',values:{d:'2*x**2'}}],
metrics:{},tests:[{label:'diagonal',lhs:'d',op:'==',rhs:'2*x**2'}]};
const table=observation({h:diagonal,t:run(diagonal)},s=>s);
assert(table.md.includes('x=1')&&!table.md.includes('y=2'));
assert.throws(()=>run({refs:['fake']}));
assert.throws(()=>run({domain:{n:Array.from({length:1025},(_,i)=>i)}}));
assert.throws(()=>run({domain:{n:[0,1],x:['1/3','2/6']}}));
assert.throws(()=>compute([h,h],g));
assert.throws(()=>run({candidates:[h.candidates[0]]}));
for(const bad of ['x**33','x**(1/3)','x^2','x+z','eval(x)','__import__("os")','1;return x','x.constructor','x[0]','x**(2**32)']){
  assert.throws(()=>run({metrics:{s:bad}}),bad);
}
assert.throws(()=>checkPlanTrials([{refs,trials:[]}],[h]));
assert.throws(()=>checkPlanTrials([{refs:['B'],trials:['P']}],[h]));
assert.throws(()=>checkPlanTrials([{refs,trials:['Q']}],[h]));
checkPlanTrials([{refs,trials:['P']}],[h]);
console.log('OK · comment stripping, exact agreement, witness, ties, undefined, resource bounds, reference checks');

'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawnSync}=require('node:child_process');
const {evaluate,checkDecision,rank}=require('../scripts/strategy');
const {audit}=require('../scripts/publish');
const {prepare,input}=require('../scripts/writer');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'rea-test-'));
const file=k=>path.join(tmp,k);
const write=(k,s)=>fs.writeFileSync(file(k),s);
const read=k=>fs.readFileSync(file(k),'utf8');
const run=(...a)=>spawnSync(process.execPath,[path.resolve(__dirname,'../scripts/cli.js'),...a],{cwd:tmp,encoding:'utf8'});
const routes=['A','B','C'].map(id=>({id,label:'route '+id,mechanism:'construction '+id,steps:['base','step','end'],risk:'not uniform'}));
const mk=(id,expressions)=>({id,question:'Is the result positive?',bridge:'Finite instance',domain:{x:[0,1]},stress:{x:[2,3]},metrics:{},
 candidates:routes.map((r,i)=>({label:r.id,values:{z:expressions[i]}})),tests:[{label:'positive',lhs:'z',op:'>',rhs:'0'}]});
const d={problem:'Test case',alternatives:'multiple constructions',routes,probes:[mk('Alpha',['x+1','x-1','-x']),mk('Beta',['2-x','x','1-x'])]};
const s=evaluate(d);
assert.deepEqual(s.primaryOnly.shortlist,['A']);assert.deepEqual(s.stressOnly.shortlist,['B']);
assert.deepEqual(s.shortlist,['A']);assert(s.unstable);
assert.deepEqual(s.ranking[0],{id:'A',worst:'1',mean:'1/4'});
assert.deepEqual(rank(routes,[{points:5,results:[{failed:0},{failed:1},{failed:0}]}]).shortlist,['A','C']);
const c={choice:'A',reason:'comparison',reviews:routes.map(r=>({id:r.id,finding:'cost of '+r.id})),program:['one','two','three'],open:['extend']};
checkDecision(d,s,c);checkDecision(d,s,{...c,choice:null});
assert.throws(()=>checkDecision(d,s,{...c,choice:'B'}));
assert.throws(()=>evaluate({...d,probes:[d.probes[0],{...d.probes[1],stress:{x:['1/1',4]}}]}));
assert.throws(()=>evaluate({...d,probes:[d.probes[0],mk('Beta',['1/x','x','-x'])]}));
assert.throws(()=>evaluate({...d,probes:[d.probes[0],{...d.probes[1],candidates:d.probes[1].candidates.slice(1)}]}));
try{
 const before='def P : Prop := ∀ x : Nat, x = 0\n';
 write('Input.lean',before+'theorem concealed : ¬ P := by\n  intro h\n  exact Nat.one_ne_zero (h 1) -- secret\n');
 const verdict={reviews:['A','B'].map(group=>({group,direction:'mixed',calculation:'x=0',bias:'finite',obstacle:'limit'})),
 choice:'B',reason:'test',next:['a','b'],reverseIf:'fails'};
 const answer={contest:JSON.stringify(verdict),directions:JSON.stringify(d),decision:JSON.stringify(c),hypotheses:JSON.stringify({skip:'no further tests'}),
 plan:JSON.stringify([{need:'n',attempt:'a',obstacle:'b',move:'m',refs:['concealed'],comparison:{status:'different',prediction:'route A',actual:'direct',gap:'no regularity'}}]),
 paper:'# Demo\n\nAbstract\n\n## Heading\n\nClaim\n\n@strategy\n@lean concealed\n'};
 write('driver.js',`#!/usr/bin/env node
const fs=require('fs'),p=JSON.parse(fs.readFileSync(0,'utf8')),a=`+JSON.stringify(answer)+`;
if(p.stage==='contest'){
 if(Object.keys(p.files).sort().join()!=='A.json,B.json,problem.txt'||/one_ne_zero|concealed/.test(JSON.stringify(p.files)))throw Error('leak')
}else if(['directions','decision'].includes(p.stage)){
 const expected=p.stage==='decision'?['problem.txt','directions.json','scores.json']:['problem.txt'];
 if(JSON.stringify(Object.keys(p.files))!==JSON.stringify(expected)||/concealed|secret|one_ne_zero|¬/.test(JSON.stringify(p.files)))throw Error('leak');
}else if(!p.files['decision.json']||!p.files['src/Input.lean'].includes('Nat.one_ne_zero'))throw Error('source missing');
process.stdout.write(a[p.stage]);`);
 fs.chmodSync(file('driver.js'),0o700);
 const output=run('paper','.','Input.lean','concealed','result','--writer','./driver.js','--open-question');
 assert.equal(output.status,0,output.stderr);
 const report=audit(file('result'));assert.equal(report.strategy.choice,'A');assert.equal(report.strategy.comparison.status,'different');
 assert.equal(report.strategy.routes,3);assert.equal(report.strategy.section,1);
 assert(!read('result/paper.html').includes('@strategy'));
 assert.equal(run('audit-strategy','result').status,0);
 assert.equal(run('pathways','result','map.html').status,0);
 assert(!read('map.html').includes('one_ne_zero'));
 assert.equal(run('witnesses','result','closed','--strategy').status,0);
 for(const name of ['problem.txt','directions.json','scores.json','decision.json','strategy-lock.json','directions-prompt.txt','decision-prompt.txt']){
   const f='result/'+name,old=read(f);write(f,old+' ');
   assert.throws(()=>audit(file('result')),name);
   write(f,old);
 }
 prepare(tmp,'Input.lean','concealed',file('second'));
 write('second/directions.json',JSON.stringify(d));assert.equal(run('score','second').status,0);
 write('second/decision.json',JSON.stringify(c));assert.equal(run('seal','second').status,0);
 const dual=run('sides','.','Input.lean','concealed','dual','--writer','./driver.js');
 assert.equal(dual.status,0,dual.stderr);
 assert.equal(JSON.parse(dual.stdout).status,'CHECK_ASSIGNMENTS');
 assert.equal(JSON.parse(dual.stdout).priority,null);
 assert.equal(read('dual/prove/problem.txt'),read('dual/refute/problem.txt'));
 assert.notEqual(read('dual/prove/directions-prompt.txt'),read('dual/refute/directions-prompt.txt'));
 assert.equal(run('audit-sides','dual').status,0);
 assert.equal(run('resume-sides','dual').status,0);
 const pair=run('contest','result','second','review','--writer','./driver.js');
 assert.equal(pair.status,0,pair.stderr);
 assert.equal(JSON.parse(pair.stdout).choice,'B');
 assert.equal(run('audit-contest','result','second','review').status,0);
 write('review/verdict.json',JSON.stringify({...verdict,choice:'A'}));
 assert.equal(run('audit-contest','result','second','review').status,1);
 write('Input.lean',before+'theorem other : ¬ P := by\n  exact fun h => Nat.one_ne_zero (h 1)\n');
 prepare(tmp,'Input.lean','other',file('new'),'',{open:true});assert.equal(read('result/problem.txt'),read('new/problem.txt'));
 write('new/directions.json',JSON.stringify(d));assert.equal(run('score','new').status,0);
 write('new/decision.json',JSON.stringify({...c,choice:'C'}));assert.equal(run('seal','new').status,1);
 write('new/decision.json',JSON.stringify(c));assert.equal(run('seal','new').status,0);
 assert.equal(run('select','new').status,0);
 assert.equal(run('score','new').status,0);
 write('Positive.lean',before+'theorem affirmative : P := by sorry\n');
 prepare(tmp,'Positive.lean','affirmative',file('positive'),'',{open:true});
 assert.equal(read('positive/problem.txt'),read('result/problem.txt'));
 write('Plain.lean','theorem simple (n : Nat) : n = n := by rfl\n');
 prepare(tmp,'Plain.lean','simple',file('tiny'));
 assert(read('tiny/problem.txt').includes('(n : Nat) : n = n'));
 assert.throws(()=>prepare(tmp,'Plain.lean','simple',file('invalid'),'',{open:true}));
 write('tiny/directions.json',JSON.stringify({skip:'reflexivity'}));
 assert.equal(run('select','tiny').status,0);
 assert.equal(JSON.parse(read('tiny/decision.json')).choice,null);
 input(file('tiny'));
 console.log('OK · problem-only isolation, precommit, replay, independent comparison, counterfactual ranking, tampering, abstention, witness export');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}

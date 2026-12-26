'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const L=require('../scripts/ledger'),check=require('../scripts/verifier'),demo=require('../app/demo.json');
const clone=structuredClone;
let n=0;
const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function calc(claim){
 return check(L.normalize({...demo,steps:[{key:'I',kind:'identity',claim}]}))[0];
}
async function main(){
 for(const s of ['(a+b)^2=a^2+2*a*b+b^2','(x-y)*(x+y)=x^2-y^2','-x^2=-(x*x)','(a+b)^0=1','constructor=constructor','999999999999^12=999999999999^12'])eq(calc(s).status,'PASS');
 for(const s of ['1=0','-x^2=(-x)^2','(x+y)^2=x^2+y^2','x*x=x','x^2=1'])eq(calc(s).status,'FAIL');
 for(const s of ['x/x=1','(x+y)^99=0','2**x=0','sin(x)=sin(x)','NaN()=0','x=>x','x=','x==x','3x=3*x','a^12*b^12*c^12*d^12=1','(x^12)^12=x^2'])eq(calc(s).status,'UNKNOWN');
 eq(calc('(x+y)^2=x^2+y^2').difference,'2*x*y');
 eq(calc('(x+y)^2=x^2+y^2').counterexample,{point:{x:1,y:1},left:'4',right:'2'});
 for(let a=1;a<=8;a++){
   eq(calc('('+a+'*x+y)^2='+(a*a)+'*x*x+'+(2*a)+'*x*y+y*y').status,'PASS');
   eq(calc('('+a+'*x+y)^2='+(a*a)+'*x*x+'+(2*a+1)+'*x*y+y*y').status,'FAIL');
 }
 const b=await L.add(L.blank(),demo,check);
 eq(L.summary(L.latest(b)).counts,{PASS:3,FAIL:0,UNKNOWN:1});
 eq(await L.audit(JSON.parse(L.canonical(b)),check),b);
 const t=clone(b);t.rounds[0].judgments[3].status='PASS';
 await assert.rejects(()=>L.audit(t,check));n++;
 const {hash,...data}=t.rounds[0];t.rounds[0].hash=await L.canonical(data);
 const dig=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t.rounds[0].hash));
 t.rounds[0].hash='rev_'+Buffer.from(dig).toString('hex');
 await assert.rejects(()=>L.audit(t,check),/재검산/);n++;
 assert.throws(()=>L.normalize({...demo,steps:[{...demo.steps[0],deps:['C1']}]}));n++;
 assert.throws(()=>L.normalize({...demo,steps:[{...demo.steps[0],status:'PASS'}]}));n++;
 const d={title:'복제 비교',goal:'출처',sources:[{key:'A',text:'abcd',origin:'A'},{key:'B',text:'abcd',origin:'B'}],
 steps:[{key:'P',claim:'abcd',refs:['A:1','B:1'],kind:'compare'},{key:'D',claim:'x=x',kind:'identity',deps:['P']}]};
 const add=(b,s)=>L.add(b,s,check);
 const orig=await add(L.blank(),d);eq(L.latest(orig).judgments.map(j=>j.status),['UNKNOWN','UNKNOWN']);
 d.sources[1].text='other';
 const bad=await add(orig,d);eq(L.latest(bad).judgments.map(j=>j.status),['FAIL','UNKNOWN']);
 d.sources[1].text='abcd\nother';
 const good=await add(bad,d);eq(L.latest(good).judgments.map(j=>j.status),['PASS','PASS']);
 eq(L.history(good).map(q=>q.state),['RESOLVED','RESOLVED']);
 d.sources[1].origin='A';
 const again=await add(good,d);eq(L.history(again).map(q=>q.state),['REOPENED','REOPENED']);
 const edited=clone(d);edited.steps[1].claim='x=x+1';
 const alt=await add(again,edited);eq(L.history(alt)[1].state,'ARCHIVED');
 await L.audit(alt,check);n++;
 const gap=clone(alt);gap.rounds.splice(1,1);await assert.rejects(()=>L.audit(gap,check));n++;
 const missing=clone(d);missing.steps[0].refs=['A:2','B:1'];eq(check(L.normalize(missing))[0].status,'UNKNOWN');
 eq(L.draft('t','s','수식\nx+x=2*x\na=0').steps.length,2);
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'proof-test-'));
 const run=(...args)=>require('node:child_process').spawnSync(process.execPath,[path.resolve(__dirname,'../scripts/cli.js'),...args],{cwd:tmp,encoding:'utf8'});
 try{
   eq(run('demo','b.json').status,3);eq(run('audit','b.json').status,3);
   eq(run('audit','b.json','rev_bad').status,1);
   eq(run('demo','b.json').status,1);
   fs.writeFileSync(path.join(tmp,'t.txt'),'(x+y)^2=x^2+y^2');
   eq(run('init','t.txt','i.json').status,0);eq(run('run','i.json','z.json').status,2);
   eq(run('report','z.json').stdout.includes('` 2*x*y `'),true);
   fs.writeFileSync(path.join(tmp,'i2.json'),JSON.stringify(L.draft('t','s','x+x=2*x')));
   eq(run('run','i2.json','z2.json','z.json').status,0);
   eq(JSON.parse(run('compare','z.json','z2.json').stdout).changes[0].change,'replaced');
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
 console.log('OK',n,'checks');
}
main().catch(e=>{console.error(e);process.exitCode=1});

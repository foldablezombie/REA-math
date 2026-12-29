'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),os=require('node:os');
const cp=require('node:child_process'),zlib=require('node:zlib');
const {prepare,input,json}=require('../scripts/writer'),convert=require('../scripts/import-map');
const {parse}=require('../scripts/proof-index'),{citationsOf}=require('../scripts/kernel');
const {dominators}=require('../scripts/proof-units');
const root=fs.mkdtempSync(path.join(os.tmpdir(),'rea-compiled-'));
const name=k=>path.join(root,k),target='Demo.chain',cli=path.resolve(__dirname,'../scripts/cli.js');
const run=(...argv)=>JSON.parse(cp.execFileSync(process.execPath,[cli,...argv],{encoding:'utf8',stdio:'pipe'}));
async function test(){
  assert.equal(cp.execFileSync(process.execPath,[cli,'--version'],{encoding:'utf8'}).trim(),'REA-math v'+require('../scripts/release').version);
  const proof='namespace Demo\nabbrev R := Nat\ntheorem middle : 0 ≤ (0 : R) := by decide\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n';
  fs.writeFileSync(name('Demo.lean'),proof);
  prepare(root,'Demo.lean',target,name('prior'),'',{eight:true,reverse:true,lang:'en'});
  const {graph:g,meta}=input(name('prior')),c=meta.changes[0];
  // Synthetic graph tests the reader, not the mathematical truth of input.
  const records=[[0,'def',['Demo.R'],[],[]],[1,'thm',['Demo.middle'],[0],[0]],[2,'thm',[target],[0],[1]],[3,'thm',['unreachable'],[],[]]];
  fs.writeFileSync(name('raw.gz'),zlib.gzipSync(records.map(x=>JSON.stringify(x)).join('\n')));
  fs.writeFileSync(name('files.tsv'),'file\tsource_sha256\tstripped_sha256\nDemo.lean\t'+c.original+'\t'+c.stripped+'\n');
  await convert(name('prior'),name('raw.gz'),name('files.tsv'),name('map.json'));
  const map=JSON.parse(fs.readFileSync(name('map.json'),'utf8'));
  assert.equal(map.closure.records,3);
  assert.equal(map.roles[target]['Demo.R'],'T');
  assert.equal(map.roles[target]['Demo.middle'],'V');
  assert.equal(map.roles['Demo.middle']['Demo.R'],'TV');
  assert.equal(parse(json(map),meta,g).proof.stats.reachable,3);
  for(const bad of [{target:'other'},{graph:'other'},{sources:[]},{roles:{}}])assert.throws(()=>parse(json({...map,...bad}),meta,g));
  assert.deepEqual(citationsOf({evidence:[{anchors:[{name:'old'}]}]}),['old']);
  assert.deepEqual(citationsOf({entry:{anchor:{name:'head'}},units:[{pivot:{anchor:'leaf',consumer:'root'}}]}),['head','leaf','root']);
  const parent=dominators({target:'x',nodes:Object.entries({x:['a','b'],a:['c','d'],b:['c'],c:['x'],d:[]}).map(([name,deps])=>({name,deps}))}).parent;
  assert.equal(parent.get('c'),'x');assert.equal(parent.get('d'),'a');
  const mock=require('./reverse-provider')();
  for(const k of ['source','reader','motivation'])mock['rounds/1/'+k+'-review']=structuredClone(mock[k+'-review']);
  for(const row of mock['rounds/1/source-review'])row.regressions=[];
  mock['reader-review'][1]={id:'step',status:'uncertain',note:'scope',gap:'Need transitivity'};
  mock['rounds/1/rewrite']=[{id:'step',decision:'Show the step',unit:{...mock.reconstruction.units[1],derivation:'By transitivity.'}}];
  fs.writeFileSync(name('writer'),'#!/usr/bin/env node\nconst {stage,files}=JSON.parse(require("node:fs").readFileSync(0));\n'+
    'if(stage==="design"&&!files["proof-index.txt"])process.exit(2);\n'+
    'if(stage==="reader-review"&&Object.keys(files).join()!=="article.json")process.exit(3);\n'+
    'console.log(JSON.stringify(('+JSON.stringify(mock)+')[stage]));\n',{mode:0o700});
  const out=name('book');
  const result=run('decompile',root,'Demo.lean',target,out,'--lang','en','--writer',name('writer'),'--proof-map',name('map.json'));
  assert.equal(result.basis,'export');assert.equal(result.rechecked,1);
  assert.equal(result.forks,1);assert.equal(result.clauses,2);
  assert.deepEqual(run('audit-reverse',out),result);
  for(const k of ['proof-map','question-context','discovery-path','discovery/directions-lock','spine','review-log','forks','clause-map','units','explanation-plan','paragraph-map','rounds','discovery/rounds/1/result']){
    const file=path.join(out,k+'.json'),original=fs.readFileSync(file,'utf8');
    fs.writeFileSync(file,original+' ');assert.throws(()=>run('audit-reverse',out));fs.writeFileSync(file,original);
  }
  const copied=run('localize',out,name('copy'),'--lang','en');
  assert.deepEqual(run('audit-reverse',name('copy')),copied);
  const edit=name('extra.json'),pub=name('annotated');
  const note=[{id:'step',title:'Transitivity',body:'Read the first premise.',sources:[{file:'Demo.lean',start:4,end:4,quote:'(hab : a ≤ b)'}]}];
  fs.writeFileSync(edit,json(note));
  const annotated=run('annotate-reverse',out,pub,edit);
  assert.deepEqual(annotated.editorial,{count:1,parent:result.record});
  assert.deepEqual(annotated.reviews,result.reviews);
  assert.deepEqual(run('audit-reverse',pub),annotated);
  for(const f of ['paper.md','PROOF.md','paper.html','report.html'])assert.ok(fs.readFileSync(path.join(pub,f),'utf8').includes(note[0].body));
  fs.appendFileSync(path.join(pub,'editorial.json'),' ');assert.throws(()=>run('audit-reverse',pub));
  note[0].sources[0].start=note[0].sources[0].end=2;
  fs.writeFileSync(edit,json(note));assert.throws(()=>run('annotate-reverse',out,name('invalid'),edit));
  assert.deepEqual(run('audit-reverse',out),result);
  console.log('Verified manifest binding, T/V/TV, graph closure, shared helpers, recheck, isolated reader, publication and tamper checks.');
}
test().finally(()=>fs.rmSync(root,{recursive:true,force:true})).catch(e=>{console.error(e.stderr?.toString()||e);process.exitCode=1});

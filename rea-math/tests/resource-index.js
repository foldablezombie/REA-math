'use strict';
// Synthetic dependency with a generated proof helper and an unresolved import.
// All Git operations are confined to a fresh local fixture. No Lean build.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync}=require('node:child_process'),{gzipSync}=require('node:zlib');
const {build,load}=require('../scripts/resource-index');
const {digest}=require('../scripts/lean');
async function test(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'rea-resources-'));
  try{
    const file=n=>path.join(dir,n),lib=file('library'),archive=file('references.gz'),manifest=file('lake-manifest.json');
    fs.mkdirSync(lib);
    const git=(...args)=>execFileSync('git',['-C',lib,'-c','user.name=Fixture','-c','user.email=fixture@example.invalid','-c','core.hooksPath=/dev/null','-c','commit.gpgSign=false',...args],{encoding:'utf8'}).trim();
    git('init','-q');
    const dep=path.join(lib,'Imported.lean');
    fs.writeFileSync(dep,'namespace Other\n-- no prose\n theorem imported_fact : True := by trivial\nend Other\n');
    git('add','Imported.lean');git('commit','-qm','fixture');
    const rev=git('rev-parse','HEAD');
    const rows=[[0,'theorem',['Example.done'],[],[1]],[1,'lemma',['Example.done._proof_1'],[2],[2,3]],
      [2,'theorem',['Other.imported_fact'],[],[]],[3,'theorem',['Other.not_available'],[],[]]];
    fs.writeFileSync(archive,gzipSync(rows.map(x=>JSON.stringify(x)).join('\n')+'\n'));
    const bind=archive=>fs.writeFileSync(file('proof-map.json'),JSON.stringify({archive,dependencies:{'Example.done':[]}}));
    fs.writeFileSync(file('design.json'),JSON.stringify({opening:{anchor:'Example.done',consumer:'Example.done'},units:[]}));
    const lock=v=>fs.writeFileSync(manifest,JSON.stringify({packages:[{name:'dependency',rev:v}]}));
    const collect=()=>build(dir,archive,manifest,lib);
    bind('stale');lock('wrong');
    await assert.rejects(collect(),/archive hash mismatch/);
    bind(digest(fs.readFileSync(archive)));
    await assert.rejects(collect(),/HEAD missing/);
    lock(rev);await collect();
    const r=JSON.parse(fs.readFileSync(file('resources.json'),'utf8'));
    assert.deepEqual(r.paths,[{ids:[0,1,2],roles:['V','TV'],path:['Example.done','Example.done._proof_1','Other.imported_fact']}]);
    assert.deepEqual(r.external.entries.map(x=>x.name),['Other.imported_fact']);
    assert(!r.external.entries[0].code.includes('no prose'));
    const ctx={dir,meta:{questionContext:'test'},proof:{stats:{archive:r.archive}},
      get:k=>fs.readFileSync(file(k),'utf8')};
    const snapshot=revision=>fs.writeFileSync(file('question-context.json'),
      JSON.stringify({library:{revision,manifest:r.lock}}));
    snapshot('stale');
    assert.throws(()=>load({store(){}},ctx,{audit:true}),/different library snapshots/);
    snapshot(rev);
    load({store(){}},ctx,{audit:true});
    assert.equal(ctx.resources.external.revision,rev);
    fs.appendFileSync(dep,'-- modified\n');
    await assert.rejects(collect(),/Dirty library source/);
    console.log('Archive binding, pinned imports, unresolved names, generated paths and dirty source rejection passed.');
  }finally{fs.rmSync(dir,{recursive:true,force:true})}
}
test().catch(e=>{console.error(e);process.exitCode=1});

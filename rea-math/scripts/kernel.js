'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const {input,json,read,save}=require('./writer'),{digest}=require('./lean');
const mod=f=>f.slice(0,-5).split('/').join('.');
function citationsOf(e){
  if(Array.isArray(e.evidence))return e.evidence.flatMap(x=>x.anchors.map(a=>a.name));
  if(!Array.isArray(e.units))throw Error('Unsupported evidence record');
  return [...(e.entry?[e.entry]:[]),...e.units].flatMap(x=>[
    typeof x.anchor==='string'?x.anchor:x.anchor?.name,x.pivot?.anchor,x.pivot?.consumer,x.consumer,...(x.sources||[])
  ]).filter(x=>typeof x==='string');
}
function verify(root,dir){
  const {graph:g,meta}=input(dir),dest=path.join(dir,'lean-check.json');
  if(fs.existsSync(dest))throw Error('lean-check.json이 이미 있습니다. 새 분석 폴더를 사용하세요.');
  const entry=mod(g.entry);
  if(!/^[\p{L}_][\p{L}\p{M}\p{N}_'.]*$/u.test(entry)||!/^[\p{L}_][\p{L}\p{M}\p{N}_'!?.]*$/u.test(g.target))throw Error('Lean 모듈 이름 또는 정리 이름을 검사하세요.');
  const checkSources=()=>{
    const hashes=g.modules.map(m=>digest(fs.readFileSync(path.join(root,m.file))));
    if(hashes.every((v,i)=>g.modules[i].sha256===v))return meta.version>=4?'stripped':'source';
    if(meta.version>=4&&hashes.every((v,i)=>meta.changes[i].original===v))return 'original';
    throw Error('분석 원본과 무주석 사본 중 어느 쪽과도 일치하지 않습니다.');
  };
  const sourceMode=checkSources();
  const run=(args,stdin)=>{
    const r=cp.spawnSync('lake',args,{encoding:'utf8',cwd:root,input:stdin,maxBuffer:64*1024*1024});
    if(r.error||r.status!==0)throw Error('lake '+args.join(' ')+' 실행 실패\n'+(r.error?.message||r.stdout.slice(-2000)+r.stderr.slice(-2000)));
    return r.stdout;
  };
  const version=run(['env','lean','--version']).trim();
  run(['build',entry]);
  const template=read(path.join(__dirname,'trace-roles.lean'));
  const script=template.replace('-- import here',()=> 'import '+entry)
    .replace('#[] -- modules here',()=> '#'+JSON.stringify(g.modules.map(m=>mod(m.file))))
    .replace('TARGET_HERE',()=>g.target);
  const trace=run(['env','lean','--stdin'],script);
  const lines=trace.split(/\r?\n/);
  const ax=lines.find(l=>l.startsWith('RTP-AX '));
  if(!ax)throw Error('Lean 공리 출력이 없습니다.');
  const axioms=JSON.parse(ax.slice(7));
  const edges=new Map(lines.filter(x=>x.startsWith('RTP-EDGE ')).map(x=>JSON.parse(x.slice(9))));
  const roleRows=lines.filter(x=>x.startsWith('RTP-ROLES ')).map(x=>JSON.parse(x.slice(10)));
  const views=lines.filter(x=>x.startsWith('RTP-TYPE ')).map(x=>JSON.parse(x.slice(9)));
  const types=Object.fromEntries(views);
  if(Object.keys(types).length!==views.length)throw Error('Ambiguous theorem names in Lean trace');
  const roles=Object.fromEntries(roleRows.map(([n,rs])=>[n,Object.fromEntries(rs)]));
  if(Object.keys(roles).length!==edges.size||roleRows.length!==edges.size)throw Error('Ambiguous local names or missing trace roles');
  if(!edges.has(g.target))throw Error('목표 정리 추적 실패');
  const extra=axioms.filter(n=>!['propext','Classical.choice','Quot.sound'].includes(n));
  const nodes=g.nodes.filter(n=>edges.has(n.name)).map(n=>n.name);
  const citations=fs.existsSync(path.join(dir,'evidence.json'))?citationsOf(JSON.parse(read(path.join(dir,'evidence.json')))):[];
  const results={sourceMode,target:g.target,graph:meta.graph,version,build:entry,axioms,additionalAxioms:extra,
    reachableDeclarations:nodes.length,lexicalOnly:Object.keys(g.routes).filter(n=>!edges.has(n)),
    kernelOnly:nodes.filter(n=>!Object.hasOwn(g.routes,n)),cited:[...new Set(citations)].length,
    citedOutsideTrace:[...new Set(citations.filter(n=>!edges.has(n)))],scope:'Local imported constants reachable in types and values; auxiliary constants included. No verdict on prose.'};
  if(sourceMode!==checkSources())throw Error('실행 중 원본과 사본이 교체되었습니다.');
  save(dest,json({...results,format:'rea-proof-map-1',basis:'compiled-local',lean:version,
    sources:meta.changes.map(c=>[c.file,c.original]),roles,types,dependencies:Object.fromEntries(edges)}));
  if(extra.length)process.exitCode=2;
  return results;
}
module.exports={verify,citationsOf};

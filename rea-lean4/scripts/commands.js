'use strict';
const path=require('node:path');
const {prepare,generate}=require('./writer');
const {publish,audit}=require('./publish');
function commands([cmd,...args]){
  const flag=k=>{
    const i=args.indexOf(k);if(i<0)return false;args.splice(i,1);return true;
  };
  if(cmd==='witnesses'){
    const strategic=flag('--strategy');
    const verify=args.includes('--lean');
    if(verify)args.splice(args.indexOf('--lean'),1);
    if(args.length<2||args.length>3)throw Error('분석 폴더, 새 폴더, 선택한 추가 표본 JSON을 지정하세요.');
    console.log(JSON.stringify(require('./witnesses')(args[0],args[1],args[2],verify,strategic)));return true;
  }
  if(cmd==='challenge'){
    if(args.length!==3)throw Error('분석 폴더, 추가 표본 JSON, 결과 JSON을 지정하세요.');
    console.log(JSON.stringify(require('./challenge')(...args),null,2));return true;
  }
  if(cmd==='pathways'){
    if(args.length!==2)throw Error('분석 폴더와 새 HTML 파일을 지정하세요.');
    console.log(JSON.stringify(require('./pathways')(...args)));return true;
  }
  if(cmd==='explore'){
    if(args.length!==2)throw Error('분석 폴더와 새 HTML 파일을 지정하세요.');
    console.log(JSON.stringify(require('./explore')(...args)));return true;
  }
  if(['score','seal','audit-strategy'].includes(cmd)){
    if(args.length!==1)throw Error('분석 폴더 하나를 지정하세요.');
    const api=require('./strategy');
    const r=cmd==='score'?api.score(args[0]):api.verify(args[0],cmd==='seal');
    console.log(JSON.stringify(r.record||r,null,2));return true;
  }
  if(cmd==='probe'){
    if(args.length!==1)throw Error('분석 폴더 하나를 지정하세요.');
    const {graph,meta}=require('./writer').input(args[0]);
    if(meta.version===5)require('./strategy').verify(args[0]);
    if(!(meta.version>=4))throw Error('4.0 이상 입력이 필요합니다.');
    const {result}=require('./trials').experiments(args[0],graph,true);
    console.log(JSON.stringify(result,null,2));return true;
  }
  if(cmd==='verify-lean'){
    if(args.length!==2)throw Error('신뢰하는 프로젝트와 분석 폴더가 필요합니다.');
    console.log(JSON.stringify(require('./kernel').verify(...args),null,2));
    return true;
  }
  if(!['prepare','paper','resume','publish','audit-paper','select','contest','audit-contest','sides','resume-sides','audit-sides'].includes(cmd))return false;
  const opt=k=>{
    const idx=args.indexOf(k);
    if(idx<0)return undefined;
    if(!args[idx+1]||args[idx+1].startsWith('--'))throw Error(k+' 값이 필요합니다.');
    return args.splice(idx,2)[1];
  };
  const provider=opt('--writer'),base=opt('--base');
  if(cmd==='sides'||cmd==='resume-sides'||cmd==='audit-sides'){
    if(args.length!==(cmd==='sides'?4:1))throw Error('sides 프로젝트 진입.lean 목표 새폴더 또는 resume-sides, audit-sides 실험폴더');
    const [root,entry,target,out]=args;
    console.log(JSON.stringify(require('./sides')(root,entry,target,out||root,base,provider,cmd==='resume-sides',cmd==='audit-sides'),null,2));return true;
  }
  if(cmd==='contest'||cmd==='audit-contest'){
    if(args.length!==3)throw Error('열린 질문 폴더, 두 번째 전략 폴더, 심사 폴더가 필요합니다.');
    console.log(JSON.stringify(require('./contest')(...args,provider,cmd==='audit-contest'),null,2));return true;
  }
  if(['prepare','paper'].includes(cmd)){
    const open=flag('--open-question'),legacy=flag('--legacy-v4');
    if(open&&legacy)throw Error('4.0에서는 열린 질문 기능을 쓸 수 없습니다.');
    if(args.length!==4)throw Error('프로젝트 경로, 진입 파일, 정리 전체 이름, 새 폴더 순으로 지정하세요.');
    const [root,entry,target,out]=args;
    const rel=path.relative(path.resolve(root),path.resolve(root,entry));
    const g=prepare(root,rel,target,out,base,{open,legacy});
    console.log(JSON.stringify({modules:g.modules.length,nodes:g.nodes.length,target,warnings:g.warnings,output:out}));
    if(cmd==='prepare')return true;
    console.log(JSON.stringify(generate(out,provider),null,2));
  }else{
    if(args.length!==1)throw Error('분석 폴더 하나를 지정하세요.');
    const dir=args[0];
    const res=cmd==='select'?require('./strategy').select(dir,provider).record:cmd==='resume'?generate(dir,provider):cmd==='publish'?publish(dir):audit(dir);
    console.log(JSON.stringify(res,null,2));
  }
  return true;
}
module.exports=commands;

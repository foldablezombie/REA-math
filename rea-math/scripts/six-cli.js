'use strict';
const path=require('node:path'),fs=require('node:fs');
const {prepare}=require('./writer');
const api=require('./six');
function run(cmd,args){
  function opt(k){
    const i=args.indexOf(k);
    if(i===-1)return;
    if(!args[i+1]||args[i+1].startsWith('--'))throw Error(k+' 값 필요');
    return args.splice(i,2)[1];
  }
  const n=m=>{if(args.length!==m)throw Error(cmd+' 인자 수를 확인하세요. --help')};
  if(cmd==='diff6'){
    n(2);
    return require('./six-graph').changed(...args.map(dir=>{
      api.audit(dir);return JSON.parse(fs.readFileSync(path.join(dir,'evidence.json'),'utf8'));
    }));
  }
  if(['audit6','publish6','preview6'].includes(cmd)){
    n(1);return api[cmd.slice(0,-1)](args[0]);
  }
  const options={writer:opt('--writer'),reviewer:opt('--reviewer'),until:opt('--until')};
  if(options.until&&!['hypotheses','mapping','exposition','reader'].includes(options.until))throw Error('--until 단계 확인');
  let dir;
  if(cmd==='decompile'||cmd==='prepare6'){
    const base=opt('--base');
    n(4);
    const [root,entry,target,out]=args;
    const rel=path.relative(path.resolve(root),path.resolve(root,entry));
    const graph=prepare(root,rel,target,out,base,{six:true});
    if(cmd==='prepare6')return {input:out,modules:graph.modules.length,nodes:graph.nodes.length,target};
    dir=out;
  }else{
    n(1);dir=args[0];
  }
  return require('./six-generate')(dir,options);
}
module.exports=run;

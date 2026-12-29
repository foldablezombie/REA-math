'use strict';
const path=require('node:path'),fs=require('node:fs');
const {prepare}=require('./writer');
const api=require('./seven-run');
function run(cmd,args){
  function opt(k){
    const i=args.indexOf(k);
    if(i===-1)return;
    if(!args[i+1]||args[i+1].startsWith('--'))throw Error(k+' 값 필요');
    return args.splice(i,2)[1];
  }
  const n=m=>{if(args.length!==m)throw Error(cmd+' 인자 수를 확인하세요. --help')};
  if(cmd==='diff7'){
    n(2);
    return require('./six-graph').changed(...args.map(dir=>{
      api(dir,{audit:true});return JSON.parse(fs.readFileSync(path.join(dir,'evidence.json'),'utf8'));
    }));
  }
  if(['audit7','publish7'].includes(cmd)){
    n(1);return api(args[0],{[cmd.slice(0,-1)]:true});
  }
  const options={writer:opt('--writer'),reviewer:opt('--reviewer'),until:opt('--until')};
  if(options.until&&!['scout','hypotheses','design','exposition','questions','reader','referee','edition'].includes(options.until))throw Error('--until 단계 확인');
  let dir;
  if(cmd!=='resume7'){
    const base=opt('--base');
    n(4);
    const [root,entry,target,out]=args;
    const rel=path.relative(path.resolve(root),path.resolve(root,entry));
    const graph=prepare(root,rel,target,out,base,{seven:true});
    if(cmd==='prepare7')return {input:out,modules:graph.modules.length,nodes:graph.nodes.length,target};
    dir=out;
  }else{
    n(1);dir=args[0];
  }
  return api(dir,options);
}
module.exports=run;

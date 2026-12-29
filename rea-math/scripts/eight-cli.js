'use strict';
const path=require('node:path'),fs=require('node:fs');
const {prepare}=require('./writer');
const api=require('./eight-run'),providers=require('./providers');
function run(cmd,args){
  const locale=require('./locales'),t=locale.ui();
  args=args.flatMap(x=>/^--(lang|provider|writer|reviewer)=/.test(x)?[x.slice(0,x.indexOf('=')),x.slice(x.indexOf('=')+1)]:[x]);
  function opt(k){
    const i=args.indexOf(k);
    if(i===-1)return;
    if(!args[i+1]||args[i+1].startsWith('--'))throw Error(t.missing+' · '+k);
    return args.splice(i,2)[1];
  }
  const n=m=>{if(args.length!==m)throw Error(t.args+' · '+cmd+' --help')};
  if(cmd==='remember8'){
    if(args.length!==5&&args.length!==6)throw Error('remember8 분석폴더 단위 유형 교정 새파일 [이전파일]');
    return require('./eight-memory').remember(...args);
  }
  const selected=opt('--provider');
  if(selected)providers.named(selected);
  if(selected&&args.includes('--writer'))throw Error('--provider / --writer');
  if(['replay8','audit-replay8'].includes(cmd)){
    const provider=opt('--reviewer')||selected;n(2);
    return require('./eight-replay').run(...args,{provider,audit:cmd==='audit-replay8'});
  }
  if(cmd==='test8'||cmd==='audit-test8'){
    const provider=opt('--reviewer')||selected;n(3);
    const read=f=>fs.readFileSync(f,'utf8');
    return require('./eight-eval').run(JSON.parse(read(args[0])),args[1]==='-'?null:read(args[1]),args[2],{audit:cmd==='audit-test8',provider});
  }
  if(cmd==='diff8'){
    n(2);
    return require('./six-graph').changed(...args.map(dir=>{
      api(dir,{audit:true});return JSON.parse(fs.readFileSync(path.join(dir,'evidence.json'),'utf8'));
    }));
  }
  if(cmd==='audit8'){n(1);return api(args[0],{audit:true})}
  if(cmd==='report8'||cmd==='publish8'){
    if(cmd!=='report8'||args.length!==2)n(1);
    const result=api(args[0],cmd==='report8'?{audit:true}:{publish:true});
    const report=require('./brief').write(args[0],args[1]);
    return cmd==='report8'?{report,...result}:result;
  }
  const options={writer:opt('--writer')||selected,reviewer:opt('--reviewer'),until:opt('--until'),memory:opt('--memory')};
  if(options.until&&!['scout','decide','hypotheses','design','exposition','seal','source','zoom','reader','rebuild','grade','revision'].includes(options.until))throw Error(t.invalidStage+' · --until');
  const requested=opt('--lang');
  let dir;
  if(cmd!=='resume8'){
    const base=opt('--base'), lang=locale.normalize(requested||process.env.REA_LANG||locale.defaultLang);
    n(4);
    const [root,entry,target,out]=args;
    const rel=path.relative(path.resolve(root),path.resolve(root,entry));
    const writer=options.writer||providers.defaultProvider();
    const roles={writer:providers.label(writer),reviewer:providers.label(options.reviewer||writer)};
    const graph=prepare(root,rel,target,out,base,{eight:true,lang,providers:roles});
    options.writer=writer;
    if(cmd==='prepare8')return {input:out,modules:graph.modules.length,nodes:graph.nodes.length,target};
    dir=out;
  }else{
    n(1);dir=args[0];
    // Unlabelled 8.0 archives predate language selection and contain Korean text.
    if(requested&&locale.normalize(requested)!==(JSON.parse(fs.readFileSync(path.join(dir,'input.json'))).lang||'ko'))throw Error(t.cliHint);
  }
  const result=api(dir,options);
  if(result.record)require('./brief').write(dir);
  return result;
}
module.exports=run;

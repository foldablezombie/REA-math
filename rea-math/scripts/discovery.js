'use strict';
const path=require('node:path');
const {json}=require('./writer');
const {check}=require('./arithmetic');
const {session,routes,requireText}=require('./discovery-stage');
const {design,windowOf}=require('./discovery-case');
const {explain}=require('./discovery-tree');

function critic(run,ctx,lesson,chain){
  const seeds=[...new Set([...lesson.references.map(r=>r.name),...chain.path.map(s=>s.name)])];
  const excerpts=seeds.map(s=>windowOf(ctx,s,8500));
  const prompt='Check the study against the supplied Lean excerpts. Attempt to refute the replacement and changed definition, using a boundary case. Review quantifiers, omitted premises, and the proposed inverse model. Check dependency edges against actual uses, not just similar names. Return {inverse,definition,simplification,path}. Each value is {status,reason,next} with status supported, uncertain or conflict. Discuss each as a local interpretation. For skipped models return uncertain. Never certify a global Lean proof. Limit 450 words.';
  return run.request('critique',prompt,{'study.json':json(lesson),'path.json':json(chain),'excerpts.json':json(excerpts)},v=>{
    for(const k of ['inverse','definition','simplification','path']){
      requireText(v[k],'reason next');check(['supported','uncertain','conflict'].includes(v[k].status),'Unknown status');
    }
  },true);
}
function execute(dir,opts={}){
  const {meta}=require('./writer').input(dir);
  check(meta.analysis==='reverse','Expected a reverse-engineering run');
  const run=session(dir,opts),strategy=routes(run);
  if(opts.until==='directions')return {preferred:strategy.preferred};
  const start=require('./eight-run')(dir,{...opts,until:['spine','study','draft'].includes(opts.until)?'design':opts.until||'design'});
  if(opts.until&&!['spine','study','draft'].includes(opts.until))return start;
  const ctx=require('./six').context(dir);
  if(meta.release==='0.2.3')require('./resource-index').load(run,ctx,opts);
  if(meta.release)ctx.structure=require('./proof-structure').prepare(run,ctx);
  if(opts.until==='spine')return {claims:ctx.structure.spine.length};
  const modern=meta.release==='0.2.3';
  const legacy=modern?null:meta.release?require('./hybrid-analysis').reconstruct(run,ctx):require('./reverse-analysis')(run,ctx);
  const lesson=design(run,ctx,strategy),chain=explain(run,ctx,lesson);
  const critique=critic(run,ctx,lesson,chain);
  if(opts.until==='study')return {depth:chain.path.length};
  const {model,review,list,supplement}=legacy||require('./motivated').reconstruct(run,ctx,{lesson,critique,chain},opts);
  if(opts.until==='draft')return {draft:true};
  return require('./reverse-publish')(run,ctx,{model,review,list,lesson,chain,critique,strategy,supplement},opts);
}
function cli(cmd,raw){
  const args=raw.flatMap(x=>/^--(provider|writer|reviewer|lang|base|until|proof-map|plan|archive|manifest|library|translation-cache)=/.test(x)?[x.slice(0,x.indexOf('=')),x.slice(x.indexOf('=')+1)]:[x]);
  const take=k=>{
    const i=args.indexOf(k);if(i===-1)return;
    check(args[i+1]&&!args[i+1].startsWith('--'),'Missing '+k);return args.splice(i,2)[1];
  };
  if(cmd==='audit-reverse'){
    check(args.length===1,'audit-reverse <book>');
    return execute(args[0],{audit:true});
  }
  if(cmd==='annotate-reverse'){
    check(args.length===3,'annotate-reverse BOOK NEW NOTES.json');
    const [previous,out,file]=args;
    require('./editorial').amend(previous,out,file,execute(previous,{audit:true}));
    return execute(out);
  }
  const writer=take('--provider'),reviewer=take('--reviewer'),external=take('--writer'),until=take('--until');
  check(!until||['directions','scout','decide','hypotheses','design','spine','study','draft'].includes(until),'Invalid --until stage');
  const providers=require('./providers');
  if(writer)providers.named(writer);
  check(!writer||!external,'Choose --provider or --writer');
  const archive=take('--archive'),manifest=take('--manifest'),library=take('--library');
  check([archive,manifest,library].every(Boolean)||![archive,manifest,library].some(Boolean),'Use --archive --manifest --library together');
  const language=require('./report-language');
  let dir,cache;
  const prior=take('--translation-cache');
  if(prior){
    check(['decompile','reverse','resume-reverse','localize'].includes(cmd),'Cache is only for explicitly selected translations');
    const receipt=execute(prior,{audit:true});
    cache=language.memory(prior,receipt);
  }
  if(cmd==='rebuild-reverse'){
    const map=take('--proof-map'),plan=take('--plan');
    check(args.length===2,'rebuild-reverse <old> <new> [--proof-map FILE] [--plan FILE]');
    const [previous,out]=args,provider=writer||external||providers.defaultProvider();
    const roles={writer:providers.label(provider),reviewer:providers.label(reviewer||provider)};
    require('./rebuild')(previous,out,execute(previous,{audit:true}),map,plan,roles);
    dir=out;
  }else if(cmd==='localize'){
    const requested=take('--lang');
    check(requested,'localize requires --lang ko|ja|zh|all|en');
    check(args.length===2&&!reviewer&&!until,'localize <existing-book> <new-book> --lang all|en|ko|ja|zh');
    const [previous,out]=args;
    const source=execute(previous,{audit:true});
    language.copyAnalysis(previous,out,requested,source.record);
    dir=out;
  }else if(cmd==='resume-reverse'){
    check(args.length===1,'resume-reverse <book>');dir=args[0];
  }else{
    const publication={languages:language.selection(take('--lang')||'en'),tokenizer:2},base=take('--base'),proofMap=take('--proof-map');
    check(args.length===4,'decompile <root> <entry> <target> <book>');
    const [root,entry,target,out]=args;
    const provider=writer||external||providers.defaultProvider();
    const roles={writer:providers.label(provider),reviewer:providers.label(reviewer||provider)};
    require('./writer').prepare(root,path.relative(path.resolve(root),path.resolve(root,entry)),target,out,base,{eight:true,reverse:true,proofMap,lang:'en',publication,providers:roles});
    dir=out;
  }
  return execute(dir,{writer:writer||external,reviewer,until,archive,manifest,library,cache});
}
module.exports={cli,execute,critic};

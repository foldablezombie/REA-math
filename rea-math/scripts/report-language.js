'use strict';
const fs=require('node:fs'),path=require('node:path');
const {json,read,save}=require('./writer');
const {digest}=require('./lean');
const {check}=require('./arithmetic');
const {strings,translated,protect}=require('./report-text');
const {translate,validate,checkLanguage}=require('./report-translate');
const providers=require('./providers'),locale=require('./locales');
const order=['en','ko','ja','zh'];
function selection(requested='all',source='en'){
  const langs=requested==='all'?order:['en',source,locale.normalize(requested)];
  return order.filter(k=>langs.includes(k));
}
function settings(meta){
  const langs=meta.publication.languages;
  check([1,2].includes(meta.publication.tokenizer??1),'Invalid translation tokenizer');
  check(Array.isArray(langs)&&langs[0]==='en'&&langs.includes(meta.lang)&&
    json(langs)===json(order.filter(k=>langs.includes(k))),'Invalid language list');
  return langs;
}
function editions(dir,data,meta,opts,write){
  // Older publications must replay with the original token boundaries.
  const languages=settings(meta),source=strings(data);
  const rows=source.map(s=>protect(s,meta.lang,meta.publication.tokenizer??1));
  const texts={[meta.lang]:source},sourceHash=digest(json(source));
  if(!opts.audit)fs.mkdirSync(path.join(dir,'translations'),{recursive:true});
  let master=rows;
  for(const lang of languages){
    if(lang===meta.lang)continue;
    const from=lang==='en'?meta.lang:'en',file='translations/'+lang+'.json',dest=path.join(dir,file);
    const header={from,to:lang,source:sourceHash,base:digest(json(master))};
    if(!opts.audit&&!fs.existsSync(dest)){
      const provider=providers.stageProvider(opts,meta,false);
      const tmp=dest+'.partial';
      const cache=fs.existsSync(tmp)?JSON.parse(read(tmp)):{header,values:{}};
      check(json(cache.header)===json(header),'Stale translation cache');
      const values=translate(master,from,lang,provider,
        i=>cache.values[i],(i,s)=>{
          cache.values[i]=s;
          fs.writeFileSync(tmp,json(cache),{mode:0o600});
        });
      save(dest,json({...header,provider:providers.receipt(provider),values}));
      fs.rmSync(tmp,{force:true});
    }
    const {provider,values}=JSON.parse(read(dest));
    check(['codex-exec','claude-code','gemini-cli','external'].includes(provider),'Invalid translation provider');
    check(Array.isArray(values)&&values.length===source.length,'Missing translation · '+lang);
    write(file,json({...header,provider,values}));
    texts[lang]=values.map((v,i)=>{
      const restored=validate(v,master[i].parts,lang);
      checkLanguage(v,master[i].masked,lang);
      return restored;
    });
    if(lang==='en')master=master.map((r,i)=>({...r,masked:values[i]}));
  }
  const variants={};
  for(const lang of languages)variants[lang]=lang===meta.lang?data:translated(data,source,texts[lang]);
  write('editions.json',json({source:meta.lang,languages,passages:source,texts}));
  return variants;
}
// Start a fresh, re-auditable publication. No model calls for reconstruction,
// no editing of a previously sealed report, no copying arbitrary filenames.
function copyAnalysis(previous,dir,requested,record){
  const meta=JSON.parse(read(path.join(previous,'input.json')));
  const languages=selection(requested,meta.lang);
  const names=['graph.json','problem.txt','index.txt','prior-lock.json','observations.json','contrasts.json','mapping.json','opening.json','routes.json','results.json'];
  for(const stage of ['scout','decide','hypotheses','design'])for(const suffix of ['.json','-prompt.txt','-run.json'])names.push(stage+suffix);
  for(const stage of ['directions-blind','discovery-case','unfold','critique','reconstruction','source-review','reconcile']){
    if(stage==='reconcile'&&!fs.existsSync(path.join(previous,'discovery/reconcile.json')))continue;
    names.push('discovery/'+stage+'.json','discovery/'+stage+'-prompt.txt');
  }
  for(const [name] of meta.sources)names.push('src/'+name);
  fs.mkdirSync(dir);
  save(path.join(dir,'input.json'),json({...meta,publication:{languages,tokenizer:2,parent:record}}));
  for(const name of names){
    const f=path.resolve(dir,name);
    check(f.startsWith(path.resolve(dir)+path.sep),'Unsafe input path');
    fs.mkdirSync(path.dirname(f),{recursive:true});
    save(f,read(path.join(previous,name)));
  }
}
module.exports={selection,settings,editions,copyAnalysis};

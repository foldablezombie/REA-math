'use strict';
const { motivated } = require('./release');
const fs=require('node:fs'),path=require('node:path');
const {json,read,save}=require('./writer');
const {digest}=require('./lean');
const {check}=require('./arithmetic');
const {strings,translated,protect}=require('./report-text');
const {translate,validate,checkLanguage}=require('./report-translate');
const providers=require('./providers'),locale=require('./locales');
const order=['en','ko','ja','zh'];
function selection(requested='en',source='en'){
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
// Reuse only exact English strings with the same protected tokens. Each
// receipt points back to the separately audited edition used as a cache.
function memory(dir,receipt){
  const load=name=>JSON.parse(read(path.join(dir,name+'.json')));
  const meta=load('input');
  check(motivated(meta.release)&&meta.lang==='en'&&meta.publication.languages.length>1,'Need an audited translated 0.2.3, 0.2.4 or 0.2.5 book');
  const passages=load('editions').passages;
  const values=new Map();
  for(const lang of meta.publication.languages.slice(1)){
    const rows=load('translations/'+lang).values;
    values.set(lang,new Map(passages.map((s,i)=>[s,rows[i]])));
  }
  return {parent:receipt.record,graph:receipt.graph,values};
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
      if(opts.cache){
        check(motivated(meta.release)&&meta.lang==='en'&&meta.graph===opts.cache.graph,'Translation memory does not match the source graph');
        const existing=opts.cache.values.get(lang);
        if(existing){
          cache.reused??={parent:opts.cache.parent,indices:[]};
          check(cache.reused.parent===opts.cache.parent,'Mixed translation memories');
          source.forEach((s,i)=>{
            if(existing.has(s)&&cache.values[i]==null){
              const text=existing.get(s);
              validate(text,master[i].parts,lang);checkLanguage(text,master[i].masked,lang);
              cache.values[i]=text;cache.reused.indices.push(i);
            }
          });
        }
      }
      const values=translate(master,from,lang,provider,
        i=>cache.values[i],(i,s)=>{
          cache.values[i]=s;
          fs.writeFileSync(tmp,json(cache),{mode:0o600});
        });
      save(dest,json({...header,provider:providers.receipt(provider),values,...(cache.reused?{reused:cache.reused}:{})}));
      fs.rmSync(tmp,{force:true});
    }
    const {provider,values,reused}=JSON.parse(read(dest));
    if(reused)check(motivated(meta.release)&&/^[a-f0-9]{64}$/.test(reused.parent)&&Array.isArray(reused.indices)&&
      new Set(reused.indices).size===reused.indices.length&&reused.indices.every(i=>Number.isInteger(i)&&i>=0&&i<source.length),'Invalid reuse record');
    check(['codex-exec','claude-code','gemini-cli','external'].includes(provider),'Invalid translation provider');
    check(Array.isArray(values)&&values.length===source.length,'Missing translation · '+lang);
    write(file,json({...header,provider,values,...(reused?{reused}:{})}));
    texts[lang]=values.map((v,i)=>{
      const restored=validate(v,master[i].parts,lang);
      checkLanguage(v,master[i].masked,lang);
      return restored;
    });
    if(motivated(meta.release)&&meta.lang==='en'){
      const {inspect,index}=require('./edition-check');
      write('translations/'+lang+'.check.json',json(inspect(lang,source,texts[lang],index(data))));
    }
    if(lang==='en')master=master.map((r,i)=>({...r,masked:values[i]}));
  }
  const variants={};
  for(const lang of languages)variants[lang]=lang===meta.lang?data:translated(data,source,texts[lang]);
  write('editions.json',json({source:meta.lang,languages,passages:source,texts}));
  return variants;
}
// Start a fresh, re-auditable publication. No model calls for reconstruction,
// no editing of a previously sealed report, no copying arbitrary filenames.
function copyAnalysis(previous,dir,requested,record,editorial){
  const meta=JSON.parse(read(path.join(previous,'input.json')));
  const languages=selection(requested,meta.lang);
  const names=['graph.json','problem.txt','index.txt','prior-lock.json','observations.json','contrasts.json','mapping.json','opening.json','routes.json','results.json'];
  if(meta.questionContext)names.push('question-context.json');
  if(meta.proofMap)names.push('proof-map.json');
  if(meta.editorial&&!editorial)names.push('editorial.json');
  for(const stage of ['scout','decide','hypotheses','design'])for(const suffix of ['.json','-prompt.txt','-run.json']){
    if(stage==='design'&&meta.plan&&suffix==='-run.json')continue;
    names.push(stage+suffix);
  }
  if(meta.release)for(const stage of ['statements','reader-review','source-recheck']){
    if(stage==='source-recheck'&&!fs.existsSync(path.join(previous,'discovery/source-recheck.json')))continue;
    names.push('discovery/'+stage+'.json','discovery/'+stage+'-prompt.txt');
  }
  for(const stage of ['directions-blind','discovery-case','unfold','critique','reconstruction','source-review','reconcile']){
    if(stage==='reconcile'&&!fs.existsSync(path.join(previous,'discovery/reconcile.json')))continue;
    names.push('discovery/'+stage+'.json','discovery/'+stage+'-prompt.txt');
  }
  if(motivated(meta.release)){
    const hashes=JSON.parse(read(path.join(previous,'evidence.json'))).hashes;
    if(hashes['resources.json'])names.push('resources.json');
    if(meta.agentPolicy)for(const key of Object.keys(hashes))
      if(/^discovery\/(?:semantic-lean|(?:rounds\/[12]\/)?(?:semantic-article|challenger))(?:-prompt\.txt|\.json)$/.test(key))names.push(key);
    for(const key of Object.keys(hashes))
      if(/^discovery\/(?:explanation-plan|motivation-review|final-reading|rounds\/[12]\/(?:rewrite|(?:source|reader|motivation)-review))(?:-prompt\.txt|\.json)$/.test(key))names.push(key);
    if(!editorial&&meta.publication?.tokenizer===2)for(const code of languages)
      if(hashes['translations/'+code+'.json'])names.push('translations/'+code+'.json');
  }
  for(const [name] of meta.sources)names.push('src/'+name);
  fs.mkdirSync(dir);
  const next=editorial?{...meta,editorial}:{...meta,publication:{languages,tokenizer:2,parent:record}};
  if(editorial)delete next.publication;
  save(path.join(dir,'input.json'),json(next));
  for(const name of names){
    const f=path.resolve(dir,name);
    check(f.startsWith(path.resolve(dir)+path.sep),'Unsafe input path');
    fs.mkdirSync(path.dirname(f),{recursive:true});
    save(f,read(path.join(previous,name)));
  }
}
module.exports={selection,settings,editions,copyAnalysis,memory};

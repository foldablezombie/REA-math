'use strict';
// Verify a fresh default run independently of how the UI labels its editions.
// Run with: node rea-math/tests/english-publication.js <book> [<book> ...]
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {protect}=require('../scripts/report-text');
const hash=value=>createHash('sha256').update(JSON.stringify(value,null,2)+'\n').digest('hex');
const languages=['en','ko','ja','zh'];
const scripts={en:/[a-zA-Z]/,ko:/\p{Script=Hangul}/u,ja:/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,zh:/\p{Script=Han}/u};
function checkPublication(dir,{parent}={}){
  const read=name=>fs.readFileSync(path.join(dir,name),'utf8');
  const data=name=>JSON.parse(read(name+'.json'));
  const meta=data('input'),summary=data('discovery/summary'),article=data('exposition');
  if(meta.publication.languages.length===1){
    assert.deepEqual(meta.publication.languages,['en']);
    assert.equal(meta.lang,'en');
    assert.equal(summary.lang,'en');
    assert(!fs.existsSync(path.join(dir,'editions.json'))&&!fs.existsSync(path.join(dir,'translations')));
    assert(read('paper.md').startsWith('# '+article.title));
    assert(!read('report.html').includes('id="language"'));
    return {source:'en',translations:{}};
  }
  const {passages,texts,source,languages:available}=data('editions');
  assert.equal(meta.publication.parent,parent,'Unexpected source analysis');
  assert.deepEqual(meta.publication.languages,languages);
  assert.deepEqual(available,languages);
  for(const k of [meta.lang,source,summary.lang,summary.sourceLang])assert.equal(k,'en');
  assert.deepEqual(texts.en,passages);
  assert.equal(article.title,texts.en[0]);
  assert.equal(article.abstract,texts.en[1]);
  for(const unit of article.units)assert(passages.includes(unit.derivation));
  const tokens=passages.map(s=>protect(s,'en',meta.publication.tokenizer??1));
  const sourceHash=hash(passages),baseHash=hash(tokens);
  const translations={};
  for(const lang of languages){
    const suffix=lang==='en'?'':'.'+lang;
    const paper=read('paper'+suffix+'.md'),index=read('PROOF'+suffix+'.md');
    assert(paper.startsWith('# '+texts[lang][0]+'\n\n'+texts[lang][1]+'\n'));
    assert(index.startsWith('# '+meta.target+'\n'));
    for(const body of [paper,index]){
      assert.match(body,scripts[lang]);
      assert.doesNotMatch(body,/⟦\d+⟧/);
    }
    if(lang==='en')continue;
    const pack=data('translations/'+lang);
    assert.equal(pack.from,'en');
    assert.equal(pack.to,lang);
    assert.equal(pack.source,sourceHash);
    assert.equal(pack.base,baseHash);
    assert.equal(pack.values.length,passages.length);
    assert.equal(texts[lang].length,passages.length);
    assert.notEqual(texts[lang][1],article.abstract);
    for(const [i,s] of pack.values.entries()){
      const parts=tokens[i].parts;
      const ids=Array.from(s.matchAll(/⟦(\d+)⟧/g),m=>Number(m[1])).sort((a,b)=>a-b);
      assert.deepEqual(ids,parts.map((_,k)=>k+1),lang+' passage '+i);
      assert.equal(s.replace(/⟦(\d+)⟧/g,(_,n)=>parts[n-1]),texts[lang][i]);
    }
    translations[lang]={from:pack.from,provider:pack.provider,passages:pack.values.length,
      unchanged:passages.filter((s,i)=>s===texts[lang][i]).length};
  }
  return {target:meta.target,source,defaultLanguage:summary.lang,passages:passages.length,
    protectedExpressions:tokens.reduce((n,x)=>n+x.parts.length,0),sourceHash,baseHash,translations};
}
if(require.main===module){
  assert(process.argv.length>2,'Pass a newly generated book folder');
  console.log(JSON.stringify(process.argv.slice(2).map(dir=>checkPublication(dir)),null,2));
}
module.exports=checkPublication;

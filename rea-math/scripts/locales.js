'use strict';
const locales=Object.freeze({ko:require('../i18n/ko.json'),en:require('../i18n/en.json'),ja:require('../i18n/ja.json'),zh:require('../i18n/zh.json')});
const names={ko:'Korean',en:'English',ja:'Japanese',zh:'Simplified Chinese'};
const languages=Object.keys(locales);
const defaultLang='en';
function normalize(code=defaultLang){
  const tag=String(code).trim().toLowerCase().split(/[-_.]/)[0];
  if(!Object.hasOwn(locales,tag))throw Error('Unsupported language '+code+' (ko, en, ja, zh)');
  return tag;
}
const dict=code=>locales[normalize(code)];
const htmlLang=code=>code==='zh'?'zh-Hans':code;
const kind=(t,k)=>({loss:t.loss,counterexample:t.counterexample,sample:t.trial,open:t.remaining})[k];
function localReason(t,s){
  const k=['sameMeasure','sameTest','noFailure','undefinedTest','noWinner'].find(k=>s===locales.ko[k]);
  return k?t[k]:s;
}
function prompts(code,layout=5){
  const language=names[normalize(code)];
  return Object.fromEntries(Object.entries(require('./eight-prompts')).map(([key,text])=>{
    const body=text.replaceAll('Korean',language).replaceAll('a English','an English');
    // Keep the original prompt digests for already published layouts.
    const overview=key==='exposition'&&layout>=5?
      '\nInclude a top-level overview object {result,method,steps:[{id,title,detail}]}. Write for a reader who has never used Lean. State the exact conclusion in one short sentence, preserving hypotheses and scope, then the main idea in one or two plain sentences. Keep result under 320 characters and method under 480. Summarize the proof in 1 to 4 turning points, preferably 3. Each step must use an existing unit id (or entry) in proof order, a natural title up to 100 characters and one useful sentence up to 300 characters explaining what that step buys. Avoid internal names, markup and unsupported claims.':'';
    return [key,body+overview+'\nWrite every human-readable field in '+language+'. Preserve exact Lean quotations, identifiers, JSON keys, enum values and arithmetic syntax.'];
  }));
}
function ui(){
  return dict(process.env.REA_UI_LANG||defaultLang);
}
module.exports={defaultLang,dict,normalize,locales,languages,names,htmlLang,kind,localReason,prompts,ui};

'use strict';
const {ui,normalize}=require('./locales');
function configure(args){
  const ix=args.findIndex(k=>k.startsWith('--ui-lang='));
  if(ix>=0)args.splice(ix,1,'--ui-lang',args[ix].slice(10));
  const i=args.indexOf('--ui-lang');
  if(i===-1)return;
  if(!args[i+1])throw Error('--ui-lang en|ko|ja|zh');
  process.env.REA_UI_LANG=normalize(args.splice(i,2)[1]);
}
function help(){
  const t=ui();
  return [
    require('./project').name+' v0.2.1    Node 22+ · Python 3.9+', '',
    t.usage,
    '  --provider   codex | claude | gemini  (REA_PROVIDER, '+require('./providers').defaultProvider()+')',
    '  --writer     codex | claude | gemini | <exec>',
    '  --reviewer   codex | claude | gemini | <exec>',
    '  decompile <project> <file.lean> <Namespace.theorem> <new-dir> [--lang all|en|ko|ja|zh]',
    '    [--provider <name> | --writer <name|exec>] [--reviewer <name|exec>] [--base https://...]',
    '    [--until directions|scout|decide|hypotheses|design]',
    '  resume-reverse <dir> [--provider <name>] [--reviewer <name|exec>]',
    '  audit-reverse <dir>',
    '  localize <existing-book> <new-book> [--lang all|en|ko|ja|zh] [--provider <name>]',
    '  --lang       '+t.outputLanguage+'  (English + translations · REA_LANG, all)',
    '  --ui-lang    '+t.uiHelp+'  (REA_UI_LANG, en)', '',
    t.savedBook,
    '  audit8 <legacy-dir>','  verify-lean <trusted-project> <dir>', '',
    t.cliHint, '  --help-all   '+t.advanced
  ].join('\n');
}
module.exports={configure,help};

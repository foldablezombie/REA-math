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
    require('./project').name+' v0.2    Node 22+ · Python 3.9+', '',
    t.usage,
    '  --provider   codex | claude | gemini  (REA_PROVIDER, '+require('./providers').defaultProvider()+')',
    '  --writer     codex | claude | gemini | <exec>',
    '  --reviewer   codex | claude | gemini | <exec>',
    '  decompile <project> <file.lean> <Namespace.theorem> <new-dir> [--lang en|ko|ja|zh]',
    '    [--base https://...] [--provider <name> | --writer <name|exec>] [--reviewer <name|exec>] [--memory <file>]',
    '  prepare8 <project> <file.lean> <Namespace.theorem> <new-dir> [--lang en|ko|ja|zh] [--provider <name>]',
    '  --lang       '+t.outputLanguage+'  (REA_LANG, en)',
    '  --ui-lang    '+t.uiHelp+'  (REA_UI_LANG, en)', '',
    t.savedBook,
    '  resume8 <dir> [--provider <name> | --writer <name|exec>] [--reviewer <name|exec>] [--memory <file>] [--until <stage>]',
    '    scout → decide → hypotheses → design → exposition → seal → source → zoom',
    '    → reader → rebuild → grade → revision',
    '  verify-lean <project> <dir>','  publish8 <dir>','  audit8 <dir>','  diff8 <dir> <dir>',
    '  remember8 <dir> <unit> <type> <note> <out> [<previous>]',
    '  replay8 <dir> <out> [--reviewer <name|exec>]','  audit-replay8 <dir> <out>',
    '  test8 <protocol> <article.txt|-> <out> [--reviewer <name|exec>]',
    '  audit-test8 <protocol> <article.txt|-> <out>', '',
    t.cliHint, '  --help-all   '+t.advanced
  ].join('\n');
}
module.exports={configure,help};

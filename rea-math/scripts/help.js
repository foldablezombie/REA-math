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
    require('./project').name+' v'+require('./discovery-stage').version+'    Node 22+ · Python 3.9+', '',
    t.usage,
    '  --version | -V',
    '  --provider   codex | claude | gemini  (REA_PROVIDER, '+require('./providers').defaultProvider()+')',
    '  --writer     codex | claude | gemini | <exec>',
    '  --reviewer   codex | claude | gemini | <exec>',
    '  decompile <project> <file.lean> <Namespace.theorem> <new-dir> [--lang all|en|ko|ja|zh]',
    '    [--provider <name> | --writer <name|exec>] [--reviewer <name|exec>] [--base https://...]',
    '    [--proof-map FILE] [--until question|directions|scout|decide|hypotheses|design|spine|study|draft]',
    '    [--manifest lake-manifest.json --library CHECKOUT [--archive GRAPH.ndjson.gz]]',
    '  resume-reverse <dir> [--provider <name>] [--reviewer <name|exec>]',
    '  audit-reverse <dir>',
    '  annotate-reverse <book> <new-dir> <notes.json>',
    '  rebuild-reverse <v0.2.1-book> <new-dir> [--proof-map FILE] [--plan FILE] [--provider <name>]',
    '  localize <existing-book> <new-book> --lang all|en|ko|ja|zh [--provider <name>]',
    '  --translation-cache <audited 0.2.3, 0.2.4 or 0.2.5 translation folder>',
    '  --lang       '+t.outputLanguage+'  (English only by default. Explicit ko, ja, zh or all adds translations.)',
    '  --ui-lang    '+t.uiHelp+'  (REA_UI_LANG, en)', '',
    t.savedBook,
    '  audit8 <legacy-dir>','  verify-lean <trusted-project> <dir>', '',
    t.cliHint, '  --help-all   '+t.advanced
  ].join('\n');
}
module.exports={configure,help};

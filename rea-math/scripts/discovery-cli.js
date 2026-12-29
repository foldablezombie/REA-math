'use strict';
const path = require('node:path');
const { check } = require('./arithmetic');

// Inject the executor so option parsing never needs to import the pipeline.
module.exports = function cli(cmd, raw, execute) {
  const args = raw.flatMap((x) =>
    /^--(provider|writer|reviewer|lang|base|until|proof-map|lean-ast|plan|archive|manifest|library|translation-cache)=/.test(
      x,
    )
      ? [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)]
      : [x],
  );
  const take = (k) => {
    const i = args.indexOf(k);
    if (i === -1) return;
    check(args[i + 1] && !args[i + 1].startsWith('--'), 'Missing ' + k);
    return args.splice(i, 2)[1];
  };
  if (cmd === 'audit-reverse') {
    check(args.length === 1, 'audit-reverse <book>');
    return execute(args[0], { audit: true });
  }
  if (cmd === 'annotate-reverse') {
    check(args.length === 3, 'annotate-reverse BOOK NEW NOTES.json');
    const [previous, out, file] = args;
    require('./editorial').amend(previous, out, file, execute(previous, { audit: true }));
    return execute(out);
  }
  const writer = take('--provider'),
    reviewer = take('--reviewer'),
    external = take('--writer'),
    until = take('--until');
  check(
    !until ||
      ['question', 'directions', 'scout', 'decide', 'hypotheses', 'design', 'spine', 'study', 'draft'].includes(
        until,
      ),
    'Invalid --until stage',
  );
  const providers = require('./providers');
  if (writer) providers.named(writer);
  check(!writer || !external, 'Choose --provider or --writer');
  const archive = take('--archive'),
    manifest = take('--manifest'),
    library = take('--library');
  check(
    (!manifest && !library && !archive) ||
      (manifest && library && (archive || ['decompile', 'reverse'].includes(cmd))),
    'Pass --manifest and --library together for a new analysis. An archive requires both.',
  );
  const language = require('./report-language');
  let dir, cache;
  const prior = take('--translation-cache');
  if (prior) {
    check(
      ['decompile', 'reverse', 'resume-reverse', 'localize'].includes(cmd),
      'Cache is only for explicitly selected translations',
    );
    const receipt = execute(prior, { audit: true });
    cache = language.memory(prior, receipt);
  }
  if (cmd === 'rebuild-reverse') {
    const map = take('--proof-map'),
      plan = take('--plan');
    check(args.length === 2, 'rebuild-reverse <old> <new> [--proof-map FILE] [--plan FILE]');
    const [previous, out] = args,
      provider = writer || external || providers.defaultProvider();
    const roles = { writer: providers.label(provider), reviewer: providers.label(reviewer || provider) };
    require('./rebuild')(previous, out, execute(previous, { audit: true }), map, plan, roles);
    dir = out;
  } else if (cmd === 'localize') {
    const requested = take('--lang');
    check(requested, 'localize requires --lang ko|ja|zh|all|en');
    check(
      args.length === 2 && !reviewer && !until,
      'localize <existing-book> <new-book> --lang all|en|ko|ja|zh',
    );
    const [previous, out] = args;
    const source = execute(previous, { audit: true });
    language.copyAnalysis(previous, out, requested, source.record);
    dir = out;
  } else if (cmd === 'resume-reverse') {
    check(args.length === 1, 'resume-reverse <book>');
    dir = args[0];
  } else {
    const publication = { languages: language.selection(take('--lang') || 'en'), tokenizer: 2 },
      base = take('--base'),
      leanAst = take('--lean-ast'),
      proofMap = take('--proof-map');
    check(args.length === 4, 'decompile <root> <entry> <target> <book>');
    const [root, entry, target, out] = args;
    const provider = writer || external || providers.defaultProvider();
    const roles = { writer: providers.label(provider), reviewer: providers.label(reviewer || provider) };
    require('./writer').prepare(
      root,
      path.relative(path.resolve(root), path.resolve(root, entry)),
      target,
      out,
      base,
      { eight: true, reverse: true, proofMap, leanAst, lang: 'en', publication, providers: roles, manifest, library },
    );
    dir = out;
  }
  return execute(dir, {
    writer: writer || external,
    reviewer,
    until,
    archive,
    manifest,
    library,
    cache,
  });
};

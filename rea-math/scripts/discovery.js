'use strict';
const { motivated, splitForecast, compareChoices } = require('./release');
const { json } = require('./writer');
const { check } = require('./arithmetic');
const { session, routes, requireText } = require('./discovery-stage');
const { design, windowOf } = require('./discovery-case');
const { explain } = require('./discovery-tree');

function critic(run, ctx, lesson, chain) {
  const seeds = [
    ...new Set([...lesson.references.map((r) => r.name), ...chain.path.map((s) => s.name)]),
  ];
  const excerpts = seeds.map((s) => windowOf(ctx, s, 8500));
  const adaptive = require('./release').adaptive(ctx.meta.release);
  const forecast = require('./release').freshForecast(ctx.meta);
  const split = splitForecast(ctx.meta);
  const variation = compareChoices(ctx.meta) && lesson.variation;
  const grids = variation ? variation.searches.filter(s => s.query.kind === 'grid').map(s => s.query.trial) : [];
  const guidance = require('./prompts/forecast');
  const keys = ['inverse', 'definition', 'simplification', 'path'];
  const applicable = adaptive ? [
    ...(!lesson.affine.skip ? ['inverse'] : []),
    ...(lesson.caseStudy ? ['definition'] : []),
    ...(lesson.simplify ? ['simplification'] : []),
    'path',
    ...(split ? ['validity', 'alignment'] : forecast ? ['turn'] : []),
    ...require('./variation').parts(variation),
  ] : keys;
  const prompt = adaptive ? require('./prompts/adaptive').critique(applicable)
    : require('./prompts/research').critique;
  return run.request(
    'critique',
    prompt + (split ? guidance.splitCritique : forecast ? guidance.critique : '') +
      (variation ? require('./prompts/variation').critique : ''),
    { 'study.json': json(lesson), 'path.json': json(chain), 'excerpts.json': json(excerpts),
      ...(grids.length ? { 'experiments.json': json(ctx.trials.spec.filter(h => grids.includes(h.id))) } : {}),
      ...(forecast ? { 'problem.txt': ctx.get('problem.txt'), 'prior.json': ctx.get('discovery/directions-blind.json'),
        'frozen.json': ctx.get('discovery/spine-lock.json') } : {}) },
    (v) => {
      if (adaptive) check(Object.keys(v).length === applicable.length, 'Review only applicable parts');
      for (const k of applicable) {
        requireText(v[k], 'reason next');
        check(['supported', 'uncertain', 'conflict'].includes(v[k].status), 'Unknown status');
      }
    },
    true,
  );
}
function execute(dir, opts = {}) {
  const prepared = require('./writer').input(dir);
  const { meta } = prepared;
  check(meta.analysis === 'reverse', 'Expected a reverse-engineering run');
  if (opts.until === 'question') {
    const context = meta.questionContext
      ? JSON.parse(require('./writer').read(require('node:path').join(dir, 'question-context.json'))) : null;
    return { problem: meta.problem, definitions: context?.definitions.map(d => d.name) || [],
      definitionMissing: context?.definitionMissing ?? null, revision: context?.library?.revision ?? null };
  }
  const run = session(dir, opts),
    strategy = routes(run);
  if (opts.until === 'directions') return { preferred: strategy.preferred };
  const { stopped, ctx } = require('./pipeline/research').research(dir, opts, prepared);
  if (stopped) return stopped;
  const modern = motivated(meta.release);
  if (modern) require('./resource-index').load(run, ctx, opts);
  if (meta.release) ctx.structure = require('./proof-structure').prepare(run, ctx);
  if (opts.until === 'spine') return { claims: ctx.structure.spine.length };
  // Earlier books froze the article before the mathematical study.
  // Replaying them must preserve that order and their original prompts.
  let article;
  if (!modern) {
    article = meta.release
      ? require('./hybrid-analysis').reconstruct(run, ctx)
      : require('./reverse-analysis')(run, ctx);
  }
  const lesson = design(run, ctx, strategy),
    chain = explain(run, ctx, lesson);
  const critique = critic(run, ctx, lesson, chain);
  const split = splitForecast(meta);
  const assessment = split ? require('./discovery-path').assessment(lesson.turn, critique) : null;
  const variation = compareChoices(meta) && lesson.variation
    ? require('./variation').reviewed(lesson.variation, assessment, critique) : null;
  if (opts.until === 'study') return { depth: chain.path.length,
    ...(variation ? { variation: require('./variation').record(variation, critique) } : {}),
    ...(split ? { turn: lesson.turn, review: { validity: critique.validity, alignment: critique.alignment }, assessment }
      : require('./release').freshForecast(meta) ? { turn: lesson.turn, review: critique.turn } : {}) };
  const study = { lesson: variation ? { ...lesson, variation } : lesson, critique, chain, ...(split ? { assessment } : {}) };
  if (modern) article = require('./motivated').reconstruct(run, ctx, study, opts);
  if (opts.until === 'draft') return { draft: true };
  return require('./reverse-publish')(run, ctx, { ...article, lesson, chain, critique, strategy, ...(variation ? { variation } : {}) }, opts);
}
function cli(cmd, raw) {
  return require('./discovery-cli')(cmd, raw, execute);
}
module.exports = { cli, execute, critic };

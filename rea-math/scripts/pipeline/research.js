'use strict';
const { input, json } = require('../writer');
const { digest } = require('../lean');
const { check } = require('../arithmetic');
const { compute, experiments } = require('../trials');
const { session } = require('./stages');
const { prepareDesign } = require('./design');

// Both reverse books and historical v8 use layout 8 for the first four stages.
// The caller owns the continuation. Only the first two stages are proof-blind.
function research(dir, opts, prepared = input(dir)) {
  const { graph: g, meta } = prepared;
  check(meta.version === 8, '8.0 입력 필요');
  const adaptive = require('../release').adaptive(meta.release);
  const stages = session(dir, opts, meta);
  const { verify, records, hashes, get, put, stage, choices, required } = stages;
  const src = ['index.txt', ...g.modules.map((m) => 'src/' + m.file)];
  const model = { nodes: [{ name: 'problem' }] };
  const assess = (x) => compute(x?.skip ? x : [x], model);
  const scout = stage('scout', ['problem.txt'], (v) => {
    required(v, adaptive && v.experiment?.skip
      ? 'problem reduction criterion uncertainty'
      : 'problem reduction criterion observable reject uncertainty');
    choices(v.routes, null, 'construction', true, adaptive);
    assess(v.experiment);
    if (!v.experiment.skip)
      check(
        json(v.experiment.candidates.map((x) => x.label)) === json(v.routes.map((x) => x.label)),
        '사전 모형과 후보가 다릅니다.',
      );
  });
  const observations = assess(scout.experiment);
  put('observations.json', json(observations));
  if (opts.until === 'scout') return { stopped: { points: observations.trials[0]?.points || 0 } };
  const decision = stage('decide', ['problem.txt', 'scout.json', 'observations.json'], (v) => {
    required(v, adaptive && scout.routes.length === 1 ? 'reason' : 'reason rival falsifier');
    choices(scout.routes, v.preferred, 'construction', true, adaptive);
  });
  const prior = {
    ...scout,
    ...decision,
    statement: meta.problem,
    scope: 'statement-and-definitions',
    inputs: {
      scout: hashes['scout.json'],
      results: hashes['observations.json'],
      decision: hashes['decide.json'],
    },
    origin: [records.scout, records.decide],
  };
  put('prior-lock.json', json(prior));
  if (opts.until === 'decide') return { stopped: { preferred: decision.preferred } };
  if (meta.proofMap && !meta.reuse) {
    const projected = require('../proof-index').load(dir, meta, g);
    const { roles } = projected.proof;
    const lines = [
      'From each reachable declaration to its project references. T type, V value, TV both, combined unknown.',
    ];
    for (const n of projected.g.nodes)
      if (Object.hasOwn(projected.g.routes, n.name))
        lines.push(n.name + ' -> ' + n.deps.map((k) => roles[n.name][k] + ' ' + k).join(', '));
    put('proof-index.txt', lines.join('\n') + '\n');
    src.push('proof-index.txt');
  }
  stage('hypotheses', [...src, 'prior-lock.json'], (v) => compute(v, g));
  const trials = experiments(dir, g, !verify);
  hashes['results.json'] = digest(get('results.json'));
  if (opts.until === 'hypotheses') return { stopped: { experiments: trials.spec.length } };
  const result = prepareDesign(
    {
      dir,
      g,
      meta,
      opts,
      ...stages,
      prior,
      observations,
      trials,
      src,
    },
    prepared,
  );
  if (opts.until === 'design') return { stopped: { mapped: result.design.units.length } };
  return result;
}
module.exports = { research };

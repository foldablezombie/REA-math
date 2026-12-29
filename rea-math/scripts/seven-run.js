'use strict';
const { input, json } = require('./writer');
const { digest } = require('./lean');
const { check } = require('./arithmetic');
const { compute, experiments } = require('./trials');
const { session } = require('./pipeline/stages');
function run(dir, opts = {}) {
  const { graph: g, meta } = input(dir);
  check(meta.version === 7, '7.0 입력 필요');
  const { verify, records, hashes, get, has, put, stage, choices, required } = session(dir, opts, meta);
  const src = ['index.txt', ...g.modules.map((m) => 'src/' + m.file)];
  const scout = stage('scout', ['problem.txt'], (v) => {
    required(v, 'problem reduction criterion reason uncertainty');
    choices(v.routes, v.preferred, 'construction', true);
  });
  put(
    'prior-lock.json',
    json({
      statement: meta.problem,
      scout: hashes['scout.json'],
      scope: 'Target and definitions. No proof files supplied to the scout stage.',
      preferred: scout.preferred,
      origin: records.scout,
    }),
  );
  if (opts.until === 'scout') return { prior: scout.preferred };
  stage('hypotheses', [...src, 'scout.json'], (v) => compute(v, g));
  const trials = experiments(dir, g, !verify);
  hashes['results.json'] = digest(get('results.json'));
  if (opts.until === 'hypotheses') return { experiments: trials.spec.length };
  const next = require('./seven');
  return next({
    dir,
    g,
    meta,
    opts,
    records,
    hashes,
    scout,
    trials,
    src,
    get,
    has,
    put,
    stage,
    choices,
    required,
  });
}
module.exports = run;

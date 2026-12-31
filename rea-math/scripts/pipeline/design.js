'use strict';
const { context, mapUnits } = require('./context');
const { json } = require('../writer');
const { check } = require('../arithmetic');
const { probe } = require('../trials');
function validateOpening(ctx, d, api, checkLab) {
  const o = d.opening;
  api.required(o, 'question criterion selected decision limit bridge prior anchor consumer quote lab');
  api.choices(o.choices, o.selected, 'mechanism comparison', false, require('../release').adaptive(ctx.meta.release));
  check(new Set(o.choices.map((v) => v.mechanism.trim())).size === o.choices.length, '구성이 서로 같음');
  check(o.question !== o.decision, '문제에 결론을 넣지 마세요.');
  check(
    ctx.routes[o.anchor]?.includes(o.consumer) || (o.anchor === ctx.g.target && o.consumer === o.anchor),
    '출발점의 사용처 불일치 ' + o.anchor + ' → ' + o.consumer,
  );
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  check(
    norm(o.quote).length >= 5 && norm(ctx.anchor(o.anchor).code).includes(norm(o.quote)),
    '출발점 인용 불일치 ' + o.quote,
  );
  checkLab(o.lab, ctx.trials);
  mapUnits(ctx, d.units);
  check(
    d.units.every((m) => m.id !== 'entry'),
    'entry는 출발점 전용',
  );
}
const risks = ['scope', 'sign', 'quantifier', 'limit', 'representation', 'definition', 'direct'];
function separate(spec, g, minimize = false) {
  return spec.map((h) => {
    const samples = [];
    probe(h, g, samples);
    const points = minimize ? require('../counterexamples').byHeight(samples) : samples;
    const pairs = [];
    for (let i = 0; i < h.candidates.length; i++)
      for (let j = i + 1; j < h.candidates.length; j++) {
        let best = null,
          count = 0,
          undefinedPairs = 0;
        for (const { point, rows } of points) {
          if (!rows[i] || !rows[j]) {
            undefinedPairs++;
            continue;
          }
          const stronger = [i, j].find((k) => rows[k].every((x) => x[2]));
          if (stronger === undefined) continue;
          const weaker = stronger === i ? j : i;
          const test = rows[weaker].findIndex((x) => !x[2]);
          if (test < 0) continue;
          count++;
          const shared = rows[weaker].filter((x) => x[2]).length;
          if (!best || (!minimize && shared > best.shared))
            best = {
              point,
              shared,
              pass: h.candidates[stronger].label,
              fail: h.candidates[weaker].label,
              condition: h.tests[test].label,
              op: h.tests[test].op,
              positive: rows[stronger][test].slice(0, 2),
              negative: rows[weaker][test].slice(0, 2),
            };
        }
        pairs.push({
          candidates: [h.candidates[i].label, h.candidates[j].label],
          count,
          undefinedPairs,
          best,
        });
      }
    return { id: h.id, points: samples.length, pairs,
      ...(minimize ? { order: 'rational-height-then-lexicographic' } : {}) };
  });
}
function design(ctx, d, api) {
  validateOpening(ctx, d, api, (kind, trials) => {
    check(kind === (trials.spec.length ? 'grid' : 'none'), '일반 실험 또는 실험 없음만 사용');
    if (kind === 'grid') check(trials.result.trials.length, '유한 실험이 없다면 none을 선택하세요.');
  });
  for (const u of d.units) {
    api.required(u, 'demand risk');
    check(risks.includes(u.risk), 'risk 분류 확인 ' + u.id);
  }
}
function prepareDesign(api, prepared) {
  const { dir, g, src, put, stage, trials, prior } = api;
  const ctx = context(dir, trials, prepared);
  const minimize = require('../release').compareChoices(api.meta);
  const contrasts = {
    prior: separate(prior.experiment.skip ? [] : [prior.experiment], { nodes: [{ name: 'problem' }] }, minimize),
    proof: separate(trials.spec, g, minimize),
  };
  put('contrasts.json', json(contrasts));
  put('routes.json', json(ctx.routes));
  const core = [...src, 'prior-lock.json', 'hypotheses.json', 'results.json', 'contrasts.json'];
  if (api.meta.proofMap && api.meta.reuse && !api.meta.plan) core.push('proof-map.json');
  const d = stage('design', [...core, 'routes.json'], (v) => design(ctx, v, api));
  put('mapping.json', json(d.units));
  put('opening.json', json(d.opening));
  return { api, ctx, core, design: d, contrasts };
}
module.exports = { prepareDesign, validateOpening, design, separate, risks };

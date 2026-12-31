'use strict';
// Search only finite data. Model responses select tests and labels, never code.
const { check, rational, cmp } = require('./arithmetic');
const { probe } = require('./trials');

// A total order independent of the order in which the domain lists were written.
// Reduced rational height first, numeric lexicographic order in domain key order next.
function byHeight(samples) {
  const ranked = samples.map(sample => {
    const values = Object.values(sample.point).map(rational);
    const height = values.reduce((sum, q) => sum + (q.n < 0n ? -q.n : q.n) + q.d, 0n);
    return { sample, values, height };
  });
  ranked.sort((a, b) => {
    if (a.height !== b.height) return a.height < b.height ? -1 : 1;
    for (const [i, v] of a.values.entries()) {
      const delta = cmp(v, b.values[i]);
      if (delta) return delta < 0n ? -1 : 1;
    }
    return 0;
  });
  return ranked.map(r => r.sample);
}

function* permutations(prefix, rest) {
  if (!rest.length) yield prefix;
  for (const x of rest) yield* permutations([...prefix, x], rest.filter(y => x !== y));
}

// All labels depend only on order. A rise/fall is a comparison between
// ANY two positions. A run extends only from the immediate predecessor.
function ranks(xs, first, second) {
  const labels = [], longest = [], groups = new Map();
  const failed = {};
  const lose = (test, ...indices) => { failed[test] ??= indices.map(i => i + 1); };
  for (const [i, x] of xs.entries()) {
    const max = [1, 1], counts = [1, 1], runs = [1, 1];
    for (let j = 0; j < i; j++) {
      const d = xs[j] < x ? 0 : 1;
      max[d] = Math.max(max[d], longest[j][d] + 1);
      counts[d]++;
      if (j === i - 1) runs[d] = labels[j][d] + 1;
    }
    longest.push(max);
    const a = first === 'up' ? max[0] : first === 'runUp' ? runs[0] : counts[0];
    groups.set(a, (groups.get(a) || 0) + 1);
    const b = second === 'group' ? groups.get(a)
      : second === 'down' ? max[1] : second === 'runDown' ? runs[1] : counts[1];
    // Every shorter positive length is attained by a suffix of a longest chain.
    if (a > max[0] || b > max[1]) lose('attained', i);
    for (let j = 0; j < i; j++) {
      const [u, v] = labels[j];
      if (u === a && v === b) lose('distinct', j, i);
      if (xs[j] < x && u >= a) lose('rise', j, i);
      if (xs[j] > x && v >= b) lose('fall', j, i);
    }
    labels.push([a,b]);
  }
  return { labels, failed };
}

function search(query, trials = [], graph) {
  const { kind, keep, drop, target, bridge } = query;
  const order = kind === 'order';
  check(order || kind === 'grid', 'Unknown finite search');
  const fields = order ? ['first','second','limit'] : ['trial','candidate'];
  check(Object.keys(query).every(k => ['kind','bridge','keep','drop','target',...fields].includes(k)),
    'Supply only the search specification, never a witness or result');
  check(typeof bridge === 'string' && bridge.trim() && bridge.length <= 1200, 'Explain the finite model in bridge');
  const trial = !order && trials.find(t => t.id === query.trial);
  if (order) {
    check(['up','runUp','countUp'].includes(query.first) &&
      ['down','runDown','countDown','group'].includes(query.second), 'Invalid order labels');
    check(Number.isInteger(query.limit) && query.limit >= 1 && query.limit <= 8, 'Order limit must be 1–8');
  } else {
    check(trial && Number.isInteger(query.candidate) && query.candidate >= 1 &&
      query.candidate <= trial.candidates.length, 'Unknown trial or candidate');
  }
  const keys = order ? ['rise','fall','attained','distinct'] : trial.tests.map((_, i) => i + 1);
  check(Array.isArray(keep) && Array.isArray(drop) && keep.length + drop.length < keys.length,
    'List retained and dropped tests separately');
  const tests = [...keep, ...drop, target];
  check(new Set(tests).size === tests.length && tests.every(k => keys.includes(k)),
    'Retained, dropped and target tests must exist and be disjoint');

  const result = {
    order: order ? 'length-then-lexicographic' : 'rational-height-then-lexicographic',
    examined: 0, undefined: 0, before: { eligible: 0, failures: 0 }, after: { eligible: 0, failures: 0 },
    minimum: null, addedFailure: null, addedSuccess: null,
  };
  // Check the SAME target before and after dropping a premise. The first
  // failure may already have existed, so record newly admitted cases apart.
  function visit(point, passes, details) {
    result.examined++;
    if (!passes) { result.undefined++; return; }
    if (!keep.every(passes)) return;
    const violated = drop.filter(k => !passes(k));
    const ok = passes(target);
    const witness = () => ({ point, violated, ...details() });
    result.after.eligible++;
    if (!ok) {
      result.after.failures++;
      result.minimum ??= witness();
    }
    if (!violated.length) {
      result.before.eligible++;
      if (!ok) result.before.failures++;
    } else if (ok) result.addedSuccess ??= witness();
    else result.addedFailure ??= witness();
  }
  if (order) {
    for (let n = 1; n <= query.limit; n++) {
      for (const xs of permutations([], Array.from({length:n}, (_,i) => i+1))) {
        const row = ranks(xs, query.first, query.second);
        visit(xs, k => !row.failed[k], () => row);
      }
    }
  } else {
    const samples = [];
    probe(trial, graph, samples);
    for (const { point, rows } of byHeight(samples)) {
      const row = rows[query.candidate - 1];
      visit(point, row && (k => row[k-1][2]), () => ({
        comparisons: tests.map(k => [k, row[k-1][0], trial.tests[k-1].op, row[k-1][1], row[k-1][2]]),
      }));
    }
  }
  return result;
}
module.exports = { byHeight, search };

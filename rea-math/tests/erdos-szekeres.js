'use strict';
// The archived trial tests the *source* construction. Failure on one of
// its stronger conditions need not refute the proposed counting argument.
const assert = require('node:assert/strict');
const { compute } = require('../scripts/trials');
const { bind, assessment, prediction } = require('../scripts/discovery-path');
const { splitForecast, version } = require('../scripts/release');
const [h] = structuredClone(require('../../docs/erdos-szekeres/hypotheses.json'));
const graph = { nodes: h.refs.map(name => ({ name })) };
const trials = () => JSON.parse(JSON.stringify(compute([h], graph).trials));
assert.deepEqual(trials(), require('../../docs/erdos-szekeres/results.json').trials);

// G counts occurrences of the same increasing rank up to this position.
h.candidates.push({ label: 'Group ordinal', values: {
  ...h.candidates[2].values,
  dB: '1+max(0,1-abs(iB-iA))',
  dC: '1+max(0,1-abs(iC-iA))+max(0,1-abs(iC-iB))',
} });
const [{ points, results }] = trials();
assert.equal(points, 27);
assert.deepEqual(results.map(r => r.passed), [19, 19, 27, 23]);
assert.deepEqual(results[3].conditions.map(c => c.failures), [4, 0, 0, 0, 0]);
assert.deepEqual(results[3].conditions[0].witness.point, { a: '4', b: '2', c: '3' });
const expanded = structuredClone(h);
h.tests = h.tests.slice(2);
assert.deepEqual(trials()[0].results.map(r => r.passed), [19, 27, 27, 27]);

// Independent check on longer inputs. Adjacent runs survive all triples
// under the weaker tests, but repeat the label (2,1) at positions 2 and 4.
function labels(xs) {
  const ranks = [], groups = [], runs = [];
  for (const [i, x] of xs.entries()) {
    const rank = 1 + Math.max(0, ...ranks.filter((_, j) => xs[j] < x));
    ranks.push(rank);
    groups.push([rank, ranks.filter(r => r === rank).length]);
    runs.push([i && xs[i-1] < x ? runs[i-1][0] + 1 : 1, i && xs[i-1] > x ? runs[i-1][1] + 1 : 1]);
  }
  return { groups, runs };
}
assert.deepEqual(labels([4, 2, 3]).groups, [[1, 1], [1, 2], [2, 1]]);
const collision = labels([1, 3, 2, 4]);
assert.deepEqual(collision.runs[1], [2, 1]);
assert.deepEqual(collision.runs[1], collision.runs[3]);
assert.notDeepEqual(collision.groups[1], collision.groups[3]);
function* permutations(xs) {
  if (!xs.length) yield [];
  for (const x of xs) for (const rest of permutations(xs.filter(y => x !== y))) yield [x, ...rest];
}
const distinct = pairs => new Set(pairs.map(String)).size === pairs.length;
for (const [n, expected] of [[3, 0], [4, 10], [8, 40066]]) {
  let failures = 0;
  for (const xs of permutations(Array.from({ length: n }, (_, i) => i + 1))) {
    const { groups, runs } = labels(xs);
    assert(distinct(groups));
    if (!distinct(runs)) failures++;
  }
  assert.equal(failures, expected);
}

// Source window from the mathlib paired definition cited in docs/erdos-szekeres.
// These are mock model judgments, not classifications inferred from trial counts.
const name = 'Theorems100.paired';
const quote = 'maxDecSequencesTo f i';
const windows = [{ name, file: 'AscendingDescendingSequences.lean', start: 118, end: 119,
  code: 'private noncomputable def paired (f : α → β) (i : α) : ℕ × ℕ :=\n  (maxIncSequencesTo f i, maxDecSequencesTo f i)' }];
const structure = {
  scopeInfo: { choices: { definitionMissing: false } },
  clauses: [{ id: 'labels.1', source: name, claimId: 'labels' }],
  spine: [{ id: 'labels', anchor: name, consumer: 'Theorems100.paired_injective' }],
};
const prior = { preferred: 'group', routes: [
  { id: 'group', basis: 'Injective f', title: 'Group by increasing rank',
    construction: 'Number each position in its group', next: 'Count the available pairs',
    prediction: 'The pair of increasing rank and group ordinal distinguishes all positions and both lengths are attained' },
  { id: 'run', prediction: 'Consecutive run lengths distinguish all positions' },
] };
prediction(prior.routes[0], { statement: '(hf : Injective f)', variables: [], definitions: [] });
const turn = { route: 'group', clause: 'labels.1', constraint: 'Separate positions with attainable lengths',
  validity: { status: 'valid', argument: 'Equal increasing ranks force a decrease by extension and distinctness. Each group prefix realizes its ordinal as a decreasing length. Different groups differ in rank and within each group the ordinal increases.' },
  alignment: { status: 'different', reason: 'Lean maximizes over all decreasing subsequences ending here. The prediction only counts members of this group.' },
  retained: 'The first coordinate separates different groups.',
  idea: 'Extending a longest decreasing subsequence separates even positions in different groups when their values fall.',
  action: { source: name, quote } };
const split = splitForecast({ release: version });
assert(split);
assert(!splitForecast({ release: '0.2.8' }));
assert(!splitForecast({ release: version, reuse: {} }));
const compare = (changes = {}, frozen = prior) =>
  bind({ ...turn, ...changes }, frozen, structure, windows, undefined, split);
const grouped = compare();
assert.equal(grouped.action.quote, quote);
assert.equal(grouped.cost, null);
assert(!Object.hasOwn(grouped, 'obstacle'));
const supported = { status: 'supported' };
const both = { validity: supported, alignment: supported };
assert.deepEqual(assessment(grouped, both), { validity: 'valid', alignment: 'different' });
assert.deepEqual(assessment(grouped, { ...both, validity: { status: 'conflict' } }),
  { validity: 'unresolved', alignment: 'different' });
assert.deepEqual(assessment(grouped, { ...both, alignment: { status: 'uncertain' } }),
  { validity: 'valid', alignment: 'unresolved' });
const run = compare({ route: 'run',
  validity: { status: 'invalid', refutation: 'On 1,3,2,4 both 3 and 4 have consecutive lengths (2,1).' },
  alignment: { status: 'different', reason: 'Lean permits gaps between terms.' } }, { ...prior, preferred: 'run' });
assert.deepEqual(assessment(run, both), { validity: 'invalid', alignment: 'different' });

assert.throws(() => compare({ route: 'run' }), /preferred/);
assert.throws(() => compare({ status: 'redirected' }), /separate/);
assert.throws(() => compare({ action: null }), /source/);
assert.throws(() => compare({ action: { source: name, quote: 'α → β' } }), /body/);
assert.throws(() => compare({ validity: { status: 'valid', gap: 'Only 27 samples' } }), /argument/);
assert.throws(() => compare({ validity: { status: 'invalid', argument: 'Different' } }), /refutation/);
assert.throws(() => compare({ validity: { status: 'valid', argument: turn.alignment.reason } }), /independent/);
assert.throws(() => compare({ validity: { status: 'valid', argument: 'Good', refutation: 'Bad' } }), /exactly/);
assert.throws(() => compare({ alignment: { status: 'invalid', reason: 'Different' } }), /alignment/);
structure.scopeInfo.choices.definitionMissing = true;
assert.throws(() => compare(), /unresolved/);
const unknown = compare({ action: null, validity: { status: 'unresolved', gap: 'Missing target definition' },
  alignment: { status: 'unresolved', reason: 'Cannot locate the decisive step' } });
assert.deepEqual(assessment(unknown, both), { validity: 'unresolved', alignment: 'unresolved' });
require('./erdos-book')(windows[0], prior.routes[0], grouped, expanded);
console.log('Erdős–Szekeres · 27 archived triples, run collision and independent forecast judgments OK');

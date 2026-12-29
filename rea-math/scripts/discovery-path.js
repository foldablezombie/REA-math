'use strict';
const { check } = require('./arithmetic');
const { digest, mask } = require('./lean');
const { requireText } = require('./discovery-stage');
const { sections } = require('./pipeline/review');
const norm = text => text.replace(/\s+/g, ' ').trim();

function prediction(route, context) {
  requireText(route, 'basis prediction');
  const basis = norm(route.basis);
  const excerpts = [
    { kind: 'statement', text: context.statement },
    ...context.variables.map(text => ({ kind: 'binder', text })),
    ...context.definitions.flatMap(d => [...d.variables, d.code].map(text =>
      ({ kind: 'definition', name: d.name, origin: d.origin, file: d.file, start: d.start, end: d.end, text }))),
  ];
  const found = excerpts.find(e => norm(e.text).includes(basis));
  check(basis.length <= 280 && (basis.length >= 3 || basis === norm(context.statement)) &&
    found, 'Quote a literal starting point from the problem');
  check(![basis, route.title, route.construction, route.next].map(norm).includes(norm(route.prediction)),
    'Give a distinct, testable mathematical prediction');
  const { text, ...location } = found;
  return { ...location, quote: basis };
}

// Reproduce the substring check recorded by pre-syntax books.
function legacyValue(text) {
  const code = mask(text);
  let depth = 0;
  for (let i = 0; i < code.length; i++) {
    if (!depth && code.startsWith(':=', i)) return norm(code.slice(i + 2));
    if ('([{⦃'.includes(code[i])) depth++;
    if (')]}⦄'.includes(code[i]) && --depth < 0) break;
  }
  return '';
}

function bind(turn, prior, structure, windows, complete = w => w.code) {
  requireText(turn, 'route clause status constraint retained idea');
  const { route, clause, status, constraint, retained, obstacle, idea, cost, action } = turn;
  check(prior.routes.some(r => r.id === route) && (prior.preferred === null || route === prior.preferred), 'Use the frozen preferred route');
  const condition = structure.clauses.find(c => c.id === clause);
  check(condition, 'Unknown discovery clause');
  const claim = structure.spine.find(c => c.id === condition.claimId);
  check(['aligned', 'refined', 'redirected', 'unresolved'].includes(status), 'Invalid discovery status');
  check(!structure.scopeInfo.choices.definitionMissing || status === 'unresolved',
    'Missing named definition requires unresolved');
  check(norm(idea) !== norm(constraint), 'Derive the construction from the constraint');
  if (status === 'aligned') check(obstacle === null && cost === null, 'Direct match needs no detour');
  else {
    requireText(turn, 'obstacle');
    if (status === 'unresolved') check(cost === null, 'Unknown cost must be null');
    else {
      requireText(turn, 'cost');
      check(new Set([constraint, obstacle, idea, cost].map(norm)).size === 4,
        'Distinguish the demand, obstacle, construction and cost');
    }
  }
  let passage = null;
  if (action !== null || status !== 'unresolved') {
    requireText(action, 'source quote');
    const w = windows.find(x => x.name === action.source);
    check(w && [condition.source, claim.anchor, claim.consumer].includes(w.name), 'Unrelated proof action');
    const q = norm(action.quote);
    const body = complete ? null : legacyValue(w.code);
    check(q.length <= 280 && !/^(?:by|exact|apply|refine|show|sorry|admit|_)$/.test(q) &&
      (complete ? require('./declaration').quotedValue(w, q, complete(w))
        : (q.length >= 3 || q === body) && body.includes(q)), 'Quote the actual proof or definition body');
    passage = { name: w.name, file: w.file, start: w.start, end: w.end, quote: q };
  }
  return { route, selectedBeforeProof: prior.preferred !== null, clause, claimId: claim.id,
    status, constraint, retained, obstacle, idea, cost, action: passage };
}

function review(rows, model, id) {
  const i = rows.findIndex(row => row.id === id);
  const max = sections(model.units[i]).length;
  const pair = rows[i].motivation;
  check(Array.isArray(pair) && pair.length === 2 &&
    pair.every(n => Number.isInteger(n) && n >= 0 && n <= max) &&
    (!pair[1] || pair[0] <= pair[1]), 'Expected ordered motivation paragraph numbers for ' + id);
}
function flagGap(row) {
  if (!row.motivation.includes(0) || row.gap) return row;
  return { ...row, status: 'uncertain', gap: 'Missing mathematical demand or motivation for the construction' };
}

function record(ctx, data) {
  const { lesson: { turn }, strategy, supplement, review, critique } = data;
  const index = supplement.links.findIndex(u => u.id === turn.claimId);
  const unit = supplement.links[index];
  const claim = supplement.spine.find(c => c.id === turn.claimId);
  const byNumber = n => unit.paragraphs[n - 1] || null;
  const [need, idea] = review[index].motivation.map(byNumber);
  const forecast = strategy.routes.find(r => r.id === turn.route);
  const support = unit.claims.find(c => c.clause === turn.clause).paragraph;
  return {
    kind: 'reconstructed-motivation',
    locks: { question: ctx.meta.problem, context: ctx.meta.questionContext,
      directions: digest(ctx.get('discovery/directions-lock.json')), spine: supplement.lock },
    forecast, basis: prediction(forecast, JSON.parse(ctx.get('question-context.json'))),
    turn, condition: supplement.clauses.find(c => c.id === turn.clause), claim,
    article: { need, idea, support, hash: supplement.rounds.article },
    critique: critique.turn, sourceReview: review[index].status,
  };
}
module.exports = { prediction, bind, review, flagGap, record };

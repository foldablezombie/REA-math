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

function legacyTurn(turn, missing) {
  const { status, constraint, retained, obstacle, idea, cost } = turn;
  check(['aligned', 'refined', 'redirected', 'unresolved'].includes(status), 'Invalid discovery status');
  check(!missing || status === 'unresolved', 'Missing named definition requires unresolved');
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
  return { status, constraint, retained, obstacle, idea, cost };
}

const evidence = { valid: 'argument', invalid: 'refutation', unresolved: 'gap' };
function separateTurn(turn, missing) {
  const { validity, alignment, constraint, retained, idea, cost = null } = turn;
  check(!Object.hasOwn(turn, 'status') && !Object.hasOwn(turn, 'obstacle'),
    'Use separate validity and alignment judgments without a shared status or obstacle');
  requireText(validity, 'status');
  check(Object.hasOwn(evidence, validity.status), 'Invalid prediction validity');
  const field = evidence[validity.status];
  requireText(validity, field);
  check(Object.keys(validity).length === 2, 'Supply exactly one validity argument, refutation or gap');
  requireText(alignment, 'status reason');
  check(['aligned', 'refined', 'different', 'unresolved'].includes(alignment.status) &&
    Object.keys(alignment).length === 2, 'Invalid source alignment');
  check(norm(validity[field]) !== norm(alignment.reason), 'Give independent reasons for validity and alignment');
  check(!missing || (validity.status === 'unresolved' && alignment.status === 'unresolved'),
    'Missing named definition requires unresolved judgments');
  if (cost !== null) requireText(turn, 'cost');
  return { validity, alignment, constraint, retained, idea, cost };
}

// A critique judges the proposed classification. Supporting a refutation
// therefore confirms "invalid". A disputed axis cannot settle the other.
function assessment(turn, critique) {
  const result = key => critique[key].status === 'supported' ? turn[key].status : 'unresolved';
  return { validity: result('validity'), alignment: result('alignment') };
}

function bind(turn, prior, structure, windows, complete = w => w.code, split = false) {
  requireText(turn, 'route clause constraint retained idea');
  const { route, clause, constraint, idea, action } = turn;
  check(prior.routes.some(r => r.id === route) && (prior.preferred === null || route === prior.preferred), 'Use the frozen preferred route');
  const condition = structure.clauses.find(c => c.id === clause);
  check(condition, 'Unknown discovery clause');
  const claim = structure.spine.find(c => c.id === condition.claimId);
  check(norm(idea) !== norm(constraint), 'Derive the construction from the constraint');
  const details = (split ? separateTurn : legacyTurn)(turn, structure.scopeInfo.choices.definitionMissing);
  const alignment = split ? details.alignment.status : details.status;
  let passage = null;
  if (action !== null || alignment !== 'unresolved') {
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
    ...details, action: passage };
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
    ...(require('./release').splitForecast(ctx.meta)
      ? { critique: { validity: critique.validity, alignment: critique.alignment }, assessment: assessment(turn, critique) }
      : { critique: critique.turn }),
    ...(data.variation ? { variation: require('./variation').record(data.variation, critique) } : {}),
    sourceReview: review[index].status,
  };
}
module.exports = { prediction, bind, review, flagGap, record, assessment };

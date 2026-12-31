'use strict';
const { check } = require('./arithmetic');
const { requireText } = require('./discovery-stage');
const { search } = require('./counterexamples');

function shape(value, keys) {
  const fields = keys.split(' ');
  check(value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === fields.length && fields.every(k => Object.hasOwn(value, k)),
    'Expected exactly ' + keys);
}
const norm = text => text.trim().replace(/\s+/g, ' ');
function distinct(...texts) {
  check(new Set(texts.map(norm)).size === texts.length, 'Give distinct mathematical reasons');
}

function removal(row, context) {
  const evidence = { survives: 'argument', fails: 'refutation', unresolved: 'gap' };
  check(['method','hypothesis'].includes(row?.scope) && typeof row.status === 'string' &&
    Object.hasOwn(evidence, row.status), 'Give a scoped condition removal and outcome');
  const fields = 'condition retained effect ' + evidence[row.status];
  const hypothesis = row.scope === 'hypothesis';
  shape(row, 'scope status ' + fields + (hypothesis ? ' quote' : ''));
  requireText(row, fields);
  if (hypothesis) {
    requireText(row, 'quote');
    const q = norm(row.quote);
    check(q.length >= 3 && q.length <= 280 && context &&
      [context.statement, ...context.variables].some(text => norm(text).includes(q)),
      'Quote the removed premise from the frozen statement or its binders');
  }
  distinct(row.condition, row.retained, row.effect, row[evidence[row.status]]);
  return row;
}

// The study names comparable obligations and supplies each derivation separately.
// Derive the intersection and differences here, never trust a claimed partition.
function common(row, turn) {
  check(turn.validity.status === 'valid' && ['different','refined'].includes(turn.alignment.status),
    'Shared structure requires two viable, distinguishable routes');
  shape(row, 'needs lean forecast bridge');
  requireText(row, 'bridge');
  const { needs, lean, forecast, bridge } = row;
  for (const map of [needs, lean, forecast]) {
    check(map && typeof map === 'object' && !Array.isArray(map) &&
      Object.keys(map).length >= 1 && Object.keys(map).length <= 8, 'Supply 1–8 named obligations');
    for (const key of Object.keys(map)) {
      check(/^[A-Za-z][A-Za-z0-9_]{0,31}$/.test(key) && Object.hasOwn(needs, key),
        'Unknown obligation ' + key);
      requireText(map, key);
    }
  }
  distinct(...Object.values(needs));
  const shared = [], leanOnly = [], forecastOnly = [];
  for (const [id, need] of Object.entries(needs)) {
    const a = Object.hasOwn(lean, id), b = Object.hasOwn(forecast, id);
    check(a || b, 'Unused obligation ' + id);
    if (a && b) {
      // Two proofs can use exactly the same derivation for a shared subgoal.
      distinct(need, lean[id]);
      distinct(need, forecast[id]);
      shared.push({ id, need, lean: lean[id], forecast: forecast[id] });
    } else {
      const reason = (a ? lean : forecast)[id];
      distinct(need, reason);
      (a ? leanOnly : forecastOnly).push({ id, need, reason });
    }
  }
  check(shared.length, 'Derive a common obligation or omit the comparison');
  return { shared, leanOnly, forecastOnly, bridge };
}

function analyze(proposal, turn, trials, graph, context) {
  if (proposal === null) return null;
  check(turn.action, 'A comparison needs the cited proof step');
  shape(proposal, 'goal removal common searches');
  requireText(proposal, 'goal');
  const { goal, searches } = proposal;
  check(Array.isArray(searches) && searches.length <= 3, 'At most three finite searches');
  check(proposal.removal || proposal.common || searches.length, 'Omit empty variations with null');
  return {
    route: turn.route, clause: turn.clause, claimId: turn.claimId, goal,
    removal: proposal.removal === null ? null : removal(proposal.removal, context),
    common: proposal.common === null ? null : common(proposal.common, turn),
    searches: searches.map(query => ({ query, result: search(query, trials, graph) })),
  };
}

function parts(variation) {
  if (!variation) return [];
  return ['removal','common','searches'].filter(k => k === 'searches' ? variation.searches.length : variation[k]);
}

// Only the reviewed version reaches the writer. Preserve raw proposals in
// discovery/lesson.json so a disputed reading can be audited independently.
function reviewed(variation, assessment, critique) {
  if (!variation) return null;
  const { route, clause, claimId, goal, removal, common, searches } = variation;
  const supported = key => critique[key].status === 'supported';
  const status = {};
  if (removal) status.removal = supported('removal') ? removal.status : 'unresolved';
  if (common) status.common = supported('common') && assessment.validity === 'valid' &&
    ['different','refined'].includes(assessment.alignment) ? 'supported' : 'unresolved';
  if (searches.length) status.searches = supported('searches') ? 'finite' : 'unresolved';
  return {
    route, clause, claimId, goal, status,
    removal: removal && supported('removal') ? removal : null,
    common: status.common === 'supported' ? common : null,
    searches: status.searches === 'finite' ? searches : [],
  };
}

// The checkpoint and the published record expose the same review reasons.
function record(variation, critique) {
  const reviews = Object.fromEntries(Object.keys(variation.status).map(k => [k, critique[k]]));
  return { ...variation, reviews };
}

module.exports = { analyze, parts, reviewed, record };

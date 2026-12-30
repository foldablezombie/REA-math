'use strict';
const { check } = require('../arithmetic');
const { verify } = require('./review');

const norm = s => s.trim().replace(/\s+/g, ' ');
const text = s => typeof s === 'string' && !!s.trim() && s.length <= 4000;
function quoted(quote, passages) {
  return text(quote) && quote.length <= 400 && passages.some(p => text(p) &&
    norm(p).includes(norm(quote)) && (norm(quote).length >= 3 || norm(p) === norm(quote)));
}

function validateChallenges(rows, article, units) {
  verify(rows, article.units.map(u => u.id));
  rows.forEach((row, i) => {
    const u = article.units[i];
    check(Object.keys(row).every(k => ['id','kind','quote','test','status','note','gap'].includes(k)),
      'Unexpected challenge field for ' + row.id);
    const passages = [u.heading, ...u.paragraphs];
    if (!i) passages.push(article.title, article.abstract, article.limits);
    check(quoted(row.quote, passages), 'Quote the challenged unit ' + row.id);
    check(['direct', 'necessity', 'failure', 'definition', 'alternative', 'origin'].includes(row.kind),
      'Invalid challenge kind for ' + row.id);
    check((row.status === 'supported') === (row.gap === null), 'Inconsistent challenge gap');
    if (row.kind === 'direct') {
      check(!units[i].fork && row.test === null && row.status === 'supported',
        'A disputed step or an explicit choice needs a test for ' + row.id);
    } else {
      check(text(row.test) && norm(row.test) !== norm(row.quote), 'Give a mathematical test for ' + row.id);
    }
  });
}

// Only the source reviewer sees the selected type views. Bound the payload
// without truncating a proposition or passing the full project map.
function typeViews(clauses, proof) {
  const views = new Map();
  let remaining = 16000;
  for (const { source } of clauses) {
    const view = proof?.types?.get(source);
    if (!view || views.has(source)) continue;
    const size = JSON.stringify(view).length;
    if (size > remaining) continue;
    views.set(source, view);
    remaining -= size;
  }
  return views;
}

function validateAlignment(rows, article) {
  rows.forEach(({id, alignment, support}, i) => {
    check(Array.isArray(alignment) && alignment.length === support.length, 'One alignment per clause of ' + id);
    alignment.forEach((pair, j) => {
      const p = support[j];
      check(Array.isArray(pair) && pair.length === 2 && ['supported','uncertain','conflict'].includes(pair[0]) &&
        (p ? quoted(pair[1], [article.units[i].paragraphs[p - 1]]) : pair[0] === 'uncertain' && pair[1] === null),
        'Quote the mapped article paragraph for ' + id + '.' + (j + 1));
    });
  });
}

// Only match literal renderings. Lean chooses the aliases, including their
// operands. An absent rendering does not prove that two propositions differ.
const spelling = s => norm(s).replace(/\s*([≤≥<>])\s*/gu, ' $1 ');
function align(clauses, rows, views) {
  const locations = new Map(rows.flatMap(row => row.alignment.map(([status, quote], i) =>
    [row.id + '.' + (i + 1), { status, quote, paragraph: row.support[i], note: row.note }])));
  return clauses.map(({id: clause, claimId: id, source, quote}) => {
    const a = locations.get(clause);
    const view = views.get(source);
    const literal = spelling(quote).replace(/^\([^():]+:\s*([^()]+?)\s*\)$/u, '$1');
    const forms = view?.[1].find(pair => pair.some(s => spelling(s) === literal));
    const passage = a.quote && spelling(a.quote);
    const matched = forms?.some(s => spelling(s) === passage);
    // Without a trace, a changed printed inequality warrants review. Never
    // derive a reversed form in JS or treat a failed lookup as a refutation.
    const changed = /^[\p{L}\p{N}_']+ [≤≥<>] [\p{L}\p{N}_']+$/u.test(literal) &&
      /[≤≥<>]/u.test(passage) && literal !== passage;
    const unresolved = (forms || changed) && !matched && a.status === 'supported';
    const status = unresolved ? 'uncertain' : a.status;
    const gap = status === 'supported' ? null : clause + ' · ' + (unresolved
      ? 'Check the passage against ' + (forms || [literal]).join(' / ') : a.note);
    return { id, clause, paragraph: a.paragraph, source, status, note: a.note, gap,
      basis: matched ? 'lean-form' : view ? 'type-assisted' : 'model-only',
      lean: { quote, ...(forms ? { forms } : {}) }, article: { quote: a.quote } };
  });
}

module.exports = { quoted, validateChallenges, typeViews, validateAlignment, align };

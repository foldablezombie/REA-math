'use strict';

/**
 * @typedef {{partial:string, cost:string, revisit:string}} Fork
 * @typedef {{id:string, before:string, temptation:string, failure:string,
 *   repair:string, derivation:string, after:string, fork:Fork|null}} Unit
 * @typedef {{title:string, abstract:string, limits:string, units:Unit[]}} Article
 * @typedef {{id:string, status:'supported'|'uncertain'|'conflict',
 *   note:string, gap:string|null}} Verdict
 * @typedef {Verdict & {support:number[]}} SourceVerdict
 * @typedef {'source'|'reader'|'motivation'} ReviewKind
 * @typedef {Record<ReviewKind, Verdict[]>} Reviews
 */

/** @type {readonly ReviewKind[]} */
const tags = ['source', 'reader', 'motivation'];

/** @param {unknown} value @returns {value is Record<string, unknown>} */
function object(value) {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

/** @param {unknown} value @returns {value is string} */
function text(value) {
  return typeof value === 'string' && !!value.trim() && value.length <= 4000;
}

/** @param {unknown} x @param {string} id @returns {asserts x is Unit} */
function unit(x, id) {
  if (!object(x) || x.id !== id) throw Error('Expected ' + id);
  for (const key of ['before', 'repair', 'after', 'derivation']) {
    if (!text(x[key])) throw Error('Invalid text · ' + key);
  }
  if (x.fork === null) {
    if (typeof x.temptation !== 'string' || typeof x.failure !== 'string')
      throw Error('Use text for alternatives');
    return;
  }
  if (!text(x.temptation) || !text(x.failure)) throw Error('Invalid alternative · ' + id);
  for (const key of ['partial', 'cost', 'revisit']) {
    if (!object(x.fork) || !text(x.fork[key])) throw Error('Invalid text · ' + key);
  }
}

/** @param {unknown} rows @param {string[]} ids @returns {asserts rows is Verdict[]} */
function verify(rows, ids) {
  if (!Array.isArray(rows) || rows.length !== ids.length)
    throw Error(
      'Return a JSON array of exactly ' +
        ids.length +
        ' reviews in this order: ' +
        ids.join(', ') +
        '. No separate overview, abstract, clause or limits rows.',
    );
  rows.forEach((row, i) => {
    if (
      !object(row) ||
      row.id !== ids[i] ||
      !['supported', 'uncertain', 'conflict'].some((s) => s === row.status)
    )
      throw Error('Invalid review ' + ids[i]);
    if (!text(row.note)) throw Error('Invalid text · note');
    if ((row.status !== 'supported' || row.gap !== null) && !text(row.gap))
      throw Error('Invalid text · gap');
  });
}

// The same field list defines the public text and the evidence paragraph IDs.
/** @param {Unit} x @returns {Array<[string,string]>} */
function sections(x) {
  const { fork } = x;
  /** @type {Array<[string,string]>} */
  const parts = [['before', x.before]];
  if (fork) parts.push(['temptation', x.temptation], ['partial', fork.partial], ['failure', x.failure]);
  parts.push(['repair', x.repair], ['derivation', x.derivation]);
  if (fork) parts.push(['cost', fork.cost], ['revisit', fork.revisit]);
  parts.push(['after', x.after]);
  return parts;
}

/** @param {Unit} x */
function paragraphs(x) {
  return sections(x).map(([, body]) => body);
}

/** @param {unknown} rows @param {Unit[]} units @param {number[]} counts
 *  @returns {asserts rows is SourceVerdict[]} */
function verifySource(rows, units, counts) {
  verify(
    rows,
    units.map((u) => u.id),
  );
  rows.forEach((row, i) => {
    const max = sections(units[i]).length;
    const n = counts[i];
    if (
      !('support' in row) ||
      !Array.isArray(row.support) ||
      row.support.length !== n ||
      !row.support.every((j) => Number.isInteger(j) && j >= 0 && j <= max)
    )
      throw Error(row.id + ' needs ' + n + ' support integers from 0 to ' + max);
  });
}

/** @param {SourceVerdict} row @returns {SourceVerdict} */
function flagMissingSupport(row) {
  if (!row.support.includes(0) || problem(row)) return row;
  const missing = row.support.flatMap((p, j) => (p ? [] : [row.id + '.' + (j + 1)]));
  return {
    ...row,
    status: 'uncertain',
    gap: 'No textual support found for clause(s) ' + missing.join(', '),
  };
}

/** Only these fields reach the blind readers. @param {Article} model */
function visible(model) {
  return {
    title: model.title,
    abstract: model.abstract,
    units: model.units.map((u) => ({ id: u.id, paragraphs: paragraphs(u) })),
    limits: model.limits,
  };
}

/** @param {Verdict} x */
const problem = (x) => x.status !== 'supported' || !!x.gap;
/** @param {Verdict} x */
const severity = (x) => (x.status === 'conflict' ? 2 : problem(x) ? 1 : 0);

/** @param {Reviews} reviews */
function issuesOf(reviews) {
  return tags.flatMap((kind) =>
    reviews[kind]
      .filter(problem)
      .map((r) => ({ kind, id: r.id, status: r.status, blocked: r.gap || r.note })),
  );
}

/** @param {Reviews} prior @param {Reviews} candidate */
function choose(prior, candidate) {
  let wins = 0;
  for (const k of tags) {
    if (prior[k].length !== candidate[k].length) throw Error('Review count changed · ' + k);
    for (const [i, row] of prior[k].entries()) {
      const next = candidate[k][i];
      if (next.id !== row.id) throw Error('Review order changed · ' + k);
      const delta = severity(row) - severity(next);
      if (delta < 0) return { accept: false, reason: 'Regression in ' + k + ' / ' + row.id };
      wins += delta;
    }
  }
  return {
    accept: wins > 0,
    reason: wins ? 'Improved with no new review gaps' : 'No strict improvement',
  };
}
module.exports = {
  unit,
  verify,
  verifySource,
  flagMissingSupport,
  sections,
  paragraphs,
  visible,
  tags,
  problem,
  issuesOf,
  choose,
};

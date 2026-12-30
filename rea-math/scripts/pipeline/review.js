'use strict';

/**
 * @typedef {{partial:string, cost:string, revisit:string}} Fork
 * @typedef {{comparison:string} | {reason:string, cost:string} | Fork} Choice
 * @typedef {{id:string, before:string, temptation:string, failure:string,
 *   repair:string, derivation:string, after:string, fork:Choice|null, heading?:string}} Unit
 * @typedef {{title:string, abstract:string, limits:string, units:Unit[]}} Article
 * @typedef {{id:string, status:'supported'|'uncertain'|'conflict',
 *   note:string, gap:string|null}} Verdict
 * @typedef {{clause:string, kind:string, reason:string}} Regression
 * @typedef {Verdict & {support:number[], regressions?:Regression[]}} SourceVerdict
 * @typedef {'source'|'reader'|'motivation'} ReviewKind
 * @typedef {ReviewKind|'semantic'|'challenger'} Channel
 * @typedef {Verdict & {clause?:string, test?:string|null, quote?:string}} Finding
 * @typedef {Record<ReviewKind, Verdict[]> & {agents?:{policy?:string, semantic:Finding[], challenger:Finding[]}}} Reviews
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

/** @param {unknown} x @param {string} id
 * @param {string} [mode] Omitted only for archived articles.
 * @returns {asserts x is Unit} */
function unit(x, id, mode) {
  if (!object(x) || x.id !== id) throw Error('Expected ' + id);
  for (const key of ['before', 'repair', 'after', 'derivation']) {
    if (!text(x[key])) throw Error('Invalid text · ' + key);
  }
  if (mode === 'direct') {
    if (x.fork !== null || x.temptation !== '' || x.failure !== '')
      throw Error('Direct inference must omit alternatives · ' + id);
    return;
  }
  if (mode === 'comparison' || mode === 'definition') {
    const fork = x.fork;
    if (!object(fork) || !text(x.temptation) || x.failure !== '')
      throw Error('Expected a ' + mode + ' without a forced failure · ' + id);
    if (mode === 'comparison' ? !text(fork.comparison) || Object.keys(fork).length !== 1
      : !text(fork.reason) || !text(fork.cost) || Object.keys(fork).length !== 2)
      throw Error('Incomplete ' + mode + ' · ' + id);
    if (mode === 'definition' && x.temptation.trim() === String(x.repair).trim())
      throw Error('Definition must change · ' + id);
    return;
  }
  if (mode === 'failure' && (!object(x.fork) || Object.keys(x.fork).length !== 3))
    throw Error('Expected a worked failure · ' + id);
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

/** @param {unknown} answer @param {string[]} ids */
function verifyJoint(answer, ids) {
  if (!object(answer)) throw Error('Expected reader and motivation arrays');
  verify(answer.reader, ids);
  verify(answer.motivation, ids);
  for (const row of answer.motivation) {
    if (!('origin' in row) || !['direct', 'retrospective', 'derived', 'overclaim'].some(x => x === row.origin))
      throw Error('Missing discovery assessment · ' + row.id);
    if (row.origin === 'overclaim' && row.status === 'supported')
      throw Error('An unsupported discovery claim requires a gap · ' + row.id);
  }
}

// The same field list defines the public text and the evidence paragraph IDs.
/** @param {Unit} x @returns {Array<[string,string]>} */
function sections(x) {
  const { fork } = x;
  /** @type {Array<[string,string]>} */
  const parts = [['before', x.before]];
  if (fork) {
    parts.push(['temptation', x.temptation]);
    if ('partial' in fork) parts.push(['partial', fork.partial], ['failure', x.failure]);
    else if ('comparison' in fork) parts.push(['comparison', fork.comparison]);
    else parts.push(['reason', fork.reason]);
  }
  parts.push(['repair', x.repair], ['derivation', x.derivation]);
  if (fork && 'cost' in fork) parts.push(['cost', fork.cost]);
  if (fork && 'revisit' in fork) parts.push(['revisit', fork.revisit]);
  parts.push(['after', x.after]);
  return parts;
}

/** @param {Unit} x */
function paragraphs(x) {
  return sections(x).map(([, body]) => body);
}

/** @param {unknown} rows @param {Unit[]} units @param {number[]} counts
 *  @param {boolean} [compare]
 *  @returns {asserts rows is SourceVerdict[]} */
function verifySource(rows, units, counts, compare = false) {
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
    if (compare) {
      const ids = Array.from({length: n}, (_, j) => row.id + '.' + (j + 1));
      const kinds = ['premise', 'calculation', 'witness', 'obligation'];
      if (!('regressions' in row) || !Array.isArray(row.regressions) ||
          !row.regressions.every(r => object(r) && text(r.clause) && ids.includes(r.clause)
            && text(r.kind) && kinds.includes(r.kind) && text(r.reason)))
        throw Error('Invalid regression list · ' + row.id);
    }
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
function visible(model, headings = false) {
  return {
    title: model.title,
    abstract: model.abstract,
    units: model.units.map((u) => ({
      id: u.id, ...(headings ? { heading: u.heading } : {}), paragraphs: paragraphs(u),
    })),
    limits: model.limits,
  };
}

/** @param {Verdict} x */
const problem = (x) => x.status !== 'supported' || !!x.gap;
/** @param {Verdict} x */
const severity = (x) => (x.status === 'conflict' ? 2 : problem(x) ? 1 : 0);

/** @param {Reviews} reviews @returns {readonly Channel[]} */
function channels(reviews) {
  return reviews.agents ? [...tags, 'semantic', 'challenger'] : tags;
}

/** @param {Reviews} reviews @param {Channel} kind @returns {Finding[]} */
function findings(reviews, kind) {
  if (kind === 'semantic' || kind === 'challenger') {
    if (!reviews.agents) throw Error('Missing independent reviews');
    return reviews.agents[kind];
  }
  return reviews[kind];
}

/** @param {Reviews} reviews */
function issuesOf(reviews) {
  return channels(reviews).flatMap((kind) =>
    findings(reviews, kind)
      .filter(problem)
      .map((r) => ({ kind, id: r.id, status: r.status, blocked: r.gap || r.note,
        ...(kind === 'challenger' ? { quote: r.quote, test: r.test } : {}),
        ...(kind === 'semantic' ? { clause: r.clause, readings: r.note } : {}) })),
  );
}

// Locked clauses keep their order across drafts. A paragraph may move, but
// a supported clause cannot lose its pointer, even within an already open unit.
/** @param {Verdict} row */
function supportOf(row) {
  if (!('support' in row) || !Array.isArray(row.support) ||
      !row.support.every((n) => Number.isInteger(n) && n >= 0))
    throw Error('Invalid source support · ' + row.id);
  return /** @type {number[]} */ (row.support);
}

/** @param {Reviews} prior @param {Reviews} candidate @param {boolean} [guard] @param {string|null} [focus] */
function choose(prior, candidate, guard = true, focus = null) {
  if (guard) {
    if (prior.source.length !== candidate.source.length) throw Error('Review count changed · source');
    /** @type {string[]} */
    const lostSupport = [];
    /** @type {Regression[]} */
    const regressions = [];
    for (const [i, row] of prior.source.entries()) {
      const next = candidate.source[i];
      if (row.id !== next.id) throw Error('Review order changed · source');
      const before = supportOf(row), after = supportOf(next);
      if ('regressions' in next && Array.isArray(next.regressions))
        regressions.push(...next.regressions);
      if (before.length !== after.length) throw Error('Clause count changed · ' + row.id);
      if (row.id === focus) {
        if (!('motivation' in row && Array.isArray(row.motivation) &&
          'motivation' in next && Array.isArray(next.motivation))) throw Error('Missing motivation review');
        const pair = next.motivation;
        row.motivation.forEach((p, j) => {
          if (p > 0 && pair[j] === 0) lostSupport.push(row.id + (j ? '.idea' : '.need'));
        });
      }
      before.forEach((p, j) => {
        if (p > 0 && after[j] === 0) lostSupport.push(row.id + '.' + (j + 1));
      });
    }
    if (lostSupport.length || regressions.length) {
      const affected = new Set([...lostSupport, ...regressions.map(r => r.clause)]);
      return { accept: false, reason: 'Regression in clause evidence · ' + [...affected].join(', '),
        lostSupport, regressions };
    }
  }
  let wins = 0;
  if (!!prior.agents !== !!candidate.agents || prior.agents?.policy !== candidate.agents?.policy) throw Error('Independent review policy changed');
  for (const k of channels(prior)) {
    const before = findings(prior, k), after = findings(candidate, k);
    if (before.length !== after.length) throw Error('Review count changed · ' + k);
    for (const [i, row] of before.entries()) {
      const next = after[i];
      if (next.id !== row.id || (k === 'semantic' && next.clause !== row.clause))
        throw Error('Review order changed · ' + k);
      const delta = severity(row) - severity(next);
      if (delta < 0) return { accept: false, reason: 'Regression in ' + k + ' / ' + row.id };
      // A missing match can leave a conflict uncertain. That alone cannot
      // establish that a revision fixed the disputed mathematical statement.
      if (prior.agents?.policy !== 'lean-source-v1' || !problem(next)) wins += delta;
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
  verifyJoint,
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

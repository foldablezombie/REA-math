'use strict';
const { check } = require('./arithmetic'),
  { json } = require('./writer'),
  { digest } = require('./lean');
const {
  unit,
  sections,
  verifySource,
  flagMissingSupport,
  verify,
  visible,
  tags,
  problem,
  issuesOf,
  choose,
} = require('./pipeline/review');
const { requireText } = require('./discovery-stage');
const { widen, compact } = require('./excerpts');

const articlePrompts = require('./prompts/article');
function manuscript(model, ids, modes) {
  requireText(model, 'title abstract limits');
  check(require('../app/brief').valid(model.overview, ids), 'Check highlights length and order');
  check(model.units.length === ids.length, 'One unit for every id');
  model.units.forEach((x, i) => unit(x, ids[i], modes.get(ids[i])));
}
const hash = (v) => digest(json(v));
function report(run, prefix, model, inputs, ids, adaptive, previous) {
  const compare = adaptive && !!previous;
  const focus = inputs['prior.json'] && JSON.parse(inputs['study.json']).lesson.turn.claimId;
  function verifyEvidence(rows) {
    verifySource(rows, model.units, counts, compare);
    if (focus) require('./discovery-path').review(rows, model, focus);
  }
  const sourceFiles = { 'article.json': json(model), ...inputs };
  if (compare) sourceFiles['previous.json'] = json(visible(previous));
  const blind = { 'article.json': json(visible(model)) };
  const { clauses } = JSON.parse(inputs['statements.json']);
  const counts = ids.map((id) => clauses.filter((c) => c.claimId === id).length);
  const labels = ids.map((id, i) => id + '=' + counts[i]).join(', ');
  const tasks = tags.map((kind) => {
    const source = kind === 'source';
    return [
      prefix + kind + '-review',
      articlePrompts.review(kind, ids, labels, adaptive, compare) +
        (source && focus ? require('./prompts/forecast').review(focus) : ''),
      source ? sourceFiles : blind,
      source ? verifyEvidence : (rows) => verify(rows, ids),
    ];
  });
  const results = run.batch(tasks);
  const reviewed = Object.fromEntries(tags.map((k, i) => [k, results[i]]));
  reviewed.source = reviewed.source.map(flagMissingSupport);
  if (focus) reviewed.source = reviewed.source.map(row =>
    row.id === focus ? require('./discovery-path').flagGap(row) : row);
  return reviewed;
}
function trace(model, ordered, plan, review) {
  return model.units.map((u, i) => {
    const fields = sections(u);
    const visible = fields.map(([name, body]) => ({ id: u.id + '.' + name, hash: digest(body) }));
    const relevant = ordered.clauses.filter((c) => c.claimId === u.id);
    const uses = plan.units[i].symbols.map((s) => {
      const symbol = s.split('=')[0].trim();
      const at = fields.findIndex(([, body]) => body.includes(symbol));
      return { declaration: s, firstLiteralUse: at < 0 ? null : visible[at].id };
    });
    return {
      id: u.id,
      paragraphs: visible,
      symbols: uses,
      extra: plan.units[i].extra,
      claims: relevant.map((c, j) => ({
        clause: c.id,
        source: c.source,
        paragraph: visible[review[i].support[j] - 1]?.id || null,
      })),
    };
  });
}
function reconstruct(run, ctx, study, opts) {
  const { list, ordered, plan, aux, inputs } = require('./explanation-plan').plan(run, ctx, study);
  const ids = plan.order,
    { lock, clauses } = ordered;
  const adaptive = require('./release').adaptive(ctx.meta.release);
  const focus = require('./release').freshForecast(ctx.meta) ? study.lesson.turn.claimId : null;
  const guidance = focus ? require('./prompts/forecast').exposition : '';
  const modes = new Map();
  if (adaptive) {
    const { mode } = require('./explanation-plan');
    for (const u of plan.units) modes.set(u.id, mode(u.alternative));
  }
  const draft = run.request('reconstruction', articlePrompts.reconstruction(ids, adaptive) + guidance, inputs, (m) =>
    manuscript(m, ids, modes),
  );
  if (opts.until === 'draft') return { model: draft, list };
  let model = draft,
    reviews = report(run, '', model, inputs, ids, adaptive),
    initial = reviews;
  const decisions = [],
    changes = new Map(),
    extra = [];
  let rejection = null;
  run.store('rounds/0/result.json', json({ article: hash(visible(model)), issues: issuesOf(reviews) }));
  for (let round = 1; round <= 2; round++) {
    const issues = issuesOf(reviews);
    if (!issues.length) break;
    const prefix = 'rounds/' + round + '/',
      subset = ids.filter((id) => issues.some((r) => r.id === id));
    const selected = list.filter((x) => subset.includes(x.id));
    const more = widen(ctx, selected, issues, [...ordered.sources, ...aux, ...extra]);
    extra.push(...more);
    const enriched = { ...inputs, 'additional.json': json(compact(extra)) };
    run.store(prefix + 'retrieval.json', json({ issues, more, scope: subset }));
    const prompt = articlePrompts.rewrite(subset, adaptive) + guidance;
    const edits = run.request(
      prefix + 'rewrite',
      prompt,
      {
        ...enriched,
        'issues.json': json({ issues, avoidRegressions: rejection }),
        'article.json': json(model),
      },
      (v) => {
        check(Array.isArray(v) && v.length === subset.length, 'One correction for every requested id');
        v.forEach((x, i) => {
          check(x.id === subset[i], 'Correction order');
          requireText(x, 'decision');
          unit(x.unit, x.id, modes.get(x.id));
        });
      },
    );
    const candidate = {
      ...model,
      units: model.units.map((u) => edits.find((e) => e.id === u.id)?.unit || u),
    };
    const before = hash(visible(model)),
      after = hash(visible(candidate));
    const proposed = before === after ? reviews : report(run, prefix, candidate, enriched, ids, adaptive, model);
    const decision = {
      round,
      before,
      after,
      remaining: issuesOf(proposed),
      ...choose(reviews, proposed, adaptive, focus),
    };
    run.store(prefix + 'result.json', json(decision));
    decisions.push(decision);
    if (!decision.accept) {
      // On a regression the rejected draft is never promoted. Allow the last
      // attempt to address the original gaps without the identified regression.
      if (before === after || !decision.reason.startsWith('Regression')) break;
      rejection = decision.lostSupport
        ? { lostSupport: decision.lostSupport, regressions: decision.regressions, remaining: decision.remaining }
        : decision.remaining;
      continue;
    }
    for (const e of edits) changes.set(e.id, e);
    model = candidate;
    reviews = proposed;
  }
  const article = visible(model);
  const holdout = run.request(
    'final-reading',
    articlePrompts.finalReading(ids),
    { 'article.json': json(article) },
    (x) => verify(x, ids),
    true,
  );
  const { source: review, reader, motivation } = reviews;
  const history = ids.map((id, i) => ({
    id,
    lock,
    initial: initial.source[i],
    initialReader: initial.reader[i],
    initialMotivation: initial.motivation[i],
    change: changes.get(id) || null,
    final: review[i],
    reader: reader[i],
    motivation: motivation[i],
    holdout: holdout[i],
  }));
  const forks = model.units.flatMap((x, i) =>
    x.fork
      ? [
          {
            id: 'fork.' + x.id,
            claimId: x.id,
            kind: 'reconstructed-motivation',
            attempt: x.temptation,
            ...(adaptive ? { mode: modes.get(x.id) } : {}),
            ...('partial' in x.fork ? { partial: x.fork.partial, failure: x.failure }
              : 'comparison' in x.fork ? { comparison: x.fork.comparison }
              : { reason: x.fork.reason }),
            repair: x.repair,
            ...('cost' in x.fork ? { cost: x.fork.cost } : {}),
            ...('revisit' in x.fork ? { revisit: x.fork.revisit } : {}),
            use: x.after,
            anchor: list[i].anchor,
            requires: clauses.filter((c) => c.claimId === x.id).map((c) => c.id),
            trials: list[i].trials || [],
          },
        ]
      : [],
  );
  const rounds = {
    decisions,
    initial: issuesOf(initial),
    final: issuesOf(reviews),
    article: hash(article),
    holdout: holdout.filter(problem),
  };
  const links = trace(model, ordered, plan, review);
  return {
    model,
    review,
    list,
    supplement: { ...ordered, reader, motivation, holdout, forks, history, plan, rounds, links },
  };
}
module.exports = { reconstruct, visible, choose, trace, issuesOf, prompts: articlePrompts.prompts };

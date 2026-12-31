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
  verifyJoint,
  visible,
  tags,
  problem,
  issuesOf,
  choose,
} = require('./pipeline/review');
const { requireText } = require('./discovery-stage');
const { widen, compact } = require('./excerpts');

const articlePrompts = require('./prompts/article');
const jointPrompts = require('./prompts/joint');
const { leanSource, splitForecast, compareChoices } = require('./release');
const agents = require('./pipeline/agents');
const agentPrompts = require('./prompts/agents');
function manuscript(model, ids, modes) {
  requireText(model, 'title abstract limits');
  check(require('../app/brief').valid(model.overview, ids), 'Check highlights length and order');
  check(model.units.length === ids.length, 'One unit for every id');
  model.units.forEach((x, i) => unit(x, ids[i], modes.get(ids[i])));
}
const hash = (v) => digest(json(v));
function report(run, prefix, model, inputs, ids, adaptive, previous, evidence) {
  const joint = !!run.meta.reviewPolicy;
  const compare = adaptive && !!previous;
  const lesson = inputs['prior.json'] && JSON.parse(inputs['study.json']).lesson;
  const focus = lesson && lesson.turn.claimId;
  function verifyEvidence(rows) {
    verifySource(rows, model.units, counts, compare);
    if (evidence) agents.validateAlignment(rows, publicText);
    if (focus) require('./discovery-path').review(rows, model, focus);
  }
  const sourceFiles = { 'article.json': json(model), ...inputs };
  if (compare) sourceFiles['previous.json'] = json(visible(previous, joint));
  const publicText = visible(model, joint);
  const blind = { 'article.json': json(publicText) };
  if (evidence && evidence.views.size)
    sourceFiles['lean-types.json'] = JSON.stringify(Object.fromEntries(evidence.views));
  const { clauses } = JSON.parse(inputs['statements.json']);
  const counts = ids.map((id) => clauses.filter((c) => c.claimId === id).length);
  const labels = ids.map((id, i) => id + '=' + counts[i]).join(', ');
  const kinds = joint ? ['source', 'reader'] : tags;
  const tasks = kinds.map((kind) => {
    const source = kind === 'source';
    if (joint && !source)
      return [prefix + 'reader-review', jointPrompts.reader(ids), blind, answer => verifyJoint(answer, ids)];
    return [
      prefix + kind + '-review',
      articlePrompts.review(kind, ids, labels, adaptive, compare) +
        (source && focus ? require('./prompts/forecast').review(focus, splitForecast(run.meta)) : '') +
        (source && compareChoices(run.meta) && lesson.variation ? require('./prompts/variation').review : '') +
        (joint && source ? jointPrompts.source : '') +
        (evidence && source ? agentPrompts.source : ''),
      source ? sourceFiles : blind,
      source ? verifyEvidence : (rows) => verify(rows, ids),
    ];
  });
  if (evidence) tasks.push([prefix + 'challenger', agentPrompts.challenger +
    (compareChoices(run.meta) ? require('./prompts/variation').challenger : ''),
    { 'problem.txt': evidence.problem, ...blind }, rows => agents.validateChallenges(rows, publicText, model.units)]);
  const results = run.batch(tasks);
  const reviewed = joint
    ? { source: results[0], reader: results[1].reader, motivation: results[1].motivation }
    : Object.fromEntries(tags.map((k, i) => [k, results[i]]));
  reviewed.source = reviewed.source.map(flagMissingSupport);
  if (focus) reviewed.source = reviewed.source.map(row =>
    row.id === focus ? require('./discovery-path').flagGap(row) : row);
  if (evidence) {
    reviewed.agents = { policy: run.meta.agentPolicy, sourceLock: evidence.lock, article: hash(publicText),
      basis: 'source review and independent objections',
      semantic: agents.align(evidence.clauses, reviewed.source, evidence.views), challenger: results[2] };
    run.store(prefix + 'agent-review.json', json(reviewed.agents));
  }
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
  const joint = !!ctx.meta.reviewPolicy;
  const guidance = (focus ? require('./prompts/forecast').explain(splitForecast(ctx.meta)) : '') +
    (compareChoices(ctx.meta) && study.lesson.variation ? require('./prompts/variation').write : '') +
    (joint ? jointPrompts.write : '');
  const modes = new Map();
  if (adaptive) {
    const { mode } = require('./explanation-plan');
    for (const u of plan.units) modes.set(u.id, mode(u.alternative));
  }
  const evidence = leanSource(run.meta) && {
    clauses, lock, problem: ctx.get('problem.txt'), views: agents.typeViews(clauses, ctx.proof),
  };
  function reviewArticle(prefix, article, material, previous, prior) {
    const result = report(run, prefix, article, material, ids, adaptive, previous, evidence);
    if (run.meta.agentPolicy === 'independent-v1') {
      const { audit } = require('./pipeline/agents-v1');
      const agents = audit(run, prefix, ordered, visible(article, true), article.units,
        result.source, ctx.get('problem.txt'), prior);
      result.agents = agents.record;
      result.lean = agents.lean;
    }
    return result;
  }
  const draft = run.request('reconstruction', articlePrompts.reconstruction(ids, adaptive) + guidance, inputs, (m) =>
    manuscript(m, ids, modes),
  );
  if (opts.until === 'draft') return { model: draft, list };
  // Only rendered headings enter the blind copy. Never expose the plan or its sources.
  let model = joint ? { ...draft, units: draft.units.map((u, i) => ({ ...u, heading: list[i].title })) } : draft,
    reviews = reviewArticle('', model, inputs),
    initial = reviews;
  const decisions = [],
    changes = new Map(),
    extra = [];
  let rejection = null;
  run.store('rounds/0/result.json', json({ article: hash(visible(model, joint)), issues: issuesOf(reviews) }));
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
    const prompt = articlePrompts.rewrite(subset, adaptive) + guidance +
      (evidence ? agentPrompts.revision : run.meta.agentPolicy ? require('./prompts/agents-v1').revision : '') + (joint
      ? ' To correct a misleading section heading, add heading beside unit in that edit. For the first article unit only, you may also supply title or abstract beside unit to correct a global overclaim.'
      : '');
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
          if (joint) {
            for (const field of ['heading', 'title', 'abstract']) {
              if (!Object.hasOwn(x, field)) continue;
              check(field === 'heading' || x.id === ids[0], 'Global edit outside first unit');
              requireText(x, field);
            }
          }
          unit(x.unit, x.id, modes.get(x.id));
        });
      },
    );
    const first = joint && edits.find(e => e.id === ids[0]);
    const candidate = {
      ...model,
      ...(first?.title ? { title: first.title } : {}),
      ...(first?.abstract ? { abstract: first.abstract } : {}),
      units: model.units.map((u) => {
        const edit = edits.find(e => e.id === u.id);
        if (!edit) return u;
        return joint ? { ...edit.unit, heading: edit.heading ?? u.heading } : edit.unit;
      }),
    };
    const before = hash(visible(model, joint)),
      after = hash(visible(candidate, joint));
    const proposed = before === after ? reviews : reviewArticle(prefix, candidate, enriched, model, initial.lean);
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
  const article = visible(model, joint);
  const holdout = run.request(
    'final-reading',
    articlePrompts.finalReading(ids) + (joint ? jointPrompts.final : ''),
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
    ...(reviews.agents ? { semantic: reviews.agents.semantic.filter(r => r.id === id), challenger: reviews.agents.challenger[i] } : {}),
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
            ...(joint && modes.get(x.id) === 'failure' ? { failureClause: plan.units[i].failureClause } : {}),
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
    list: joint ? list.map((u, i) => ({ ...u, title: model.units[i].heading })) : list,
    supplement: { ...ordered, reader, motivation, holdout, forks, history, plan, rounds, links,
      ...(reviews.agents ? { agents: reviews.agents } : {}) },
  };
}
module.exports = { reconstruct, visible, choose, trace, issuesOf, prompts: articlePrompts.prompts };

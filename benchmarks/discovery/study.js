'use strict';
const assert = require('node:assert/strict');
const { digest } = require('../../rea-math/scripts/lean');
const { hash } = require('./material');
const spec = require('./protocol.json');
const modes = ['full', 'matched'];
const take = (text, n) => Array.from(text).slice(0, n).join('');
const code = (seed, role, key) => hash([seed, role, key]).slice(0, 20);
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{2,48}$/.test(id);
const prose = s => typeof s === 'string' && s.trim().length && s.length <= 4000;
const score = n => Number.isInteger(n) && n >= 0 && n <= 2;
function exact(obj, keys) {
  assert.deepEqual(Object.keys(obj).sort(), [...keys].sort(), 'Missing or unexpected fields');
}
function packet(body) {
  return { ...body, ticket: hash(body) };
}

// One reader sees one condition. IDs and expert order are derived from a
// fresh private seed so neither filenames nor row order encode the arm.
function assign(docs, seed) {
  assert(/^[0-9a-f]{64}$/.test(seed));
  const counts = Object.fromEntries(Object.entries(docs).map(([k, v]) => [k, Array.from(v).length]));
  const budget = Math.min(spec.budget, ...Object.entries(counts).filter(([k]) => k !== 'F').map(([, n]) => n));
  assert(budget > spec.preview, 'Reading too short to hold back the continuation');
  const cases = [];
  for (const mode of modes) for (const [arm, full] of Object.entries(docs)) {
    const id = code(seed, mode, arm);
    const reading = mode === 'full' ? full : take(full, budget);
    cases.push({ id, mode, arm, reading, preview: take(reading, spec.preview) });
  }
  assert.equal(new Set(cases.map(c => c.id)).size, cases.length);
  const manifest = cases.map(({ id, mode, arm, reading, preview }) => ({
    id, mode, arm, length: Array.from(reading).length, text: digest(reading), prefix: digest(preview),
  }));
  return { cases, manifest, budget, seed };
}
function readers(study, first) {
  const questions = (first ? spec.questions.slice(0, 1) : spec.questions.slice(1))
    .map(({ id, prompt }) => ({ id, prompt }));
  return Object.fromEntries(study.cases.map(c => [c.id, packet({
    id: c.id, problem: spec.problem, instructions: spec.instructions,
    material: first ? c.preview : c.reading, questions,
    response: { reader: '', answers: questions.map(q => ({ id: q.id, answer: '', quotes: [] })) },
  })]));
}
function validateReaders(packets, replies, earlier) {
  exact(replies, Object.keys(packets));
  const ids = new Set();
  for (const [id, p] of Object.entries(packets)) {
    const r = replies[id];
    exact(r, ['ticket', 'reader', 'answers']);
    assert(r.ticket === p.ticket, 'Reply belongs to a different packet or phase');
    assert(validId(r.reader) && !ids.has(r.reader) && (!earlier || earlier[id].reader === r.reader),
      'Reader code reused or changed');
    ids.add(r.reader);
    assert(Array.isArray(r.answers) && r.answers.length === p.questions.length, 'Incomplete reader response');
    r.answers.forEach((a, i) => {
      exact(a, ['id', 'answer', 'quotes']);
      assert(a.id === p.questions[i].id && prose(a.answer), 'Check answer and question order');
      assert(Array.isArray(a.quotes) && a.quotes.length <= 4, 'Invalid evidence list');
      let cursor = 0;
      for (const q of a.quotes) {
        assert(prose(q) && q.trim().length >= 8 && q.length <= 240, 'Invalid excerpt');
        const at = p.material.indexOf(q, cursor);
        assert(at >= 0, 'Excerpt missing, overlapping or out of order');
        cursor = at + q.length;
      }
    });
  }
}
function expertPackets(study, forecasts, answers) {
  const forms = {};
  for (const slot of ['one', 'two']) {
    const cases = study.cases.map(c => ({
      id: code(study.seed, slot, c.id), preview: c.preview, material: c.reading,
      responses: [...forecasts[c.id].answers, ...answers[c.id].answers],
    })).sort((a, b) => a.id < b.id ? -1 : 1);
    forms[slot] = packet({
      problem: spec.problem, instructions: spec.grading, questions: spec.questions, cases,
      response: { expert: '', expertise: '', independent: false, evaluations: cases.map(c => ({
        id: c.id, marks: spec.questions.map(q => ({ id: q.id, reasoning: null, support: null, reason: '' })),
      })) },
    });
  }
  return forms;
}
function judge(packets, submissions, answers) {
  exact(submissions, Object.keys(packets));
  const people = new Set(Object.values(answers).map(r => r.reader));
  const byCase = new Map();
  for (const [slot, p] of Object.entries(packets)) {
    const r = submissions[slot];
    exact(r, ['ticket', 'expert', 'expertise', 'independent', 'evaluations']);
    assert(r.ticket === p.ticket && validId(r.expert) && !people.has(r.expert)
      && r.independent === true && prose(r.expertise), 'Require distinct independent experts and valid tickets');
    people.add(r.expert);
    assert(Array.isArray(r.evaluations) && r.evaluations.length === p.cases.length, 'Incomplete expert panel');
    r.evaluations.forEach((row, i) => {
      exact(row, ['id', 'marks']);
      const c = p.cases[i];
      assert(row.id === c.id && Array.isArray(row.marks) && row.marks.length === spec.questions.length,
        'Wrong case order or incomplete assessment');
      row.marks.forEach((mark, j) => {
        exact(mark, ['id', 'reasoning', 'support', 'reason']);
        const quotes = c.responses[j].quotes;
        assert(mark.id === spec.questions[j].id && prose(mark.reason) && score(mark.reasoning),
          'Invalid rubric item, score or justification');
        assert(c.material ? score(mark.support) : mark.support === null, 'Control has no support score');
        if (mark.support > 0) assert(quotes.length, 'Positive support requires a citation');
        if (mark.id === 'need' && mark.support === 2)
          assert(quotes.length >= 2, 'Cite the need before the definition');
      });
      byCase.set(row.id, row.marks);
    });
  }
  return byCase;
}

function report(study, byCase) {
  return modes.map(mode => {
    const rows = study.cases.filter(c => c.mode === mode).map(c => {
      const reviews = ['one', 'two'].map(slot => byCase.get(code(study.seed, slot, c.id)));
      const axes = spec.questions.map(({ id }, i) => {
        const reasoning = reviews.map(r => r[i].reasoning);
        const support = reviews.map(r => r[i].support);
        return { id, reasoning, support, disagreement: reasoning[0] !== reasoning[1] || support[0] !== support[1] };
      });
      return { arm: c.arm, length: Array.from(c.reading).length, axes };
    });
    const control = rows.find(r => r.arm === 'F');
    for (const r of rows) for (const [i, axis] of r.axes.entries())
      axis.overControl = axis.reasoning.map((x, j) => x - control.axes[i].reasoning[j]);
    return { mode, rows };
  });
}
function markdown(result) {
  const lines = ['# ISP discovery study', '',
    result.pilot ? '**Pilot only.** The three generated conditions are absent.' : 'Six reading conditions.',
    'Each cell shows the two independent scores. Δ compares reasoning to the same reviewer’s unaided control.',
    'A star marks disagreement. One reader per condition. No population estimates or overall ranking.',
    'The anticipation question used only the opening excerpt. Independent status is self-reported.', ''];
  for (const { mode, rows } of result.comparison) {
    lines.push('## ' + mode, '', '| Reading | Characters | Question | Reasoning | Support | Δ |',
      '|---|---:|---|---|---|---|');
    for (const r of rows) for (const a of r.axes) {
      const pair = values => values.map(x => x ?? '–').join(' / ');
      lines.push('| ' + [spec.arms[r.arm], r.length, a.id + (a.disagreement ? ' ★' : ''),
        pair(a.reasoning), pair(a.support), pair(a.overControl)].join(' | ') + ' |');
    }
    lines.push('');
  }
  return lines.join('\n');
}
module.exports = { assign, readers, validateReaders, expertPackets, judge, report, markdown };

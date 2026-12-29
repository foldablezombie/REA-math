#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { randomBytes } = require('node:crypto');
const { digest } = require('../../rea-math/scripts/lean');
const { read, save, json } = require('../../rea-math/scripts/writer');
const M = require('./material');
const S = require('./study');
const phases = ['preview', 'reading', 'review', 'result'];
const exists = fs.existsSync;
const usage = 'init DIR | generate DIR PROVIDER | pilot DIR PDF | seal DIR PDF | read DIR REPLIES | review DIR REPLIES | score DIR MARKS | audit DIR [DIGEST]';

// Publish a whole phase together. The coordinator hands out one packet at
// a time. A participant never needs access to the study directory.
function checkpoint(dir, name, parent, state, packets, report, writing) {
  const dest = path.join(dir, name);
  const files = { 'private.json': json(state) };
  for (const [key, value] of Object.entries(packets)) files['packets/' + key + '.json'] = json(value);
  if (report) {
    files['results.json'] = json(report);
    files['results.md'] = S.markdown(report);
  }
  const hashes = Object.entries(files).map(([file, text]) => [file, digest(text)]).sort();
  const receipt = { phase: name, parent, hashes };
  files['receipt.json'] = json(receipt);
  if (writing) {
    assert(!exists(dest), 'Phase already sealed');
    const tmp = fs.mkdtempSync(path.join(dir, '.pending-'));
    try {
      if (!report) fs.mkdirSync(path.join(tmp, 'packets'));
      for (const [file, text] of Object.entries(files)) save(path.join(tmp, file), text);
      fs.renameSync(tmp, dest);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  } else {
    for (const [file, text] of Object.entries(files))
      assert(read(path.join(dest, file)) === text, 'Changed phase file ' + name + '/' + file);
  }
  return M.hash(receipt);
}
function replies(folder, packets) {
  const keys = Object.keys(packets);
  assert.deepEqual(fs.readdirSync(folder).sort(), keys.map(k => k + '.json').sort(),
    'Supply exactly one JSON response per packet');
  return Object.fromEntries(keys.map(k => [k, M.load(path.join(folder, k + '.json'))]));
}
function run(dir, action, arg) {
  let receipt = M.verifyPlan(dir);
  const count = phases.filter(n => exists(path.join(dir, n))).length;
  for (let i = 0; i < count; i++) assert(exists(path.join(dir, phases[i])), 'Missing preceding phase');
  const update = action !== 'audit';
  const next = { pilot: 'preview', seal: 'preview', read: 'reading', review: 'review', score: 'result' };
  if (update) assert(next[action] === phases[count], 'Unexpected stage or already sealed');
  let study, packets, first, second, pilot;
  for (let i = 0; i < count + Number(update); i++) {
    const phase = phases[i], writing = i === count;
    const state = writing ? (i === 0 ? {
      pilot: action === 'pilot', seed: randomBytes(32).toString('hex'), lines: M.extract(arg),
    } : replies(arg, packets)) : M.load(path.join(dir, phase, 'private.json'));
    let report;
    if (i === 0) {
      pilot = state.pilot;
      assert.equal(typeof pilot, 'boolean');
      const { docs, provenance } = M.materials(dir, pilot, state.lines);
      study = S.assign(docs, state.seed);
      const binding = { provenance, budget: study.budget, assignments: study.manifest };
      if (writing) state.binding = binding;
      else assert.deepEqual(state.binding, binding, 'Readings or generation records changed');
      packets = S.readers(study, true);
    } else if (i === 1) {
      S.validateReaders(packets, state);
      first = state;
      packets = S.readers(study, false);
    } else if (i === 2) {
      S.validateReaders(packets, state, first);
      second = state;
      packets = S.expertPackets(study, first, second);
    } else {
      const marks = S.judge(packets, state, second);
      report = { pilot, protocol: M.hash(require('./protocol.json')), review: receipt,
        comparison: S.report(study, marks) };
      packets = {};
    }
    receipt = checkpoint(dir, phase, receipt, state, packets, report, writing);
  }
  if (!update && arg) assert.equal(receipt, arg, 'Receipt differs from the pinned study');
  return { phase: phases[count + Number(update) - 1] || 'plan', pilot, packets: packets && Object.keys(packets).length, receipt };
}
function cli([action, dir, arg, ...extra]) {
  assert(dir && !extra.length && (action === 'audit' || Boolean(arg) === (action !== 'init')), usage);
  if (action === 'init') return { phase: 'plan', receipt: M.hash(M.init(dir)) };
  if (action === 'generate') {
    assert(['codex', 'claude', 'gemini'].includes(arg) || path.isAbsolute(arg),
      'Choose codex, claude, gemini or an absolute writer path');
    return M.generate(dir, arg);
  }
  assert(['seal', 'pilot', 'read', 'review', 'score', 'audit'].includes(action), usage);
  return run(dir, action, arg);
}
if (require.main === module) {
  try { console.log(json(cli(process.argv.slice(2)))); }
  catch (error) { console.error(error.message.slice(0, 500)); process.exitCode = 1; }
}
module.exports = cli;

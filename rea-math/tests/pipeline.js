'use strict';
// Deterministic books captured before the shared pipeline and forecast changes.
// Its receipt covers the stage inputs, prompts, review records and rendered bytes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { cli, execute } = require('../scripts/discovery');
const { verify, verifySource, unit, choose, flagMissingSupport } = require('../scripts/pipeline/review');
const sample = require('./reverse-provider')(true);

const ids = ['entry', 'step'];
const rows = sample['reader-review'];
verify(rows, ids);
assert.throws(() => verify([...rows].reverse(), ids), /Invalid review/);
assert.throws(() => verify([{ ...rows[0], status: 'conflict' }, rows[1]], ids), /gap/);
assert.throws(() => unit({ ...sample.reconstruction.units[1], fork: {} }, 'step'), /partial/);
const support = sample['source-review'];
verifySource(support, sample.reconstruction.units, [1, 1]);
for (const invalid of [[], [1.5], [-1], [5], ['1']]) {
  const invalidRows = [{ ...support[0], support: invalid }, support[1]];
  assert.throws(() => verifySource(invalidRows, sample.reconstruction.units, [1, 1]), /support/);
}
const missing = { ...support[0], support: [0] };
assert.equal(flagMissingSupport(missing).status, 'uncertain');
assert.equal(missing.status, 'supported');
const reviews = { source: support, reader: rows, motivation: rows };
assert.throws(() => choose(reviews, { ...reviews, reader: [...rows].reverse() }), /order/);
assert.throws(() => choose(reviews, { ...reviews, source: [] }), /count/);

function replay(release, sample, expectedReceipt) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-pipeline-'));
  try {
    const writer = path.join(root, 'writer');
    const dir = path.join(root, 'book');
    fs.writeFileSync(
      path.join(root, 'Demo.lean'),
      'namespace Demo\ntheorem chain (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c := Nat.le_trans hab hbc\nend Demo\n',
    );
    fs.writeFileSync(
      writer,
      '#!/usr/bin/env node\nconst {stage}=JSON.parse(require("node:fs").readFileSync(0));\n' +
        'console.log(JSON.stringify((' +
        JSON.stringify(sample) +
        ')[stage]));',
      { mode: 0o700 },
    );
    const stages = [
      ['scout', 'scout.json', 'decide.json'],
      ['decide', 'prior-lock.json', 'hypotheses.json'],
      ['hypotheses', 'results.json', 'design.json'],
      ['design', 'mapping.json', 'discovery/spine-lock.json'],
      ['spine', 'discovery/spine-lock.json', 'discovery/lesson.json'],
      ['study', 'discovery/lesson.json', 'discovery/reconstruction.json'],
      ['draft', 'discovery/reconstruction.json', 'discovery/source-review.json'],
    ];
    for (const [stage, expected, later] of stages) {
      const flags = ['--writer', writer, '--until', stage];
      if (stage === 'scout') {
        require('../scripts/writer').prepare(root, 'Demo.lean', 'Demo.chain', dir, '', {
          eight: true, reverse: true, release, lang: 'en',
          publication: { languages: ['en'], tokenizer: 2 },
          providers: { writer: 'external', reviewer: 'external' },
        });
      }
      cli('resume-reverse', [dir, ...flags]);
      assert(fs.existsSync(path.join(dir, expected)), expected);
      assert(!fs.existsSync(path.join(dir, later)), later);
    }
    const result = cli('resume-reverse', [dir, '--writer', writer]);
    assert.equal(result.record, expectedReceipt);
    fs.unlinkSync(writer);
    assert.deepEqual(execute(dir, { audit: true }), result);
    // A reverse run must not load the historical execution or publishing engines.
    for (const name of [
      'six',
      'six-graph',
      'seven',
      'seven-run',
      'eight',
      'eight-run',
      'hybrid-analysis',
    ]) {
      assert.equal(require.cache[require.resolve('../scripts/' + name)], undefined, name);
    }
    console.log('Stage boundaries, review contracts, legacy isolation and v' + release + ' receipt OK');
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}
replay('0.2.3', sample, 'a506452a2b8dd9597d7eb0c8ac527bdbb4b003b894a6aaf68e8135fed89ff496');
replay('0.2.4', require('./reverse-provider')(false, '0.2.4'),
  'cf4cf086ce8cfda86f7be2870ac213d4028e31877607edf60906b1cba14b4c46');
replay('0.2.5', require('./reverse-provider')(false, '0.2.5'),
  'd0a02cdba88959978ddb53e46c539d5df36f50cee75e94a488dc6a2a06a9dd2d');
replay('0.2.6', require('./reverse-provider')(false, '0.2.6'),
  '27f5d05461f5daaf1b424634849e7fceafd2d3bb73135823602377c3a338791c');
replay('0.2.7-dev', require('./reverse-provider')(false, '0.2.7-dev'),
  'dd69497c13c344b0588d21fd367590f3c50bcd74c1afe64222b1b2b7eb3bd873');
replay('0.2.8-dev', require('./reverse-provider')(false, '0.2.8-dev'),
  'bfd3944be817d8835464f263b29d840675746aeb995e5ab19c07eb914b7f1947');
replay('0.2.8', require('./reverse-provider')(false, '0.2.8'),
  '104fe49977068c2192adfae9b05bdf7bc83dc6db282f3a1256d45075372fdad2');
replay('0.2.9-dev', require('./reverse-provider')(false, '0.2.9-dev'),
  '4e86309b4ed1266801f326a563d84f779eaa10e5a6aa67ebc4ee09bc8bf08c18');

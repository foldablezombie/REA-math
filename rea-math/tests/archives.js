'use strict';
// Only check complete books tracked in Git. Large release ZIPs are optional.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const cli = path.resolve(__dirname, '../scripts/cli.js');
const books = [
  [
    'audit-reverse',
    'i18n-test/chain-fixed',
    '2f4bc3eb1ff8ff0e001f71cfb7c482c7ab1b77284a3ca5e785f1bf504848876a',
  ],
  [
    'audit-reverse',
    'i18n-test/palette-fixed',
    '79b93ccf62b9607b6227f7d9809c7809932049bb906a5e19b4debdc04e9897b4',
  ],
  ['audit8', 'v8/isp', 'e849358fa5f3114a08fd72c1b476dc25900dfa424264d373ed6dfbbfaa16d808'],
];
for (const [command, book, receipt] of books) {
  const dir = path.resolve(__dirname, '../../output', book);
  const result = execFileSync(process.execPath, [cli, command, dir], { encoding: 'utf8' });
  assert.equal(JSON.parse(result).record, receipt, book);
  console.log(book, 'OK');
}

// The literal quotation is identical in both interpretations. Supply model
// readings explicitly so this offline test exercises the comparison itself.
const { validateClaims } = require('../scripts/proof-structure');
const { validateReadings, compare } = require('../scripts/pipeline/agents-v1');
const source = 'reach_of_qual', quote = '∃ S ∈ I1 T';
const file = path.resolve(__dirname, '../../output/v8/isp/src/Minimal/Lemma2Reach.lean');
const code = fs.readFileSync(file, 'utf8').split('theorem ' + source)[1].split(':= by')[0];
assert.match(code, /∃ μ : ℝ, 0 < μ ∧ ∀ ξ η : E,[\s\S]*∃ S ∈ I1 T/);
const location = { id: 'reach.1', unit: 'reach', paragraph: 1, quote };
const lean = { id: location.id, quote, quantifiers: ['some','all','all','some'],
  relations: ['in'], logic: [], note: 'The common bound is fixed first.', gap: null };
validateReadings([lean], [location]);
for (const [statement, quantifiers, expected] of [
  ['For the fixed bound, each admissible pair admits an S in I1 T.', lean.quantifiers, 'supported'],
  ['For the fixed bound, one S in I1 T works for every admissible pair.', ['some','some','all','all'], 'conflict'],
]) {
  validateClaims([{ id: 'reach', statement, use: 'Reach estimate', clauses: [{source, quote, condition: statement}] }],
    [{ id: 'reach', anchor: source }], new Map([[source, { code, context: [] }]]));
  const reading = { ...lean, quote: statement, quantifiers, note: statement };
  validateReadings([reading], [location], { units: [{ id: 'reach', paragraphs: [statement] }] });
  assert.equal(compare([location], [lean], [reading])[0].status, expected);
}
console.log('reach_of_qual · pair-dependent and uniform witness readings distinguished');

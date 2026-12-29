'use strict';
// Only check complete books tracked in Git. Large release ZIPs are optional.
const assert = require('node:assert/strict');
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

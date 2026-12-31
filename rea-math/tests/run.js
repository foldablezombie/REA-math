#!/usr/bin/env node
'use strict';
// Each suite owns its process, temporary files and mock provider environment.
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const quick = ['check', 'trials', 'motivated', 'declaration', 'agents', 'lean-source', 'forecast', 'variation', 'adaptive', 'pipeline', 'proof-map', 'resource-index', 'bundle'];
const core = [
  ...quick,
  'erdos-szekeres',
  'discovery',
  'providers',
  'locales',
  'paper',
  'strategy',
  'six',
  'seven',
  'eight',
  'archives',
];
const browser = ['browser', 'studio', 'report-languages'];
const groups = { quick, core, browser, all: [...core, ...browser] };
const group = process.argv[2] || 'core';
if (process.argv.length > 3 || !Object.hasOwn(groups, group)) {
  console.error('Usage: node rea-math/tests/run.js [quick|core|browser|all]');
  process.exit(2);
}
const env = { ...process.env };
for (const key of ['REA_LANG', 'REA_UI_LANG', 'REA_PROVIDER', 'REA_TEST_OUT', 'PREVIEWS'])
  delete env[key];
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'rea-suite-'));
try {
  if (group === 'all') env.REA_TEST_OUT = temp;
  for (const name of groups[group]) {
    console.log('\n▶ ' + name);
    const args = name === 'bundle' ? ['../app/build.js', '--check'] : [name + '.js'];
    const result = spawnSync(process.execPath, args, { cwd: __dirname, env, stdio: 'inherit' });
    if (result.error) throw result.error;
    if (result.status !== 0) {
      throw Error(name + ' failed (' + (result.signal || result.status) + ')');
    }
  }
  console.log('\nPassed ' + groups[group].length + ' suites (' + group + ')');
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}

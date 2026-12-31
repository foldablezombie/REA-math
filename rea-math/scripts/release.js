'use strict';
// The release in input.json selects the original prompts and decision rules.
// Replaying an old book must never implicitly opt into a newer policy.
// Ordered releases with prediction support. Keep old entries for offline audits.
const versions = require('../versions.json');
const version = versions.at(-1);
const stable = versions.findLast(v => !v.endsWith('-dev'));
const forecast = release => versions.includes(release);
const freshForecast = meta => forecast(meta.release) && !meta.reuse;
// Only new, proof-blind predictions have two independently reviewed judgments.
const splitForecast = meta => freshForecast(meta) &&
  versions.indexOf(meta.release) >= versions.indexOf('0.2.9-dev');
const compareChoices = meta => freshForecast(meta) &&
  versions.indexOf(meta.release) >= versions.indexOf('0.2.10-dev');
// Earlier checkpoints of the same development release used separate readers.
const reviewPolicy = release => forecast(release) && release !== '0.2.5' ? 'joint-v1' : undefined;
// Agent reviews are mandatory for this generation, including rebuilt books.
const agentPolicy = release => {
  if (!forecast(release) || versions.indexOf(release) < versions.indexOf('0.2.7-dev')) return;
  return release === '0.2.7-dev' ? 'independent-v1' : 'lean-source-v1';
};
const leanSource = meta => meta.agentPolicy === 'lean-source-v1';
const adaptive = (release) => release === '0.2.4' || forecast(release);
const motivated = (release) => release === '0.2.3' || adaptive(release);
const locked = (release) => release === '0.2.2' || motivated(release);
module.exports = { version, stable, forecast, freshForecast, splitForecast, compareChoices, reviewPolicy, agentPolicy, leanSource, adaptive, motivated, locked };

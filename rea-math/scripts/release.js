'use strict';
// The release in input.json selects the original prompts and decision rules.
// Replaying an old book must never implicitly opt into a newer policy.
const version = '0.2.5';
const forecast = (release) => release === '0.2.5';
const freshForecast = meta => forecast(meta.release) && !meta.reuse;
const adaptive = (release) => release === '0.2.4' || forecast(release);
const motivated = (release) => release === '0.2.3' || adaptive(release);
const locked = (release) => release === '0.2.2' || motivated(release);
module.exports = { version, forecast, freshForecast, adaptive, motivated, locked };

'use strict';
// The historical edition and reader stages start after the shared design.
const seven = require('./seven');
const { check } = require('./arithmetic');
const { htmlBody } = require('./publish');
const { prepareDesign, design, separate, risks } = require('./pipeline/design');
function compose(ctx, doc, api) {
  const draft = seven.compose(ctx, doc, api);
  if (api.meta.layout >= 5 && doc.overview != null) {
    check(
      require('../app/brief').valid(doc.overview, ['entry', ...doc.units.map((u) => u.id)]),
      'Invalid overview or step order',
    );
    draft.overview = doc.overview;
  }
  for (const { u } of draft.units) {
    api.required(u.pivot, 'before temptation failure repair after');
    const values = ['before', 'temptation', 'failure', 'repair', 'after'].map((k) => u.pivot[k].trim());
    check(new Set(values).size === 5, u.id + ' 전환 근거 중복');
    values.forEach(htmlBody);
  }
  return draft;
}
function finish({ api, ctx, core, design: d, contrasts }) {
  const { opts, stage } = api;
  if (opts.until === 'design') return { mapped: d.units.length };
  const article = stage('exposition', [...core, 'mapping.json', 'opening.json'], (v) =>
    compose(ctx, v, api),
  );
  const draft = compose(ctx, article, api);
  if (opts.until === 'exposition') return { units: draft.units.length };
  return require('./eight-check')(api, ctx, draft, d.opening, contrasts);
}
function run(api) {
  return finish(prepareDesign(api));
}
module.exports = Object.assign(run, { finish, design, compose, separate, risks });

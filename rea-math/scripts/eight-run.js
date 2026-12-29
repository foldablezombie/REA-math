'use strict';
const { research } = require('./pipeline/research');
module.exports = function run(dir, opts = {}) {
  const result = research(dir, opts);
  return result.stopped || require('./eight').finish(result);
};

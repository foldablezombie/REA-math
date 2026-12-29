'use strict';
// Separate finite check for the gallery. The Lean target only states K(6174) = 6174.
const assert = require('node:assert/strict');

module.exports = function matchingInputs() {
  const matches = [];
  const groups = new Map();
  for (let n=0;n<10000;n++) {
    const input = String(n).padStart(4,'0');
    const ascending = [...input].sort();
    const low = ascending.join('');
    const high = ascending.reverse().join('');
    const [a,b,c,d] = ascending.map(Number);
    const result = Number(high)-Number(low);
    assert.equal(result,999*(a-d)+90*(b-c),input);
    assert.equal(result===6174,a-d===6 && b-c===2,input);
    if (result!==6174) continue;
    matches.push(input);
    groups.set(high,(groups.get(high)||0)+1);
  }
  const sizes = [...groups.values()];
  assert.equal(sizes.length,20);
  assert.equal(sizes.filter(n=>n===24).length,12);
  assert.equal(sizes.filter(n=>n===12).length,8);
  assert.equal(matches.length,384);
  assert.equal(matches.filter(s=>s.startsWith('0')).length,27);
  return matches;
};

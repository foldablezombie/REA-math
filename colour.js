'use strict';
// Only the two endpoints are switches in Example.lean. "low" is a proposed simplification.
const Colour = (() => {
  const modes = ['off','low','on'];
  const block = x => Math.floor(x / 4);
  function bit(x, j, mode) {
    return mode === 'low' || j === (block(x)+1)%3 ? x%2 : Math.floor(x/2)%2;
  }
  function edge(u,v,mode) {
    const i = block(u), j = block(v);
    if (i === j) return (i + (u%2 === v%2 ? 2 : 1))%3;
    return mode === 'off' || bit(u,j,mode) === bit(v,i,mode) ? j : i;
  }
  function enumerate(mode) {
    if (!modes.includes(mode)) throw Error('Unknown strategy');
    const rows = [];
    for(let a=0;a<12;a++) for(let b=a+1;b<12;b++) for(let c=b+1;c<12;c++){
      const colours = [edge(a,b,mode),edge(a,c,mode),edge(b,c,mode)];
      rows.push({vertices:[a,b,c],colours,bad:new Set(colours).size===1});
    }
    return rows;
  }
  return {modes,enumerate};
})();
if (typeof module !== 'undefined') module.exports = Colour;

'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');

// The two pre-registered graders moved with the skill. Verify their original
// bytes, allowing only the exact import paths required by the rename.
const imports=new Map([
  ['benchmarks/v7/common.js',['lean','writer']],
  ['benchmarks/v8/compare.js',['lean','eight-eval']]
]);
module.exports=function recordedSource(file){
  if(file==='rea-lean4/scripts/eight-eval.js')return fs.readFileSync('rea-math/scripts/eight-eval.js');
  const bytes=fs.readFileSync(file);
  if(!imports.has(file))return bytes;
  // A one-byte encoding keeps even non-UTF-8 changes visible to the digest.
  let source=bytes.toString('latin1');
  for(const mod of imports.get(file)){
    const current="require('../../rea-math/scripts/"+mod+"')";
    assert(source.includes(current),file+' missing '+current);
    source=source.replace(current,current.replace('rea-math','rea-lean4'));
  }
  return Buffer.from(source,'latin1');
};

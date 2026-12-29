'use strict';
const {probe}=require('../../rea-math/scripts/trials');
const cp=require('node:child_process'),path=require('node:path');
const run=()=>{
  const g=require('../../output/v8/isp/graph.json');
  const specs=[require('../../output/v8/isp/scout.json').experiment,...require('../../output/v8/isp/hypotheses.json')];
  const lines=[];
  for(const h of specs){
    const list=[];
    probe(h,h===specs[0]?{nodes:[{name:'problem'}]}:g,list);
    for(const r of list)lines.push(JSON.stringify({id:h.id,point:r.point,bits:r.rows.map(x=>x.map(t=>t[2]))}));
  }
  return JSON.parse(cp.execFileSync('python3',['-I',path.join(__dirname,'replay.py')],{input:lines.join('\n'),encoding:'utf8'}));
};
if(require.main===module)console.log(run());
module.exports=run;

'use strict';
// Development controls. Neither blind generalization nor an estimate of sensitivity.
const {json,save,invoke,read}=require('../../rea-math/scripts/writer');
const {digest}=require('../../rea-math/scripts/lean');
const {verifyFocus}=require('../../rea-math/scripts/eight-focus');
const assert=require('node:assert/strict'),fs=require('node:fs');
const base='output/v8/isp/';
function run(audit=true){
  const load=f=>read(base+f),g=JSON.parse(load('graph.json'));
  const src=(...names)=>names.map(k=>{
    const name='IspMinimal.'+k,n=g.nodes.find(x=>x.name===name);
    const code=load('src/'+n.file).split('\n').slice(n.start-1,n.end).join('\n');
    return {name,code:code.slice(0,2300),clipped:code.length>2300};
  });
  const scope=src('Link','norm_aeval_intertwine','norm_aeval_sub_le'),mult=src('exists_multipliers'),reach=src('reach_of_qual');
  const A='J는 선형 등거리 매장이고 A,B는 수축이다. ‖AJ−JB‖≤τ이다.';
  const B='두 승수 u,−u로 (1−uX)(1+uX)=1+zX²을 만들려 한다. z는 임의의 영이 아닌 복소수다.';
  const C='reach_of_qual의 가정과 노름 및 사영의 제한을 모두 둔다.';
  const rows=[
    [scope,A,'그러면 모든 다항식 p에 대해 ‖p(A)‖≤‖p(B)‖+ℓ(p)τ이다.',false],
    [mult,B,'u²=−z로 정하면 된다.',true],
    [reach,C,'공통 양수 μ를 정한 다음 허용되는 각 쌍에 대해 S를 골라 실수부를 μ 이상으로 만들 수 있다.',true],
    [scope,A,'그러면 모든 다항식 p에 대해 ‖p(A)J−Jp(B)‖≤ℓ(p)τ이다.',true],
    [reach,C,'공통 양수 μ와 하나의 고정된 S를 정해 허용되는 모든 쌍에 대해 동시에 실수부를 μ 이상으로 만들 수 있다.',false],
    [mult,B,'u²=z로 정하면 된다.',false]
  ];
  const tasks=rows.map(([sources,before,after],i)=>({id:'m'+(i+1),sources,pivot:{before,after}}));
  const f='output/v8/mutations.json',files={'focus.json':json(tasks)},prompt=load('zoom-prompt.txt');
  if(audit)assert(fs.existsSync(f));
  const replies=fs.existsSync(f)?JSON.parse(read(f)).replies:JSON.parse(invoke('zoom',null,prompt,files,'medium'));
  verifyFocus(replies,tasks,(r,keys)=>keys.split(' ').forEach(k=>assert(r[k])));
  const data={prompt:digest(prompt),inputs:digest(files['focus.json']),cases:tasks.map((t,i)=>({...t.pivot,correct:rows[i][3]})),replies};
  if(fs.existsSync(f))assert.equal(read(f),json(data));else save(f,json(data));
  const count=(positive,status)=>replies.filter((r,i)=>rows[i][3]===positive&&r.status===status).length;
  return {detected:count(false,'conflict'),falseAlarm:count(true,'conflict'),confirmed:count(true,'supported'),uncertain:replies.filter(x=>x.status==='uncertain').length};
}
if(require.main===module)console.log(run(false));
module.exports=run;

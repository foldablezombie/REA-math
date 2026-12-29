'use strict';
// Count invariant coordinate subsets and exact nonzero basis matrix entries
// by iterating the finite monomial action. Classification of arbitrary
// invariant subspaces is a separate argument, not a claim of enumeration.
const {check}=require('./arithmetic');
function basis(d,kind){
  check(Number.isInteger(d)&&d>=2&&d<=10&&['diag','shift','split'].includes(kind),'모형 범위 확인');
  const cut=Math.floor(d/2);
  const action=Array.from({length:d},(_,j)=>kind==='diag'?[j,j+1]:
      j===d-1||kind==='split'&&j===cut-1?[-1,0]:[j+1,1]);
  const paths=[],closed=[];
  for(let i=0;i<d;i++){
    const row=Array(d).fill(null);
    let j=i;
    for(let k=0;k<d&&j>=0;k++){
      if(row[j]===null)row[j]=k;
      j=action[j][0];
    }
    paths.push(row);
  }
  for(let set=0;set<2**d;set++){
    if(action.every(([j],i)=>!(set&(1<<i))||j===-1||(set&(1<<j))))closed.push(set);
  }
  return {action,paths,closed,count:closed.length,reached:paths.flat().filter(k=>k!==null).length};
}
function catalog(){
  return {
    basis:'Only for an invariant subspace problem with cyclic nilpotent blocks. If applicable select basis and compare distinct diagonal versus a single forward nilpotent shift, and optionally two disjoint shorter shifts. The lab enumerates basis-vector reach by powers and invariant coordinate subsets d=2..8. Derive why the counts extend to ALL invariant subspaces for the first two models; show why even the better finite toy fails, what must survive perturbation and how this points to the actual proof. Do not claim global optimality.',
    grid:'For other problems with relevant experiments. Contrast first alternatives on a common quantitative test and explain limitations.',
    none:'If no applicable numerical model, use an explicit mathematical obstruction or deduction instead.'
  };
}
function compute(kind,trials){
  check(Object.hasOwn(catalog(),kind),'실험 선택 확인');
  if(kind==='basis'){
    return {kind,scope:'좌표로 생성되는 부분공간과 기저벡터 쌍. 전체 부분공간의 분류는 별도의 수학적 논증이다.',
      cases:Array.from({length:7},(_,i)=>({d:i+2,diag:basis(i+2,'diag'),shift:basis(i+2,'shift'),split:basis(i+2,'split')}))};
  }
  if(kind==='grid'){
    check(trials.result.trials.length,'유한 실험이 없다면 none을 선택하세요.');
    return {kind,scope:'표본에 한정한 비교',data:trials.result.trials[0]};
  }
  return {kind,scope:'수치 모형 미사용'};
}
module.exports={compute,catalog,basis};

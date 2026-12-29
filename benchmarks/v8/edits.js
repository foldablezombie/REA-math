'use strict';
const {read,json,save}=require('../../rea-math/scripts/writer');
const {digest}=require('../../rea-math/scripts/lean'),assert=require('node:assert/strict');
const p='output/v8/isp/',get=k=>read(p+k+'.json');
const u=Object.fromEntries(JSON.parse(get('exposition')).units.map(u=>[u.id,u]));
const o=JSON.parse(get('opening')),items=[];
const add=(unit,field,reason,value)=>items.push({unit,field,reason,value});
add('entry','criterion','구성에 쓰인 조건과 문제의 필요조건을 구분한다.',o.criterion.replace('반복할 블록에는 순환 생성성과 멱영성이 필요하다.','여기서는 반복할 블록에 순환 생성성과 멱영성을 요구한다. 이는 이 구성의 선택이다. T와 T+I의 다항식 궤도는 같으므로 직교쌍의 배제만으로 멱영성이 강제되지는 않는다.'));
add('entry','prior','공통 질문 2와 3을 확인한 뒤 타오 10–12쪽의 동기를 참고하여 추가했다. 수치 예는 편집자가 구성했다.',o.prior+
  '\n\n그런데 굳이 왜 한 사슬일까? 서로 다른 고윳값을 갖는 d차원 대각행렬에서는 보간다항식으로 각 좌표에 사영할 수 있다. 다항식에도 닫혀 있는 불변부분공간은 좌표축들의 합이므로 2ᵈ개다. 표준 한쪽 이동 J에서는 한 불변부분공간이 가진 벡터 중 첫 비영 좌표가 가장 앞선 벡터를 택하자. 이 벡터를 끝까지 밀면 삼각형 모양의 기저가 생긴다. 따라서 그 좌표부터 끝까지의 공간과 영공간만 가능하다. d=5에서 전체 공간과 영공간을 포함한 수는 각각 32개와 6개다.'+
  '\n\n개수는 정적 정보다. 작은 연결 하나가 얼마나 멀리 영향을 주는지도 보자. 대각행렬 D를 노름 δ만큼 바꾼 행렬의 단위 고유벡터 x와 고윳값 λ에 대해 ‖(D−λI)x‖≤δ이다. 따라서 λ는 원래 고윳값 중 하나와 거리가 δ 이하이다. 반면 J의 마지막 벡터를 δ배의 첫 벡터로 되돌리면 d제곱이 δI인 행렬이 된다. 5차원에서 δ=1/32를 쓰면 모든 고윳값의 절댓값은 1/2이다. 작은 섭동에 민감하다는 점은 한 사슬을 시험할 이유다. 이 되먹임 자체는 멱영성을 깨므로 다음에는 그 민감성을 이용하면서도 사슬이 끝나도록 연결해야 한다.');
add('entry','hint1','이후 문항의 동치를 미리 주지 않는다.','연결을 하나씩 그려서 첫 기저벡터가 지나야 할 위치를 표시해 보자.');
add('entry','hint2','모범 답안과 겹치는 문장을 없앤다.','마지막 좌표에서 출발점으로 돌아오는 연결을 추가하면 세 번 적용한 뒤에는 어디에 도착할까?');
add('mult','exercise.prompt','내부 계수와 소거 목표를 첫 질문에 명시한다.',u.mult.exercise.prompt+' 끝 계수는 $-1,1$이고 내부의 각 $u$는 $|u|\\le r$이어야 한다. 내부 인수 $1-uX$들의 곱을 $g^\\nu$로 하고 $(1-X^2)g^\\nu-1$이 $X^q$로 나누어지게 하라. 내부 인수는 적어도 다섯 개 둔다.');
add('chain','exercise.prompt','궤도의 출발점을 고정한다.',u.chain.exercise.prompt.replace('의 궤도','에서 $b_{0,0}$의 궤도'));
add('budget','exercise.prompt','실제 초깃값과 구분하고 두 제약을 지문에 넣는다.','실제 단계열에서 분리한 부등식 연습이다. 가상의 수치로 $\\tau_2\\le\\tau_1/2$, $24L_1\\tau_2\\le2^{-(n+3)}m_1$ 두 조건만 쓴다. '+u.budget.exercise.prompt);
add('fibers','derivation','등호로 오독할 수 있는 두 노름 추정의 방향을 명시한다.',u.fibers.derivation.replace('노름은 $1+1/4<2$이다','노름은 $1+1/4$ 이하이므로 $2$보다 작다').replace('노름은 $7/8-\\sqrt2/4>1/2$이다','노름은 $7/8-\\sqrt2/4$ 이상이므로 $1/2$보다 크다'));
add('limit','claim','단계, 다항식, 벡터의 정의역을 분리한다.',u.limit.claim.replace('모든 $n,p,v\\in K_n$에 대해 다항식 $p$의','모든 $n\\in\\mathbb N$, $p\\in\\mathbb C[X]$, $v\\in K_n$에 대해 다항식의'));
add('limit','derivation','전체 노름을 제어하는 별도 가정을 연결한다.',u.limit.derivation.replace('한편 후속 단계의 노름은','이 계산만으로 매장의 상 밖을 제어할 수는 없다. $D_j$가 $T_j$의 직교 직합 복사일 때 $\\|T_{j+1}-D_j\\|\\le\\tau_{j+1}$이고 $\\|p(D_j)\\|=\\|p(T_j)\\|$이다. 따라서 전체 공간에서 다항식 비교를 적용하면 노름 증가량은 $\\ell(p)\\tau_{j+1}$ 이하이다. 이를 더하면 후속 단계의 노름은'));
const body=json({manuscript:digest(get('manuscript')),source:digest(get('source')),items});
if(require.main===module&&process.argv.includes('--write'))save(p+'edits.json',body);else assert.equal(get('edits'),body);


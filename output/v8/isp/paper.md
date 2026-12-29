# 멱영 블록의 연결과 복소 힐베르트 공간의 불변부분공간

무한차원 가분 복소 힐베르트 공간 $H$의 모든 유계 복소선형 연산자 $T$에 대하여 $\{0\}\subsetneq M\subsetneq H$이고 $T(M)\subseteq M$인 닫힌 복소선형 부분공간 $M$이 존재하는가? 이 보편 명제를 부정하기 위해 $H=\ell^2(\mathbb N,\mathbb C)$ 위에 하나의 축약 연산자를 구성한다. 유한차원에서는 멱영 블록을 연결하여 특정 벡터쌍 사이의 다항식 내적에 양의 하한을 얻는다. 이 하한을 이후 단계에서도 보존하도록 섭동을 선택하고, 극한에서 모든 다항식 궤도에 직교하는 비영 벡터의 존재를 배제한다. 내적은 둘째 변수에 대해 복소선형으로 쓴다.

Lean 상수 추적 · 검토가 필요한 절　00 · 03 · 04 · 05 · 08 · 09　 /　 유한 실험 미결 1건

[편집 이력](edits.json) · [발상별 전환](proof/timeline.md)

## 첫 선택을 위한 실험

무한차원 가분 복소 힐베르트 공간 H와 유계 복소선형 연산자 T를 찾아 T에 불변인 닫힌 복소선형 부분공간이 {0}과 H뿐임을 보여야 한다.

각 x ≠ 0에 대해 x, Tx, T²x, …의 복소선형 생성공간의 폐포는 T의 연속성으로 닫힌 불변부분공간이다. 반대로 x를 포함하는 닫힌 불변부분공간은 이 폐포를 포함한다.

어떤 해당 H와 T에 대해 모든 x ≠ 0의 궤도가 생성하는 선형공간이 H에 조밀하면 필요충분하다. 동치로 모든 x ≠ 0과 y ≠ 0에 대해 어떤 정수 n ≥ 0에서 ⟨Tⁿx,y⟩ ≠ 0이어야 한다.

공통 3차원 모형에서 시작 벡터 x마다 x, Tx, T²x를 열로 갖는 행렬의 행렬식과 수반연산자에 대한 같은 행렬식을 측정한다.

표본 중 어느 하나에서 어느 행렬식이든 0이면 해당 모형의 전 벡터 생성 조건을 기각한다. 무한차원 후보 자체를 기각하려면 실제 공간에서 생성공간의 폐포가 진부분공간인 비영 벡터를 확인해야 한다.

한쪽 이동 · 제곱합 가능 복소수열 공간의 표준기저에서 각 기저벡터를 바로 다음 기저벡터로 보낸다. 첫 좌표가 0인 수열들이 닫힌 진불변부분공간을 이룬다.

순환 되먹임 · 한쪽 이동에 뒤쪽 좌표들의 유계 선형결합을 첫 좌표로 돌려보내는 계수 1 이하의 연산자를 더한다. 모형에서는 셋째 좌표를 첫 좌표로 돌려보낸다. 되먹임에 유한 개의 좌표만 쓰면 그 뒤에서 시작하는 꼬리 부분공간이 불변이다. 무한히 많은 좌표를 쓰더라도 모든 비영 벡터의 생성성을 따로 증명해야 한다.

양방향 이웃 결합 · 한쪽 이동과 그 수반연산자를 더해 인접한 두 방향으로 동시에 좌표를 전달한다. 합이 자기수반이므로 모든 자연수 n에 대해 ⟨Tⁿx,Tx⟩와 ⟨Tⁿ⁺¹x,x⟩가 일치한다. 방향을 늘리는 것만으로는 이러한 대칭 아래 모든 벡터의 생성성을 보장할 수 없다.



**계산으로 비교하기 · 세 좌표를 전달하는 방식에 따라 모든 표본 벡터가 연산자와 그 수반연산자 각각의 처음 세 궤도 벡터로 전 공간을 생성하는가?**

- 한쪽 이동 · 4 / 9 · 원래 연산자의 궤도가 세 차원을 생성한다 위반 · a=-1, b=0일 때 0 = 0
- 순환 되먹임 · 8 / 9 · 원래 연산자의 궤도가 세 차원을 생성한다 위반 · a=-1, b=-1일 때 0 = 0
- 양방향 이웃 결합 · 5 / 9 · 원래 연산자의 궤도가 세 차원을 생성한다 위반 · a=-1, b=-1일 때 0 = 0

복소 3차원에서 T는 (u,v,w)를 (pv+qw,u+pw,v)로 보낸다. p는 역방향 결합이고 q는 끝에서 처음으로의 되먹임이다. 시작 벡터는 (1−a²−b²,a,b)로 항상 0이 아니다. 실수 행렬이므로 수반은 전치행렬이다. 원래 조건은 수반에도 필요하다. 수반의 닫힌 진불변부분공간이 비자명하면 그 직교여공간이 T의 비자명한 닫힌 진불변부분공간이기 때문이다. 이 모형은 무한 꼬리와 복소 방향 전체 및 무한 궤도의 근사를 생략한다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

한 표본에서라도 두 행렬식 중 하나가 0이면 기각하므로 세 모형 모두 탈락한다. 3차원 표본은 무한 꼬리의 생성성을 판정하지 못한다.

B가 9개 중 8개를 통과해 가장 유망하지만 (−1,−1)에서 두 행렬식이 모두 0이다. 무한 되먹임이 생성성을 높인다는 생각은 탐색 가설이다.

실제 무한차원 공간에서 비영 벡터 x와 y가 존재해 모든 정수 n ≥ 0에 대해 ⟨Tⁿx,y⟩ = 0이면 해당 후보는 기각된다.

궤도에 여러 방향을 섞으면 생성성을 높일 수 있다는 생각은 탐색용 가설이다. 유한 표본에서 행렬식이 모두 0이 아니어도 표본 밖의 복소 고유벡터는 한 방향만 생성한다. 유한차원 복소행렬에는 고유벡터가 존재하므로 이 모형은 원래 목표를 증명할 수 없다. 무한차원에서 조건을 만족하는 연산자의 존재는 여기서 확립되지 않는다.

## 증명에서 다시 찾은 출발점

초기 예측은 한쪽 이동, 순환 되먹임, 양방향 결합에 대해 원래 연산자와 수반의 표본별 생성성을 검사했다. 세 후보 모두 탈락했고 되먹임은 9점 중 8점을 통과했다. 방향을 섞으면 유리하다는 생각은 탐색 가설이었다. 실제 구성은 유한 단계의 생성 요구를 한 순환벡터와 조건부 양 끝 전달로 나누고 전체 벡터쌍에 대한 결론을 극한에서 얻는다.

그런데 굳이 왜 한 사슬일까? 서로 다른 고윳값을 갖는 d차원 대각행렬에서는 보간다항식으로 각 좌표에 사영할 수 있다. 다항식에도 닫혀 있는 불변부분공간은 좌표축들의 합이므로 2ᵈ개다. 표준 한쪽 이동 J에서는 한 불변부분공간이 가진 벡터 중 첫 비영 좌표가 가장 앞선 벡터를 택하자. 이 벡터를 끝까지 밀면 삼각형 모양의 기저가 생긴다. 따라서 그 좌표부터 끝까지의 공간과 영공간만 가능하다. d=5에서 전체 공간과 영공간을 포함한 수는 각각 32개와 6개다.

개수는 정적 정보다. 작은 연결 하나가 얼마나 멀리 영향을 주는지도 보자. 대각행렬 D를 노름 δ만큼 바꾼 행렬의 단위 고유벡터 x와 고윳값 λ에 대해 ‖(D−λI)x‖≤δ이다. 따라서 λ는 원래 고윳값 중 하나와 거리가 δ 이하이다. 반면 J의 마지막 벡터를 δ배의 첫 벡터로 되돌리면 d제곱이 δI인 행렬이 된다. 5차원에서 δ=1/32를 쓰면 모든 고윳값의 절댓값은 1/2이다. 작은 섭동에 민감하다는 점은 한 사슬을 시험할 이유다. 이 되먹임 자체는 멱영성을 깨므로 다음에는 그 민감성을 이용하면서도 사슬이 끝나도록 연결해야 한다.

복소수열 공간 ℓ²에서 모든 비영 벡터의 다항식 궤도가 조밀한 유계 연산자를 만들 수 있는가? 첫 단계로 영연산자의 세 복사본을 노름 1/4 이하의 섭동으로 연결하자. 첫 기저벡터가 세 차원을 생성하고 세제곱은 영이면서, ξ=(1,1,0)에서 ζ=(−1,0,1)로 가는 이차 내적이 0이 되지 않게 하려면 어떻게 연결해야 하는가?

비자명한 닫힌 불변부분공간이 있으면 그 안과 직교여공간에서 단위벡터 ξ, ζ를 골라 모든 다항식 p에 대해 ⟨ζ,p(T)ξ⟩=0을 얻는다. 이를 배제하려면 유한 단계에서 얻은 양의 내적 하한을 이후에도 보존해야 한다. 여기서는 반복할 블록에 순환 생성성과 멱영성을 요구한다. 이는 이 구성의 선택이다. T와 T+I의 다항식 궤도는 같으므로 직교쌍의 배제만으로 멱영성이 강제되지는 않는다. 세 좌표 모형 S(x,y,z)=(rz,hx,hy)에서는 max(|h|,|r|)≤1/4, h³≠0, rh²=0, h²−rh≠0을 함께 검사한다.

독립 복사 · h=r=0으로 두고 세 복사본의 작용을 그대로 유지한다. 섭동 노름과 세제곱은 0이다. 궤도 행렬식과 이차 내적도 모두 0이다. 서로 다른 복사본 사이에 전달이 없어 하나의 순환 블록을 만들 수 없다.

순환 되먹임 · h=r=1/4로 두고 마지막 좌표를 처음으로 돌려보낸다. 노름은 1/4이고 궤도 행렬식은 1/64이다. S³=I/64이고 이차 내적은 1/16−1/16=0이다. 되먹임이 멱영성을 깨고 두 전달항이 상쇄되는 벡터쌍도 생긴다.

끝에서 멈추는 이동 · h=1/4, r=0으로 두고 첫 좌표에서 마지막 좌표까지 한 방향으로 연결한다. 노름은 1/4, 궤도 행렬식은 1/64, 세제곱은 영이고 이차 내적은 1/16이다. 마지막 기저벡터는 영으로 간다. 이 단계 자체에서는 모든 비영 벡터의 생성성을 얻지 못한다.

일반 단계에서는 기존 멱영 블록을 여러 칸에 복사하고 작은 섭동으로 하나의 더 긴 멱영 블록을 만든다. 양 끝 성분이 충분한 벡터쌍에 한정하면 양의 전달 하한을 얻는다. 그 대가로 차원이 늘어나고 단계마다 달라지는 하한과 섭동 오차를 함께 관리해야 한다.

세 좌표 계산은 교육용 모형이다. 격자 27점의 통과만으로 일반 블록의 구성이나 극한에서 모든 벡터쌍의 비직교성을 증명할 수 없다.

이전 벡터를 양 끝에 같은 크기로 넣고 두 끝에서 서로 다른 다항식 작용을 근사해야 한다. 이를 위해 내부 계수는 작게 유지하면서 멱영성을 보장하는 곱의 합동식을 먼저 풀어야 한다.

## mult · 작은 계수로 양 끝의 효과를 어떻게 맞출까

복사한 연산자의 양 끝에 서로 다른 작용을 놓으려면 두 끝을 부호로 구별해야 한다. 그런데 계수 $-1,1$을 고정하면 두 인자의 곱이 $1-X^2$가 된다. 이후 멱영성을 증명하려면 이 곱에서 차수 $q$ 미만의 비상수항을 모두 없애야 한다.

역수의 형식적 급수를 여러 개의 같은 인자로 나눈 뒤 각각을 절단한다. 절단은 합동식을 보존하고, 인자의 수를 늘리면 각 인자의 근을 원점에서 멀리 보낼 수 있다.

$s=\min(r,1)$로 놓고 $q\le 2(N+1)$인 자연수 $N$을 택한다. 양의 정수 $\nu>N(s^{-2})^N$에 대해 $g(X)=\sum_{i=0}^N\binom{-1/\nu}{i}(-X^2)^i$로 둔다.

추정 손실 · $q=3$이면 내부 곱 $1+X^2$만으로도 합동식은 성립한다. 그러나 그 일차인자의 계수는 절댓값이 모두 $1$이므로 $r<1$인 경우를 처리하지 못한다.

$q\in\mathbb N$이고 $r>0$이다. 내부 계수는 복소수로 선택할 수 있다.

$d\ge 2q$, $d\ge1$이고 $u_0=-1$, $u_d=1$, $|u_j|\le r$ $(0<j<d)$이며 $\prod_{j=0}^d(1-u_jX)\equiv1\pmod{X^q}$인 자료가 존재한다.

형식적 이항급수 $B(Y)=(1+Y)^{-1/\nu}$는 $B(Y)^\nu(1+Y)=1$을 만족한다. 차수 $N$까지 절단해도 $Y^{N+1}$을 법으로 이 등식이 유지된다. $Y=-X^2$를 대입하면 $g^\nu(1-X^2)\equiv1\pmod{X^{2(N+1)}}$이다.

$i\ge1$일 때 이항계수의 절댓값은 $\prod_{j=0}^{i-1}(1/\nu+j)/i!\le1/\nu$이다. 따라서 $|z|\le s^{-1}$이면 $|g(z)-1|\le N(s^{-2})^N/\nu<1$이다. 모든 근 $\alpha$에 대해 $|\alpha^{-1}|\le s$이고 상수항이 $1$이므로 중복도를 포함해 $g=\prod_\alpha(1-\alpha^{-1}X)$이다. 이 목록을 $\nu$번 반복하고 필요한 만큼 영계수를 덧붙이면 곱을 바꾸지 않고 길이 조건까지 맞춘다.

이 합동식은 다음 단계에서 가환하는 두 연산자의 동차식으로 바뀐다. 내부 계수의 크기 제한은 나중에 두 끝을 분리할 때 오차를 작게 만드는 데 쓰인다.

[IspMinimal.exists_multipliers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L297-L353) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.gPoly_dvd](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L162-L164) · [IspMinimal.gPoly_inv_root_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L200-L225) · [IspMinimal.eq_prod_one_sub_inv_roots](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L231-L263) · [IspMinimal.rootsGood_pow](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L283-L287)

## chain · 복사본을 하나의 긴 사슬로 잇기

길이 $q$인 멱영 연산자를 여러 칸에 그대로 복사하면 각 칸의 궤도가 따로 움직인다. 작은 섭동으로 모든 칸을 잇되 거듭제곱의 작용까지 정확히 알아야 이후 두 끝 사이의 전달을 계산할 수 있다.

먼저 복사 연산자와 가환하며 칸을 한 방향으로 잇는 연산자를 만든다. 두 연산자의 거듭제곱으로 기저를 얻고 그 기저에서 짧은 사슬의 마지막 벡터만 다음 사슬로 보낸다.

길이 $q$의 블록 $t$란 어떤 $x_0$의 다항식 궤도가 전 공간이고 $f(t)x_0=0\iff X^q\mid f$인 연산자이다. $D=d+1$개 칸의 직교합에서 $B=\operatorname{diag}(t)$, $Y=\operatorname{diag}(u_jt)+\eta U$로 둔다. $U$는 첫 칸을 영으로 채우는 오른쪽 이동이다.

유한 실험 · 세 좌표 모형 $S(x,y,z)=(rz,hx,hy)$에서 첫 기저벡터의 궤도 행렬식은 $h^3$이고 $S^3=rh^2I$이다. 실수 표본 $(1,a,0),(b,0,1)$의 이차 내적은 $h^2+abrh$이다. 되먹임은 멱영성을 깨며 상쇄도 일으킨다. $r=0$, $h\ne0$인 이동은 이 검사를 통과하지만 일반 블록의 존재는 별도로 증명해야 한다.

**계산으로 비교하기 · 작은 섭동으로 세 복사본을 연결할 때 순환 생성성, 멱영성, 양 끝 좌표 사이의 이차 전달을 동시에 확보할 수 있는가?**

- 독립 복사 · 0 / 27 · 첫 표준기저벡터의 궤도가 세 차원을 생성한다 위반 · 0 = 0
- 순환 되먹임 · 0 / 27 · 세제곱 연산자가 영이다 위반 · t=1/8일 때 1/512 ≠ 0
- 끝에서 멈추는 이동 · 27 / 27 · 이 범위에서 반례 미발견

기저 단계의 영연산자와 q=1, d=2를 고정한다. 후보는 (x,y,z)를 (r z,h x,h y)로 보낸다. t는 허용 섭동 크기이며 원문의 이동항에서는 h가 εη에 해당한다. 시작 벡터는 (1,a,0), 상대 벡터는 (b,0,1)이다. 두 벡터의 노름은 2 이하이고 필요한 끝 좌표는 1이다. 이차 전달은 S²의 내적으로 검사한다. 순환 되먹임도 충분하다는 생각은 탐색 가설이다. 이 검사는 일반 다항식의 존재나 무한차원 생성성을 판정하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$K$는 유한차원 복소 내적공간이고 $t$는 길이 $q\ge1$의 블록이다. $u_0,\ldots,u_d$는 앞의 곱 합동식을 만족하고 $\eta\in\mathbb C\setminus\{0\}$이다.

하나의 $R$이 존재하여 모든 $\varepsilon\ne0$에 대해 $S=B+\varepsilon R$은 길이 $qD$의 블록이고 $S^q=\varepsilon Y$이다.

$BY=YB$이고 $B^q=0$이다. $P(X)=\prod_j(1-u_jX)$라 하면 $\prod_j(Y-u_jB)=\sum_{a=0}^D P_aB^aY^{D-a}=Y^D$이다. $0<a<q$인 계수는 합동식으로 사라지고 $a\ge q$인 항은 멱영성으로 사라진다. 한편 인자를 첫 칸부터 차례로 적용하면 매번 앞쪽의 영인 칸이 하나씩 늘어나므로 $Y^D=0$이다.

첫 칸에만 $x_0$을 넣은 벡터를 $e$라 하자. $Y^ie$의 $i$번째 칸은 $\eta^ix_0$이고 그 뒤는 영이다. 앞 칸을 차례로 제거하면 $b_{a,i}=B^aY^ie$ $(a<q,i<D)$가 전 공간을 생성한다. 차원도 $qD$이므로 기저이다. $R b_{q-1,i}=Y^{i+1}e$로 두고 나머지 기저에서는 영으로 둔다. 그러면 $S^qb_{a,i}=\varepsilon Yb_{a,i}$이고 $S^{a+qi}e=\varepsilon^ib_{a,i}$이다. 따라서 $S^{qD}=0$이며 처음 $qD$개의 궤도 벡터가 기저이다.

$R$을 고정한 뒤 허용량 $\tau>0$에 맞춰 $\varepsilon=\tau/(\|R\|+1)$로 택하면 $\|S-B\|\le\tau$이다. $\eta=\tau$로 두어도 두 비영 조건은 유지된다.

[IspMinimal.exists_S](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427-L437) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.baseLevel](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [IspMinimal.IsBlock](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [IspMinimal.lift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L55-L55) · [IspMinimal.shift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L59-L61) · [IspMinimal.yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L61-L62) · [IspMinimal.yOp_pow_eq_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190) · [IspMinimal.span_lift_yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L276-L322) · [IspMinimal.exists_chain](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [IspMinimal.step_eps](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L32-L39)

## reach · 벡터마다 다른 전달을 공통 하한으로 바꾸기

유한 블록의 마지막 궤도 벡터는 영으로 가므로 모든 비영 벡터가 전 공간을 생성할 수는 없다. 이후 단계에서 필요한 것은 첫 칸과 마지막 칸의 성분이 충분한 벡터쌍에 대해 내적을 공통의 양수 이상으로 만드는 일이다.

먼저 한 블록 안에서 첫 벡터를 상대 벡터의 마지막 성분으로 보내는 다항식을 구한다. 이어 복소 위상과 노름을 조정하고 허용되는 벡터쌍의 콤팩트성을 이용한다.

$\mathcal A_2(S)=\{S^2p(S):p\in\mathbb C[X]\}$, $\mathcal I(S)=\{A\in\mathcal A_2(S):\|A\|\le1\}$로 쓴다. 칸의 성분을 읽는 사상은 $P_-v=\sqrt2v_0$, $P_+v=\sqrt2v_d$이다.

대안의 반례 · 한 연산자 $A$를 모든 허용쌍에 공통으로 택할 수는 없다. 허용쌍 $(v,w)$와 $(v,-w)$에서 내적의 실수부는 부호가 반대이다. 공통으로 정할 대상은 하한이다.

유한차원 복소 내적공간 $E$에서 $S$는 선형 연산자이고 $P_-,P_+$는 복소 노름공간으로 가는 연속선형 사상이다. $P_-v\ne0$, $P_+w\ne0$이면 어떤 $A\in\mathcal A_2(S)$에 대해 $\langle w,Av\rangle\ne0$이라고 가정한다.

어떤 $\mu>0$가 존재하여 $\|v\|,\|w\|\le2$, $\|P_-v\|,\|P_+w\|\ge1/2$인 모든 쌍마다 $\operatorname{Re}\langle w,Av\rangle\ge\mu$인 $A\in\mathcal I(S)$를 고를 수 있다.

앞의 블록에서 정성적 가정을 확인하자. $k=q^2$, $Q=q(d+1)$로 두면 $d\ge2q$에서 $Q\ge2k+1$이다. $S^k=\varepsilon^qY^q$의 상은 첫 칸이 영이고, 마지막 칸에만 $w_d$를 넣은 $z$는 그 핵에 속한다. 따라서 $v_0\ne0$이면 $v\notin\operatorname{ran}S^k$이다. 블록을 $\mathbb C[X]/(X^Q)$로 표시하면 $v=X^lg$, $l<k$, $g(0)\ne0$이고 $z=X^{Q-k}h$이다. $Q-k-l\ge2$이고 $g$는 가역이므로 $X^{Q-k-l}hg^{-1}$로 $v$를 $z$에 보낸다. 내적은 $\|w_d\|^2>0$이다.

일반 가정에서 $c=\langle w,Av\rangle\ne0$이면 $A$에 $\bar c/(|c|\|A\|)$를 곱해 내적을 양의 실수로 만든다. 허용쌍은 닫힌 유계집합이므로 콤팩트하다. 어떤 $A\in\mathcal I(S)$로 실수부가 $1/(n+1)$보다 커지는 쌍들의 증가하는 열린 덮개에서 한 집합이 전체를 덮는다.

이때의 $\mu=1/(n+1)$은 새 단계 전체에서 공통이다. 이후 갈래마다 서로 다른 작용을 골라도 이 하한을 평균에 사용할 수 있다.

[IspMinimal.reach_of_qual](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.qual_reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [IspMinimal.IsBlock.reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [IspMinimal.Alg2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L47-L48) · [IspMinimal.I1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [IspMinimal.rescale_phase](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L65-L81) · [IspMinimal.Vminus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L70-L71) · [IspMinimal.Vplus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L74-L75)

> 검토 필요 · 발상 복원 partial

## split · 두 끝에 서로 다른 작용을 놓는 법

새 블록에서 이전 단계의 서로 다른 두 작용을 양 끝에 배치해야 한다. 복사 연산자의 다항식은 모든 칸에서 동일하게 작용하므로 끝을 골라내는 식이 필요하다. 실제 섭동 뒤에는 그 식의 오차와 노름도 제한해야 한다.

부호의 제곱으로 내부를 지우고 부호의 일차항으로 두 끝을 구별한다. 이상적인 식을 새 블록의 다항식으로 대체한 다음 두 근사를 더하고 노름을 조정한다.

$\sigma_0=-1$, $\sigma_d=1$이고 내부에서는 $\sigma_j=0$이라 하자. $Z=\operatorname{diag}(\sigma_jt)$, $W_\pm=(Y^2\pm SY)/2$로 둔다. $p=\sum p_jX^j$에 대해 $l(p)=\sum|p_j|$, $\ell(p)=\sum j|p_j|$로 쓴다.

유한 실험 · 이상적인 세 종류의 칸에서 $cZ^2+eBZ+fB^2$의 계수는 $c-e+f,f,c+e+f$이다. 원하는 두 끝이 $a,b$이면 제곱항만으로는 서로 다른 값을 낼 수 없고 전체 복사에 평균을 넣으면 내부에 평균이 남는다. $c=(a+b)/2$, $e=(b-a)/2$, $f=0$은 표본의 요구를 만족한다. 이 계산에는 섭동 오차가 포함되지 않는다.

**계산으로 비교하기 · 두 끝에서 서로 다른 연산자를 구현하려면 부호의 짝수항과 홀수항을 어떻게 결합해야 하는가?**

- 제곱항으로 양 끝에 평균 배치 · 5 / 25 · 첫 칸에서 요구한 작용을 구현한다 위반 · a=-1, b=-1/2일 때 -3/4 ≠ -1
- 전체 복사에 부호별 차이 추가 · 5 / 25 · 내부 슬롯에 작용이 남지 않는다 위반 · a=-1, b=-1일 때 -1 ≠ 0
- 제곱항과 혼합항으로 양 끝 분리 · 25 / 25 · 이 범위에서 반례 미발견

원문의 이상적 대각 연산자 Z와 복사 연산자 X를 고정한다. 각 슬롯에서 Z는 σT이고 X는 T이며 σ는 첫 칸에서 −1, 내부에서 0, 마지막 칸에서 1이다. T는 세 차원의 한쪽 이동으로 잡아 T²의 첫 기저벡터에서 마지막 기저벡터로 가는 성분을 1로 둔다. a와 b는 각각 첫 칸과 마지막 칸에 요구하는 T²의 계수다. 후보는 cZ²+dXZ+fX²이다. 두 끝만 맞추면 충분하다는 생각은 탐색 가설이다. 실제 섭동과 다항식 계수의 크기는 생략한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$K$는 유한차원 복소 내적공간이고 $d,q\ge1$, $\|t\|,\|S\|\le1$, $\|S-B\|\le\tau\le1$이다. $u_0=-1$, $u_d=1$이고 내부의 $|u_j|$와 $|\eta|$는 $\tau$ 이하이다. $S^q=\varepsilon Y$, $\varepsilon\ne0$이며 $L\ge1$은 모든 $A\in\mathcal I(t)$에 대해 $A=t^2p(t)$, $l(p)+\ell(p)\le L$인 표현을 허용한다.

임의의 $A_+,A_-\in\mathcal I(t)$에 대해 마지막 칸에 $A_+$, 첫 칸에 $A_-$, 내부에 영을 놓은 $C$와 $\|G-C\|\le24L\tau$를 만족하는 $G\in\mathcal I(S)$가 존재한다.

$(Z^2\pm BZ)/2$는 $(\sigma_j^2\pm\sigma_j)/2$에 의해 해당 끝에만 $t^2$를 남긴다. $Y=\varepsilon^{-1}S^q$이므로 $W_\pm$의 두 항은 차수 $2q,q+1$로 모두 $\mathcal A_2(S)$에 속한다. 대각항과 이동항을 나누면 $\|Y-Z\|\le2\tau$, $\|Y\|\le2$, $\|Z\|\le1$이다. 따라서 $\|Y^2-Z^2\|\le6\tau$, $\|SY-BZ\|\le3\tau$이다.

축약의 거듭제곱 차이를 전개하면 $\|p(S)-p(B)\|\le\ell(p)\tau$이다. $\|p(S)\|\le l(p)$이므로 한 끝의 오차는 $(9/2+1)L\tau$ 이하이다. 두 작용의 합 $G_0$에 대해 $\|G_0-C\|\le12L\tau=\beta$로 잡는다. $\|C\|\le1$이므로 $G=G_0/(1+\beta)$는 축약이고 오차는 $2\beta/(1+\beta)\le24L\tau$이다.

이 근사는 한 단계의 분할 오차를 정한다. 필요한 $L$은 $p\mapsto t^2p(t)$의 유한차원 상에서 기저와 그 다항식 원상을 고른 뒤 연속인 기저 좌표함수의 노름으로 계수합을 제한하여 얻는다.

[IspMinimal.split](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L310-L378) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.sigma](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L103-L103) · [IspMinimal.Zop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L106-L106) · [IspMinimal.Wop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L113-L114) · [IspMinimal.Z_sq_add_smul_xZ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L161-L169) · [IspMinimal.split_one_sign](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L273-L304) · [IspMinimal.sepOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L92-L93) · [IspMinimal.CoeffBound](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62)

> 검토 필요 · 응용 partial

## budget · 다음 단계의 오차를 얼마나 작게 잡을까

블록을 반복해서 연결하면 계수 상계는 커질 수 있고 새 전달 하한은 작아질 수 있다. 섭동의 크기만 기하급수적으로 줄여서는 과거 어느 단계에서 얻은 하한이 이후의 분할 오차를 견디는지 알 수 없다.

현재까지의 가장 작은 전달 하한을 기록한다. 다음 섭동은 연산자 노름에 남은 여유와 과거 하한에 대비한 분할 오차를 동시에 만족하도록 선택한다.

$K_n,T_n,q_n$을 단계별 공간, 블록, 길이라 하고 계수 상계를 $L_n$이라 하자. $m_n=\min_{j\le n}\mu_j$와 $\gamma_{n+1}=24L_n\tau_{n+1}$를 쓴다. 처음에는 $K_0=\mathbb C$, $T_0=0$, $q_0=\tau_0=\mu_0=m_0=1$이다.

추정 손실 · $\tau_{n+1}=\tau_n/2$만 요구하면 $L_n\tau_{n+1}$에 대한 상대 상계가 없다. 또한 현재의 $\mu_n$만 사용하면 앞서 더 작은 $\mu_j$가 있었을 때 그 하한을 보호할 근거가 없다.

$n\in\mathbb N$이고 $T_n$은 유한차원 복소 내적공간의 길이 $q_n\ge1$인 블록이다. $\tau_n,\mu_n,m_n>0$, $m_n\le\mu_n$, $\|T_n\|+\tau_n\le1$이다.

양의 $\tau_{n+1}\le\tau_n/2$와 차원이 엄격히 증가하는 다음 단계를 구성할 수 있다. $\gamma_{n+1}\le2^{-(n+3)}m_n$이고 $m_{n+1}=\min(m_n,\mu_{n+1})$이다.

$\tau_{n+1}=\min\{\tau_n/2,2^{-(n+3)}m_n/(24L_n)\}$로 정한다. 두 항은 양수이다. 앞의 구성으로 $d\ge2q_n$인 새 블록 $T_{n+1}$을 얻으면 $\|T_{n+1}\|+\tau_{n+1}\le\|T_n\|+2\tau_{n+1}\le1$이고 $q_{n+1}=q_n(d+1)>q_n$이다. 새 하한은 이 블록을 만든 뒤 정한다.

$V_nx$는 양 끝에 $x/\sqrt2$를 넣는다. 이는 등거리이고 $P_{n,\pm}V_n=I$, $(\|P_{n,-}v\|^2+\|P_{n,+}v\|^2)/2\le\|v\|^2$이다. 복사 작용과의 차이에서 $\|T_{n+1}V_n-V_nT_n\|\le\tau_{n+1}$ 및 $\|p(T_{n+1})\|\le\|p(T_n)\|+\ell(p)\tau_{n+1}$을 얻는다. 임의의 시작점 $b$에서 $m_{b+j}\le\mu_b$이므로 $\sum_{j<k}\gamma_{b+1+j}\le\mu_b\sum_{j<k}2^{-(j+3)}=\mu_b(1/4-2^{-(k+2)})$이다.

이 선택을 재귀적으로 반복하면 모든 시작점에서 분할 오차의 합이 해당 하한의 사분의 일 이내이다. 동시에 $\tau_n\le2^{-n}$이므로 연산자 극한을 구성할 수 있다.

[IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [IspMinimal.levelSeq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L165-L167) · [IspMinimal.Level](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L36-L52) · [IspMinimal.Link](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L77-L95) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.Vmap](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L88-L89) · [IspMinimal.μmin_le_μ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L173-L184) · [IspMinimal.tower](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [IspMinimal.Tower.sum_gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165)

> 검토 필요 · 발상 복원 partial / 응용 partial

## branches · 여러 갈래의 작용을 하나로 합치기

여러 단계를 거슬러 내려가면 각 단계에서 첫 칸과 마지막 칸을 선택할 수 있다. 각 선택 경로에 적합한 작용이 달라도 최종적으로는 하나의 다항식 작용이 필요하다. 갈래마다 발생한 오차를 모두 더하면 깊이에 따라 손실이 커진다.

첫 부호가 같은 갈래들을 묶어 각각 근사한다. 두 묶음을 합치는 연산자가 두 오차의 공통 상계를 그대로 유지함을 보이면 한 단계마다 새 분할 오차만 추가된다.

길이 $k$의 부호열 $s$를 따라 높은 단계부터 $P_{n,\pm}$를 적용하는 사상을 $D_s:K_{b+k}\to K_b$라 하자. $C_{b,k}(A)=2^{-k}\sum_sD_s^*A_sD_s$이고 $\rho(b,k)=\sum_{j<k}\gamma_{b+1+j}$이다.

추정 손실 · 각 $P_{n,\pm}$의 노름을 따로 $\sqrt2$로 평가하면 두 묶음의 공통 오차 $M$이 다음 단계에서 $2M$까지 커진다. 두 성분의 제곱합을 함께 써야 이 손실을 없앨 수 있다.

앞서 구성한 단계들과 $b,k\in\mathbb N$이 주어져 있다. 길이 $k$의 모든 부호열 $s$에 대해 $A_s\in\mathcal I(T_b)$이다.

어떤 $A'\in\mathcal I(T_{b+k})$가 존재하여 $\|A'-C_{b,k}(A)\|\le\rho(b,k)$이다. $C_{b,k}(A)$의 내적은 각 갈래 내적의 산술평균이다.

한 단계에서 $F(B_+,B_-)=(P_+^*B_+P_++P_-^*B_-P_-)/2$로 둔다. $\|B_\pm\|\le M$이면 코시 슈바르츠 부등식으로 $$|\langle w,Fv\rangle|\le\frac M2\sqrt{\sum_\pm\|P_\pm w\|^2}\sqrt{\sum_\pm\|P_\pm v\|^2}\le M\|w\|\|v\|.$$ $w=Fv$를 택하면 $\|F\|\le M$이다.

깊이 영에서는 유일한 작용을 그대로 쓴다. 깊이 $k+1$에서는 첫 부호를 고정한 두 가족에 귀납가정을 적용하여 $A_+,A_-$를 얻는다. $F$의 선형성과 방금 얻은 노름 평가로 두 근사를 합친 오차는 $\rho(b,k)$ 이하이다. 한 단계 분할을 적용하면 $\gamma_{b+k+1}$만 추가된다. 합은 정확히 $\rho(b,k+1)$이다. 각 단계의 내적에 붙는 $1/2$를 반복하면 $2^{-k}$의 평균식도 얻는다.

이제 갈래마다 독립적으로 내적을 크게 만드는 작용을 택할 수 있다. 그 평균을 실제 다항식 축약으로 바꾸는 비용은 깊이와 무관하게 $\mu_b/4$ 이하이다.

[IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L343-L346) · [IspMinimal.Tower.inner_Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [IspMinimal.Tower.split_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L332-L338) · [IspMinimal.Tower.norm_sep_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L326-L328) · [IspMinimal.Tower.rho_succ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370)

## fibers · 일부 갈래를 버려도 남는 내적

기준벡터에 가까운 두 벡터라도 특정 경로를 따라 성분을 읽으면 오차가 증폭될 수 있다. 따라서 모든 갈래에서 전달 하한을 적용하려는 시도에는 각 갈래의 오차를 제한할 근거가 부족하다.

제곱오차의 평균을 통제하여 두 벡터가 동시에 기준에 가까운 갈래를 충분히 확보한다. 그런 갈래에서는 전달 작용을 고르고 나머지에서는 영작용을 써서 음의 기여를 막는다.

$V_n$을 연속해서 적용하는 등거리 사상을 $U_{n,k}:K_n\to K_{n+k}$라 하자. $a=V_ba_0$, $c=V_bc_0$로 놓고 $K_{b+1}$까지 내려오는 갈래에서 $e_s=\|D_sv-a\|$, $f_s=\|D_sw-c\|$를 측정한다.

유한 실험 · 네 갈래의 격자 모형에서 선형 손실 $4(e_s+f_s)$은 평균 하한을 지나치게 낮춘다. 반대로 $8(e_s^2+f_s^2)$은 한 오차만 $1/4$일 때 보장할 수 없는 양의 값을 남긴다. $16(e_s^2+f_s^2)$은 표본에서 두 요구를 만족한다. 실제 벡터에 대한 결론은 제곱합 부등식으로 증명한다.

**계산으로 비교하기 · 두 벡터의 평균 제곱오차만 제한할 때 어느 손실식이 각 가지의 하한을 정당화하면서 전체 내적 하한의 절반을 보존하는가?**

- 두 오차의 선형 손실 합산 · 1 / 25 · 평균 하한이 원래 도달 하한의 절반 이상이다 위반 · a=0, b=0일 때 1/4 \< 1/2
- 두 제곱오차의 평균으로 손실 계산 · 17 / 25 · 첫 가지의 하한이 실제 보장값을 넘지 않는다 위반 · a=0, b=4일 때 1/2 \> 0
- 각 오차의 제곱 손실 합산 · 25 / 25 · 이 범위에서 반례 미발견

부호 선택이 두 번인 네 가지를 잡고 도달 하한 μ로 내적을 나눈다. 첫 가지의 두 오차는 a/16과 b/16이고 나머지 세 가지에서는 각각 (4−a)/32와 (4−b)/32이다. 각 벡터의 평균 제곱오차는 1/64 이하이다. 두 오차가 모두 1/4 미만이면 보장값은 1이고 그 밖에는 영연산자를 써서 0이다. 정수 격자에서 bad는 첫 가지의 탈락 표시다. 후보는 보장값을 아래에서 평가하는 손실식에 관한 탐색 가설이다. 실제 벡터의 실현 가능성과 이후 분할 및 극한 오차는 검사하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$b,k\in\mathbb N$, $a_0,c_0\in K_b$이고 두 노름은 각각 $7/8$ 이상 $1$ 이하이다. $v,w\in K_{b+1+k}$이며 $\|v-U_{b+1,k}a\|,\|w-U_{b+1,k}c\|\le1/8$이다.

각 갈래에 $A_s\in\mathcal I(T_{b+1})$를 골라 $\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle\ge\mu_{b+1}/2$로 만들 수 있다.

각 갈래에서 $D_sU_{b+1,k}=I$이다. 한 단계 제곱합 부등식을 귀납적으로 적용하면 $2^{-k}\sum_s\|D_su\|^2\le\|u\|^2$이다. 두 차이벡터에 적용하여 $e_s^2,f_s^2$의 평균이 각각 $1/64$ 이하임을 얻는다.

$e_s,f_s<1/4$이면 두 갈래 벡터의 노름은 $1+1/4$ 이하이므로 $2$보다 작다. 필요한 끝 성분의 노름은 $7/8-\sqrt2/4$ 이상이므로 $1/2$보다 크다. 여기에는 $P_{b,\pm}V_b=I$와 $\|P_{b,\pm}\|\le\sqrt2<3/2$를 썼다. 따라서 이 갈래에서는 $\mu=\mu_{b+1}$을 확보한다. 나머지에서는 $A_s=0$으로 두면 어느 경우에나 실수부가 $\mu(1-16e_s^2-16f_s^2)$ 이상이다. 실제로 탈락한 갈래에서는 한 제곱오차가 $1/16$ 이상이다. 평균을 취하면 $\mu(1-16/64-16/64)=\mu/2$가 남는다.

$b$를 고정하면 이 하한은 모든 깊이 $k$에서 같다. 갈래별 작용과 벡터는 깊이에 따라 달라져도 이후 분할과 극한 비교에 필요한 양수는 유지된다.

[IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.sum_norm_sq_Vs_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [IspMinimal.Tower.Vs_up](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [IspMinimal.Tower.inner_Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [IspMinimal.Tower.norm_Vm_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [IspMinimal.Tower.norm_Vp_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251)

## limit · 유한 단계의 작용을 한 공간에 모으기

각 단계의 연산자는 서로 다른 공간에서 작용한다. 같은 벡터를 높은 단계에서 표현했을 때 작용이 수렴하는지 확인해야 한다. 또한 한 유한차원 부분공간에서 얻은 다항식 노름 평가를 전체 공간에 적용하려면 추가 논증이 필요하다.

호환되는 등거리 매장으로 단계들을 한 공간에 놓는다. 단계별 축약을 전체 공간으로 확장하여 벡터마다 극한을 구하고, 다항식 노름의 증가량을 모든 후속 단계에서 합산한 뒤 조밀성을 사용한다.

$J_n:K_n\to H$를 등거리 매장이라 하고 $P_n=J_nJ_n^*$, $B_n=J_nT_nJ_n^*$로 둔다. $P_n$은 직교투영이고 $B_n$은 $J_nK_n$에서 주어진 작용과 일치하는 축약이다.

대안의 반례 · $\mathbb C^2$에서 둘째 좌표로의 직교투영은 첫 좌표축에서는 영이지만 전체 노름은 $1$이다. 한 단계의 상에서만 다항식 작용을 비교해서는 전체 노름 상계를 얻을 수 없다.

$H$는 완비 복소 내적공간이다. 모든 $n$에서 $J_{n+1}V_n=J_n$이고 임의의 $x\in H$, $\delta>0$에 대해 충분히 큰 모든 $n$에서 $\|x-J_nv\|\le\delta$인 $v\in K_n$이 존재한다. 단계들은 앞의 연결 및 오차 조건을 만족한다.

축약 $T$가 존재하여 모든 $n\in\mathbb N$, $p\in\mathbb C[X]$, $v\in K_n$에 대해 다항식의 작용 차이는 $\|p(T)J_nv-J_np(T_n)v\|\le2\ell(p)\tau_{n+1}\|v\|$이고 $\|p(T)\|\le\|p(T_n)\|+2\ell(p)\tau_{n+1}$이다.

$H=\ell^2$에서는 이전 정규직교기저의 $V_n$에 의한 상을 다음 기저로 확장하고 차례로 표준기저에 대응시킨다. 차원이 엄격히 증가하므로 모든 유한 지지 수열이 결국 매장된 공간에 속한다.

$m\ge n$이면 연결 오차를 더하여 $\|(B_m-B_n)J_nv\|\le(2\tau_{n+1}-2\tau_{m+1})\|v\|$를 얻는다. 이는 $2\tau_{j+2}\le\tau_{j+1}$에서 따른다. 임의의 $x$를 $J_nv$로 근사하면 남은 두 항은 축약성으로 각각 $\|x-J_nv\|$ 이하이다. 따라서 $B_mx$는 코시 수열이고 그 극한 $Tx$는 선형이며 축약이다.

축약 $A,B$에 대해 $A^jJ-JB^j$를 $AJ-JB$를 포함하는 $j$개 항으로 전개하면 다항식 비교에 $\ell(p)$가 붙는다. 이 계산만으로 매장의 상 밖을 제어할 수는 없다. $D_j$가 $T_j$의 직교 직합 복사일 때 $\|T_{j+1}-D_j\|\le\tau_{j+1}$이고 $\|p(D_j)\|=\|p(T_j)\|$이다. 따라서 전체 공간에서 다항식 비교를 적용하면 노름 증가량은 $\ell(p)\tau_{j+1}$ 이하이다. 이를 더하면 후속 단계의 노름은 $\|p(T_m)\|\le\|p(T_n)\|+2\ell(p)(\tau_{n+1}-\tau_{m+1})$이다. $J_mK_m$에서 극한과 비교할 때의 $2\ell(p)\tau_{m+1}$이 마지막 음의 항과 상쇄된다. 모든 $m\ge n$에 공통인 상계를 얻었으므로 조밀성과 연속성으로 전체 공간에 확장한다.

극한에서 다항식을 단계별로 달리 선택해도 두 부등식을 각각 적용할 수 있다. 특히 $\ell(p)$의 크기를 해당 단계의 계수 상계와 연결하면 투영 밖의 벡터에 대한 오차까지 제어된다.

[IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [IspMinimal.exists_no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [IspMinimal.IsEmbed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60) · [IspMinimal.exists_embed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [IspMinimal.Tower.exists_limit_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325) · [IspMinimal.Tower.isLimit_of_inter](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [IspMinimal.Tower.IsLimit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [IspMinimal.Tower.aeval_chain](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L327-L336)

> 검토 필요 · 응용 partial

## orth · 사라지는 투영 오차와 양의 하한의 충돌

극한에서 모든 다항식 내적이 영이라면 유한 단계의 양의 하한은 어디에서 소실되는가? 기준 단계까지 계속 바꾸면 전달 하한도 작아질 수 있으므로 투영 오차가 영으로 간다는 사실만으로는 모순을 얻지 못한다.

두 단위벡터가 충분히 잘 근사되는 기준 단계 하나를 고정한다. 그다음 깊이만 늘리면서 갈래 평균의 하한에서 분할 오차와 극한 비교 오차를 빼고 남는 양수를 두 투영 오차와 비교한다.

$d_n(x)=\|x-P_nx\|$, $N=b+1+k$, $v=J_N^*\xi$, $w=J_N^*\zeta$로 둔다. $P_n$은 최선근사를 주는 직교투영이므로 매장의 조밀성에서 $d_n(x)\to0$이다.

추정 손실 · 각 깊이에서 새로 얻는 $\mu_N$을 사용하면 $\mu_N\to0$일 가능성을 배제할 수 없다. 예를 들어 $2^{-N}\le2^{1-N}$은 양변이 함께 영으로 가므로 아무 모순도 주지 않는다.

앞의 극한 조건을 만족하는 $T,J_n$과 단위벡터 $\xi,\zeta\in H$가 주어져 있다. 모든 $Q\in\mathbb C[X]$에 대해 $\langle\zeta,Q(T)\xi\rangle=0$이고 $d_b(\xi),d_b(\zeta)\le1/8$이다.

모든 $k\in\mathbb N$에 대해 $\mu_{b+1}/4\le2(d_N(\xi)+d_N(\zeta))$이다. 따라서 이 직교 조건을 만족하는 단위벡터쌍은 존재하지 않는다.

$J_b^*\xi,J_b^*\zeta$의 노름은 $7/8$ 이상 $1$ 이하이다. 호환성으로 $J_N^*P_b\xi=U_{b+1,k}V_bJ_b^*\xi$이고 $J_N^*$는 축약이므로 $v$와 이 벡터의 거리는 $1/8$ 이하이다. $w$에도 같다. 따라서 평균 작용 $C$에서 $\mu_{b+1}/2$를 얻고 $\|A'-C\|\le\rho(b+1,k)$인 $A'\in\mathcal I(T_N)$을 택한다.

$A'=Q(T_N)$, $Q=X^2p$, $l(p)+\ell(p)\le L_N$으로 쓰면 $\ell(Q)=2l(p)+\ell(p)\le2L_N$이다. 따라서 $2\ell(Q)\tau_{N+1}\le\gamma_{N+1}\le1/8$이고 전체 노름 평가로 $\|Q(T)\|\le2$이다.

영인 내적에서 차례로 $\zeta,\xi$를 투영하고 $Q(T)J_Nv$를 $J_NA'v$로, $A'$를 $C$로 바꾼다. 실수부의 손실은 각각 $2d_N(\zeta),2d_N(\xi),\gamma_{N+1},\rho(b+1,k)$ 이하이다. 마지막 두 항의 합은 $\rho(b+1,k+1)\le\mu_{b+1}/4$이다. 따라서 주장한 부등식이 성립한다. $b$를 고정하고 $k\to\infty$로 보내면 우변만 영으로 간다.

비영인 닫힌 진불변부분공간 $M$이 있다면 $M$과 $M^\perp$에서 각각 단위벡터 $\xi,\zeta$를 고를 수 있다. 불변성과 선형성으로 모든 $Q(T)\xi$가 $M$에 속하므로 방금 배제한 직교쌍을 얻게 된다.

[IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Lconst_spec](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [IspMinimal.ell_X2_mul_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [IspMinimal.Tower.proj_tendsto](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [IspMinimal.Tower.aeval_mem](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437)

> 검토 필요 · 응용 partial

## target · 한 연산자로 보편 명제를 반박하기

닫힌 불변부분공간의 존재를 주장하는 명제는 공간과 연산자를 모두 전칭으로 양화한다. 이를 반박하려면 구성한 공간이 정확히 그 범위에 속하고 한 연산자에서 요구된 부분공간의 두 비자명성 조건이 모두 불가능함을 확인해야 한다.

표준기저로 $\ell^2$의 가분성과 무한차원성을 확인한다. 앞에서 얻은 극한 연산자에 보편 명제를 적용하고, 그 명제가 제공하는 부분공간을 직교쌍 배제의 결론과 대조한다.

$H=\ell^2(\mathbb N,\mathbb C)$는 $\sum_{j=0}^\infty|x_j|^2<\infty$인 복소수열의 완비 내적공간이다. $e_j$는 $j$번째 좌표만 $1$인 수열이다. 자명한 부분공간은 $\{0\}$과 $H$이다.

대안의 반례 · 한쪽 이동 $Re_j=e_{j+1}$에서는 $e_0$의 다항식 궤도가 조밀하다. 그러나 첫 좌표가 영인 수열들은 비영인 닫힌 진불변부분공간이다. 한 순환벡터의 존재만으로는 필요한 결론을 얻을 수 없다.

모든 무한차원 가분 복소 힐베르트 공간과 그 위의 모든 유계 복소선형 연산자에 대해 비영인 닫힌 진불변부분공간이 존재한다고 가정한다. 앞의 구성은 $\ell^2$ 위의 축약 $T$에 대해 모든 닫힌 불변부분공간이 자명하다는 결론을 준다.

무한차원 가분 복소 힐베르트 공간의 모든 유계 복소선형 연산자에 비자명한 닫힌 불변부분공간이 존재한다는 명제는 거짓이다.

표준기저의 유한 선형결합은 조밀하다. 실제로 $x\in H$에 대해 $\|x-\sum_{j<N}x_je_j\|^2=\sum_{j\ge N}|x_j|^2\to0$이다. 가산집합의 복소선형 생성공간은 가분이고 그 폐포도 가분이다. 또한 $\langle e_i,e_j\rangle=\delta_{ij}$이므로 무한 선형독립집합이 존재하여 $H$는 유한차원일 수 없다.

이제 가정한 전칭 명제에 이 $H$와 구성한 $T$를 대입한다. 그러면 닫힌 복소선형 부분공간 $M$이 존재하여 $M\ne\{0\}$, $M\ne H$, $T(M)\subseteq M$이다. 한편 닫힘과 불변성으로 앞의 결론을 적용하면 $M=\{0\}$ 또는 $M=H$이다. 첫 경우는 첫 번째 부등식과, 둘째 경우는 두 번째 부등식과 모순이다.

곱의 합동식으로 긴 멱영 블록을 연결하고 조건부 전달 하한을 얻었다. 두 끝의 분할과 오차의 합산으로 이 하한을 모든 깊이의 갈래 평균에 보존했다. 호환되는 매장에서 얻은 극한 축약은 다항식 궤도 전체에 직교하는 단위벡터쌍을 허용하지 않는다. 따라서 이 $\ell^2$와 $T$가 보편 명제를 반박한다.

[Solution.not_ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29) · [Statement.ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [Statement.L2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [IspMinimal.exists_no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [IspMinimal.ℓ2_separable](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L45-L57) · [IspMinimal.ℓ2_not_finiteDimensional](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L59-L66)

수학적 동기는 교육 목적으로 재구성했습니다. 원문의 선언 간 관계와 표본 계산을 검사했습니다. 자연어 해설은 형식 검증 대상에 포함되지 않습니다.

## 발상 연습

### entry

무한차원 가분 복소 힐베르트 공간 H와 유계 복소선형 연산자 T를 찾아 T에 불변인 닫힌 복소선형 부분공간이 {0}과 H뿐임을 보여야 한다. 복소수열 공간 ℓ²에서 모든 비영 벡터의 다항식 궤도가 조밀한 유계 연산자를 만들 수 있는가? 첫 단계로 영연산자의 세 복사본을 노름 1/4 이하의 섭동으로 연결하자. 첫 기저벡터가 세 차원을 생성하고 세제곱은 영이면서, ξ=(1,1,0)에서 ζ=(−1,0,1)로 가는 이차 내적이 0이 되지 않게 하려면 어떻게 연결해야 하는가?

힌트 1　연결을 하나씩 그려서 첫 기저벡터가 지나야 할 위치를 표시해 보자.

힌트 2　마지막 좌표에서 출발점으로 돌아오는 연결을 추가하면 세 번 적용한 뒤에는 어디에 도착할까?

풀이　비자명한 닫힌 불변부분공간이 있으면 그 안과 직교여공간에서 단위벡터 ξ, ζ를 골라 모든 다항식 p에 대해 ⟨ζ,p(T)ξ⟩=0을 얻는다. 이를 배제하려면 유한 단계에서 얻은 양의 내적 하한을 이후에도 보존해야 한다. 여기서는 반복할 블록에 순환 생성성과 멱영성을 요구한다. 이는 이 구성의 선택이다. T와 T+I의 다항식 궤도는 같으므로 직교쌍의 배제만으로 멱영성이 강제되지는 않는다. 세 좌표 모형 S(x,y,z)=(rz,hx,hy)에서는 max(|h|,|r|)≤1/4, h³≠0, rh²=0, h²−rh≠0을 함께 검사한다.

독립 복사 · h=r=0으로 두고 세 복사본의 작용을 그대로 유지한다. 섭동 노름과 세제곱은 0이다. 궤도 행렬식과 이차 내적도 모두 0이다. 서로 다른 복사본 사이에 전달이 없어 하나의 순환 블록을 만들 수 없다.

순환 되먹임 · h=r=1/4로 두고 마지막 좌표를 처음으로 돌려보낸다. 노름은 1/4이고 궤도 행렬식은 1/64이다. S³=I/64이고 이차 내적은 1/16−1/16=0이다. 되먹임이 멱영성을 깨고 두 전달항이 상쇄되는 벡터쌍도 생긴다.

끝에서 멈추는 이동 · h=1/4, r=0으로 두고 첫 좌표에서 마지막 좌표까지 한 방향으로 연결한다. 노름은 1/4, 궤도 행렬식은 1/64, 세제곱은 영이고 이차 내적은 1/16이다. 마지막 기저벡터는 영으로 간다. 이 단계 자체에서는 모든 비영 벡터의 생성성을 얻지 못한다.

일반 단계에서는 기존 멱영 블록을 여러 칸에 복사하고 작은 섭동으로 하나의 더 긴 멱영 블록을 만든다. 양 끝 성분이 충분한 벡터쌍에 한정하면 양의 전달 하한을 얻는다. 그 대가로 차원이 늘어나고 단계마다 달라지는 하한과 섭동 오차를 함께 관리해야 한다.

세 좌표 계산은 교육용 모형이다. 격자 27점의 통과만으로 일반 블록의 구성이나 극한에서 모든 벡터쌍의 비직교성을 증명할 수 없다.

이전 벡터를 양 끝에 같은 크기로 넣고 두 끝에서 서로 다른 다항식 작용을 근사해야 한다. 이를 위해 내부 계수는 작게 유지하면서 멱영성을 보장하는 곱의 합동식을 먼저 풀어야 한다.

응용　다음 사전 후보의 한계를 찾고, 이 모형의 실패를 원래 문제 전체로 일반화할 수 있는지 설명하라. 제곱합 가능 복소수열 공간의 표준기저에서 각 기저벡터를 바로 다음 기저벡터로 보낸다.

응용 풀이　첫 좌표가 0인 수열들이 닫힌 진불변부분공간을 이룬다. 궤도에 여러 방향을 섞으면 생성성을 높일 수 있다는 생각은 탐색용 가설이다. 유한 표본에서 행렬식이 모두 0이 아니어도 표본 밖의 복소 고유벡터는 한 방향만 생성한다. 유한차원 복소행렬에는 고유벡터가 존재하므로 이 모형은 원래 목표를 증명할 수 없다. 무한차원에서 조건을 만족하는 연산자의 존재는 여기서 확립되지 않는다.

### mult

$q=3$, $r=1/2$일 때 $g(X)=1+X^2/\nu$를 이용하여 내부 계수를 구성하라. $\nu$는 양의 정수이다. 끝 계수는 $-1,1$이고 내부의 각 $u$는 $|u|\le r$이어야 한다. 내부 인수 $1-uX$들의 곱을 $g^\nu$로 하고 $(1-X^2)g^\nu-1$이 $X^q$로 나누어지게 하라. 내부 인수는 적어도 다섯 개 둔다.

힌트 1　$(1-X^2)g(X)^\nu$에서 이차항만 계산해 보라.

힌트 2　$g$의 두 근의 절댓값과 $\nu$의 관계를 구하라.

풀이　$g^\nu$의 이차항은 $X^2$이므로 곱의 이차항은 사라진다. $\nu=4$이면 $g=(1-iX/2)(1+iX/2)$이다. 두 계수 $i/2,-i/2$를 네 번 반복하면 $d=9\ge6$이다.

응용　같은 $q=3$에서 $r=1/3$으로 바꾸고 같은 형태의 $g$를 쓸 때 가능한 최소 $\nu$를 구하라.

응용 풀이　역근의 절댓값이 $1/\sqrt\nu$이므로 $\nu\ge9$가 필요충분하다. $\nu=9$에서 $\pm i/3$을 각각 아홉 번 사용하면 이차항이 소거되고 $d=19$이다.

### chain

기저 $b_{a,i}$에서 $a,i\in\{0,1\}$이다. $B b_{0,i}=b_{1,i}$, $B b_{1,i}=0$이고 $Yb_{a,0}=b_{a,1}$, $Yb_{a,1}=0$이다. $Rb_{1,0}=b_{0,1}$이고 나머지에서는 영이다. $S=B+\varepsilon R$에서 $b_{0,0}$의 궤도를 계산하라.

힌트 1　$b_{0,0}$에서 시작하여 매 단계마다 $B$와 $R$ 중 어느 항이 남는지 살펴보라.

힌트 2　두 번 적용한 결과를 각 기저벡터에서 $Y$와 비교하라.

풀이　궤도는 $b_{0,0},b_{1,0},\varepsilon b_{0,1},\varepsilon b_{1,1},0$이다. 따라서 $S^2=\varepsilon Y$, $S^4=0$이고 $\varepsilon\ne0$이면 처음 네 벡터가 기저이다.

응용　같은 기저와 $B$에서 $Rb_{1,1}=b_{0,0}$도 추가하고 $\varepsilon\ne0$이라 하자. $S^4$를 구하라.

응용 풀이　네 번 이동하는 동안 두 번의 연결을 거쳐 각 기저벡터로 돌아온다. 따라서 $S^4=\varepsilon^2I$이고 멱영성이 사라진다.

### reach

$E=\mathbb C[X]/(X^5)$에서 $S$는 $X$를 곱하는 작용이다. $v=X(1+X)$를 $z=X^3$으로 보내는 $S^2p(S)$를 구하라.

힌트 1　$1+X$의 역원을 필요한 차수까지만 계산하라.

힌트 2　$X^5$ 이상의 항은 모두 영이므로 곱에서 남는 차수를 확인하라.

풀이　$p=1-X$로 두면 $X^2(1-X)X(1+X)=X^3-X^5=X^3$이다. 요구한 작용은 $S^2(I-S)$이다.

응용　공간을 $\mathbb C[X]/(X^4)$로 바꾸고 $v=X$, $z=X^2$로 두자. 같은 형식의 전달이 가능한가?

응용 풀이　모든 $X^2p(X)v$는 $X^3$의 배수이다. $X^2$의 계수가 영이므로 $z$와 같을 수 없다. 여기서는 $k=2$에 대해 길이 $4$가 $2k+1$에 미달한다.

### split

$\|Y\|\le2$, $\|Z\|,\|S\|\le1$, $\|Y-Z\|\le2\tau$, $\|S-B\|\le\tau$라 하자. $(Y^2-SY)/2$와 $(Z^2-BZ)/2$의 차이를 평가하라.

힌트 1　가환성을 가정하지 않고 두 제곱의 차이를 두 항으로 나누어라.

힌트 2　혼합항의 차이에는 $SZ$를 더하고 빼라.

풀이　$Y^2-Z^2=Y(Y-Z)+(Y-Z)Z$의 노름은 $6\tau$ 이하이다. $SY-BZ=S(Y-Z)+(S-B)Z$의 노름은 $3\tau$ 이하이므로 전체 차이는 $9\tau/2$ 이하이다.

응용　같은 가정에서 $\|Y-Z\|\le\tau$로 강화하고 나머지 상계는 유지한다. 더 작은 오차를 구하라.

응용 풀이　제곱항의 차이는 $(2+1)\tau$, 혼합항의 차이는 $\tau+\tau$ 이하이다. 따라서 절반을 취한 차이는 $5\tau/2$ 이하이다.

### budget

실제 단계열에서 분리한 부등식 연습이다. 가상의 수치로 $\tau_2\le\tau_1/2$, $24L_1\tau_2\le2^{-(n+3)}m_1$ 두 조건만 쓴다. $n=1$, $\tau_1=1/8$, $L_1=2$, $m_1=1/4$이다. 두 제한을 모두 만족시키는 최대 $\tau_2$와 그때의 $\gamma_2=24L_1\tau_2$를 구하라.

힌트 1　노름의 여유에서 오는 상계부터 계산하라.

힌트 2　$\gamma_2\le2^{-4}m_1$을 $\tau_2$에 대한 식으로 바꾸어라.

풀이　두 상계는 $1/16$과 $(1/16)(1/4)/48=1/3072$이다. 따라서 $\tau_2=1/3072$, $\gamma_2=1/64$이다.

응용　같은 $n,\tau_1,L_1$에서 과거 최소 하한만 $1/8$로 줄어든 경우를 계산하라.

응용 풀이　두 번째 상계가 $(1/16)(1/8)/48=1/6144$로 줄어든다. 이것이 더 작으므로 $\tau_2=1/6144$이고 $\gamma_2=1/128$이다.

### branches

$P_-(x,y)=\sqrt2x$, $P_+(x,y)=\sqrt2y$를 $\mathbb C^2$에서 $\mathbb C$로 가는 사상이라 하자. 복소수 $a,b$에 대해 $F=(P_-^*aP_-+P_+^*bP_+)/2$의 노름을 구하라.

힌트 1　두 수반사상이 복소수 하나를 어느 좌표에 넣는지 계산하라.

힌트 2　단위벡터에 대한 제곱노름을 구한 뒤 좌표축에서 비교하라.

풀이　$F(x,y)=(ax,by)$이다. 제곱노름은 $|a|^2|x|^2+|b|^2|y|^2$이므로 $\|F\|=\max(|a|,|b|)$이다.

응용　같은 사상에서 $1/2$를 제거하고 $a=b=1$로 두면 노름은 얼마인가?

응용 풀이　두 수반합은 $(x,y)\mapsto(2x,2y)$이다. 노름이 $2$이므로 평균을 취하는 인자가 공통 상계를 보존하는 데 필요하다.

### fibers

유한집합 위의 균등평균을 $\mathbb E$라 하자. $e,f\ge0$이고 $\mathbb E e^2,\mathbb E f^2\le1/64$이다. $e,f<1/4$인 점에서는 값 $\mu>0$을, 나머지에서는 영을 받는다. 평균값의 하한을 구하라.

힌트 1　$e\ge1/4$인 점의 지시함수를 $e^2$의 배수로 제한하라.

힌트 2　두 탈락 집합의 합집합에 대한 상계를 구하라.

풀이　각 탈락 비율은 $16/64=1/4$ 이하이다. 합집합의 비율은 $1/2$ 이하이므로 평균값은 $\mu/2$ 이상이다.

응용　탈락 경계는 그대로 두고 $\mathbb E e^2\le1/256$, $\mathbb E f^2\le1/64$로 바꾸면 어떤 하한을 얻는가?

응용 풀이　각 탈락 비율은 $1/16$과 $1/4$ 이하이다. 따라서 남는 비율은 $1-1/16-1/4=11/16$ 이상이고 평균값은 $11\mu/16$ 이상이다.

### limit

$A,B$는 각각 복소 노름공간 $E,F$의 축약이고 $J:F\to E$는 유계 선형사상이다. $\|AJ-JB\|\le\delta$일 때 $p(X)=2-3X+X^3$에 대해 $\|p(A)J-Jp(B)\|$를 평가하라.

힌트 1　상수항을 먼저 소거하라.

힌트 2　$A^3J-JB^3$ 사이에 $A^2JB$와 $AJB^2$를 넣어라.

풀이　$D=AJ-JB$라 하면 세제곱 차이는 $A^2D+ADB+DB^2$이다. 각 항의 노름은 $\delta$ 이하이므로 전체 다항식 차이는 $3\delta+3\delta=6\delta$ 이하이다.

응용　같은 조건에서 $p(X)=1+2X^2-X^4$이고 $\delta=1/16$일 때 상계를 구하라.

응용 풀이　이차항에서 $2\cdot2\delta$, 사차항에서 $4\delta$가 발생한다. 따라서 $\ell(p)=8$이고 차이는 $8/16=1/2$ 이하이다.

### orth

$\mu>0$가 고정되어 있다. 복소수 $c,e_1,e_2,e_3,e_4$가 $0=c+\sum_{j=1}^4e_j$, $\operatorname{Re}c\ge\mu/2$, $|e_1|\le2a$, $|e_2|\le2b$, $|e_3|+|e_4|\le\mu/4$를 만족한다. $a+b$의 하한을 구하라.

힌트 1　등식의 실수부를 취하라.

힌트 2　각 오차의 음의 실수부를 절댓값으로 제한하라.

풀이　$\mu/2\le2a+2b+\mu/4$이므로 $a+b\ge\mu/8$이다. 따라서 같은 $\mu$에서 두 오차가 동시에 영으로 갈 수 없다.

응용　고정된 $\mu$ 대신 양의 수열 $\mu_k=2^{-k}$를 쓰고 나머지 조건을 각 $k$에 적용한다. $a_k,b_k\to0$인 예를 구성하라.

응용 풀이　$c_k=\mu_k/2$, $e_{1,k}=e_{3,k}=-\mu_k/4$, $e_{2,k}=e_{4,k}=0$으로 둔다. $a_k=\mu_k/8$, $b_k=0$이면 모든 조건을 만족하면서 둘 다 영으로 간다.

### target

복소 힐베르트 공간 $H$의 유계 연산자 $T$에 대해 모든 $x\ne0$의 다항식 궤도가 조밀하다고 하자. 닫힌 $T$ 불변부분공간 $M$이 비영이면 $M=H$임을 보여라.

힌트 1　$M$에서 비영 벡터 하나를 선택하라.

힌트 2　불변성을 거듭제곱에 적용한 다음 선형결합과 폐포를 고려하라.

풀이　$x\in M\setminus\{0\}$이면 귀납적으로 $T^jx\in M$이다. 따라서 모든 $p(T)x$가 $M$에 속하며 닫힘에 의해 그 폐포 $H$도 $M$에 포함된다.

응용　반대로 $T$의 닫힌 불변부분공간이 $\{0\},H$뿐이라고 하자. 모든 비영 $x$의 다항식 궤도가 조밀함을 증명하라.

응용 풀이　$M_x=\overline{\{p(T)x:p\in\mathbb C[X]\}}$는 닫힌 선형 부분공간이다. $T p(T)x=(Xp)(T)x$이고 $T$가 연속이므로 $M_x$는 불변이다. 상수다항식으로 $x\in M_x$이므로 $M_x\ne\{0\}$이며 결국 $M_x=H$이다.

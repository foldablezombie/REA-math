# 긴 멱영 블록의 반복 확장과 닫힌 불변부분공간의 소거

무한차원 가분 복소 힐베르트 공간 $H$와 유계 복소선형 작용소 $T$를 구성하여, $T(M)\subseteq M$인 닫힌 복소부분공간 $M$이 반드시 $\{0\}$ 또는 $H$임을 보이는 것이 문제다. 긴 멱영 이동을 출발점으로 삼아 이전 공간의 벡터를 다음 공간의 양 끝에 동시에 심는다. 두 끝 사이에서 양의 행렬계수를 얻는 성질과 양 끝의 작용을 독립적으로 근사하는 성질을 함께 보존한다. 유한차원 모형의 비교는 이 구성의 동기를 설명한다. 일반적인 결론은 다항식의 합동식, 작용소 노름 추정, 갈래별 제곱평균과 정사영의 수렴을 차례로 증명하여 얻는다.

Lean 상수 추적 · 초기 검토에서 지적된 절　02 · 03 · 04 · 10　 /　 유한 실험 미결 1건

## 출발점을 고르는 기준

무한차원 가분 복소 힐베르트 공간 H와 유계 선형 작용소 T를 하나 찾아, T의 닫힌 불변부분공간이 {0}과 H뿐임을 보여야 한다. 어떤 비영벡터에서 출발하더라도 작용소의 거듭제곱들이 생성하는 공간이 조밀해지도록 하려면, 유한차원에서 어떤 작용을 먼저 만들어야 할까?

각 x ≠ 0에 대해 C(x)를 x, Tx, T²x, …의 선형생성공간의 폐포로 놓는다. T의 연속성으로 C(x)는 닫힌 불변부분공간이며, x를 포함하는 모든 닫힌 불변부분공간에 들어간다. 따라서 목표는 모든 x ≠ 0에 대해 C(x) = H인 T를 찾는 것과 동치다.

비영벡터의 궤도가 생성하는 공간의 폐포는 닫힌 불변부분공간이다. 따라서 각 출발점에서 얼마나 많은 기저벡터에 도달하며, 도달을 가로막는 비자명한 불변부분공간이 얼마나 남는지 비교한다.

서로 다른 고유값을 갖는 대각작용소 서로 다른 λᵢ를 택해 Deᵢ = λᵢeᵢ로 둔다. 다항식 보간으로 각 좌표를 따로 추출할 수 있다. 각 eᵢ에서 도달하는 기저벡터는 하나뿐이다. 불변부분공간은 보간으로 얻는 모든 좌표사영에도 불변이므로 좌표부분공간과 정확히 일치한다. 차원 2부터 8까지 비자명한 불변부분공간은 각각 2, 6, 14, 30, 62, 126, 254개다. 좌표를 분리할 수 있어도 처음에 없던 좌표를 만들어 내지 못한다. 모든 고유직선이 그대로 남는다.

하나의 긴 멱영 이동 Seᵢ = eᵢ₊₁로 두고 Se₍d−1₎ = 0으로 끝낸다. 첫 벡터의 궤도가 기저 전체를 이룬다. eᵢ에서 도달하는 기저벡터는 d−i개다. 불변부분공간에서 가능한 가장 이른 비영좌표를 i라 하면 그 좌표로 시작하는 벡터와 그 이동들이 삼각형 기저를 이루므로 해당 공간은 정확히 i부터의 꼬리공간이다. 차원 2부터 8까지 비자명한 불변부분공간은 각각 1, 2, 3, 4, 5, 6, 7개다. e₁에서 e₀로 돌아갈 수 없다. 마지막 기저벡터가 생성하는 직선도 불변이다.

차원 d에서 두 모형의 비자명한 불변부분공간 수는 2ᵈ−2와 d−1이다. 긴 이동에서는 남은 장애가 하나의 포함사슬로 정렬된다. 이 순서를 이용하면 출발벡터의 첫 비영좌표와 목표벡터의 위치만으로 다항식 도달을 판정할 수 있다.

유한 블록 하나로 모든 비영벡터의 순환성을 얻지는 못한다. 같은 방향의 이동을 무한히 연장해도 첫 좌표가 0인 닫힌 공간이 남는다. 비교는 두 모형에 한정된다.

이전 공간의 벡터를 새 블록의 양 끝에 동시에 심으면 출발점과 검사점에 서로 다른 끝을 사용할 수 있다. 이를 반복하려면 작은 섭동으로 긴 블록을 다시 만들면서 양 끝 사이의 양의 행렬계수와 양 끝에서 독립적으로 다항식을 작용시키는 능력을 보존해야 한다.

### 문제만 보고 세운 예상

한 방향 이동 · ℓ²(ℕ)에서 S eₙ = eₙ₊₁로 둔다. 비교 모형에서는 S e₂ = 0으로 끝낸다. e₀에서 출발하면 세 기저벡터를 모두 얻지만 e₁에서 출발하면 e₀를 얻지 못한다. 무한차원에서도 첫 좌표가 0인 벡터들의 닫힌 부분공간이 S에 불변이다. 이동마다 가중치를 곱해도 이 장애는 남는다.

양방향으로 퍼지는 이동 · 같은 S로 T = S + S*를 만든다. 비교 모형에서 Te₁ = e₀ + e₂이고 T²e₁ = 2e₁이므로 e₁에서는 양 끝을 구별할 수 없다. 반면 e₀에서는 Te₀ = e₁, T²e₀ − e₀ = e₂이므로 전체를 생성한다. 양방향 연결만으로는 서로 다른 좌표의 기여를 분리할 수 있다고 보장하기 어렵다. 비교 모형에서는 e₀ − e₂가 T에 의해 0으로 가므로 이 벡터가 생성하는 직선도 불변이다.

A는 무한차원에서도 탈락한다. B는 A의 첫 좌표 장벽을 없애지만, 작은 모형에서 양 끝의 대칭이 새로운 장애를 만든다. 이 비교만으로 B가 모든 비영벡터의 순환성을 확보하는 데 유망하다고 판단하기는 어렵다.

ℓ²(ℕ)에는 마지막 기저벡터가 없어 B에서 T²e₁ = 2e₁ + e₃이 된다. 따라서 세 좌표에서 발견한 장애가 그대로 이어지지 않는다. 또한 몇몇 기저벡터의 순환성을 확인해도 무한히 많은 좌표가 0이 아닌 벡터까지 포괄할 수 없다. 두 후보가 모두 실패하더라도 다른 작용소의 존재 여부는 여전히 남는다.

사전 제안은 한 방향 이동과 수반을 더한 이동을 비교하고 선택을 유보했다. 세 차원에서 후자는 Te₁ = e₀ + e₂, T²e₁ = 2e₁이므로 양 끝을 구별하지 못했다. 대각작용소와의 비교 및 한 방향 이동을 유한 블록으로 재사용하는 선택은 증명에서 거꾸로 구성한 설명이다.

### 끝에서 처음으로 돌아가는 작은 화살표 하나를 더하면 충분할까?

d ≥ 2라 하고 마지막 규칙만 T e₍d−1₎ = t e₀로 바꿔 보자. 여기서 0 < t ≤ 1이다. 이제 모든 기저벡터 쌍이 어떤 거듭제곱으로 연결된다. 그러나 λᵈ = t인 λ를 잡으면 (λᵈ⁻¹, λᵈ⁻², …, λ, 1)은 고유벡터다. 좌표만 검사하면 이 불변직선을 놓친다.

연결의 크기도 따져 보자. Tᵈ = t I이므로 임의의 p(T)를 I, T, …, Tᵈ⁻¹의 선형결합으로 줄일 수 있다. T 앞의 계수를 a라 하면 p(T)e₀의 두 번째 성분은 a이고 p(T)e₍d−1₎의 첫 성분은 ta다. 따라서 ‖p(T)‖ ≤ 1이면 |ta| ≤ t다. T 자체가 노름 1이고 등호를 이루므로 역방향으로 보낼 수 있는 크기의 최댓값은 정확히 t다.

예컨대 t가 1/2, 1/4, 1/8로 줄어도 연결된 쌍의 수는 그대로다. 반면 보장할 수 있는 크기는 0으로 간다. 그러니 질문을 바꾸자. 임의의 벡터 쌍에 대해 한 단계에서 확보한 양의 크기를, 이후 변화 속에서도 어떻게 지킬 수 있을까? 이 모형은 그 필요를 설명하기 위한 별도 계산이다.

대각선의 고윳값이 서로 다르면 왜 좌표 부분공간만 남을까? 각 고윳값 하나에서 1이고 나머지에서는 0인 보간다항식을 대각 작용소에 대입하면 해당 좌표로의 사영을 얻는다. 불변부분공간은 다항식에도 불변이므로 자기 벡터의 각 좌표 성분을 모두 포함한다. 따라서 가능한 부분공간은 양 끝을 포함해 2ᵈ개다.

한 줄로 잇는 이동에서는 영공간이 아닌 불변부분공간을 잡자. 그 안의 벡터들에서 0이 아닌 성분이 처음 나타날 수 있는 가장 이른 위치를 i라 하자. 그 위치를 달성한 벡터를 끝까지 이동하면 첫 비영 위치가 한 칸씩 밀린다. 이렇게 얻은 벡터들은 삼각행렬을 이루어 i부터 끝까지를 생성한다. 따라서 가능한 것은 꼬리들과 영공간, 모두 d+1개다.

그런데 한 사슬에서도 마지막 벡터에서 첫 벡터로 돌아오는 길은 없다. 거듭제곱에서 기저벡터 쌍의 절반가량이 보인다는 계산은 임의의 두 벡터 사이의 상쇄나 작은 섭동 아래에서의 비용을 다루지 않는다.

## reach · 두 칸을 남겨도 목표에 닿는 이유

긴 이동에서도 뒤쪽에서 출발하면 앞쪽으로 돌아갈 수 없다. 따라서 모든 출발점에서 모든 목표에 도달하겠다는 요구를 유한 단계에 부과할 수 없다. 더욱이 양 끝의 작용을 분리하려면 상수항과 일차항을 쓰지 않고도 도달할 수 있어야 한다.

출발벡터의 첫 비영좌표와 목표벡터가 놓인 꼬리의 시작점을 비교한다. 두 위치 사이에 적어도 두 칸이 남으면 출발벡터의 나머지 성분을 다항식으로 보정할 수 있다.

길이 $Q$의 블록 $T$란 어떤 $x_0$에 대해 $f\mapsto f(T)x_0$가 전사이고 그 핵이 $(X^Q)$인 작용소다. 벡터를 $\mathbb C[X]/(X^Q)$의 원소로 나타내고 $\mathcal A_2(T)=\{T^2p(T)\mid p\in\mathbb C[X]\}$로 쓴다.

대안의 반례 · $Q=2k$이고 $k\ge1$이면 $\xi=X^{k-1}$에서 $v=X^k$로 가려면 한 칸만 이동해야 한다. $X^2$의 배수로는 불가능하므로 길이 조건에서 한 칸을 줄일 수 없다.

복소 노름공간 위의 길이 $Q$인 블록 $T$와 자연수 $k$가 $2k+1\le Q$를 만족한다. $\xi\notin\operatorname{ran}T^k$이고 $T^kv=0$이다.

$A\in\mathcal A_2(T)$를 골라 $A\xi=v$로 만들 수 있다.

$\xi$를 나타내는 다항식을 $X^\ell g$로 쓰되 $g(0)\ne0$으로 잡는다. $\ell\ge k$이면 $\xi$가 $T^k$의 치역에 들어가므로 $\ell<k$이다. 한편 $v$의 대표 $p$는 $X^Q\mid X^kp$를 만족하여 $p=X^{Q-k}h$로 쓸 수 있다.

$g$와 $X^Q$는 서로소이므로 $bg\equiv1\pmod{X^Q}$인 $b$가 있다. 이제 $Q-k-\ell\ge Q-2k+1\ge2$이므로 $F=X^{Q-k-\ell}hb$는 $X^2$의 배수이고 $FX^\ell g\equiv p\pmod{X^Q}$이다. 따라서 $A=F(T)$가 원하는 작용을 한다. $v=0$이면 영작용소로 충분하며 $k=0$이면 출발 조건 자체가 성립하지 않는다.

새 블록에서 어떤 거듭제곱의 치역이 첫 좌표를 잃고 그 핵이 마지막 좌표를 포함하도록 만들면, 이 결과로 두 끝 사이의 행렬계수를 확보할 수 있다.

[IspMinimal.IsBlock.reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [IspMinimal.qual_reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [IspMinimal.IsBlock](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [IspMinimal.Alg2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L47-L48) · [IspMinimal.block_aeval_mul](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L357-L359) · [IspMinimal.block_pow_mul](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L361-L363)

## multipliers · 양 끝을 고정하고 낮은 차수를 지우기

양 끝을 구별하려고 대각항에 서로 반대인 부호를 주면 두 인자의 곱이 $1-X^2$가 된다. 내부 항을 모두 없애면 $q>2$에서 이차항이 남는다. 내부 항이 크면 두 끝만 골라내는 근사가 나빠진다.

내부 인자들이 $1-X^2$의 역수를 낮은 차수까지 재현하도록 하되, 보정을 여러 곱에 분산하여 각 승수를 작게 만든다.

$s=\min(r,1)$로 놓고 $q\le2(N+1)$인 자연수 $N$을 잡는다. 양의 정수 $n$에 대해 $g(X)=\sum_{i=0}^N\binom{-1/n}{i}(-X^2)^i$를 사용한다.

유한 실험 · $q=5$에서 $(1-X^2)(1+AX^2+BX^4)^n$의 이차항과 사차항은 $nA-1$, $nB+\binom n2A^2-nA$이다. 따라서 $A=1/n$, $B=(n+1)/(2n^2)$가 필요하다. $B=1/n$으로 균등 분배하면 교차항이 남는다. 절단식도 작은 $n$에서는 반경 조건을 어길 수 있다. 이 계산만으로 임의의 차수와 반경을 처리할 수는 없다.

**계산으로 비교하기 · 양 끝의 승수를 −1과 1로 고정하면서 내부 승수를 작게 유지하려면 곱의 저차항 소거를 어떻게 분산해야 하는가?**

- 내부 승수를 모두 영으로 두기 · 0 / 24 · 전체 곱의 이차항이 소거된다 위반 · n=1일 때 -1 ≠ 0
- 대칭인 한 쌍씩 이차항만 보정하기 · 0 / 24 · 전체 곱의 사차항이 소거된다 위반 · n=1일 때 -1 ≠ 0
- 역수의 절단식을 그대로 균등 분배하기 · 1 / 24 · 전체 곱의 사차항이 소거된다 위반 · n=2일 때 1/4 ≠ 0
- 분수 지수 이항급수를 사차항까지 절단하기 · 12 / 24 · 모든 내부 승수가 허용 반경 안에 있다 위반 · n=1, r=1/4일 때 1 \> 1/256

원문의 블록 확장에서 q=5로 두면 승수들의 곱 ∏(1−uX)에서 상수항을 뺀 것이 X의 다섯제곱으로 나누어져야 한다. 양 끝이 기여하는 인자는 1−X²이다. 내부 인자를 1+AX²+BX⁴의 n제곱으로 잡고 홀수차 항은 대칭으로 없앤다. 후보의 peak는 내부 승수 절댓값의 네제곱 중 최댓값이다. B가 양수인 후보에서는 z²−Az+B의 두 근이 켤레복소수이므로 각 근의 절댓값 제곱이 B이고 각 근 z에 대응하는 승수는 u²=−z를 만족한다. B가 0이면 두 근은 0과 A이고 A도 0일 수 있다. (편집 정정) r은 내부 승수의 허용 반경이다. 필요한 슬롯 수는 영승수를 덧붙여 확보한다고 가정한다. 원문의 절단 이항급수는 이 차수에서 두 개의 비상수항을 갖는다. 일반 차수의 근 추정과 실제 작용소 구성은 생략한다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$q$는 임의의 자연수이고 $r>0$이다.

$d\ge2q$, $d\ge1$과 복소수 $u_0,\ldots,u_d$가 존재하여 $u_0=-1$, $u_d=1$, $0<j<d$에서 $|u_j|\le r$이고 $\prod_{j=0}^d(1-u_jX)\equiv1\pmod{X^q}$이다.

형식적 이항급수의 지수법칙에 따라 $(1+Z)^{-1/n}$을 $N$차에서 자른 뒤 $n$제곱하고 $1+Z$를 곱하면 $Z^{N+1}$을 법으로 $1$이다. $Z=-X^2$를 대입하면 $g^n(1-X^2)\equiv1\pmod{X^{2(N+1)}}$을 얻는다.

$i\ge1$에서 $|\binom{-1/n}{i}|=\prod_{j=0}^{i-1}(1/n+j)/i!\le1/n$이다. $n>Ns^{-2N}$으로 잡으면 $|z|\le s^{-1}$일 때 $|g(z)-1|\le Ns^{-2N}/n<1$이다. 따라서 모든 근 $\rho$는 $|\rho^{-1}|\le s$를 만족한다. 상수항이 $1$이므로 $g=\prod_\rho(1-\rho^{-1}X)$이며 중복도를 포함한다. 이 인자들을 $n$번 사용하고 필요한 만큼 영승수를 넣는다.

$N=0$이면 근의 목록은 비고 곱은 $1$이다. 영승수로 길이를 늘리는 방법은 이 경우와 $q=0$에도 적용된다. 얻은 합동식은 다음 단계에서 작용소의 정확한 멱영성을 보장한다.

[IspMinimal.exists_multipliers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L297-L353) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.gPoly](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L158-L159) · [IspMinimal.gPoly_dvd](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L162-L164) · [IspMinimal.gPoly_inv_root_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L200-L225) · [IspMinimal.eq_prod_one_sub_inv_roots](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L231-L263)

> 검토 필요 · 원문 대조 conflict / 본문의 유한 실험 해설은 z²−Az+B의 근을 승수의 제곱이라고 서술한다. 이 근은 1+zX²의 계수이므로 실제로는 u²=−z이다. 절댓값 계산은 유지된다. 독립 문항에도 내부 승수가 선형인자의 u라는 정의가 빠져 있다. / 해설 전 응답 partial

## chain · 짧은 사슬들을 하나로 잇기

기존 블록을 대각으로 복제하면 각 복사본이 독립적인 불변부분공간으로 남는다. 단순히 사슬을 이어도 새 작용소의 거듭제곱에서 양 끝의 부호를 읽을 수 있다는 보장이 없다.

새 작용소가 $q$번 작용할 때마다 정해진 보조 작용소를 한 번 따라가도록 기저를 고른다. 마지막 사슬에서 정확히 멈추려면 보조 작용소의 $(d+1)$제곱이 영이어야 한다.

$K^{\oplus(d+1)}$에서 $D=\operatorname{diag}(t,\ldots,t)$, $U(x_0,\ldots,x_d)=(0,x_0,\ldots,x_{d-1})$로 놓는다. $Y=\operatorname{diag}(u_jt)+\eta U$이고 $\iota_j$는 제 $j$좌표에 넣는 사상이다.

추정 손실 · $\eta=0$이면 $Y$가 첫 좌표를 보존하여 첫 좌표에서 생성한 벡터들이 다른 좌표로 퍼지지 않는다. $d\ge1$일 때 아래의 기저 구성은 이 경우에 성립하지 않는다.

$K$는 유한차원 복소 내적공간이고 $t$는 길이 $q\ge1$인 블록이다. $d\ge0$, $\eta\ne0$이며 $\prod_{j=0}^d(1-u_jX)\equiv1\pmod{X^q}$이다.

어떤 $R$이 존재하여 모든 $\varepsilon\ne0$에 대해 $S=D+\varepsilon R$은 길이 $q(d+1)$인 블록이고 $S^q=\varepsilon Y$이다.

$D$와 $Y$는 가환한다. $\prod_j(1-u_jX)=\sum c_jX^j$라 하면 $\prod_j(Y-u_jD)=\sum_jc_jD^jY^{d+1-j}=Y^{d+1}$이다. $1\le j<q$에서는 $c_j=0$이고 $j\ge q$에서는 $D^j=0$이기 때문이다. 한편 $Y-u_jD$를 $j=0$부터 차례로 적용하면 이미 사라진 앞 좌표에 이어 제 $j$좌표도 사라진다. 따라서 $Y^{d+1}=0$이다.

$t$의 순환벡터 $x_0$에 대해 $e=\iota_0x_0$로 두자. $Y^ie$의 제 $i$좌표는 $\eta^ix_0$이고 그 뒤는 영이다. 따라서 $D^aY^ie$에서 $0\le a<q$, $0\le i\le d$를 취하면 앞 좌표부터 소거하여 기저를 얻는다. $R$은 $a=q-1$일 때만 이 벡터를 $Y^{i+1}e$로 보내고 나머지는 영으로 보낸다. 그러면 $S^{a+qi}e=\varepsilon^iD^aY^ie$이고 기저 전체에서 $S^q=\varepsilon Y$이다.

$S^{q(d+1)}=0$이며 순환벡터의 거듭제곱들이 기저를 이룬다. $R$을 먼저 정한 뒤 $\varepsilon=\tau/(\|R\|+1)$로 잡으면 임의의 $\tau>0$에 대해 $\|S-D\|\le\tau$까지 확보한다.

[IspMinimal.exists_S](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427-L437) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.homogenise](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L117-L136) · [IspMinimal.yOp_pow_eq_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190) · [IspMinimal.span_lift_yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L276-L322) · [IspMinimal.exists_chain](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [IspMinimal.yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L61-L62) · [IspMinimal.shift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L59-L61)

> 검토 필요 · 독립 문항에 단일 사슬을 얻기 위한 ε≠0 조건이 명시되지 않았다. 본문과 전이 문제에서는 이 조건을 구별한다.

## endpoints · 첫 좌표에서 끝 좌표로 보내기

새 사슬의 기저는 원래 좌표기저와 다르다. 따라서 첫 좌표가 살아 있다는 정보만으로 출발벡터가 사슬의 어느 위치에 있는지 곧바로 알 수 없다.

좌표와 사슬을 연결하는 거듭제곱을 찾는다. 첫 좌표가 그 치역에서 사라지고 마지막 좌표 전체가 그 핵에 들어가면 앞서 얻은 도달 결과를 적용할 수 있다.

$S^q=\varepsilon Y$에 다시 $q$제곱을 취하여 $S^{q^2}=\varepsilon^qY^q$를 얻는다. 목표벡터는 검사벡터 $\zeta$의 마지막 성분만 남긴 $\iota_d\zeta_d$로 잡는다.

유한 실험 · 실수 모형 $\xi=(1,a,b)$, $\zeta=(c,h,1)$에서 $c=-b-ah$이면 처음에는 직교한다. 앞쪽 이동은 $U^2\xi=(0,0,1)$이므로 행렬계수가 $1$이다. 뒤쪽 이동에서는 $bc$가 되어 사라질 수 있다. 양방향 이동도 상쇄가 생기며 순환 이동은 검사한 범위에서 양의 신호를 주어도 $1/2$에 못 미칠 수 있다. 이 비교는 정규화한 제곱과 세제곱에 한정된다.

**계산으로 비교하기 · 모든 비영벡터의 순환성을 목표로 할 때, 한 단계에서 어느 방향으로 좌표를 연결해야 출발벡터와 검사벡터 사이의 직교성을 정량적으로 깨뜨릴 수 있는가?**

- 끝에서 멈추는 앞쪽 이동 · 45 / 45 · 이 범위에서 반례 미발견
- 끝에서 멈추는 뒤쪽 이동 · 18 / 45 · 허용한 두 다항식 중 하나가 직교성을 깨뜨린다 위반 · a=-1/2, b=0, d=-1/2일 때 0 ≤ 0
- 앞쪽 이동과 그 수반의 합 · 15 / 45 · 허용한 두 다항식 중 하나가 직교성을 깨뜨린다 위반 · a=-1/2, b=1, d=0일 때 0 ≤ 0
- 끝을 처음에 잇는 순환 이동 · 42 / 45 · 정규화한 행렬계수가 끝 좌표 곱의 절반 이상이다 위반 · a=-1/2, b=-1, d=1/2일 때 1/8 \< 1/2

비자명한 닫힌 불변부분공간이 있으면 그 공간과 직교여공간에서 뽑은 두 단위벡터 사이의 모든 다항식 행렬계수가 0이다. 이를 세 좌표에서 시험하기 위해 x=(1,a,b), w=(c,d,1), c=−b−ad로 두어 처음부터 직교하게 한다. 두 벡터의 노름은 2 이하이고 출발점의 첫 좌표와 검사점의 끝 좌표는 모두 1이다. 원문의 q=1인 첫 확장에서 작은 스칼라 인자를 제거하면 앞쪽 이동을 얻는다. 각 후보의 u와 v는 각각 작용소 노름이 1 이하가 되도록 정규화한 제곱과 세제곱의 행렬계수다. 부호를 선택할 수 있으므로 절댓값을 쓴다. 공통 하한 1/2은 끝 좌표 곱의 절반을 보존하자는 시험 기준이다. 실제 증명의 양의 하한은 미리 지정되지 않으며 이 모형은 복소 위상과 이후 단계의 분할을 생략한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

유한차원 복소 내적공간에서 $t^q=0$, $q\ge1$, $d\ge2q$이다. $S$는 길이 $q(d+1)$인 블록이고 $S^q=\varepsilon Y$이다. $\xi_0\ne0$, $\zeta_d\ne0$이다.

어떤 $A\in\mathcal A_2(S)$에 대해 $\langle\zeta,A\xi\rangle\ne0$이다.

이동항은 첫 좌표에 들어오지 않으므로 $(Y^qw)_0=u_0^qt^qw_0=0$이다. 마지막 좌표에만 놓인 벡터는 이동항에 의해 사라지므로 $Y^q\iota_dz=\iota_d(u_d^qt^qz)=0$이다. 따라서 $\xi\notin\operatorname{ran}S^{q^2}$이고 $\iota_d\zeta_d\in\ker S^{q^2}$이다.

길이는 $q(d+1)\ge2q^2+q\ge2q^2+1$이다. $k=q^2$로 도달 결과를 적용하면 $A\xi=\iota_d\zeta_d$가 된다. 이에 따라 $\langle\zeta,A\xi\rangle=\|\zeta_d\|^2>0$이다.

이 계산에는 내부 승수의 크기나 $\varepsilon$의 하한이 필요 없다. 다만 얻은 $A$의 노름은 벡터쌍에 따라 커질 수 있으므로 다음에는 노름을 제한한 공통 하한을 구한다.

[IspMinimal.qual_reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.IsBlock.reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [IspMinimal.yOp_pow_apply_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L200-L203) · [IspMinimal.yOp_pow_sing_last](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L226-L229) · [IspMinimal.inner_sing](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L237-L244) · [IspMinimal.baseLevel](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [IspMinimal.shift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L59-L61)

> 검토 필요 · 독립 문항에는 U의 이동 방향과 구하려는 거듭제곱이 치역과 핵을 판정하는 보조 거듭제곱이라는 설명이 빠져 있다. 실제 도달 작용은 S²p(S)이다. / 해설 전 응답 partial

## compact · 벡터마다 다른 성공에서 공통 하한 얻기

각 벡터쌍에서 행렬계수가 영이 아닌 사실만으로는 이후의 작은 섭동을 견딜 수 없다. 복소수의 위상도 제각각이어서 여러 행렬계수를 평균하면 서로 상쇄될 수 있다.

먼저 위상을 조정하여 실수부를 양수로 만들고 작용소를 단위공 안에 넣는다. 그런 다음 허용되는 벡터쌍의 콤팩트성을 이용해 양의 하한을 공통으로 고른다.

$\mathcal I(T)=\{A\in\mathcal A_2(T)\mid\|A\|\le1\}$로 쓴다. 두 연속선형사상 $P_-,P_+$로 지정한 성분을 읽는다. 블록 확장에서는 $V_-x=\sqrt2x_0$, $V_+x=\sqrt2x_d$를 사용한다.

추정 손실 · 성분에 단지 비영이라는 조건만 두면 출발벡터를 임의로 작게 할 수 있다. $\|A\|\le1$이면 $|\langle w,Av\rangle|\le\|w\|\|v\|$이므로 일반적으로 양의 공통 하한이 없다.

$E$는 유한차원 복소 내적공간이고 $P_-,P_+$는 $E$에서 복소 노름공간으로 가는 연속선형사상이다. $P_-v\ne0$, $P_+w\ne0$일 때마다 어떤 $B\in\mathcal A_2(T)$가 $\langle w,Bv\rangle\ne0$을 만족한다.

어떤 $\mu>0$이 존재하여 $\|v\|,\|w\|\le2$, $\|P_-v\|,\|P_+w\|\ge1/2$인 모든 쌍에 대해 $A\in\mathcal I(T)$를 골라 $\operatorname{Re}\langle w,Av\rangle\ge\mu$로 만들 수 있다.

내적은 둘째 변수에 선형이다. $z=\langle w,Bv\rangle\ne0$이면 $A=\overline z B/(|z|\|B\|)$는 노름이 $1$이고 행렬계수가 $|z|/\|B\|>0$이다.

주어진 네 노름 부등식이 정하는 집합은 닫히고 유계이므로 콤팩트하다. $U_n$을 어떤 $A\in\mathcal I(T)$에 대해 실수부가 $1/(n+1)$보다 엄격히 큰 쌍들의 집합으로 둔다. 각 $U_n$은 연속함수의 열린 상위집합들의 합집합이고 $U_n\subseteq U_{n+1}$이다. 양수로 조정한 결과에 따라 이들이 허용된 쌍을 덮는다. 유한 부분덮개에서 가장 큰 지수를 택하면 된다. 허용된 쌍이 없으면 임의의 양수가 가능하다.

같은 단계에서는 벡터쌍마다 다른 작용소를 택해도 동일한 $\mu$를 얻는다. 이 순서가 여러 갈래의 행렬계수를 합칠 때 중요하다.

[IspMinimal.reach_of_qual](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.rescale_phase](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L65-L81) · [IspMinimal.I1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [IspMinimal.Vminus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L70-L71) · [IspMinimal.Vplus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L74-L75)

## split · 한 다항식으로 양 끝에 다른 작용 주기

대각 복제 $D$에 다항식을 적용하면 모든 좌표에서 같은 작용이 나온다. 서로 다른 갈래에서 얻은 작용을 한 다항식으로 합치려면 양 끝을 따로 선택하면서 내부 좌표의 기여를 억제해야 한다.

끝에서 부호가 다른 항과 부호가 같은 제곱항을 결합한다. 그 결과 한쪽 끝의 $t^2$만 남길 수 있으므로 처음부터 $t^2p(t)$ 꼴로 제한했던 작용을 복원할 수 있다.

$Z=\operatorname{diag}(-t,0,\ldots,0,t)$, $W_\pm=(Y^2\pm SY)/2$로 둔다. $C(A_+,A_-)$는 마지막에 $A_+$, 처음에 $A_-$를 놓고 내부를 영으로 둔 대각작용소다. $p=\sum p_jX^j$에 대해 $a(p)=\sum|p_j|$, $\ell(p)=\sum j|p_j|$로 쓴다.

추정 손실 · $Y^2$만 쓰면 양 끝에서 같은 $t^2$이 나타난다. $SY$만 쓰면 양 끝에서 반대 부호가 나타난다. 두 항의 합과 차가 각각 한쪽 끝을 없앤다.

$K$는 유한차원 복소 내적공간이고 $d,q\ge1$, $\|t\|,\|S\|\le1$, $\|S-D\|\le\tau\le1$이다. $u_0=-1$, $u_d=1$, 내부에서 $|u_j|\le\tau$, $|\eta|\le\tau$이고 $S^q=\varepsilon Y$, $\varepsilon\ne0$이다. $L\ge1$이며 모든 $A\in\mathcal I(t)$에 $A=t^2p(t)$, $a(p)+\ell(p)\le L$인 표현이 있다. $A_+,A_-\in\mathcal I(t)$이다.

$G\in\mathcal I(S)$를 골라 $\|G-C(A_+,A_-)\|\le24L\tau$로 만들 수 있다.

$\|Y\|\le2$, $\|Z\|\le1$, $\|Y-Z\|\le2\tau$이다. 마지막 부등식은 내부 대각항과 이동항에서 각각 $\tau$를 얻는다. $Y^2-Z^2=Y(Y-Z)+(Y-Z)Z$의 노름은 $6\tau$ 이하이고 $SY-DZ=S(Y-Z)+(S-D)Z$의 노름은 $3\tau$ 이하이다. 따라서 $W_\pm$는 해당 끝의 $t^2$를 $9\tau/2$ 이내로 근사한다. $Y=\varepsilon^{-1}S^q$이므로 두 항의 차수 $2q,q+1$은 모두 $2$ 이상이다.

수축작용소의 거듭제곱 차이를 전개하면 $\|p(S)\|\le a(p)$, $\|p(S)-p(D)\|\le\ell(p)\tau$이다. 따라서 각 $p_\pm(S)W_\pm$의 오차는 $(9/2+1)L\tau$ 이하이다. 두 항의 합 $G_0$의 오차를 $\beta=12L\tau$로 잡으면 $\|G_0\|\le1+\beta$이다. $G=G_0/(1+\beta)$의 오차는 $2\beta/(1+\beta)\le24L\tau$이다.

필요한 $L$은 $p\mapsto t^2p(t)$의 유한차원 치역에서 기저마다 대표다항식을 고르고 연속인 좌표함수의 노름으로 계수를 제한하여 얻는다. 단계마다 이 상수를 새로 정하면 분할 오차를 미리 제어할 수 있다.

[IspMinimal.split](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L310-L378) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.Wop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L113-L114) · [IspMinimal.Wop_mem](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L230-L240) · [IspMinimal.norm_W_sub_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L251-L268) · [IspMinimal.split_one_sign](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L273-L304) · [IspMinimal.CoeffBound](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62) · [IspMinimal.sepOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L92-L93)

## budget · 앞서 얻은 하한을 얼마나 남길까

단계가 커질수록 다항식의 계수 상수는 커질 수 있고 새로 얻는 도달 하한은 작아질 수 있다. 섭동 자체가 빠르게 감소해도 이전 단계의 양의 행렬계수가 보존된다는 보장은 없다.

이미 얻은 모든 하한 가운데 가장 작은 값과 현재의 계수 상수를 사용해 다음 섭동을 정한다. 어느 단계에서 출발하더라도 이후의 총오차가 그 단계 하한의 일정 부분 이내에 들도록 한다.

$K_0=\mathbb C$, $T_0=0$, $q_0=1$, $\tau_0=\mu_0=1$로 시작한다. $L_n$은 $T_n$의 계수 상수이고 $m_n=\min_{0\le j\le n}\mu_j$이다. $\gamma_0=0$, $\gamma_{n+1}=24L_n\tau_{n+1}$로 쓴다.

유한 실험 · 계수 상수가 매번 두 배이고 섭동의 공비가 $h$인 모형에서 가중 오차의 공비는 $2h$이다. 섭동을 절반씩 줄이면 첫 항이 아무리 작아도 합이 발산한다. 기준 하한이 $m\le1$, 첫 계수 상수가 $L\ge1$일 때 첫 섭동을 $m/(384L)$로 하고 공비를 $1/4$로 두면 총오차가 $m/8$이다. 실제 증명은 상수의 성장률을 고정하지 않는다.

**계산으로 비교하기 · 유한 단계에서 얻은 양의 행렬계수가 극한에서도 직교성에 모순되려면 이후의 섭동 크기를 무엇에 맞추어 줄여야 하는가?**

- 섭동 한도만 매번 절반으로 줄이기 · 0 / 16 · 첫 이전 뒤 양의 행렬계수 하한이 남는다 위반 · m=1/16, L=1일 때 1/16 ≥ 1/32
- 계수 상수의 증가만 보상하기 · 8 / 16 · 첫 이전 뒤 양의 행렬계수 하한이 남는다 위반 · m=1/16, L=1일 때 1/16 ≥ 1/32
- 첫 단계에서 도달 하한을 반영한 뒤 절반씩 줄이기 · 0 / 16 · 여덟 번의 이전 뒤에도 양의 하한이 남는다 위반 · m=1/16, L=1일 때 1/32 ≥ 1/32
- 매 단계에서 누적 최소 하한과 계수 상수를 함께 반영하기 · 16 / 16 · 이 범위에서 반례 미발견

기준 단계를 1로 고정하고 그 단계의 도달 하한을 m, 다항식 계수 상수를 L, 현재 섭동 한도를 1/192로 둔다. 이후 계수 상수는 단계마다 두 배가 되고 도달 하한의 누적 최솟값은 m으로 유지된다고 가정한다. 첫 섭동 크기가 t이고 이후 감소비가 h이면 분할과 다항식 이전에 쓰이는 오차 상계의 첫 항은 24Lt이고 공비는 2h이다. 원문의 단계별 최솟값 규칙은 이 모형에서 첫 한도를 m/(384L)로 제한하고 이후에는 매번 사분의 일로 줄인다. 섬유 평균으로 얻은 m/2에서 오차를 빼고도 고정된 양의 여유가 필요한 이유는 두 정사영 잔차의 합에 두 배를 곱한 값이 0으로 가기 때문이다. 첫 항과 여덟 항의 합을 따로 검사하고 무한합의 한도는 공비를 이용한 부등식으로 검사한다. 실제 계수 상수의 성장이나 정사영의 수렴 속도는 가정하지 않는 원증명과 달리 여기서는 오차 수열의 한 가지 형태만 모형화한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

각 단계는 길이 $q_n\ge1$인 블록이고 $\|T_n\|+\tau_n\le1$, $\tau_n,\mu_n>0$이다. 다음 단계에서 $\tau_{n+1}=\min\{\tau_n/2,2^{-n-3}m_n/(24L_n)\}$로 정한다.

모든 자연수 $n,k$에 대해 $\sum_{j=0}^{k-1}\gamma_{n+1+j}\le\mu_n(1/4-2^{-k-2})$이다.

유한 개의 양수의 최솟값은 양수이므로 다음 확장이 가능하다. $\eta=\tau_{n+1}$로 두고 내부 승수를 그 크기 이하로 택한다. 섭동 후 $\|T_{n+1}\|+\tau_{n+1}\le\|T_n\|+2\tau_{n+1}\le1$이다. 새 하한을 얻은 뒤 $m_{n+1}=\min(m_n,\mu_{n+1})$로 갱신한다.

$j\ge0$이면 $m_{n+j}\le\mu_n$이므로 $\gamma_{n+1+j}\le2^{-n-j-3}\mu_n\le2^{-j-3}\mu_n$이다. 이를 합하면 $\sum_{j=0}^{k-1}2^{-j-3}=1/4-2^{-k-2}$이다. $k=0$에서는 빈 합과 우변이 모두 영이다. 또한 $\mu_0=1$을 사용하면 모든 $\gamma_{n+1}\le1/8$이다.

각 단계의 차원은 $q_{n+1}=q_n(d+1)>q_n$으로 증가한다. 이후 분할을 몇 번 반복하더라도 그 비용과 마지막 다항식 이전 비용을 합쳐 기준 하한의 $1/4$ 이내로 묶을 수 있다.

[IspMinimal.Tower.sum_gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [IspMinimal.μmin_le_μ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L173-L184) · [IspMinimal.Link](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L77-L95) · [IspMinimal.tower](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [IspMinimal.Tower.gam](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L120-L122)

## branches · 갈래가 늘어도 오차가 덧셈에 그치는 이유

두 끝에 벡터를 심는 과정을 $k$번 거치면 독립적으로 다룰 갈래가 $2^k$개가 된다. 두 하위 갈래의 오차를 매번 더하면 처음의 작은 오차도 지수적으로 증폭될 수 있다.

두 작용을 합치는 사상이 각각의 오차 가운데 큰 값만큼만 오차를 전달함을 보인다. 그러면 같은 깊이의 모든 선택을 동시에 처리해도 새로운 분할 오차는 한 번만 지불한다.

$V_nx=(\iota_0x+\iota_dx)/\sqrt2$로 심고 $V_{n,-},V_{n,+}$로 두 끝을 읽는다. $C_n(B_+,B_-)=\frac12\sum_{c\in\{+,-\}}V_{n,c}^*B_cV_{n,c}$로 둔다. $C_{b,k}(A)$는 길이 $k$의 부호열마다 주어진 $A_s$를 첫 부호에 따라 나누고 이 연산으로 재귀적으로 합친 것이다.

추정 손실 · $\|V_{n,c}\|\le\sqrt2$만 각 항에 사용하면 두 오차의 합이 나온다. 두 끝의 제곱노름을 동시에 계산해야 공통 상계가 그대로 유지된다.

앞서 구성한 단계열에서 $b,k\ge0$이고 모든 $s\in\{+,-\}^k$에 대해 $A_s\in\mathcal I(T_b)$이다. 두 끝은 $\frac12\sum_c\|V_{n,c}x\|^2\le\|x\|^2$를 만족한다.

$A'\in\mathcal I(T_{b+k})$가 존재하여 $\|A'-C_{b,k}(A)\|\le\rho_{b,k}$이다. 여기서 $\rho_{b,k}=\sum_{j=0}^{k-1}\gamma_{b+1+j}$이다.

$\|B_\pm\|\le M$이면 코시ㆍ슈바르츠 부등식으로 $$|\langle w,C_n(B_+,B_-)v\rangle|\le\frac M2\Big(\sum_c\|V_{n,c}w\|^2\Big)^{1/2}\Big(\sum_c\|V_{n,c}v\|^2\Big)^{1/2}\le M\|w\|\|v\|.$$ 따라서 $\|C_n(B_+,B_-)\|\le M$이다. 두 쌍의 차이에도 같은 결과가 적용된다.

$k=0$이면 빈 부호열 하나에 배정한 작용소가 그대로 답이다. 깊이 $k+1$에서는 첫 부호별로 귀납가정을 적용해 오차가 각각 $\rho_{b,k}$ 이하인 두 근사를 얻는다. 둘을 합쳐도 오차는 $\rho_{b,k}$ 이하이고 마지막 분할에서 $\gamma_{b+k+1}$만 더해진다. 이것이 $\rho_{b,k+1}$이다.

부호열을 따라 위 단계에서 아래 단계로 끝을 읽는 합성을 $V_s$라 쓰면 $\langle w,C_{b,k}(A)v\rangle=2^{-k}\sum_s\langle V_sw,A_sV_sv\rangle$이다. 이 평균을 크게 만드는 선택을 다음에 구한다.

[IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L343-L346) · [IspMinimal.Tower.split_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L332-L338) · [IspMinimal.Tower.norm_sep_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L326-L328) · [IspMinimal.Tower.sep_sub](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L268-L272) · [IspMinimal.Tower.rho_succ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370)

## fibers · 나쁜 갈래를 버리고도 절반을 얻기

각 끝을 읽는 사상의 노름은 $\sqrt2$까지 커질 수 있다. 따라서 원래 벡터의 작은 오차도 특정 갈래를 따라가면 크게 증폭된다. 모든 갈래가 동시에 도달 조건을 만족한다고 가정할 수 없다.

전체 제곱오차의 평균을 제어하여 두 벡터가 함께 잘 근사되는 갈래를 확보한다. 나머지 갈래에서는 영작용소를 사용해 음의 기여를 막는다.

$U_{n,k}=V_{n+k-1}\cdots V_n$으로 쓰고 $U_{n,0}=I$로 둔다. $V_s$는 $K_{n+k}$에서 $K_n$으로 내려오는 끝 읽기의 합성이다. $V_sU_{n,k}=I$이며 $2^{-k}\sum_s\|V_sx\|^2\le\|x\|^2$이다.

추정 손실 · 한 갈래만 추적하면 $\|V_s\|\le2^{k/2}$이므로 처음의 $1/8$ 오차를 고정된 문턱 아래에 계속 둘 수 없다. 평균 추정은 한 갈래의 최악값을 통제할 필요를 없앤다.

$a_0,b_0\in K_b$의 노름이 각각 $7/8$ 이상 $1$ 이하이다. $a=V_ba_0$, $c=V_bb_0$라 하고 $v,w\in K_{b+1+k}$가 $\|v-U_{b+1,k}a\|,\|w-U_{b+1,k}c\|\le1/8$을 만족한다.

각 갈래에 $A_s\in\mathcal I(T_{b+1})$를 배정하여 $\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle\ge\mu_{b+1}/2$로 만들 수 있다.

$e_s=\|V_sv-a\|$, $f_s=\|V_sw-c\|$로 놓는다. 한 단계의 제곱평균 부등식을 반복하고 $V_sU_{b+1,k}=I$를 쓰면 두 제곱평균은 각각 $1/64$ 이하이다. $e_s,f_s<1/4$인 갈래에서는 두 벡터의 노름이 $5/4$ 이하이고 지정한 끝의 노름은 각각 $7/8-\sqrt2/4>1/2$이다. 마지막 부등식에는 $\sqrt2<3/2$를 쓴다.

이 갈래에서는 실수부가 $\mu=\mu_{b+1}$ 이상인 작용소를 고른다. 어느 한 오차라도 $1/4$ 이상이면 영작용소를 고른다. 두 경우 모두 실수부는 $\mu(1-16e_s^2-16f_s^2)$ 이상이다. 경계에서 이 식은 양수가 아니다. 평균을 취하면 $\mu(1-16/64-16/64)=\mu/2$가 남는다.

$k=0$에서도 빈 부호열의 읽기는 항등사상이므로 같은 결론이 성립한다. 중요한 점은 $k$가 커져도 하한에 나타나는 단계가 $b+1$로 고정된다는 것이다.

[IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Vmap](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L88-L89) · [IspMinimal.pyth_V](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [IspMinimal.Tower.Vs_up](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [IspMinimal.Tower.sum_norm_sq_Vs_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [IspMinimal.Tower.inner_Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [IspMinimal.Tower.norm_Vm_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [IspMinimal.Tower.norm_Vp_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251)

## limit · 유한 단계의 작용을 한 공간에서 수렴시키기

유한 단계마다 공간이 다르므로 $T_n$의 극한을 곧바로 취할 수 없다. 같은 공간으로 옮겨도 새로 추가된 방향에서는 이전 작용소와의 차이가 작다는 정보가 없다.

기존 벡터가 모든 후속 단계에서 같은 벡터로 보이도록 등거리 매장을 맞춘다. 기존 벡터 위의 꼬리 추정을 조밀성과 공통 노름 상계로 전체 공간에 확장한다.

$H=\ell^2(\mathbb N;\mathbb C)$에 $J_n:K_n\to H$를 등거리로 매장하여 $J_{n+1}V_n=J_n$이 되게 한다. $P_n=J_nJ_n^*$는 정사영이고 $B_n=J_nT_nJ_n^*$는 $H$ 위의 수축작용소다.

대안의 반례 · 처음 $n$개 좌표로의 정사영은 각 벡터에서 항등사상으로 수렴하지만 항등사상과의 노름 거리는 항상 $1$이다. 증가하는 유한차원 공간의 조밀성만으로 작용소 노름 수렴을 요구할 수 없다.

유한차원 공간의 차원이 엄격히 증가하고 $V_n$은 등거리이다. $\|T_n\|\le1$, $\tau_{n+1}\le\tau_n/2$, $\tau_0=1$이며 $\|T_{n+1}V_n-V_nT_n\|\le\tau_{n+1}$이다. 극한 구성 자체에는 완비 복소 내적공간과 호환되는 조밀한 매장이면 충분하다.

$\|T\|\le1$인 연속선형 작용소가 존재하여 모든 $v\in K_n$에 대해 $\|TJ_nv-J_nT_nv\|\le2\tau_{n+1}\|v\|$이다.

각 단계의 정규직교기저를 다음 단계에서 $V_n$으로 옮긴 뒤 확장하고 표준기저의 처음 부분에 대응시킨다. 차원이 무한히 증가하므로 유한 지지 벡터가 결국 매장의 상에 들어간다. $m\ge n$이면 한 단계 오차를 더하여 $$\|B_mJ_nv-J_nT_nv\|\le(2\tau_{n+1}-2\tau_{m+1})\|v\|$$를 얻는다. 이는 $\tau_j\le2\tau_j-2\tau_{j+1}$을 합한 결과다.

$x\in H$와 $\delta>0$에 대해 $\|x-J_nv\|\le\delta/3$이고 $2\tau_{n+1}(\|x\|+\delta/3)<\delta/3$이도록 $n$을 크게 잡는다. $m\ge n$이면 $\|B_mx-B_nx\|\le2\|x-J_nv\|+2\tau_{n+1}\|v\|<\delta$이다. 완비성으로 $Tx=\lim_mB_mx$를 정의하면 선형성과 수축성이 유지되고 기존 벡터의 추정도 극한에 남는다.

거듭제곱의 차이를 전개하면 $\|p(T)J_n-J_np(T_n)\|\le2\ell(p)\tau_{n+1}$이다. 또한 한 단계에서 $\|p(T_{j+1})\|\le\|p(T_j)\|+\ell(p)\tau_{j+1}$이다. 이를 $m$까지 합한 뒤 매장 위의 오차를 더하면 마지막 $2\ell(p)\tau_{m+1}$이 상쇄된다. 조밀성으로 $\|p(T)\|\le\|p(T_n)\|+2\ell(p)\tau_{n+1}$을 얻는다.

**편집 보충**　직전 추정에는 한 가지 가정이 더 쓰인다. J의 상에서만 두 작용을 비교하면 새로 생긴 방향의 노름은 알 수 없다. 실제 구성에서는 D를 이전 작용소의 대각 복제라 할 때 새 공간 전체에서 ‖Tⱼ₊₁−D‖ ≤ τⱼ₊₁이다. 두 작용소가 수축이므로 거듭제곱 차이를 전개하면 ‖p(Tⱼ₊₁)−p(D)‖ ≤ ℓ(p)τⱼ₊₁이다. 대각 복제는 ‖p(D)‖ = ‖p(Tⱼ)‖를 만족한다. 이 조건은 Minimal/Construction.lean의 Link.aeval_le와 Level.exists_next에서 확보한다.

[IspMinimal.Tower.exists_limit_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325) · [IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [IspMinimal.exists_embed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [IspMinimal.IsEmbed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60) · [IspMinimal.Tower.exists_compress](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L256-L266) · [IspMinimal.Tower.exists_up'](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L234-L252) · [IspMinimal.Tower.τ_tendsto](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L223-L229) · [IspMinimal.Tower.isLimit_of_inter](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [IspMinimal.norm_aeval_intertwine](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249)

> 검토 필요 · 원문 대조 uncertain / 본문에 열거한 매장 위의 교환 오차만으로는 ‖p(Tⱼ₊₁)‖≤‖p(Tⱼ)‖+ℓ(p)τⱼ₊₁이 따르지 않는다. Lean의 Link.aeval_le처럼 새 공간 전체에서 대각 복제와의 노름 차이를 사용한다는 근거를 명시해야 한다.

## margin · 직교성이 강제하는 사라지지 않는 잔차

유한 단계에서 얻은 다항식은 단계가 달라지면 바뀐다. 각 다항식에 대한 수렴만으로는 이들이 만드는 행렬계수의 양의 하한을 극한에 전달할 수 없다.

두 벡터를 잘 근사하는 기준 단계 $b$를 먼저 고정한다. 더 높은 단계에서는 다항식을 새로 골라도 그 노름과 이전 오차를 일률적으로 제한하여 정사영 잔차에 양의 하한을 강제한다.

$r_n(x)=\|x-P_nx\|$, $N=b+1+k$, $v=J_N^*\xi$, $w=J_N^*\zeta$로 둔다. $\mu=\mu_{b+1}$은 $k$가 바뀌어도 고정한다.

추정 손실 · 근사할 때마다 기준 단계도 함께 키우면 $\mu_{b+1}$이 영으로 갈 가능성을 배제할 수 없다. 양쪽이 모두 영으로 수렴하는 부등식에서는 모순이 나오지 않는다.

호환되는 조밀한 매장과 앞의 두 다항식 추정을 만족하는 극한 $T$가 주어졌다. $\|\xi\|=\|\zeta\|=1$이며 모든 복소다항식 $F$에 대해 $\langle\zeta,F(T)\xi\rangle=0$이다. $r_b(\xi),r_b(\zeta)\le1/8$이고 $k\ge0$이다.

$\mu_{b+1}/4\le2(r_N(\xi)+r_N(\zeta))$이다.

$J_b^*\xi,J_b^*\zeta$의 노름은 $7/8$ 이상 $1$ 이하이다. $J_N^*P_bx=U_{b+1,k}V_bJ_b^*x$이고 $J_N^*$는 수축이므로 갈래 추정의 두 오차가 $1/8$ 이하이다. 따라서 평균 작용소 $C$에서 실수부가 $\mu/2$ 이상이고 $\|A'-C\|\le\rho_{b+1,k}$인 $A'\in\mathcal I(T_N)$을 얻는다.

$A'=F(T_N)$, $F=X^2p$, $a(p)+\ell(p)\le L_N$으로 택하면 $\ell(F)=2a(p)+\ell(p)\le2L_N$이다. 따라서 이전 오차 $2\ell(F)\tau_{N+1}\le4L_N\tau_{N+1}\le\gamma_{N+1}$이고 $\|F(T)\|\le1+\gamma_{N+1}\le2$이다.

영인 행렬계수에서 먼저 $\zeta$와 $\xi$를 차례로 정사영으로 바꾸고, 이어 $F(T)J_N$을 $J_NA'$로, $A'$를 $C$로 바꾼다. 네 오차의 절댓값은 각각 $2r_N(\zeta)$, $2r_N(\xi)$, $\gamma_{N+1}$, $\rho_{b+1,k}$ 이하이다. 마지막 두 항의 합은 $\rho_{b+1,k+1}\le\mu/4$이므로 주장한 잔차가 남는다.

정사영은 매장의 상에서 최선의 근사를 주므로 조밀성에 의해 $r_N(x)\to0$이다. $b$를 고정한 채 $k\to\infty$로 보내면 양수 $\mu_{b+1}/4$가 영 이하가 되어 모순이다.

[IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [IspMinimal.Tower.IsLimit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [IspMinimal.Lconst_spec](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [IspMinimal.ell_X2_mul_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Tower.sum_gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [IspMinimal.Tower.proj_tendsto](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419)

## target · 하나의 작용소로 전칭 명제를 깨기

모든 유한 블록에는 불변인 꼬리공간이 남는다. 극한에서 그 꼬리들이 사라진다는 직관만으로는 임의의 닫힌 불변부분공간을 배제할 수 없다. 표준기저와 무관한 부분공간까지 다루는 논증이 필요하다.

비자명한 닫힌 불변부분공간이 있으면 그 안과 직교여공간에서 단위벡터를 하나씩 얻는다. 이 두 벡터 사이의 모든 다항식 행렬계수가 영이 되어 앞의 잔차 부등식과 모순되도록 한다.

$H=\ell^2(\mathbb N;\mathbb C)$에서 $M^\perp=\{z\in H\mid\langle z,x\rangle=0\text{ for all }x\in M\}$로 둔다. 비영벡터 $x$의 순환부분공간은 $\overline{\{p(T)x\mid p\in\mathbb C[X]\}}$이다.

대안의 반례 · 닫힘을 빼면 유한 지지 수열의 공간은 $\ell^2$의 진부분공간이면서 조밀하므로 직교여공간이 영이다. 진부분공간이라는 사실만으로 직교하는 비영벡터를 고를 수 없다.

$H$는 완비인 복소 내적공간 $\ell^2(\mathbb N;\mathbb C)$이고 $T$는 위에서 구성한 극한 수축작용소다. $M$은 닫힌 복소선형 부분공간이며 모든 $x\in M$에 대해 $Tx\in M$이다.

$M=\{0\}$ 또는 $M=H$이다. 따라서 모든 무한차원 가분 복소 힐베르트 공간의 모든 유계 복소선형 작용소에 비자명한 닫힌 불변부분공간이 존재한다는 명제는 거짓이다.

$M\ne\{0\}$이고 $M\ne H$라고 가정한다. 닫힌 진부분공간이므로 $M^\perp\ne\{0\}$이다. 각각에서 비영벡터를 골라 정규화한 것을 $\xi\in M$, $\zeta\in M^\perp$라 하자. 불변성의 귀납적 적용으로 모든 $j\ge0$에서 $T^j\xi\in M$이다. 선형성에 의해 $p(T)\xi\in M$이므로 $\langle\zeta,p(T)\xi\rangle=0$이다.

두 정사영 잔차가 동시에 $1/8$보다 작아지는 $b$를 고정한다. 승수의 합동식으로 만든 단일 블록에서 양 끝의 도달 하한을 얻었고, 분할과 제곱평균으로 그 절반을 모든 후속 깊이에서 확보했다. 가중 오차의 합을 제한한 결과 모든 $k\ge0$에 대해 $0<\mu_{b+1}/4\le2(r_{b+1+k}(\xi)+r_{b+1+k}(\zeta))$이다. 우변은 영으로 수렴하므로 가정은 모순이다.

표준 정규직교벡터의 가산 집합이 생성하는 공간은 부분합의 수렴으로 조밀하고 가분이다. 이 벡터들은 무한 선형독립족이므로 $H$는 무한차원이다. 따라서 전칭 명제를 이 $H$와 $T$에 적용하면 방금 배제한 닫힌 비자명한 불변부분공간이 생긴다. 이 모순으로 전칭 명제의 부정이 성립한다.

[Solution.not_ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29) · [Statement.ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [Statement.L2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [IspMinimal.ℓ2_separable](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L45-L57) · [IspMinimal.ℓ2_not_finiteDimensional](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L59-L66) · [IspMinimal.exists_no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [IspMinimal.Tower.aeval_mem](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [IspMinimal.Tower.exists_unit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L440-L445)

수학적 동기는 교육 목적으로 재구성했습니다. 원문의 선언 간 관계와 표본 계산을 검사했습니다. 자연어 해설은 형식 검증 대상에 포함되지 않습니다.

## 발상 연습

### entry

무한차원 가분 복소 힐베르트 공간 H와 유계 선형 작용소 T를 하나 찾아, T의 닫힌 불변부분공간이 {0}과 H뿐임을 보여야 한다. 어떤 비영벡터에서 출발하더라도 작용소의 거듭제곱들이 생성하는 공간이 조밀해지도록 하려면, 유한차원에서 어떤 작용을 먼저 만들어야 할까?

편집 보충　세 좌표에서 서로 다른 고윳값의 대각작용소와 끝에서 멈추는 한 방향 이동을 비교해 보자. 어떤 기저벡터에서 어디까지 닿으며, 좌표로 생성되는 불변부분공간이 몇 개 남을까? 유한 모형의 한계도 찾아보자.

힌트 1　각 x ≠ 0에 대해 C(x)를 x, Tx, T²x, …의 선형생성공간의 폐포로 놓는다. T의 연속성으로 C(x)는 닫힌 불변부분공간이며, x를 포함하는 모든 닫힌 불변부분공간에 들어간다. 따라서 목표는 모든 x ≠ 0에 대해 C(x) = H인 T를 찾는 것과 동치다.

힌트 2　비영벡터의 궤도가 생성하는 공간의 폐포는 닫힌 불변부분공간이다. 따라서 각 출발점에서 얼마나 많은 기저벡터에 도달하며, 도달을 가로막는 비자명한 불변부분공간이 얼마나 남는지 비교한다.

풀이　비영벡터의 궤도가 생성하는 공간의 폐포는 닫힌 불변부분공간이다. 따라서 각 출발점에서 얼마나 많은 기저벡터에 도달하며, 도달을 가로막는 비자명한 불변부분공간이 얼마나 남는지 비교한다.

서로 다른 고유값을 갖는 대각작용소 서로 다른 λᵢ를 택해 Deᵢ = λᵢeᵢ로 둔다. 다항식 보간으로 각 좌표를 따로 추출할 수 있다. 각 eᵢ에서 도달하는 기저벡터는 하나뿐이다. 불변부분공간은 보간으로 얻는 모든 좌표사영에도 불변이므로 좌표부분공간과 정확히 일치한다. 차원 2부터 8까지 비자명한 불변부분공간은 각각 2, 6, 14, 30, 62, 126, 254개다. 좌표를 분리할 수 있어도 처음에 없던 좌표를 만들어 내지 못한다. 모든 고유직선이 그대로 남는다.

하나의 긴 멱영 이동 Seᵢ = eᵢ₊₁로 두고 Se₍d−1₎ = 0으로 끝낸다. 첫 벡터의 궤도가 기저 전체를 이룬다. eᵢ에서 도달하는 기저벡터는 d−i개다. 불변부분공간에서 가능한 가장 이른 비영좌표를 i라 하면 그 좌표로 시작하는 벡터와 그 이동들이 삼각형 기저를 이루므로 해당 공간은 정확히 i부터의 꼬리공간이다. 차원 2부터 8까지 비자명한 불변부분공간은 각각 1, 2, 3, 4, 5, 6, 7개다. e₁에서 e₀로 돌아갈 수 없다. 마지막 기저벡터가 생성하는 직선도 불변이다.

차원 d에서 두 모형의 비자명한 불변부분공간 수는 2ᵈ−2와 d−1이다. 긴 이동에서는 남은 장애가 하나의 포함사슬로 정렬된다. 이 순서를 이용하면 출발벡터의 첫 비영좌표와 목표벡터의 위치만으로 다항식 도달을 판정할 수 있다.

유한 블록 하나로 모든 비영벡터의 순환성을 얻지는 못한다. 같은 방향의 이동을 무한히 연장해도 첫 좌표가 0인 닫힌 공간이 남는다. 비교는 두 모형에 한정된다.

이전 공간의 벡터를 새 블록의 양 끝에 동시에 심으면 출발점과 검사점에 서로 다른 끝을 사용할 수 있다. 이를 반복하려면 작은 섭동으로 긴 블록을 다시 만들면서 양 끝 사이의 양의 행렬계수와 양 끝에서 독립적으로 다항식을 작용시키는 능력을 보존해야 한다.



응용　서로 독립인 길이 2와 3의 전진 이동 사슬을 나란히 놓는다. 닫힌 좌표 부분집합의 개수와 거듭제곱으로 닿는 기저벡터 순서쌍 수는 얼마인가? 길이 5의 한 사슬과 비교해 보자.

응용 풀이　각 사슬의 꼬리를 독립적으로 택하므로 3 × 4 = 12개다. 사슬을 건널 수 없으므로 0제곱까지 세어 3 + 6 = 9쌍이다. 한 사슬이면 6개와 15쌍이다. 두 사슬의 끝 벡터를 더한 벡터의 직선도 불변이다. 따라서 12는 좌표 부분공간만 센 값이다.

### reach

$\mathbb C[X]/(X^7)$에서 $\xi=X^2(1+X)$를 $v=X^4$로 보내는 $X^2$의 배수를 구하라. 작용은 다항식의 곱셈이다.



힌트 1　최저차수의 차이는 정확히 $2$이지만 $1+X$가 추가 항을 만든다.

힌트 2　$X^4$를 곱한 뒤에는 차수가 $3$ 이상인 보정항이 사라진다.

풀이　$(1+X)(1-X+X^2)=1+X^3$이므로 $F=X^2(1-X+X^2)$를 택하면 $F\xi=X^4+X^7\equiv X^4$이다. 가역인 인자를 제거하면서 두 차수를 남겼다.



응용　같은 공간과 출발벡터에서 목표를 $X^3$으로 바꾸면 $X^2$의 배수로 도달할 수 있는가?

응용 풀이　모든 $X^2p\xi$는 $X^4$의 배수이므로 불가능하다. 일차항을 허용하면 $X(1-X+X^2-X^3)$으로 도달한다. 장애는 허용한 승수의 최저차수에 있다.

### multipliers

$q=5$, $n=2$일 때 $(1-X^2)(1+AX^2+BX^4)^2\equiv1\pmod{X^5}$가 되도록 $A,B$를 구하고 내부 승수의 절댓값을 계산하라.

편집 보충　내부 승수 u는 괄호 안의 사차식을 복소수 범위에서 일차인자 1−uX의 곱으로 쓸 때의 상수다.

힌트 1　사차항에는 서로 다른 두 인자에서 이차항을 고르는 기여가 있다.

힌트 2　$1+AX^2+BX^4=(1+z_1X^2)(1+z_2X^2)$로 쓰면 $z_1+z_2=A$, $z_1z_2=B$이다.

풀이　$2A=1$, $2B+A^2-2A=0$에서 $A=1/2$, $B=3/8$이다. $z_1,z_2$는 켤레복소수이므로 $|z_i|=\sqrt{3/8}$이다. 각 이차인자를 선형인자로 분해하면 승수의 절댓값은 $(3/8)^{1/4}$이다.

편집 보충　(1−uX)(1+uX)=1−u²X²이므로 1+zX²와 비교하면 u²=−z이다. 이 부호는 절댓값에 영향을 주지 않는다.

응용　$q=3$에서 내부 승수를 모두 절댓값 $1/4$ 이하로 만들기 위해 $(1+AX^2)^n$을 쓴다면 필요한 최소 양의 정수 $n$은 얼마인가?

응용 풀이　이차항 소거에는 $A=1/n$이 필요하다. 선형인자의 승수는 $\pm i/\sqrt n$이므로 $n\ge16$이면 충분하고 이 형태에서는 $16$이 최소다. 사차항까지 소거해야 하는 경우에는 이 계산만으로 부족하다.

### chain

$q=2$, $d=1$이고 $D^2=Y^2=0$, $DY=YD$라 하자. $e,De,Ye,DYe$가 기저일 때 $S=D+\varepsilon R$이 이들을 하나의 사슬로 잇고 $S^2=\varepsilon Y$가 되도록 $R$을 정하라.

편집 보충　처음에는 ε≠0을 가정한다. R은 ε에 무관하게 정한다.

힌트 1　$D$가 이미 연결하는 두 쌍은 그대로 두어야 한다.

힌트 2　$S^2e=\varepsilon Ye$를 만족하려면 $S(De)$가 무엇이어야 하는지 계산하라.

풀이　$R(De)=Ye$로 정하고 나머지 기저벡터에서는 영으로 둔다. 그러면 $e\mapsto De\mapsto\varepsilon Ye\mapsto\varepsilon DYe\mapsto0$이다. 각 기저벡터에 두 번 적용하면 $\varepsilon Y$와 일치한다.



응용　같은 기저에서 연결계수를 $\varepsilon=0$으로 바꾸면 순환성과 제곱 관계는 각각 어떻게 되는가?

응용 풀이　$S=D$이므로 $S^2=0=\varepsilon Y$는 유지된다. 그러나 각 벡터의 궤도가 생성하는 공간은 차원이 $2$ 이하이다. 제곱 관계만으로 길이 $4$인 블록이 되지는 않는다.

### endpoints

$t^2=0$이고 $Y=\operatorname{diag}(u_jt)+\eta U$가 다섯 좌표에 작용한다. 길이 $10$인 블록 $S$가 $S^2=\varepsilon Y$를 만족할 때 첫 좌표가 비영인 $\xi$를 마지막 좌표의 임의의 벡터로 보내는 데 필요한 거듭제곱을 찾으라.

편집 보충　U(x₀,x₁,x₂,x₃,x₄)=(0,x₀,x₁,x₂,x₃)이다. 먼저 출발점이 Sᵏ의 치역 밖에 있고 목표가 그 핵 안에 들도록 k를 구하라. 사슬 기저가 주어진 좌표와 같다고 가정할 수 없다. 2k+1이 블록 길이 이하이면 이 조건에서 S²p(S) 꼴로 도달할 수 있다는 보조정리를 사용해도 좋다.

힌트 1　$S^2$의 첫 좌표에는 아직 $t$가 한 번만 작용한다.

힌트 2　$Y^2$의 첫 좌표와 마지막 좌표에만 지지된 벡터에 대한 작용을 계산하라.

풀이　$S^4=\varepsilon^2Y^2$의 치역에서는 첫 좌표가 사라지고 마지막 좌표는 핵에 포함된다. $2\cdot4+1=9\le10$이므로 $S^2p(S)$로 원하는 목표에 도달한다.

편집 보충　첫 좌표는 U가 채우지 못하고 마지막 좌표만 있는 벡터는 U가 죽인다. 두 경우에서 t²=0이 작용하므로 보조 거듭제곱은 S⁴이다. 이것이 목표로 보내는 다항식 자체라는 뜻은 아니다.

응용　동일한 조건에서 좌표 수를 네 개로 줄여 블록 길이가 $8$이면 같은 논증이 충분한가?

응용 풀이　$S^4$에 관한 좌표 계산은 유효하지만 $9\le8$이 거짓이다. 길이 $8$인 일반 블록에서 $X^3$을 $X^4$로 보내는 데 $X^2$의 배수는 부족하다. 이로부터 특수한 좌표 구성 자체가 불가능하다는 결론까지 나오지는 않는다.

### compact

복소 내적이 둘째 변수에 선형이고 $\langle w,Bv\rangle=3-4i$, $\|B\|=10$이다. $B$의 복소수배 중 노름이 $1$이고 행렬계수가 양의 실수인 것을 구하라.



힌트 1　노름을 줄이는 양의 실수배만으로는 허수부가 없어지지 않는다.

힌트 2　$(3+4i)(3-4i)=25$를 이용하고 배수의 절댓값을 확인하라.

풀이　$A=(3+4i)B/50$으로 놓는다. 배수의 절댓값이 $1/10$이므로 $\|A\|=1$이고 $\langle w,Av\rangle=25/50=1/2$이다. 이 양의 값보다 작은 문턱을 사용하면 열린 근방에서도 같은 작용소가 통한다.



응용　$E=\mathbb C$, $T=1$, $P_-=P_+=1$이고 $1/3\le|v|,|w|\le2$일 때 가능한 가장 큰 공통 하한을 구하라.

응용 풀이　$\mathcal I(T)$는 절댓값이 $1$ 이하인 스칼라 전체이다. 위상을 맞추면 최대 실수부는 $|v||w|$이므로 공통 하한은 $1/9$이다. 두 절댓값이 모두 $1/3$일 때 더 큰 하한은 불가능하다.

### split

$D=\operatorname{diag}(t,t,t)$, $Z=\operatorname{diag}(-t,0,t)$이다. $Z^2$와 $DZ$의 선형결합으로 마지막 좌표에만 $t^2$이 작용하도록 하라. 또한 $\|Y-Z\|\le2\tau$, $\|Y\|\le2$, $\|Z\|\le1$에서 제곱항의 오차를 구하라.



힌트 1　두 끝에서 $Z^2$의 부호는 같고 $DZ$의 부호는 다르다.

힌트 2　가환성을 가정하지 말고 $Y^2-Z^2$에 중간항 $YZ$를 넣어라.

풀이　$(Z^2+DZ)/2=\operatorname{diag}(0,0,t^2)$이다. $Y^2-Z^2=Y(Y-Z)+(Y-Z)Z$이므로 노름은 $(2+1)2\tau=6\tau$ 이하이다.



응용　$\|Y\|\le3/2$, $\|Y-Z\|\le\tau$, $\|Z\|,\|S\|\le1$, $\|S-D\|\le\tau$로 가정을 바꿀 때 $(Y^2+SY)/2$의 오차를 구하라.

응용 풀이　제곱항 오차는 $5\tau/2$ 이하이고 $SY-DZ$의 오차는 $2\tau$ 이하이다. 합을 절반으로 줄이면 $9\tau/4$이다. 이 개선은 강화된 노름 가정에 의존한다.

### budget

$n=2$, $\tau_2=1/64$, $m_2=1/8$, $L_2=4$라고 하자. $\tau_3\le\tau_2/2$와 $24L_2\tau_3\le2^{-5}m_2$를 함께 만족하는 가장 큰 $\tau_3$을 구하라.

편집 보충　γₙ₊₁=24Lₙτₙ₊₁이고 mₙ은 μ₀부터 μₙ까지 양의 하한들의 최솟값이다.

힌트 1　섭동의 감소 조건과 가중 오차 조건을 따로 계산하라.

힌트 2　두 번째 부등식의 우변은 $1/256$이고 왼쪽 계수는 $96$이다.

풀이　$\tau_3=\min(1/128,1/24576)=1/24576$이다. 따라서 $\gamma_3=1/256$이다. 계수 상수와 과거 하한이 단순한 절반 감소보다 더 엄격한 제한을 준다.



응용　매 단계에서 $\gamma_{n+1}\le2^{-n-2}m_n$만 요구하면 임의의 기준 단계 $n$에서 이후 오차의 합에 어떤 상계를 얻는가?

응용 풀이　$\sum_{j\ge0}\gamma_{n+1+j}\le2^{-n-1}\mu_n\le\mu_n/2$이다. 모든 단계에 공통으로 쓰는 마지막 상계만으로는 $\mu_n/2$에서 엄격히 양의 여유를 보장하지 못한다. $n\ge1$을 별도로 사용하면 $\mu_n/4$까지 개선된다.

### branches

$E=\mathbb C^3$에서 $V_-x=\sqrt2x_0$, $V_+x=\sqrt2x_2$이다. 복소수 $a_+,a_-$에 대해 $C=(V_+^*a_+V_++V_-^*a_-V_-)/2$의 행렬과 노름을 구하라.



힌트 1　각 수반은 읽어낸 성분을 원래 위치에 돌려놓는다.

힌트 2　$\|Cx\|^2$를 $|x_0|^2$와 $|x_2|^2$로 나타내라.

풀이　$C=\operatorname{diag}(a_-,0,a_+)$이고 $\|Cx\|^2=|a_-|^2|x_0|^2+|a_+|^2|x_2|^2$이다. 큰 절댓값에 대응하는 단위벡터에서 등호가 성립하여 $\|C\|=\max(|a_-|,|a_+|)$이다.



응용　$V_-$와 $V_+$를 모두 $x\mapsto\sqrt2x_0$으로 바꾸고 $a_+=a_-=1$로 두면 같은 노름 상계가 유지되는가?

응용 풀이　$C=\operatorname{diag}(2,0,0)$이므로 노름은 $2$이다. 두 읽기 사상이 같은 성분을 중복하여 세므로 제곱평균 부등식이 깨진다. 각 사상의 개별 노름 상계만으로는 충분하지 않다.

### fibers

같은 크기의 유한 집합에 음이 아닌 수 $e_s,f_s$가 주어지고 각각의 제곱평균이 $1/64$ 이하이다. $e_s<1/4$와 $f_s<1/4$가 동시에 성립하는 원소의 비율을 아래에서 추정하라.



힌트 1　한 오차가 큰 원소의 비율과 두 오차 중 하나가 큰 원소의 비율을 구별하라.

힌트 2　조건에 실패하는 원소에서는 $16(e_s^2+f_s^2)\ge1$이다.

풀이　실패하는 원소의 지시함수는 $16(e_s^2+f_s^2)$ 이하이다. 평균을 취하면 실패 비율은 $16(1/64+1/64)=1/2$ 이하이다. 따라서 적어도 절반에서 두 엄격한 부등식이 모두 성립한다.



응용　각 제곱평균이 $1/100$ 이하이고 두 오차의 문턱이 모두 $1/5$일 때 성공 비율과 $7/8$에서 출발한 끝 성분의 하한을 구하라.

응용 풀이　실패 비율은 $25(1/100+1/100)=1/2$ 이하이다. 좋은 갈래의 끝 성분은 $7/8-\sqrt2/5>1/2$이다. 원래의 제곱평균 $1/64$를 그대로 두고 문턱만 줄이면 성공 비율 $1/2$은 이 추정으로 보장되지 않는다.

### limit

수축작용소 $A,B$와 두 공간 사이의 유계 선형사상 $J$가 $\|AJ-JB\|\le\delta$를 만족한다. $p(X)=2-3X+X^3$에 대해 $\|p(A)J-Jp(B)\|$의 상계를 구하라.



힌트 1　상수항은 정확히 상쇄된다. 세제곱을 한 번에 비교하면 $J$의 위치가 달라진다.

힌트 2　$A^3J-JB^3=A^2(AJ-JB)+A(AJ-JB)B+(AJ-JB)B^2$이다.

풀이　세제곱항의 노름은 $3\delta$ 이하이고 일차항은 $3\delta$ 이하이다. 따라서 전체는 $6\delta$ 이하이다. 이는 $\ell(p)=6$과 일치한다.

편집 보충　이 문항의 교환 오차 추정은 J의 상에서 작용을 비교한다. 새 공간 전체의 노름을 비교하려면 다음 단계의 작용소가 대각 복제에 가깝다는 추가 가정이 필요하다.

응용　$\|A\|,\|B\|\le2$로 바꾸고 같은 $p,J,\delta$를 사용하면 어떤 상계를 얻는가?

응용 풀이　세제곱 전개의 각 항에 최대 $2^2$이 곱해져 $12\delta$ 이하가 된다. 일차항을 합하면 $15\delta$이다. 차수만으로 가중한 $6\delta$ 추정에는 수축성 가정이 필요하다.

### margin

두 단위벡터의 다항식 행렬계수가 영이라고 하자. 유한 단계의 평균 행렬계수 실수부가 $1/16$ 이상이고 분할과 이전 오차의 합이 $1/32$ 이하이다. 극한 다항식의 노름이 $2$ 이하이면 두 정사영 잔차의 합은 얼마나 커야 하는가?



힌트 1　평균 행렬계수의 양의 부분을 네 오차가 모두 상쇄해야 한다.

힌트 2　잔차의 합을 $R$이라 두면 벡터를 바꾸는 비용은 $2R$ 이하이다.

풀이　$1/16\le2R+1/32$에서 $R\ge1/64$이다. 단계가 커져도 이 하한이 유지된다면 정사영 잔차의 수렴과 양립하지 않는다.



응용　평균 하한이 $m/2$, 분할과 이전의 합이 $3m/8$ 이하이고 극한 다항식의 노름이 $3$ 이하인 경우를 계산하라. $m>0$은 고정한다.

응용 풀이　$m/2\le3R+3m/8$이므로 $R\ge m/24$이다. 고정된 양의 여유가 여전히 남는다. 오차의 합이 $m/2$까지 허용되면 이 방식으로 얻는 하한은 영이다.

### target

복소 힐베르트 공간에서 $T$가 유계 선형이고 $x\ne0$이다. $C_x=\overline{\{p(T)x\mid p\in\mathbb C[X]\}}$가 $x$를 포함하는 가장 작은 닫힌 $T$ 불변부분공간임을 보여라.



힌트 1　상수다항식과 다항식의 선형결합이 무엇을 보장하는지 확인하라.

힌트 2　$T p(T)x=(Xp)(T)x$이며 $T$는 수렴하는 벡터열의 극한과 교환한다.

풀이　상수다항식 $1$로 $x\in C_x$를 얻고 다항식의 선형성으로 폐포 이전의 집합도 부분공간임을 안다. $T$를 적용하면 다시 다항식 궤도에 속하므로 연속성으로 폐포가 불변이다. $x$를 포함하는 닫힌 불변부분공간은 모든 $T^jx$와 그 선형결합 및 극한을 포함하므로 $C_x$를 포함한다.



응용　$\ell^2(\mathbb N;\mathbb C)$에서 $Ue_j=e_{j+1}$인 이동에 대해 $x=e_2$의 순환부분공간과 그 직교여공간을 구하라.

응용 풀이　$U^je_2=e_{j+2}$이므로 순환부분공간은 처음 두 좌표가 영인 수열 전체이고 직교여공간은 $\operatorname{span}\{e_0,e_1\}$이다. $e_0$가 순환벡터여도 $e_2$는 순환벡터가 아니다. 비자명한 닫힌 불변부분공간을 배제하려면 모든 비영벡터에서 조밀성이 성립해야 한다.

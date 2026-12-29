# 비자명한 닫힌 불변부분공간이 없는 $\ell^2$ 위의 수축 연산자

가분 무한차원 복소 힐베르트 공간 $H$와 연속 복소선형 연산자 $T\colon H\to H$가 주어질 때, $\{0\}\subsetneq M\subsetneq H$이고 $T(M)\subseteq M$인 닫힌 복소선형 부분공간 $M$이 항상 존재하는가? 이 전칭명제의 부정을 증명한다. $\ell^2(\mathbb N,\mathbb C)$ 위에 수축 연산자 $T$를 구성하여 임의의 두 단위벡터 $\xi,\zeta$에 대해 $\langle\zeta,p(T)\xi\rangle\ne0$인 복소다항식 $p$가 존재함을 보인다. 핵심은 유한차원 멱영 블록에서 얻은 내적의 양의 하한을 여러 층에 걸쳐 보존하는 데 있다. 각 구성의 근거를 밝히기 위해 작은 모형에서 후보들을 비교하고, 그 계산으로 짐작할 수 있는 성질을 일반적인 가정 아래에서 따로 증명한다.

Lean 상수 추적 · 검토가 필요한 절　01 · 02 · 03 · 04 · 05 · 06 · 07 · 08 · 09 · 12 · 13　 /　 유한 실험 미결 2건

## orth · 불변부분공간이 있으면 어떤 내적이 사라질까

문제의 전칭명제를 부정하려면 적당한 공간 하나에서 연산자 하나를 구성하여 가능한 모든 비자명한 닫힌 부분공간의 불변성을 배제해야 한다. 부분공간을 직접 나열하기는 어렵지만, 불변성이 성립하면 서로 다른 다항식에 대해 동시에 만족해야 하는 직교 조건이 생긴다.

불변부분공간에서 출발한 벡터의 다항식 궤도와 그 공간의 직교여공간을 비교한다. 어떤 두 단위벡터를 고르더라도 이 궤도와의 직교성이 깨지는 연산자를 만들면 충분하다.

복소 내적은 둘째 변수에 대해 선형으로 쓴다. $p(X)=\sum_j p_jX^j$에 대해 $p(T)=\sum_jp_jT^j$이고, $\xi$의 다항식 궤도는 $\{p(T)\xi\mid p\in\mathbb C[X]\}$이다. $M^\perp$는 $M$의 모든 벡터와 직교하는 벡터들의 공간이다.

복소 내적공간 $H$의 연속 복소선형 연산자 $T$와 복소선형 부분공간 $M$이 $T(M)\subseteq M$을 만족한다고 하자. 두 단위벡터를 얻을 때는 추가로 $H$가 완비이고 $M$이 닫혀 있으며 $M\ne\{0\}$, $M\ne H$라고 가정한다.

모든 $x\in M$과 $p\in\mathbb C[X]$에 대해 $p(T)x\in M$이다. 따라서 추가 가정 아래에서는 어떤 단위벡터 $\xi,\zeta\in H$가 모든 $p\in\mathbb C[X]$에 대해 $\langle\zeta,p(T)\xi\rangle=0$을 만족한다.

$T^0x=x\in M$에서 시작한다. $T^jx\in M$이면 불변성에 의해 $T^{j+1}x=T(T^jx)\in M$이다. 귀납법으로 모든 거듭제곱에 대한 결론을 얻는다. $M$은 복소수배와 덧셈에 대해 닫혀 있으므로 $\sum_jp_jT^jx\in M$이다. 여기까지는 유한합만 사용하므로 $M$의 위상적 닫힘이 필요하지 않다.

이제 $M\ne\{0\}$이므로 $0\ne x\in M$을 택하여 $\xi=x/\|x\|$로 놓는다. 한편 완비공간의 닫힌 부분공간 $M$은 완비이고 $M^{\perp\perp}=M$이다. 만약 $M^\perp=\{0\}$이면 $M=H$가 되므로 $M^\perp$에도 영이 아닌 벡터가 있다. 이를 정규화하여 $\zeta$를 얻는다.

모든 $p$에 대해 이미 $p(T)\xi\in M$임을 보였으므로 $\langle\zeta,p(T)\xi\rangle=0$이다. 특히 $p=1$일 때의 직교성과 $p=X$일 때의 직교성이 같은 두 벡터에 대해 성립하고, 그 조건이 모든 차수에 걸쳐 이어진다.

이제 $H=\ell^2(\mathbb N,\mathbb C)$로 정한다. 이후의 구성에서는 임의의 두 단위벡터에 대해 이 일제 소멸이 불가능함을 증명한다. 마지막에 이 공간의 가분성과 무한차원성을 확인하면 원래 전칭명제에 대한 반례가 완성된다.

[IspMinimal.Tower.aeval_mem](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [Statement.ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [Statement.L2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [IspMinimal.exists_no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [IspMinimal.Tower.exists_unit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L440-L445)

> 검토 필요 · 동기 복원 partial

## orbit · 첫 계수만 맞추면 어디서 어긋날까

어떤 내적이 영이 되지 않게 하려면 입력을 목표 벡터에 정확히 보내는 다항식을 찾는 방법이 있다. 멱영 연산자의 거듭제곱은 벡터의 첫 비영 성분을 뒤로 옮기지만, 함께 이동하는 나머지 성분 때문에 목표와의 내적이 상쇄될 수 있다.

순환벡터를 이용해 벡터를 다항식의 나머지류로 나타낸다. 입력에서 처음 나타나는 $X$의 거듭제곱을 떼어 내고 남은 인자를 역원으로 소거한다. 목표에 충분히 많은 $X$가 들어 있으면 이 과정 뒤에도 연산자에 $X^2$ 인자를 남길 수 있다.

복소 노름공간 $K$의 연산자 $t$가 길이 $Q$인 블록이라는 것은 어떤 $x_0\in K$에 대해 모든 벡터가 $f(t)x_0$ 꼴이고 $f(t)x_0=0$과 $X^Q\mid f$가 동치라는 뜻이다. 앞으로 $\mathcal A_2(t)=\{(X^2p)(t)\mid p\in\mathbb C[X]\}$, $\mathcal I_1(t)=\{A\in\mathcal A_2(t)\mid\|A\|\le1\}$로 쓴다.

유한 실험 · $\mathbb C[X]/(X^{10})$에서 단항식들을 정규직교기저로 삼고 $t$를 $X$의 곱셈으로 둔다. $k=4$이고 입력과 목표를 각각 $X^3(-1-X+X^2)$, $X^6(1-X+X^2)$로 잡자. 입력의 첫 계수로 목표를 정규화하여 $X^3(-1+X-X^2)$를 곱하면 결과는 $X^6(1-X^2+2X^3)$이다. 목표와의 내적은 $1-1=0$이다. 반면 $X^3(-1+2X-4X^2+6X^3)$를 곱하면 목표와 정확히 일치한다. 차수별로 보정하는 방법은 유한 격자의 모든 검사도 통과한다. 이 계산은 일반 블록에 대한 증명이나 연산자 노름의 균일한 상한을 제공하지 않는다.

**계산으로 비교하기 · 한 멱영 블록에서 입력 벡터의 첫 비영 계수를 맞추는 것만으로 목표 벡터에 도달할 수 있는가?**

- 세 칸 이동 · 9 / 972 · 목표와의 내적이 0이 아니어야 한다 위반 · a=-2, b=-1, c=-1, u=-1, v=-1, w=-1일 때 0 = 0
- 첫 계수로 목표 전체를 정규화 · 108 / 972 · 목표와의 내적이 0이 아니어야 한다 위반 · a=-1, b=-1, c=1, u=-1, v=1, w=0일 때 0 = 0
- 상수항 이외의 부분을 한 번만 보정 · 324 / 972 · 목표와의 내적이 0이 아니어야 한다 위반 · a=-1, b=-1, c=-1, u=0, v=0, w=1일 때 0 = 0
- 차수별로 역다항식의 효과를 반영 · 972 / 972 · 이 범위에서 반례 미발견

목표 정리의 증명에서는 비자명한 닫힌 불변부분공간과 그 직교여공간에서 단위벡터를 하나씩 택하면 모든 다항식에 대한 내적이 0이 된다. 이를 배제하는 유한차원 단계에서는 블록의 도달성을 쓴다. 여기서는 X의 10제곱을 0으로 놓은 다항식 공간에서 T를 X의 곱셈으로 두고 단항식들을 정규직교기저로 삼는다. k는 4이고 입력은 X³에 a+bX+cX²을 곱한 벡터이며 목표는 X⁶에 1+uX+vX²+wX³을 곱한 벡터이다. a가 0이 아니므로 입력은 T의 네제곱의 상에 속하지 않고 목표는 그 핵에 속한다. 후보는 X³에 r+sX+tX²+zX³을 곱한 연산자이다. 역다항식의 계수를 차례로 구하는 방식은 원문의 서로소 다항식 항등식을 필요한 차수까지만 전개한 것이다. 이 계산은 단위공 안에서의 균일한 하한이나 무한차원 결론을 다루지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$t$는 복소 노름공간 $K$의 길이 $Q$인 블록이고 $k\in\mathbb N$은 $2k+1\le Q$를 만족한다. $\xi,v\in K$에 대해 $\xi\notin\operatorname{ran}(t^k)$이고 $t^kv=0$이라고 하자.

어떤 $A\in\mathcal A_2(t)$가 존재하여 $A\xi=v$이다.

블록의 정의에 의해 $K$는 벡터공간으로서 $\mathbb C[X]/(X^Q)$와 대응한다. 실제로 $t^Qf(t)x_0=(X^Qf)(t)x_0=0$이므로 $t^Q=0$이다. $x_0,tx_0,\ldots,t^{Q-1}x_0$는 공간을 생성하며, 이들의 선형관계는 차수가 $Q$ 미만이면서 $X^Q$의 배수인 다항식을 주므로 자명하다. 따라서 $\dim K=Q$이다.

$\xi=f(t)x_0$, $v=p(t)x_0$로 쓴다. 영벡터는 $t^k$의 상에 있으므로 $f\ne0$이다. $f=X^lg$로 분해하되 $X\nmid g$가 되게 한다. $l\ge k$이면 $\xi=t^k(X^{l-k}g)(t)x_0$이므로 $l<k$이다. 한편 $t^kv=0$에서 $X^Q\mid X^kp$를 얻어 $p=X^{Q-k}p'$로 쓸 수 있다. 여기서 차수 조건의 역할이 드러난다.

$$Q-k\ge k+1\ge l+2.$$

따라서 $m=Q-k-l-2\ge0$이다. $g$와 $X^Q$가 서로소이므로 $aX^Q+bg=1$인 다항식 $a,b$가 존재한다. $h=X^2X^mp'b$로 정하면

$$hf=X^{l+2+m}p'bg=p(1-aX^Q)\equiv p\pmod{X^Q}.$$

이 합동식을 $x_0$에 평가하면 $h(t)\xi=v$이다. $h$에는 요구한 $X^2$ 인자가 있다. 베주 항등식에서 얻은 $b$의 계수 크기에는 제한을 두지 않았으므로 이 단계에서는 $\|h(t)\|\le1$을 결론으로 삼을 수 없다.

새 블록에서 첫 좌표가 영이 아닌 입력을 마지막 좌표에만 놓인 목표로 보내는 데 이 결과를 쓴다. 그렇게 얻은 영이 아닌 내적의 크기와 연산자 노름은 뒤에서 따로 조정한다.

[IspMinimal.IsBlock.reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [IspMinimal.qual_reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [IspMinimal.IsBlock](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [IspMinimal.IsBlock.pow_eq_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L382-L387) · [IspMinimal.IsBlock.finrank_eq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L400-L425) · [IspMinimal.Alg2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L47-L48) · [IspMinimal.I1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [IspMinimal.block_pow_mul](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L361-L363)

> 검토 필요 · 동기 복원 partial / 유한 비교표의 972개 표본을 이루는 계수들의 범위와 각 보정 후보의 일반식이 모두 명시되지는 않는다. 따라서 표의 통과 횟수는 본문만으로 재현하기 어렵다.

## roots · 양 끝의 효과를 작은 인자들로 상쇄하기

연산자 $t$를 여러 좌표에 똑같이 복제한 $\Delta_d(t)=\operatorname{diag}(t,\ldots,t)$는 $p(\Delta_d(t))=\Delta_d(p(t))$를 만족한다. 따라서 복제만으로 양 끝 좌표에 서로 다른 다항식을 적용하기 어렵다. 양 끝을 구별할 부호를 넣으면서 새 연산자의 멱영성도 확보해야 한다.

양 끝에 $-1,1$을 배치하면 대응하는 두 인자의 곱은 $1-X^2$이다. 내부 인자들의 곱으로 이 다항식의 역수를 필요한 차수까지만 재현한다. 역수를 여러 개의 같은 인자로 나누어 각 인자의 근을 원점에서 충분히 멀리 보낸다.

$D=d+1$개의 복소수 $u_0,\ldots,u_d$를 승수라 부르고 $P(X)=\prod_{j=0}^d(1-u_jX)$로 놓는다. $P\equiv1\pmod{X^q}$는 $P-1$의 $q$차 미만 계수가 모두 영이라는 뜻이다. 뒤에서 이 다항식을 두 가환 연산자에 대한 동차식으로 바꾼다.

유한 실험 · $q=6$이고 내부 승수의 상한이 $1/h$인 모형을 보자. $(1-X^2)(1+aX^2+bX^4)^\nu$의 이차항과 사차항을 없애려면 $\nu a=1$, $\nu b+\binom{\nu}{2}a^2=\nu a$여야 한다. 따라서 $a=1/\nu$, $b=(\nu+1)/(2\nu^2)$이다. $h=2$, $\nu=4$이면 저차항은 사라진다. 그런데 역근의 제곱들이 만족하는 방정식 $Y^2+aY+b=0$의 두 근은 절댓값이 각각 $1/4$ 이하여야 하므로 그 곱도 $1/16$ 이하여야 한다. 실제로는 $b=5/32$이다. 반복 횟수 $2h^4+1$을 쓰는 후보는 유한 모형의 검사를 통과한다. 일반적인 충분조건은 다음의 근 추정으로 얻는다.

**계산으로 비교하기 · 양 끝의 인자가 만드는 저차항을 없애면서 내부 인자의 계수도 작게 유지하려면 보정 다항식을 어떻게 나누어야 하는가?**

- 이차항만 한 번 보정 · 0 / 5 · 전체 곱의 사차항도 사라져야 한다 위반 · -1 ≠ 0
- 절단한 역다항식의 변수를 축소 · 1 / 5 · 전체 곱의 이차항이 사라져야 한다 위반 · h=2일 때 -3/4 ≠ 0
- 이차항의 크기에 맞춰 반복한 이항급수 · 1 / 5 · 두 근의 곱이 허용 반지름의 제곱 이하여야 한다 위반 · h=2일 때 5/32 \> 1/16
- 근의 크기 추정에 맞춰 반복한 이항급수 · 5 / 5 · 이 범위에서 반례 미발견

원문의 승수 정리에서 q를 6으로 놓고 내부 승수의 크기 제한을 1/h로 둔다. 양 끝 승수는 각각 −1과 1이므로 두 인자의 곱은 1−X²이다. 내부 인자의 곱을 1+aaX²+bbX⁴의 m제곱으로 구성한다. 원문의 절단 이항급수에서는 절단 지표가 2이고 반복 횟수를 정하는 부등식은 2h⁴보다 큰 자연수를 요구한다. 여기서는 작은 근을 배제하는 원문의 충분조건과 별도로 이차방정식을 이용한 정확한 검사를 덧붙인다. 근의 역수의 제곱은 Y²+aaY+bb의 근이고, 음이 아닌 두 계수에 대해 두 근의 절댓값이 rad 이하일 조건은 bb가 rad² 이하이고 aa와 rad의 곱이 rad²+bb 이하인 것이다. bb가 0일 때 추가되는 영근은 제한에 영향을 주지 않는다. 길이 조건은 승수 0을 덧붙여 충족할 수 있어 계산에서 생략한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

임의의 자연수 $q$와 양의 실수 $r$가 주어져 있다.

$d\ge2q$, $d\ge1$인 자연수 $d$와 복소수 $u_0,\ldots,u_d$를 택하여 $u_0=-1$, $u_d=1$, $|u_j|\le r$인 $0<j<d$ 및 $P\equiv1\pmod{X^q}$를 동시에 만족시킬 수 있다.

$\tau=\min(r,1)$로 놓고 $q\le2(N+1)$인 자연수 $N$을 고른다. 이어서 양의 정수 $\nu$를 $\nu>N(\tau^{-2})^N$이 되게 정한다. 형식적 이항급수 $(1+X)^{-1/\nu}$를 $N$차까지 자른 다음 $-X^2$을 대입하여

$$g(X)=\sum_{i=0}^N\binom{-1/\nu}{i}(-X^2)^i$$

를 얻는다. 원래 급수의 $\nu$제곱에 $1+X$를 곱하면 $1$이다. 곱의 $N$차 이하 계수는 각 인자의 $N$차 이하 계수만으로 정해지므로 절단 뒤에도 이 등식은 $X^{N+1}$을 법으로 성립한다. 대입에 의해 $g^\nu(1-X^2)\equiv1\pmod{X^{2(N+1)}}$이다.

이제 $i\ge1$에 대해

$$\left|\binom{-1/\nu}{i}\right|=\frac1\nu\prod_{j=1}^{i-1}\frac{j+1/\nu}{j+1}\le\frac1\nu.$$

만일 $g(\rho)=0$이고 $|\rho|<\tau^{-1}$이면 상수항 $1$을 나머지 항들이 상쇄해야 한다. 그런데 $\tau^{-2}\ge1$이므로

$$1\le\sum_{i=1}^N\frac{|\rho|^{2i}}{\nu}\le\frac{N(\tau^{-2})^N}{\nu}<1$$

이 되어 모순이다. $g(0)=1$이므로 모든 근은 영이 아니며 $|\rho^{-1}|\le\tau$이다.

복소수 위에서 중복도를 포함해 인수분해하면 상수항이 $1$인 덕분에 $g=\prod_\rho(1-\rho^{-1}X)$이다. 이 인자 목록을 $\nu$번 이어 붙이고 필요한 만큼 승수 $0$을 추가한다. 영승수는 곱을 바꾸지 않는다. 앞뒤에 $-1,1$을 붙이면 길이 조건과 합동식이 모두 성립한다. $N=0$이면 $g=1$이고 같은 구성에서 근의 목록만 비게 된다.

블록을 확장할 때 $r$를 허용된 섭동 크기로 정한다. 양 끝 승수는 두 좌표를 선택하는 이차식에 쓰이고, 곱의 합동식은 새 사슬들을 연결할 연산자의 멱영성을 보장한다.

[IspMinimal.exists_multipliers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L297-L353) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.aeval_lift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L157-L164) · [IspMinimal.gPoly](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L158-L159) · [IspMinimal.trunc_pow_mul](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L134-L141) · [IspMinimal.gPoly_dvd](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L162-L164) · [IspMinimal.norm_choose_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L91-L102) · [IspMinimal.one_le_of_root](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L179-L196) · [IspMinimal.gPoly_inv_root_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L200-L225) · [IspMinimal.eq_prod_one_sub_inv_roots](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L231-L263) · [IspMinimal.rootsGood_pow](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L283-L287)

> 검토 필요 · 동기 복원 partial / 유한 모형에서 이차방정식의 두 근이 허용 반지름 안에 있을 필요충분조건으로 제시한 두 부등식의 유도는 생략되어 있다. 일반 승수 정리는 별도의 근 추정으로 전개된다.

## chain · 짧은 사슬들을 하나의 긴 블록으로 잇기

길이 $q$인 블록을 $D$번 복제하면 차원은 $qD$가 되지만 복제 연산자의 $q$제곱은 여전히 영이다. 도달성에 필요한 긴 블록을 얻으려면 짧은 사슬들을 연결해야 한다. 동시에 새 연산자의 거듭제곱에서 양 끝을 구별하는 작용을 읽어 낼 수 있어야 한다.

먼저 복제 연산자와 가환하는 멱영 연산자 $Y$를 만든다. 두 연산자의 거듭제곱으로 이루어진 기저를 확보하고, 그 기저에서 각 사슬의 끝에만 변화를 주어 $q$번 이동할 때마다 $Y$가 한 번 작용하게 한다.

$E=K^{\oplus D}$에 $\|v\|^2=\sum_{j=0}^d\|v_j\|^2$를 준다. $\Lambda=\Delta_d(t)$, $F(v_0,\ldots,v_d)=(0,v_0,\ldots,v_{d-1})$로 놓고 $Y=\operatorname{diag}(u_jt)+\eta F$로 정한다. $\iota_jx$는 $j$번째 좌표에만 $x$를 놓은 벡터이다.

유한 실험 · $q=D=2$이고 기저가 $e,\Lambda e,Ye,\Lambda Ye$인 모형에서 단순히 $\Lambda+\varepsilon Y$를 쓰면 세제곱이 영이므로 한 벡터의 궤도가 네 차원을 생성할 수 없다. 반면 $(x,y,z,w)\mapsto(0,x,\varepsilon y,z)$와 $(x,y,z,w)\mapsto(0,x,\varepsilon(x+y),z-\varepsilon y)$는 모두 제곱이 $(0,0,\varepsilon x,\varepsilon y)$를 주고 순환기저의 행렬식은 $\varepsilon^2$이다. 두 후보 모두 유한 검사를 통과하므로 끝을 잇는 방식의 유일성을 주장할 근거는 없다. 이 모형은 사슬을 잇는 원리를 설명하며 이후 도달성에 필요한 $d\ge2q$는 별도로 확보한다.

**계산으로 비교하기 · 두 개의 짧은 멱영 사슬을 어떤 섭동으로 연결하면 한 개의 순환 블록과 지정된 제곱 연산자를 동시에 얻을 수 있는가?**

- 두 사슬에 같은 방향의 이동을 더하기 · 0 / 324 · 한 벡터의 궤도가 네 차원을 생성해야 한다 위반 · eps=-1일 때 0 = 0
- 사슬의 끝을 다음 사슬의 처음에 연결 · 324 / 324 · 이 범위에서 반례 미발견
- 마지막 끝도 처음으로 되돌리는 순환 연결 · 4 / 324 · 네제곱을 적용하면 영벡터가 되어야 한다 위반 · eps=-1, x=-1, y=-1, j=-1, k=-1일 때 4 ≠ 0
- 끝을 연결하고 두 이동을 반대 부호로 보정 · 324 / 324 · 이 범위에서 반례 미발견

사슬 구성 보조정리에서 q와 D를 각각 2로 둔다. 순서대로 e, Le, Φe, LΦe인 기저에서 L은 첫째 벡터를 둘째로, 셋째를 넷째로 보내고 나머지를 0으로 보낸다. Φ는 첫째와 둘째를 각각 셋째와 넷째로 보낸다. 두 연산자는 가환하고 각각 제곱이 0이다. 후보 S는 좌표가 x, y, j, k인 벡터를 순서대로 eps·loop·k, x, eps·(head·x+join·y), j+eps·side·y인 벡터로 보낸다. eps는 0이 아니다. detK는 e부터 S의 세제곱을 적용한 벡터까지 세운 행렬의 행렬식이다. 이 모형은 사슬 구성 자체를 검사하며 이후의 도달성 정리에 필요한 더 큰 슬롯 수나 기저의 노름은 다루지 않는다. 같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$K$는 유한차원 복소 내적공간이고 $t$는 길이 $q\ge1$인 블록이다. $d\in\mathbb N$, $D=d+1$이고 $\prod_{j=0}^d(1-u_jX)\equiv1\pmod{X^q}$이다. 또한 $\eta\in\mathbb C$는 영이 아니다.

연속 복소선형 연산자 $R$을 하나 정하여 모든 $\varepsilon\in\mathbb C\setminus\{0\}$에 대해 $S=\Lambda+\varepsilon R$가 길이 $qD$인 블록이고 $S^q=\varepsilon Y$가 되게 할 수 있다.

모든 좌표에 같은 $t$가 작용하므로 $\Lambda$는 $F$ 및 $\operatorname{diag}(u_jt)$와 가환한다. 따라서 $Y\Lambda=\Lambda Y$이고 $\Lambda^q=0$이다. $P(X)=\sum_jc_jX^j=\prod_{j=0}^d(1-u_jX)$로 쓰면 곱을 전개하여

$$(Y-u_d\Lambda)\cdots(Y-u_0\Lambda)=\sum_{j=0}^Dc_j\Lambda^jY^{D-j}=Y^D$$

를 얻는다. $1\le j<q$에서는 $c_j=0$이고 $j\ge q$에서는 $\Lambda^j=0$이기 때문이다. 한편 앞의 $i$개 좌표가 영인 벡터에 $Y-u_i\Lambda$를 적용하면 $i$번째 좌표의 대각항이 상쇄되고 이동항도 영이다. 오른쪽 인자부터 차례로 적용하면 모든 좌표가 사라진다. 따라서 $Y^D=0$이다.

$t$의 순환벡터를 $x_0$라 하고 $e=\iota_0x_0$로 놓자. $Y^ie$의 $i$번째 좌표는 $\eta^ix_0$이고 그 뒤의 좌표는 영이다. 따라서 $b_{a,i}=\Lambda^aY^ie$의 $i$번째 좌표는 $\eta^it^ax_0$이다. 앞쪽 좌표를 이미 생성했다고 가정하고 그 성분들을 빼면 $i$번째 좌표만 남는다. $\eta\ne0$이고 $0\le a<q$인 $t^ax_0$들이 $K$를 생성하므로 귀납적으로 모든 좌표가 생성된다. 벡터의 수가 차원 $qD$와 같으므로 이들은 기저이다.

$a<q-1$이면 $Rb_{a,i}=0$, $a=q-1$이면 $Rb_{a,i}=Y^{i+1}e$로 정한다. 마지막 사슬에서는 $Y^De=0$이다. 그러면 $a<q$에 대해 $S^aY^ie=\Lambda^aY^ie$이고 $S^qY^ie=\varepsilon Y^{i+1}e$이다. $Y$와 $\Lambda$의 가환성을 쓰면 모든 기저벡터에서 $S^q=\varepsilon Y$가 성립한다.

이제 $S^{qD}=\varepsilon^DY^D=0$이며 $b_{a,i}=\varepsilon^{-i}S^{a+qi}e$이다. 따라서 $e$는 순환벡터이다. 처음 $qD$개의 거듭제곱이 기저를 이루므로 $f(S)e=0$은 정확히 $X^{qD}\mid f$와 동치이다.

실제 확장에서는 $\tau>0$, $\|t\|+\tau\le1$일 때 $r=\tau$로 승수를 고르고 $\eta=\tau$로 정한다. $R$을 얻은 뒤 $\varepsilon=\tau/(\|R\|+1)$로 택하면 $\varepsilon\ne0$이고 $\|S-\Lambda\|\le\tau$이다. 따라서 $\|S\|\le\|t\|+\tau\le1$이다. 사슬을 잇는 대수적 조건을 유지하면서 섭동을 원하는 만큼 줄일 수 있다.

[IspMinimal.exists_S](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427-L437) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.Pw](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L31-L31) · [IspMinimal.lift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L55-L55) · [IspMinimal.yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L61-L62) · [IspMinimal.yOp_commute](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L143-L150) · [IspMinimal.homogenise](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L117-L136) · [IspMinimal.flagProd_apply_eq_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L164-L178) · [IspMinimal.yOp_pow_eq_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190) · [IspMinimal.yOp_pow_sing_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L232-L264) · [IspMinimal.span_lift_yOp](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L276-L322) · [IspMinimal.exists_chain](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [IspMinimal.isBlock_of_cyclic](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L427-L439) · [IspMinimal.step_eps](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L32-L39)

> 검토 필요 · 동기 복원 partial

## uniform · 벡터마다 다른 성공을 공통 하한으로 바꾸기

입력과 목표마다 영이 아닌 내적을 얻더라도 그 크기가 한없이 작아질 수 있다. 이후 층에서 발생하는 오차를 미리 정하려면 일정한 범위의 모든 벡터 쌍에 대해 공통으로 쓸 수 있는 양의 수가 필요하다.

먼저 새 블록의 양 끝 좌표를 이용하여 정성적인 도달성을 증명한다. 그다음 복소 위상과 노름을 조정하고, 조건을 만족하는 벡터 쌍의 콤팩트성을 이용해 내적 실수부에 공통 하한을 부여한다.

확장공간에서는 $V_-v=\sqrt2v_0$, $V_+v=\sqrt2v_d$로 놓는다. 일반적인 논증에서는 이 두 사상을 $P_-,P_+$로 쓴다. 하한 $\mu$는 공간과 연산자 및 두 사상이 정해지면 고정하고, 그 하한을 달성하는 연산자 $A$는 벡터 쌍마다 선택한다.

$E$는 유한차원 복소 내적공간이고 $F$는 복소 노름공간이다. $S\colon E\to E$와 $P_-,P_+\colon E\to F$는 연속 복소선형이다. $P_-v\ne0$, $P_+w\ne0$인 모든 쌍에 대해 $\langle w,Av\rangle\ne0$인 $A\in\mathcal A_2(S)$가 존재한다고 가정한다. 확장 블록에 이 가정을 적용할 때는 $t^q=0$, $q\ge1$, $d\ge2q$, $S^q=\varepsilon Y$ 및 $S$의 블록 길이 $q(d+1)$을 사용한다.

어떤 $\mu>0$가 존재하여 $\|v\|,\|w\|\le2$이고 $\|P_-v\|,\|P_+w\|\ge1/2$인 모든 쌍에 대해 $\operatorname{Re}\langle w,Av\rangle\ge\mu$인 $A\in\mathcal I_1(S)$를 택할 수 있다.

확장 블록에서 먼저 가정을 확인하자. $S^{q^2}=\varepsilon^qY^q$이다. 이동항은 첫 좌표로 들어오지 않으므로 $(Y^qz)_0=u_0^qt^qz_0=0$이다. 또한 마지막 좌표에만 놓인 벡터는 이동항에 의해 영으로 보내지므로 $Y^q\iota_dy=\iota_d(u_d^qt^qy)=0$이다.

따라서 $v_0\ne0$이면 $v\notin\operatorname{ran}(S^{q^2})$이고 $\iota_dw_d\in\ker S^{q^2}$이다. $d\ge2q$에서 $q(d+1)\ge2q^2+1$이므로 도달성 정리를 $k=q^2$에 적용할 수 있다. 그 결과 $Av=\iota_dw_d$인 $A\in\mathcal A_2(S)$가 존재하고 $w_d\ne0$이면 $\langle w,Av\rangle=\|w_d\|^2>0$이다.

일반적인 가정으로 돌아가 $z=\langle w,Av\rangle\ne0$라 하자. 이때 $\|A\|>0$이고

$$A'=\frac{\overline z}{|z|\|A\|}A$$

로 놓으면 $\|A'\|=1$, $\operatorname{Re}\langle w,A'v\rangle=|z|/\|A\|>0$이다. 복소수배는 $\mathcal A_2(S)$를 보존한다.

이제 결론의 네 노름 조건을 만족하는 쌍들의 집합을 $C\subseteq E\times E$라 하자. 이는 두 닫힌 공의 곱 안에서 닫혀 있으므로 콤팩트하다. 각 $n\in\mathbb N$에 대해 $\operatorname{Re}\langle w,Av\rangle>1/(n+1)$인 $A\in\mathcal I_1(S)$가 존재하는 쌍들의 집합을 $U_n$이라 하자. 고정된 $A$에 대한 연속성으로 $U_n$은 열려 있고, 문턱이 낮아지므로 증가한다. 방금 얻은 양성에 의해 이들이 $C$를 덮는다. 유한 부분덮개에서 가장 큰 지수를 $n_0$로 잡으면 $C\subseteq U_{n_0}$이다. 따라서 $\mu=1/(n_0+1)$을 쓸 수 있다.

새 층마다 $P_-=V_-$, $P_+=V_+$를 대입하여 양의 하한을 기록한다. 나중에 서로 다른 부호열에서 복원된 벡터 쌍마다 다른 연산자를 고르더라도 같은 층에서 얻은 하한을 사용하여 평균을 추정할 수 있다.

[IspMinimal.reach_of_qual](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.qual_reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [IspMinimal.IsBlock.reach](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [IspMinimal.yOp_pow_apply_zero](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L200-L203) · [IspMinimal.yOp_pow_sing_last](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L226-L229) · [IspMinimal.inner_sing](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L237-L244) · [IspMinimal.rescale_phase](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L65-L81) · [IspMinimal.Vminus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L70-L71) · [IspMinimal.Vplus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L74-L75) · [IspMinimal.I1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51)

> 검토 필요 · 동기 복원 partial / 일반 가정에서는 허용된 쌍의 집합 $C$가 공집합일 수도 있다. 유한 부분덮개의 최대 지수 $n_0$를 고르는 대목에서 빈 부분덮개인 경우를 따로 설명하지 않는다.

## weights · 다항식의 차수만큼 오차가 쌓이는 이유

서로 가까운 두 연산자에 같은 다항식을 적용하면 오차가 얼마나 커지는지 알아야 한다. 특히 $\mathcal I_1(t)$의 원소는 연산자 노름만 제한되어 있어, 이를 나타내는 다항식의 계수가 크면 작은 섭동도 크게 증폭될 수 있다.

거듭제곱의 차이를 한 단계의 오차가 들어갈 수 있는 위치별로 전개한다. 이렇게 얻은 차수 가중합으로 다항식의 교환 오차를 제한하고, 유한차원에서는 각 연산자에 대해 이 가중합이 제한된 표현을 선택한다.

$p(X)=\sum_jp_jX^j$에 대해 $\ell_1(p)=\sum_j|p_j|$, $\ell(p)=\sum_jj|p_j|$로 정한다. $L$이 $t$의 계수 상한이라는 것은 $L\ge1$이고 모든 $A\in\mathcal I_1(t)$가 $A=(X^2p)(t)$, $\ell_1(p)+\ell(p)\le L$인 표현을 갖는다는 뜻이다. 유한차원에서 이 조건을 만족하도록 고정한 값을 $L(t)$로 쓴다.

유한 실험 · 오차가 계수 절댓값의 합만으로 제한되는지 보자. 오차원 정규직교기저의 한 칸 이동을 $U$라 하고 $A=U$, $B=U/2$, $W=\operatorname{diag}(1,1,1,1,1/2)$로 놓으면 $\|AW-WB\|=3/4$이다. $f=-X^3$에 대한 교환 오차를 첫 기저벡터에 적용하면 노름이 $1-1/8=7/8$이다. 제곱하면 $49/64>9/16$이다. 반대로 모형에서 허용한 최고차수 $4$를 모든 항에 적용하면 $p=-1-X$에 대해 비용이 $8$로서 $2(\ell_1(p)+\ell(p))=6$을 넘는다. 이동한 차수별로 더하면 $\ell(X^2p)=5$이다. 유한 검사는 첫 두 기저벡터가 생성하는 공간에서의 오차와 계수 조건을 비교한다. 임의의 공간에 대한 추정은 거듭제곱의 전개에서 나온다.

**계산으로 비교하기 · 다항식 앞에 X²을 붙인 뒤에도 연산자의 교환 오차와 계수 예산을 함께 제어하려면 어떤 가중치를 써야 하는가?**

- 계수 절댓값의 합 · 900 / 972 · 첫 기저벡터의 교환 오차를 덮어야 한다 위반 · scale=1/2, first=1, last=1/2, pa=0, pb=-1, pc=0일 때 49/64 \> 9/16
- X²을 붙이기 전의 차수로 가중 · 750 / 972 · 첫 기저벡터의 교환 오차를 덮어야 한다 위반 · scale=0, first=-1, last=-1, pa=-1, pb=-1, pc=0일 때 2 \> 1
- 차수별 기여의 최댓값 · 956 / 972 · 첫 기저벡터의 교환 오차를 덮어야 한다 위반 · scale=7/8, first=1, last=1, pa=-1, pb=-1, pc=-1일 때 5622529/16777216 \> 1/4
- 이동한 차수별 기여의 합 · 972 / 972 · 이 범위에서 반례 미발견
- 모든 계수에 최고차수를 적용 · 756 / 972 · 원래 다항식의 계수 예산 두 배를 넘지 않아야 한다 위반 · pa=-1, pb=-1, pc=0일 때 8 \> 6

원문에서는 노름이 1 이하인 두 연산자 A와 B 및 연속선형사상 W에 대해 다항식의 각 계수 절댓값에 차수를 곱해 더한 양으로 교환 오차를 추정한다. 여기서는 5차원 정규직교기저의 한 칸 이동을 U로 두고 A를 U, B를 scale·U, W를 대각 성분이 순서대로 first, 1, 1, 1, last인 행렬로 정한다. 다항식은 X²에 pa+pbX+pcX²을 곱한 것이다. defect는 AW−WB의 정확한 노름이다. g00, g11, g01은 다항식의 교환 오차를 첫 두 기저벡터에 적용해 만든 그람 행렬의 성분이다. 두 대각 부등식과 행렬식 부등식은 이 두 벡터가 생성하는 부분공간 전체에서의 노름 검사를 준다. 마지막 검사는 원문에서 사용하는 계수 상한과의 양립성을 묻는다. 임의의 연산자에 대한 노름 추정은 이 유한 계산의 범위를 벗어난다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

복소 노름공간 $E,F$의 연속 복소선형 연산자 $A\colon E\to E$, $B\colon F\to F$가 $\|A\|,\|B\|\le1$을 만족하고 $W\colon F\to E$는 임의의 연속 복소선형사상이다. $p\in\mathbb C[X]$이다. 계수 상한의 존재를 증명할 때는 $t$가 작용하는 복소 노름공간이 유한차원이라고 가정한다.

$\|p(A)\|\le\ell_1(p)$이고 $\|p(A)W-Wp(B)\|\le\ell(p)\|AW-WB\|$이다. 유한차원에서는 모든 $t$에 대해 $L(t)$가 존재하며, 그 상한을 만족하는 표현은 $\ell(X^2p)\le2L(t)$도 만족한다.

$D_j=A^jW-WB^j$로 놓자. $D_0=0$이고 중간항 $AWB^j$를 넣었다가 빼면

$$D_{j+1}=AD_j+(AW-WB)B^j.$$

두 연산자가 수축이므로 $\|D_{j+1}\|\le\|D_j\|+\|AW-WB\|$이다. 귀납적으로 $\|D_j\|\le j\|AW-WB\|$를 얻는다. 다항식에 대해서는 $p(A)W-Wp(B)=\sum_jp_jD_j$이므로 삼각부등식으로 원하는 추정을 얻는다. $\|A^j\|\le1$에서 평가 노름의 상한도 따른다. 같은 공간에서 $W=I$로 두면 $\|p(A)-p(B)\|\le\ell(p)\|A-B\|$이다.

이제 선형사상 $\phi\colon p\mapsto(X^2p)(t)$의 상에 기저 $B_i$를 잡고 $\phi(y_i)=B_i$인 다항식 $y_i$를 각각 고른다. 상은 유한차원인 연산자 공간의 부분공간이므로 좌표함수 $a_i$는 연속이다. 따라서 $|a_i(A)|\le C_i\|A\|$인 $C_i\ge0$가 존재한다. $p=\sum_i a_i(A)y_i$로 정하면 $\phi(p)=A$이다.

$M=1+\sum_iC_i(\ell_1(y_i)+\ell(y_i))$로 놓자. 계수마다 삼각부등식을 적용하면 $\ell_1(p)$와 $\ell(p)$는 각각 $M\|A\|$ 이하이다. 그러므로 $L=1+2M$은 계수 상한으로 쓸 수 있다. 이 상한은 $A$를 고르기 전에 정해진다.

끝으로 $X^2$을 곱하면 각 계수의 차수가 정확히 둘씩 증가한다. 따라서 $\ell(X^2p)=\ell(p)+2\ell_1(p)\le2(\ell_1(p)+\ell(p))\le2L$이다.

한 층에서 정한 $L(t)$는 다음 층의 섭동 크기를 결정한다. 또한 나중에 높은 층에서 선택한 연산자를 다항식으로 나타낼 때 해당 층의 계수 상한을 적용하면, 그 다항식을 극한 연산자에 평가하는 데 드는 오차도 제어할 수 있다.

[IspMinimal.norm_aeval_intertwine](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [IspMinimal.Tower.isLimit_of_inter](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [IspMinimal.l1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L54-L54) · [IspMinimal.ell](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L57-L57) · [IspMinimal.norm_pow_intertwine](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L212-L234) · [IspMinimal.norm_aeval_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L204-L208) · [IspMinimal.norm_aeval_sub_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L252-L254) · [IspMinimal.ell_X2_mul_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [IspMinimal.CoeffBound](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62) · [IspMinimal.exists_coeffBound'](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L285-L330) · [IspMinimal.exists_coeffBound](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L333-L339) · [IspMinimal.Lconst_spec](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345)

> 검토 필요 · 동기 복원 partial

## split · 이차식 하나로 양 끝을 따로 선택하기

이전 층에서 선택한 서로 다른 두 연산자를 새 층의 양 끝 좌표에 각각 적용하고 싶다. 복제 연산자의 다항식은 모든 좌표에서 같은 작용을 하므로 좌표를 선택하는 인자가 필요하다. 내부 좌표에 남는 작용까지 작아야 오차를 여러 층에 걸쳐 합칠 수 있다.

양 끝의 부호와 내부의 영을 구별하는 이차식을 구한다. 이를 이상적인 대각 연산자에 적용한 결과와 실제 연산자에 적용한 결과를 비교한다. 두 부호의 근사식을 더한 뒤 단위공 안에 들어오도록 크기를 조정한다.

$\sigma_0=-1$, $\sigma_d=1$, $\sigma_j=0$인 $0<j<d$로 정하고 $Z=\operatorname{diag}(\sigma_jt)$라 하자. $B_+$와 $B_-$는 각각 마지막과 첫 좌표에만 $t^2$을 적용하는 연산자이다. $\mathcal D(A_+,A_-)$는 그 두 좌표에 각각 $A_+,A_-$를 적용하고 나머지를 영으로 보내는 연산자이다. $W_\pm=(Y^2\pm SY)/2$로 놓는다.

유한 실험 · 길이 $3$인 이동 블록을 세 좌표에 복제한 모형에서 내부 대각과 좌표 사이 이동이 모두 영이라고 하자. 양 끝의 값만 맞추는 선형식 $(1\pm\sigma)/2$는 가운데에서 $1/2$을 남긴다. 가운데의 첫 기저벡터에 적용하면 오차의 제곱노름이 $1/4$이다. $\sigma^2$만 쓰면 양 끝이 모두 선택되고 $\pm\sigma$만 쓰면 반대편에도 작용이 남는다. $(\sigma^2\pm\sigma)/2$는 세 위치를 정확히 구별한다. 섭동을 넣은 유한 검사에서도 이 이차식은 지정된 입력들이 생성하는 부분공간에서 오차 한계를 지킨다. 여기서 $S=\Lambda$로 놓은 계산은 $W_\pm$가 $S$의 다항식이라는 사실까지 보이지 않으므로 그 소속은 별도로 증명한다.

**계산으로 비교하기 · 양 끝 슬롯 중 하나만 선택하면서 내부 슬롯의 영향을 억제하는 이차식은 무엇인가?**

- 부호를 붙인 혼합항 · 0 / 50 · 첫 슬롯의 대각 작용이 지정된 부호에 맞아야 한다 위반 · sg=1일 때 -1 ≠ 0
- 대각 부호를 제곱하는 방식 · 0 / 50 · 첫 슬롯의 대각 작용이 지정된 부호에 맞아야 한다 위반 · sg=1일 때 1 ≠ 0
- 양 끝에서 선형 보간 · 0 / 50 · 내부 대각과 이동이 모두 사라지면 가운데 슬롯을 소거해야 한다 위반 · 1/2 ≠ 0
- 제곱항과 부호를 붙인 혼합항의 평균 · 50 / 50 · 이 범위에서 반례 미발견

원문의 분할 추정에서 이전 연산자 T를 길이 3인 정규직교기저의 한 칸 이동으로 두고 세 슬롯에 복제한 연산자를 L로 둔다. Y의 대각 블록은 차례로 −T, mid·T, T이며 다음 슬롯으로의 이동 계수는 eta이다. mid는 eta·frac으로 정한다. S를 L로 놓으면 한 부호의 근사 오차를 추정하는 보조정리의 노름 가정들이 성립한다. 후보는 ca·L²+cb·LY+cc·Y²이고 sg가 1이면 마지막 슬롯, −1이면 첫 슬롯에서만 T²을 남겨야 한다. 각 슬롯에 T의 첫 기저벡터를 놓아 얻은 세 오차 벡터는 서로 직교하므로 그 제곱노름의 최댓값은 이 세 입력이 생성하는 부분공간에서의 노름 제곱이다. S의 거듭제곱과 Y의 관계를 요구하는 다항식 소속 증명은 이 모형에서 제외한다. 같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$K$는 유한차원 복소 내적공간이고 $d\ge1$, $\Lambda=\Delta_d(t)$, $\|t\|,\|S\|\le1$이다. $0\le\tau\le1$, $\|S-\Lambda\|\le\tau$, $u_0=-1$, $u_d=1$이고 내부 승수와 $\eta$의 절댓값은 $\tau$ 이하이다. $Y=\operatorname{diag}(u_jt)+\eta F$이며 $q\ge1$, $\varepsilon\ne0$, $S^q=\varepsilon Y$이다. $L$은 $t$의 계수 상한이고 $A_+,A_-\in\mathcal I_1(t)$이다.

어떤 $G\in\mathcal I_1(S)$가 존재하여 $\|G-\mathcal D(A_+,A_-)\|\le24L\tau$이다.

$\sigma$가 $-1,0,1$ 중 하나일 때 $(\sigma^2+\sigma)/2$는 $1$에서만 값이 $1$이고 $(\sigma^2-\sigma)/2$는 $-1$에서만 값이 $1$이다. 좌표마다 이 항등식을 적용하면 $B_\pm=(Z^2\pm\Lambda Z)/2$이다. 한편 $Y=\varepsilon^{-1}S^q$이므로

$$W_\pm=\tfrac12(\varepsilon^{-2}S^{2q}\pm\varepsilon^{-1}S^{q+1})\in\mathcal A_2(S).$$

두 지수가 모두 $2$ 이상이라는 사실이 여기서 필요하다.

좌표별 연산자의 노름은 각 대각 블록 노름의 공통 상한 이하이고 $\|F\|\le1$이다. 따라서 $\|Z\|\le1$, $\|Y\|\le2$이다. $Y-Z$에서 양 끝의 대각 차이는 영이고 내부 대각 차이와 이동항의 노름은 각각 $\tau$ 이하이므로 $\|Y-Z\|\le2\tau$이다. 곱의 차이를 전개하면

$$\begin{aligned}\|Y^2-Z^2\|&\le(\|Y\|+\|Z\|)\|Y-Z\|\le6\tau,\\\|SY-\Lambda Z\|&\le\|S\|\|Y-Z\|+\|S-\Lambda\|\|Z\|\le3\tau.\end{aligned}$$

따라서 $\|W_\pm-B_\pm\|\le9\tau/2$이다. $A_\pm=(X^2p_\pm)(t)$이고 $\ell_1(p_\pm)+\ell(p_\pm)\le L$인 표현을 고른다. $G_\pm=p_\pm(S)W_\pm$로 놓으면 $G_\pm\in\mathcal A_2(S)$이고 목표의 해당 좌표만 남긴 연산자는 $C_\pm=p_\pm(\Lambda)B_\pm$이다. 앞의 다항식 추정에 의해

$$\|G_\pm-C_\pm\|\le L\frac{9\tau}{2}+L\tau\|B_\pm\|\le(9/2+1)L\tau.$$

$G_0=G_++G_-$, $C=C_++C_-$라 하자. $\|G_0-C\|\le11L\tau\le\beta$로 두되 $\beta=12L\tau$를 쓴다. $\|C\|\le1$이므로 $\|G_0\|\le1+\beta$이다. 이제 $G=G_0/(1+\beta)$는 단위공에 속하고

$$\|G-C\|=\frac{\|(G_0-C)-\beta C\|}{1+\beta}\le\frac{2\beta}{1+\beta}\le24L\tau.$$

이로써 두 부호를 동시에 처리한 뒤에도 필요한 노름 제한이 보존된다.

이전 층의 두 연산자를 새 층의 한 연산자로 근사하는 오차가 $24L(t)\tau$로 정해졌다. 이 상한을 각 층의 오차로 기록하면 뒤에서 부호열마다 선택한 여러 연산자를 한 다항식으로 합칠 수 있다.

[IspMinimal.split](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L310-L378) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.sigma_rel_plus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L142-L148) · [IspMinimal.sigma_rel_minus](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L151-L157) · [IspMinimal.Zop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L106-L106) · [IspMinimal.Wop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L113-L114) · [IspMinimal.Wop_mem](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L230-L240) · [IspMinimal.x2E_eq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L244-L248) · [IspMinimal.norm_y_sub_Z_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L203-L227) · [IspMinimal.norm_W_sub_aux](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L54-L83) · [IspMinimal.norm_W_sub_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L251-L268) · [IspMinimal.split_one_sign](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L273-L304) · [IspMinimal.norm_sepOp_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L305-L312) · [IspMinimal.CoeffBound](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62)

> 검토 필요 · 동기 복원 partial

## budget · 지나온 모든 층의 하한을 지키는 방법

각 층의 도달성 하한은 양수이지만 층이 높아질수록 어떻게 변할지 알 수 없다. 나중에 어느 층을 기준으로 삼을지도 아직 정해지지 않았다. 따라서 앞으로 생길 모든 오차의 합이 이미 얻은 어느 하한에 대해서도 충분히 작아야 한다.

이전 섭동 크기의 절반과 지금까지 얻은 하한의 최솟값에서 정한 허용량을 함께 사용한다. 이 순서로 다음 섭동을 먼저 결정한 뒤 새 블록과 그 층의 하한을 얻으면, 미래의 미지수를 참조하지 않고 층을 계속 구성할 수 있다.

$K_n$의 블록을 $T_n$, 그 길이를 $q_n$, 섭동 크기를 $\tau_n$, 도달성 하한을 $\mu_n$이라 쓴다. $L_n=L(T_n)$, $m_n=\min_{0\le i\le n}\mu_i$로 놓는다. $V_n\colon K_n\to K_{n+1}$은 등거리 매장이고 $V_{n,-},V_{n,+}$는 두 끝에서 원래 벡터를 복원하는 사상이다. $\gamma_0=0$, $\gamma_{n+1}=24L_n\tau_{n+1}$로 정한다.

유한 실험 · $\mu_2$가 그때까지의 최소 하한인 수치 모형에서 $\gamma_3/\mu_2=1/128$, $L_3/L_2=64$, $\mu_3/\mu_2=32$라고 하자. 이전 섭동의 절반과 가장 최근의 하한만 고려하면 $\gamma_4/\mu_2=\min(64/256,32/64)=1/4$까지 허용된다. 평균에서 얻은 몫에서 오차를 빼면 $1/2-1/128-1/4=31/128<1/4$이다. 누적 최솟값을 사용하면 새 오차는 $\mu_2/64$ 이하로 제한된다. 반면 최솟값만 사용하면 섭동의 반감이 보장되지 않는다. 이 모형은 수치 부등식의 관계를 보여 주며 각 수치가 실제 블록열에서 실현된다고 가정하지 않는다.

**계산으로 비교하기 · 위층의 섭동 크기를 정할 때 어느 단계의 도달성 하한을 기억해야 마지막 극한 논증에 필요한 양의 여유가 남는가?**

- 이전 섭동 크기를 절반으로 축소 · 45 / 100 · 새 오차가 가장 최근의 도달성 하한에 배정된 몫을 넘지 않아야 한다 위반 · old=1/1024, ratio=4, recent=1/16일 때 1/512 \> 1/1024
- 과거 하한의 최솟값만으로 결정 · 64 / 100 · 섭동 크기가 이전 단계의 절반 이하여야 한다 위반 · old=1/1024, ratio=1/4, recent=1/16일 때 1/256 \> 1/2048
- 이전 섭동과 가장 최근의 하한을 함께 사용 · 82 / 100 · 새 오차가 고정된 이전 하한에 배정된 몫도 넘지 않아야 한다 위반 · old=1/1024, ratio=64, recent=4일 때 1/32 \> 1/64
- 이전 섭동과 누적된 하한의 최솟값을 함께 사용 · 100 / 100 · 이 범위에서 반례 미발견

원문의 단계 구성은 지금까지의 양의 도달성 하한 중 최솟값과 이전 섭동 크기를 함께 사용한다. 마지막 추정에서 기준 단계를 1로 고정하고 그다음 단계의 하한 μ₂를 단위로 삼아 단계 3에서 4로 넘어가는 계산을 재구성한다. μ₂가 단계 2까지의 최솟값이라고 가정한다. old는 이미 발생한 분할 오차 상한 γ₃을 μ₂로 나눈 값이고 ratio는 단계 4의 섭동을 곱할 계수 상수 L₃과 이전 상수 L₂의 비이다. recent는 μ₃을 μ₂로 나눈 값이다. 후보의 step은 24L₂τ₄를 μ₂로 나눈 값이고 nextErr는 γ₄를 μ₂로 나눈 값이다. 원문에서 부호열 평균의 하한은 μ₂의 절반이며 분할 오차와 다항식의 극한 이행 오차를 뺀 뒤 μ₂의 4분의 1을 확보한다. 이 계산은 허용되는 수치 부등식만을 검사한다. 각 입력이 실제 연산자열에서 실현된다는 가정이나 정사영 오차의 수렴 증명은 포함하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

출발점은 $K_0=\mathbb C$, $T_0=0$, $q_0=\tau_0=\mu_0=m_0=1$이다. 각 단계에서 $K_n$은 유한차원 복소 내적공간이고 $T_n$은 길이 $q_n\ge1$인 블록이다. $\tau_n,\mu_n,m_n>0$이고 $\|T_n\|+\tau_n\le1$이라는 조건을 유지한다.

모든 층을 구성하여 $\tau_n\le2^{-n}$, $\gamma_{n+1}\le1/8$ 및 모든 $n,k\in\mathbb N$에 대한 다음 부등식을 얻는다. $$\sum_{j=0}^{k-1}\gamma_{n+1+j}\le\mu_n\left(\frac14-2^{-k-2}\right).$$

기초층에서는 $1\in\mathbb C$가 영연산자의 순환벡터이고 소멸 조건은 $X\mid f$이다. $n$층까지 구성했다면

$$\tau_{n+1}=\min\left(\frac{\tau_n}{2},\frac{2^{-n-3}m_n}{24L_n}\right)$$

으로 정한다. 두 수가 모두 양수이고 $\|T_n\|+\tau_{n+1}\le1$이므로 앞의 블록 확장을 적용할 수 있다. 그 결과 $d\ge2$인 $K_{n+1}=K_n^{\oplus(d+1)}$와 $T_{n+1}$, $\mu_{n+1}>0$를 얻는다. $m_{n+1}=\min(m_n,\mu_{n+1})$로 정한다. $\|T_{n+1}-\Delta_d(T_n)\|\le\tau_{n+1}$이므로

$$\|T_{n+1}\|+\tau_{n+1}\le\|T_n\|+2\tau_{n+1}\le1.$$

또한 $q_{n+1}=q_n(d+1)>q_n$이므로 차원은 엄격히 증가한다.

$V_nv=(\iota_0v+\iota_dv)/\sqrt2$로 놓으면 두 좌표가 서로 직교하여 $\|V_nv\|=\|v\|$이다. $V_{n,-}z=\sqrt2z_0$, $V_{n,+}z=\sqrt2z_d$는 모두 $V_n$의 왼쪽 역이고

$$\frac{\|V_{n,-}z\|^2+\|V_{n,+}z\|^2}{2}=\|z_0\|^2+\|z_d\|^2\le\|z\|^2.$$

복제 연산자는 $V_n$과 정확히 호환되므로 $\|T_{n+1}V_nv-V_nT_nv\|\le\tau_{n+1}\|v\|$이다. 다항식 평가에 대해서도 $\|p(T_{n+1})\|\le\|p(T_n)\|+\ell(p)\tau_{n+1}$을 얻는다.

반감 조건을 반복하면 $\tau_n\le2^{-n}$이다. 한편 $i\le n$이면 $m_n\le\mu_i$이므로 $\gamma_{n+1}\le2^{-n-3}\mu_i$이다. $i=0$을 대입하면 $\gamma_{n+1}\le1/8$이다. 이제 $n$을 고정하고 $j\ge0$에 대해 $\gamma_{n+1+j}\le2^{-n-j-3}\mu_n\le2^{-j-3}\mu_n$을 더한다. 등비급수의 부분합이 $1/4-2^{-k-2}$이므로 주장을 얻는다.

이 구성은 각 층의 도달성, 두 끝의 분할 근사, 등거리 매장과 그 복원 부등식을 동시에 제공한다. 특히 기준층 $n$을 나중에 선택해도 그 이후의 분할 오차와 마지막 다항식 평가 오차를 합쳐 $\mu_n/4$ 이하로 제한할 수 있다.

[IspMinimal.Tower.sum_gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.baseLevel](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [IspMinimal.lemma2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [IspMinimal.Link](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L77-L95) · [IspMinimal.levelSeq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L165-L167) · [IspMinimal.linkSeq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L170-L171) · [IspMinimal.μmin_le_μ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L173-L184) · [IspMinimal.tower](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [IspMinimal.Tower](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L60-L109) · [IspMinimal.norm_Vmap](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L268-L276) · [IspMinimal.Vminus_Vmap](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L279-L280) · [IspMinimal.Vplus_Vmap](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L283-L284) · [IspMinimal.pyth_V](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [IspMinimal.inner_sepOp_V](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L329-L338) · [IspMinimal.Tower.gam_succ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L124-L124) · [IspMinimal.Tower.gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [IspMinimal.Tower.τ_le_pow](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L138-L141)

> 검토 필요 · 동기 복원 partial

## limit · 유한차원 연산자들을 한 공간에 모으기

지금까지의 $T_n$들은 서로 다른 공간에서 작용한다. 매장으로 공간을 연결해도 $T_{n+1}V_n=V_nT_n$은 근사적으로만 성립한다. 따라서 같은 벡터를 어느 층에서 계산하더라도 일관된 극한을 얻는다는 사실을 증명해야 한다.

각 유한차원 공간을 하나의 힐베르트 공간 안에 서로 호환되게 매장한다. 각 층의 연산자를 그 상의 직교여공간에서 영으로 연장하고, 먼저 매장된 벡터에 대한 누적 오차를 구한 뒤 조밀성과 수축성을 이용해 모든 벡터에서 수렴을 증명한다.

$J_n\colon K_n\to H$를 등거리 매장이라 하고 $J_n^*$를 그 수반이라 하자. $J_n^*J_n=I$이며 $\|J_n^*x\|\le\|x\|$이다. $A_n=J_nT_nJ_n^*$는 $H$ 위의 수축 연산자이다. 연속된 매장의 합성을 $U_{n,0}=I$, $U_{n,k+1}=V_{n+k}U_{n,k}$로 쓴다.

앞에서 구성한 층열과 완비 복소 내적공간 $H$가 주어져 있다. 등거리 매장들은 $J_{n+1}V_n=J_n$을 만족한다. 또 모든 $x\in H$와 $\delta>0$에 대해 충분히 큰 모든 $n$에서 $\|x-J_nv\|\le\delta$인 $v\in K_n$이 존재한다고 가정한다. $H=\ell^2$에서는 이 조건을 만족하는 매장을 직접 구성한다.

$A_mx$는 모든 $x\in H$에 대해 수렴한다. 그 극한으로 정한 연속 복소선형 연산자 $T$는 $\|T\|\le1$이며 모든 $n$과 $v\in K_n$에 대해 $\|TJ_nv-J_nT_nv\|\le2\tau_{n+1}\|v\|$이다.

먼저 $H=\ell^2$에서 매장을 만든다. $K_0$의 정규직교기저를 택하고, $K_n$의 기저를 $V_n$으로 옮겨 $K_{n+1}$의 정규직교기저로 연장한다. 옮겨진 벡터들의 순서를 앞쪽에 그대로 둔다. 각 층의 기저를 $\ell^2$의 앞쪽 표준기저에 대응시키는 선형사상 $J_n$은 등거리이고, 기저에서의 일치에 의해 $J_{n+1}V_n=J_n$이다. 차원이 엄격히 증가하므로 $\dim K_n\ge n$이다. 임의의 $x\in\ell^2$를 충분히 긴 유한 좌표합으로 근사하면 그 합은 이후 모든 층의 상에 들어간다.

일반적인 $H$에서 $m\ge n$이라 하고 $w=U_{n,m-n}v$로 놓는다. 매장 호환성으로 $J_mw=J_nv$이고 $\|w\|=\|v\|$이다. 한 층을 더 올릴 때 연산 결과의 차이는 $\tau_{m+1}\|v\|$ 이하이다. 반감 조건은 $\tau_{m+1}\le2\tau_{m+1}-2\tau_{m+2}$를 주므로 이를 차례로 더하면

$$\|A_mJ_nv-J_nT_nv\|\le(2\tau_{n+1}-2\tau_{m+1})\|v\|.$$

이제 $x\in H$와 $\epsilon>0$을 고정한다. $\tau_{n+1}\to0$이므로 $n$을 충분히 크게 잡아 $\|x-J_nv\|\le\epsilon/3$과 $2\tau_{n+1}(\|x\|+\epsilon/3)<\epsilon/3$을 동시에 만족시킨다. $\|v\|\le\|x\|+\epsilon/3$이고 $A_nJ_nv=J_nT_nv$이다. 따라서 $m\ge n$이면

$$\|A_mx-A_nx\|\le2\|x-J_nv\|+2\tau_{n+1}\|v\|<\epsilon.$$

이로써 각 $x$에서 코시 조건을 얻는다. 완비성으로 $Tx=\lim_mA_mx$를 정의할 수 있다. 덧셈과 스칼라배를 극한에 통과시키면 복소선형성이 따르고 $\|A_mx\|\le\|x\|$을 극한으로 보내면 $\|T\|\le1$이다. 매장된 벡터에 대한 누적 오차 부등식에서도 $m$을 무한대로 보내면 원하는 상한을 얻는다.

이렇게 얻은 수렴은 각 벡터에서의 노름 수렴이다. 다음 단계에서는 $T$와 $T_n$ 사이의 교환 오차를 다항식으로 확장하고, 별도의 논증으로 $p(T)$의 공간 전체 연산자 노름을 제한한다.

[IspMinimal.Tower.exists_limit_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325) · [IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [IspMinimal.ℓ2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L47-L47) · [IspMinimal.IsEmbed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60) · [IspMinimal.embed_extend](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L64-L86) · [IspMinimal.embed_iso](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L111-L122) · [IspMinimal.exists_embed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [IspMinimal.adj_J](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L178-L182) · [IspMinimal.norm_adj_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L187-L191) · [IspMinimal.Tower.exists_compress](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L256-L266) · [IspMinimal.Tower.exists_up'](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L234-L252) · [IspMinimal.Tower.τ_tendsto](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L223-L229)

> 검토 필요 · 동기 복원 partial

## global · 한 층의 추정을 공간 전체로 넓히기

한 층의 상에서 $p(T)$가 $p(T_n)$에 가깝다는 사실만으로는 그 상 밖의 벡터에 대한 작용을 제한할 수 없다. 마지막 논증에서는 층마다 다른 다항식을 선택하고 정사영에서 남은 벡터에도 그 다항식을 적용한다. 따라서 공간 전체에 유효한 상한이 필요하다.

먼저 다항식 교환 추정으로 각 층의 상에서 오차를 계산한다. 이어서 높은 층으로 갈 때 평가 노름이 증가할 수 있는 양을 누적한다. 두 추정에서 같은 크기로 나타나는 마지막 층의 항을 상쇄하면 모든 높은 층에 공통인 상한이 생긴다.

고정한 $n$과 $p$에 대해 $C_n(p)=\|p(T_n)\|+2\ell(p)\tau_{n+1}$로 놓는다. 목표는 모든 $m\ge n$에서 $\|p(T)J_mv\|\le C_n(p)\|J_mv\|$를 얻고 이 부등식을 $H$ 전체로 확장하는 것이다.

복소 내적공간 $H$에 앞의 층열이 호환되게 등거리 매장되어 있고 충분히 높은 모든 층에서 임의의 벡터를 원하는 오차 이내로 근사할 수 있다. $T$는 $H$ 위의 연속 복소선형 수축 연산자이며 모든 $n,v$에 대해 $\|TJ_nv-J_nT_nv\|\le2\tau_{n+1}\|v\|$이다. 각 층의 수축성, 반감 조건과 한 단계 다항식 평가 노름 추정도 성립한다.

모든 $n$, $p\in\mathbb C[X]$, $v\in K_n$에 대해 $$\|p(T)J_nv-J_np(T_n)v\|\le2\ell(p)\tau_{n+1}\|v\|$$ 이고 $$\|p(T)\|\le\|p(T_n)\|+2\ell(p)\tau_{n+1}$$ 이다.

가정에서 연산자 노름을 취하면 $\|TJ_n-J_nT_n\|\le2\tau_{n+1}$이다. $T,T_n$이 모두 수축이므로 다항식 교환 추정에 $W=J_n$을 대입하여

$$\|p(T)J_n-J_np(T_n)\|\le\ell(p)\|TJ_n-J_nT_n\|\le2\ell(p)\tau_{n+1}$$

을 얻는다. 이를 $v$에 적용하면 첫 부등식이다.

둘째 부등식을 위해 $m\ge n$으로 두자. 한 단계의 평가 노름 차이는 $\ell(p)\tau_{j+1}$ 이하이다. $\ell(p)\ge0$이고 $2\tau_{j+2}\le\tau_{j+1}$이므로 이 차이를 $2\ell(p)(\tau_{j+1}-\tau_{j+2})$로 제한할 수 있다. $j=n$부터 $m-1$까지 더하면

$$\|p(T_m)\|\le\|p(T_n)\|+2\ell(p)(\tau_{n+1}-\tau_{m+1}).$$

첫 부등식을 이번에는 $m$층에서 적용한다. 등거리성을 사용하면

$$\begin{aligned}\|p(T)J_mv\|&\le\bigl(\|p(T_m)\|+2\ell(p)\tau_{m+1}\bigr)\|v\|\\&\le C_n(p)\|J_mv\|.\end{aligned}$$

앞의 누적식에 남겨 둔 음의 항이 정확히 마지막 교환 오차를 흡수한다.

고정한 $n,p$에 대해 $\{x\in H\mid\|p(T)x\|\le C_n(p)\|x\|\}$는 연속성에 의해 닫힌 집합이다. 이 집합은 모든 $m\ge n$에 대한 $J_mK_m$을 포함하며 그 합집합은 조밀하다. 따라서 집합은 $H$ 전체이고, 연산자 노름의 정의에 의해 둘째 부등식이 성립한다.

이후 어떤 높은 층 $N$에서 $f(T_N)\in\mathcal I_1(T_N)$이고 $\ell(f)\le2L_N$인 표현을 선택하면 $\|f(T)\|\le1+4L_N\tau_{N+1}$이다. 다항식이 $N$에 따라 달라져도 이 상한을 각 층의 오차와 비교할 수 있다.

[IspMinimal.Tower.isLimit_of_inter](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [IspMinimal.Tower.IsLimit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [IspMinimal.norm_aeval_intertwine](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [IspMinimal.norm_aeval_sub_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L252-L254) · [IspMinimal.aeval_lift](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L157-L164) · [IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [IspMinimal.Tower.aeval_chain](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L327-L336) · [IspMinimal.Tower.norm_T_le_one](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L135-L136) · [IspMinimal.IsEmbed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60)

## merge · 부호열마다 고른 연산자를 하나로 합치기

위층의 벡터를 아래층으로 복원할 때마다 양 끝 중 하나를 선택할 수 있다. 여러 층을 내려오면 각 선택 경로에서 서로 다른 연산자가 필요할 수 있다. 이들을 하나로 합칠 때 두 경로의 오차를 매번 더하면 층수가 늘어날수록 오차가 급격히 커진다.

두 복원 사상의 제곱평균 부등식에 맞추어 두 연산자를 수반과 함께 평균한다. 이 결합이 두 연산자 노름의 공통 상한을 보존함을 증명한다. 그러면 아래층에서 생긴 두 오차를 같은 상한으로 처리하고 새 층에서 생긴 오차만 더하면 된다.

길이 $k$인 부호열 $s\in\{+,-\}^k$에 대해 $V_s^{(b)}\colon K_{b+k}\to K_b$를 위층부터 부호에 따라 복원한 합성으로 정한다. 빈 부호열에서는 항등사상이고 $V_{(c,s)}^{(b)}=V_s^{(b)}V_{b+k,c}$이다. 두 연산자의 결합을 $\mathcal D_n(B_+,B_-)=\tfrac12\sum_{c\in\{+,-\}}V_{n,c}^*B_cV_{n,c}$로 쓰고 $\rho(b,k)=\sum_{j=0}^{k-1}\gamma_{b+1+j}$로 놓는다.

앞의 층열에서 $b,k\in\mathbb N$을 임의로 정한다. 모든 길이 $k$의 부호열 $s$에 대해 $A_s\in\mathcal I_1(T_b)$가 주어져 있다. 각 층의 복원 사상은 제곱평균 부등식을 만족하고 두 끝에 대한 한 단계 분할 근사의 오차는 $\gamma_{n+1}$ 이하이다.

부호열별 연산자를 결합한 $C_{b,k}(A)$에 대해 $$\langle w,C_{b,k}(A)v\rangle=2^{-k}\sum_s\langle V_s^{(b)}w,A_sV_s^{(b)}v\rangle$$ 이다. 또한 어떤 $A'\in\mathcal I_1(T_{b+k})$가 존재하여 $\|A'-C_{b,k}(A)\|\le\rho(b,k)$이다.

수반의 정의에 의해 $\mathcal D_n$의 내적은 두 복원된 내적의 평균이다. 실제 좌표 모형에서는 복원할 때 생긴 $\sqrt2$가 내적의 양쪽에서 곱해져 분모 $2$를 소거하므로, 이 연산자는 앞서 사용한 양 끝의 대각 연산자와 같다. $C_{b,0}(A)=A_{\varnothing}$로 놓고, 길이 $k+1$에서는 첫 부호가 각각 $+,-$인 두 가족을 길이 $k$의 규칙으로 결합한 다음 $\mathcal D_{b+k}$를 적용한다. 매번 두 합을 더하고 $2$로 나누므로 귀납적으로 표시한 평균식이 성립한다.

$\|B_+\|,\|B_-\|\le M$이라 하자. 두 항에 코시·슈바르츠 부등식을 적용하면

$$\begin{aligned}|\langle w,\mathcal D_n(B_+,B_-)v\rangle|&\le\frac M2\sum_c\|V_{n,c}w\|\,\|V_{n,c}v\|\\&\le\frac M2\left(\sum_c\|V_{n,c}w\|^2\right)^{1/2}\left(\sum_c\|V_{n,c}v\|^2\right)^{1/2}\\&\le M\|w\|\|v\|.\end{aligned}$$

마지막 줄에 복원 부등식을 두 번 썼다. $w=\mathcal D_n(B_+,B_-)v$를 대입하고 영이 아닌 경우 그 노름으로 나누면 결합 연산자의 노름이 $M$ 이하임을 얻는다. 같은 논법은 모든 내적에 주어진 오차 상한을 연산자 노름 상한으로 바꾸는 데에도 적용된다.

이제 $k$에 대해 귀납한다. $k=0$이면 오차는 영이다. 길이 $k+1$의 두 가족을 귀납가정으로 각각 $A'_+,A'_-$로 근사한 뒤 한 단계 분할을 적용하여 $G\in\mathcal I_1(T_{b+k+1})$를 얻는다. 두 가족의 기존 오차는 각각 $\rho(b,k)$ 이하이다. 결합의 선형성과 방금 증명한 노름 상한에 의해 결합 뒤에도 그 오차는 $\rho(b,k)$ 이하이다. 따라서 전체 오차는 $\rho(b,k)+\gamma_{b+k+1}=\rho(b,k+1)$ 이하이다.

각 복원 경로의 내적을 크게 만드는 연산자를 독립적으로 고른 뒤, 그 산술평균을 높은 층의 단일 연산자로 근사할 수 있다. 오차에는 부호열의 수가 곱해지지 않으므로 앞에서 확보한 등비급수 상한을 그대로 적용할 수 있다.

[IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.W](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L187-L189) · [IspMinimal.Tower.Vs](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L198-L200) · [IspMinimal.Tower.sep](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L257-L259) · [IspMinimal.Tower.inner_sep](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L261-L266) · [IspMinimal.Tower.sep_sub](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L268-L272) · [IspMinimal.Tower.inner_sep_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L299-L323) · [IspMinimal.Tower.norm_sep_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L326-L328) · [IspMinimal.Tower.split_op](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L332-L338) · [IspMinimal.Tower.Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L343-L346) · [IspMinimal.Tower.inner_Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [IspMinimal.Tower.rho](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L365-L365) · [IspMinimal.Tower.rho_succ](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370)

## average · 일부 부호열을 포기해도 절반이 남는 까닭

복원 사상 하나의 노름은 $\sqrt2$까지 커질 수 있으므로 위층에서 작은 편차도 특정 경로를 거치면 커질 수 있다. 모든 경로에 도달성 정리를 적용하려고 하면 층수에 무관한 정밀도를 얻기 어렵다. 다만 복원된 편차들의 제곱평균에는 균일한 상한이 남아 있다.

두 편차가 모두 충분히 작은 경로에서만 도달성 하한을 사용한다. 나머지 경로에는 영연산자를 선택한다. 잃을 수 있는 기여를 두 편차의 제곱합으로 제한하면 복원 부등식과 직접 결합할 수 있다.

$a=V_ba_0$, $c=V_bb_0$라 하고 이 단위에서는 $V_s=V_s^{(b+1)}$로 줄여 쓴다. $x_s=\|V_sv-a\|$, $y_s=\|V_sw-c\|$를 각 경로의 편차라 하자. $x_s<1/4$이고 $y_s<1/4$인 경로에서 도달성 정리를 적용한다.

유한 실험 · 길이 $4$의 부호열 모형에서 편차가 $(0,1/4)$인 경로는 영연산자를 선택하는 경계에 있다. 손실을 $16x_sy_s$로 두면 그 값이 영이어서 이 경로에도 양의 기여를 요구하게 된다. 선형 손실 $4(x_s+y_s)$는 한 경로의 편차가 $(0,0)$이고 나머지가 $(1/8,1/8)$인 경우 평균 기여의 하한을 $1/16$까지 낮춘다. 문턱을 $3/8$로 올리면 $2(3/8)^2=9/32>(7/8-1/2)^2$이므로 끝 좌표의 노름을 보장하기 어렵다. 제곱합 손실은 유한 모형의 검사를 통과하며, 모든 길이에 대한 결론은 복원 사상의 부등식으로 증명한다.

**계산으로 비교하기 · 두 벡터의 편차가 부호열마다 다를 때 어떤 손실 추정으로 도달성 하한의 절반을 평균에 남길 수 있는가?**

- 두 편차의 합에 비례하는 손실 · 15 / 81 · 모든 부호열을 평균한 기여가 하한의 절반 이상이어야 한다 위반 · dx=0, dy=0일 때 1/16 \< 1/2
- 두 편차의 곱에 비례하는 손실 · 49 / 81 · 영연산자를 쓰는 곳에서는 양의 기여를 요구하지 않아야 한다 위반 · dx=0, dy=1/4일 때 0 \< 1
- 넓은 문턱에서 편차의 합을 제곱한 손실 · 0 / 81 · 끝 좌표를 복원할 때 노름 하한 1/2을 보장할 여유가 있어야 한다 위반 · 9/32 \> 9/64
- 두 편차의 제곱합에 비례하는 손실 · 81 / 81 · 이 범위에서 반례 미발견

원문의 부호열별 추정에서는 기준 벡터들의 노름이 7/8 이상 1 이하이고 위층에서의 두 근사 오차가 각각 1/8 이하이다. 길이 4인 부호열 16개를 택해 한 곳의 두 편차를 dx와 dy로 두고 나머지 15곳에는 각각 ux와 uy를 둔다. 이 분포에서는 각 편차의 제곱합이 16배의 1/64 이하이다. 각 후보는 두 편차가 모두 cut보다 작을 때 도달성 하한을 쓰고 그 밖에서는 영연산자를 택하는 방식에 대한 손실식을 제안한다. 손실은 양의 도달성 하한을 단위로 측정한다. bad는 입력 격자의 간격이 1/16인 점을 이용해 예외적인 한 곳이 문턱에 걸리거나 넘는 경우를 표시한다. 나머지 15곳의 편차는 모든 후보의 문턱보다 작다. 이 모형은 제곱합 정보에서 평균 하한을 얻는 계산을 재구성하며 실제 연산자의 선택이나 콤팩트성은 다루지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

$b,k\in\mathbb N$이고 $a_0,b_0\in K_b$의 노름은 각각 $7/8$ 이상 $1$ 이하이다. $v,w\in K_{b+1+k}$가 $\|v-U_{b+1,k}V_ba_0\|\le1/8$, $\|w-U_{b+1,k}V_bb_0\|\le1/8$을 만족한다. 층열의 복원 부등식과 $b+1$층의 도달성 하한 $\mu_{b+1}>0$을 사용한다.

모든 길이 $k$의 부호열에 대해 $A_s\in\mathcal I_1(T_{b+1})$를 선택하여 $\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle\ge\mu_{b+1}/2$가 되게 할 수 있다.

각 복원 사상은 대응하는 매장의 왼쪽 역이므로 $V_sU_{b+1,k}=I$이다. 또한 임의의 $z\in K_{b+1+k}$에 대해

$$\sum_s\|V_sz\|^2\le2^k\|z\|^2.$$

실제로 길이가 하나 증가하면 첫 부호에 따라 합을 둘로 나눈 뒤 각각 귀납가정을 적용한다. 남는 두 제곱노름의 합이 원래 노름 제곱의 두 배 이하이므로 부등식이 이어진다. 이를 $v-U_{b+1,k}a$와 $w-U_{b+1,k}c$에 적용하면

$$\sum_s x_s^2\le\frac{2^k}{64},\qquad\sum_s y_s^2\le\frac{2^k}{64}.$$

두 편차가 모두 $1/4$ 미만이면 $\|V_sv\|,\|V_sw\|\le1+1/4<2$이다. 복원 부등식에서 개별 사상의 노름도 $\sqrt2$ 이하임을 알 수 있다. 따라서

$$\|V_{b,-}V_sv\|\ge\|a_0\|-\sqrt2x_s>\frac78-\frac{\sqrt2}{4}>\frac12.$$

마지막 부등식에는 $\sqrt2<3/2$을 썼다. $V_{b,+}V_sw$에 대해서도 같은 하한을 얻는다. 그러므로 이 경로에서는 실수부가 $\mu=\mu_{b+1}$ 이상인 $A_s\in\mathcal I_1(T_{b+1})$를 택할 수 있다.

나머지 경로에서는 $A_s=0$으로 둔다. 이때 적어도 하나의 편차가 $1/4$ 이상이어서 $16x_s^2+16y_s^2\ge1$이다. 두 경우를 합치면 모든 $s$에서

$$\operatorname{Re}\langle V_sw,A_sV_sv\rangle\ge\mu(1-16x_s^2-16y_s^2).$$

이를 평균하고 앞의 제곱합 상한을 대입하면 $\mu(1-16/64-16/64)=\mu/2$가 남는다. 이 계산에서 $k$에 의존하는 인자는 평균을 취할 때 모두 소거된다.

기준층의 벡터를 충분히 잘 근사한 두 위층 벡터에 대해서는 높이에 관계없이 같은 양의 평균 하한을 얻는다. 이제 부호열별 선택을 하나의 연산자로 합치고, 누적 오차를 빼면서 이 하한의 일부를 극한 공간까지 전달한다.

[IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.up](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L170-L172) · [IspMinimal.Tower.Vs_up](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [IspMinimal.Tower.sum_norm_sq_Vs_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [IspMinimal.Tower.norm_Vm_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [IspMinimal.Tower.norm_Vp_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251) · [IspMinimal.Tower.sqrt2_lt](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L403-L405) · [IspMinimal.Tower.inner_Cop](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [IspMinimal.zero_mem_I1](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L154-L155) · [IspMinimal.reach_of_qual](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129)

> 검토 필요 · 동기 복원 partial

## residual · 사라지는 정사영 오차에 양의 하한이 생기다

유한차원에서 양의 내적을 얻어도 그 연산자를 극한 공간으로 옮기면 여러 종류의 오차가 생긴다. 특히 위층마다 선택하는 다항식이 달라지므로 고정된 다항식에 대한 수렴만으로는 직교 조건과 모순을 만들 수 없다.

두 단위벡터를 잘 근사하는 기준층 $b$를 먼저 고정한다. 위층 $N=b+1+k$에서 평균과 분할을 적용하고 그 층에 맞는 다항식을 선택한다. 영이라고 가정한 내적을 다섯 항으로 분해하여 정사영 오차 이외의 손실을 고정된 하한의 일부로 흡수한다.

$P_n=J_nJ_n^*$는 $J_nK_n$ 위의 정사영이다. $r_n(x)=x-P_nx$로 놓는다. $N=b+1+k$, $v=J_N^*\xi$, $w=J_N^*\zeta$로 쓰고, 선택한 연산자 가족의 결합을 $C=C_{b+1,k}(A)$로 줄여 쓴다.

완비 복소 내적공간 $H$에 층열이 호환되게 조밀하게 매장되어 있고 $T$는 앞의 두 다항식 추정을 만족하는 극한 수축 연산자이다. $\|\xi\|=\|\zeta\|=1$이며 모든 $f\in\mathbb C[X]$에 대해 $\langle\zeta,f(T)\xi\rangle=0$이라고 가정한다. $b$는 $\|r_b(\xi)\|,\|r_b(\zeta)\|\le1/8$을 만족하고 $k\in\mathbb N$은 임의이다.

모든 $k$에 대해 $$\frac{\mu_{b+1}}4\le2\bigl(\|r_{b+1+k}(\xi)\|+\|r_{b+1+k}(\zeta)\|\bigr)$$ 이다.

$a_0=J_b^*\xi$, $b_0=J_b^*\zeta$로 놓는다. $\|J_b^*x\|=\|P_bx\|$이고 $J_b^*$가 수축이므로 두 노름은 각각 $1-1/8=7/8$ 이상 $1$ 이하이다. 매장의 호환성과 $J_N^*J_N=I$로부터

$$J_N^*P_bx=U_{b+1,k}V_bJ_b^*x$$

를 얻는다. 따라서 $v$와 $U_{b+1,k}V_ba_0$의 차이는 $J_N^*r_b(\xi)$이고 그 노름은 $1/8$ 이하이다. $w$에도 같은 계산이 적용된다. 또한 $\|v\|,\|w\|\le1$이다.

평균 정리와 결합 근사를 차례로 적용하면 $\operatorname{Re}\langle w,Cv\rangle\ge\mu_{b+1}/2$이고 $\|A'-C\|\le\rho(b+1,k)$인 $A'\in\mathcal I_1(T_N)$를 얻는다. 계수 상한에 의해 $A'=f(T_N)$, $f=X^2p$, $\ell(f)\le2L_N$인 표현을 택한다. 그러면

$$2\ell(f)\tau_{N+1}\le4L_N\tau_{N+1}\le\gamma_{N+1}\le\frac18.$$

공간 전체의 평가 노름 추정은 $\|f(T)\|\le1+1/8\le2$를 주고, 교환 추정은 $\|f(T)J_Nv-J_NA'v\|\le\gamma_{N+1}$을 준다.

이제 $P_N\xi=J_Nv$, $P_N\zeta=J_Nw$를 이용해 내적을 전개한다.

$$\begin{aligned}0={}&\langle r_N(\zeta),f(T)\xi\rangle\\&+\langle P_N\zeta,f(T)r_N(\xi)\rangle\\&+\langle P_N\zeta,f(T)J_Nv-J_NA'v\rangle\\&+\langle w,(A'-C)v\rangle\\&+\langle w,Cv\rangle.\end{aligned}$$

첫 두 항의 절댓값은 각각 $2\|r_N(\zeta)\|$, $2\|r_N(\xi)\|$ 이하이다. 셋째와 넷째 항은 각각 $\gamma_{N+1}$, $\rho(b+1,k)$ 이하이다. 이 두 상한의 합은 $\rho(b+1,k+1)$이므로 누적 오차 부등식에 의해 $\mu_{b+1}/4$ 이하이다.

마지막 항의 실수부는 $\mu_{b+1}/2$ 이상이다. 나머지 항들의 실수부가 각 절댓값의 음수 이상이라는 사실을 쓰면 $\mu_{b+1}/2\le2(\|r_N(\xi)\|+\|r_N(\zeta)\|)+\mu_{b+1}/4$를 얻는다. 양변에서 마지막 몫을 빼면 주장이 성립한다.

다항식 $f$와 위층 $N$은 $k$에 따라 달라진다. 그러나 왼쪽의 $\mu_{b+1}/4$는 이미 고정한 층에서 얻은 양수이다. 따라서 정사영 잔차가 영으로 수렴함을 보이면 모든 다항식 내적이 사라진다는 가정과 모순이 생긴다.

[IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [IspMinimal.proj](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L194-L194) · [IspMinimal.norm_adj_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L187-L191) · [IspMinimal.norm_proj_eq](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L210-L210) · [IspMinimal.Tower.adj_J_up](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L406-L408) · [IspMinimal.Tower.IsLimit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [IspMinimal.Tower.fibers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [IspMinimal.Lconst_spec](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [IspMinimal.ell_X2_mul_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [IspMinimal.Tower.gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [IspMinimal.Tower.sum_gam_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165)

> 검토 필요 · 동기 복원 partial

## conclusion · 하나의 연산자로 전칭명제를 부정하기

앞의 부등식은 두 정사영 잔차의 합이 일정한 양수 이상이어야 한다고 말한다. 이를 모순으로 바꾸려면 두 벡터에 공통인 기준층을 정하고 그보다 높은 층에서 잔차가 실제로 영에 가까워짐을 확인해야 한다. 또 구성된 공간이 원래 전칭명제의 모든 가정을 만족해야 한다.

정사영의 최근접점 성질과 매장의 조밀성을 결합하여 모든 벡터의 잔차가 영으로 수렴함을 증명한다. 비자명한 닫힌 불변부분공간이 준 두 단위벡터에 이 결과를 적용한 뒤, 구성된 연산자와 공간을 전칭명제에 대입한다.

$H=\ell^2(\mathbb N,\mathbb C)$는 $\sum_{i=0}^\infty|x_i|^2<\infty$인 복소수열의 힐베르트 공간이다. $e_i$를 $i$번째 좌표만 $1$인 표준기저벡터라 하자. $P_n=J_nJ_n^*$와 $r_n(x)=x-P_nx$는 앞에서 정한 정사영과 그 잔차이다.

기초층에서 출발하여 구성한 유한차원 블록열과 그 등거리 매장 $J_n\colon K_n\to\ell^2$를 사용한다. $T$는 이 매장에 대해 얻은 극한 수축 연산자이다. $M\subseteq\ell^2$는 닫힌 복소선형 부분공간이고 모든 $x\in M$에 대해 $Tx\in M$이라고 하자.

이 $T$에 대해 모든 닫힌 불변부분공간 $M$은 $\{0\}$ 또는 $\ell^2$이다. 따라서 모든 가분 무한차원 복소 힐베르트 공간의 모든 연속 복소선형 연산자가 비자명한 닫힌 불변부분공간을 갖는다는 명제는 거짓이다.

먼저 임의의 $x\in H$와 $u\in K_n$에 대해 수반의 정의와 등거리성으로

$$\langle J_nu,x-P_nx\rangle=\langle u,J_n^*x\rangle-\langle u,J_n^*x\rangle=0$$

을 얻는다. 따라서 $x-J_nu=r_n(x)+J_n(J_n^*x-u)$는 직교분해이다. 피타고라스 등식은

$$\|x-J_nu\|^2=\|r_n(x)\|^2+\|J_n^*x-u\|^2$$

을 주므로 $\|r_n(x)\|\le\|x-J_nu\|$이다. 임의의 $\epsilon>0$에 대해 충분히 높은 모든 층에서 오른쪽을 $\epsilon/2$ 이하로 만들 수 있으므로 $\|r_n(x)\|\to0$이다.

이제 $M\ne\{0\}$이고 $M\ne H$라고 가정한다. 처음의 직교 논증으로 단위벡터 $\xi\in M$, $\zeta\in M^\perp$를 얻으며 모든 복소다항식 $f$에 대해 $\langle\zeta,f(T)\xi\rangle=0$이다. 두 잔차가 모두 영으로 수렴하므로 $\|r_b(\xi)\|,\|r_b(\zeta)\|\le1/8$인 공통의 $b$를 고정할 수 있다. 직전 단계의 부등식을 적용하면 모든 $k$에 대해

$$0<\frac{\mu_{b+1}}4\le2\bigl(\|r_{b+1+k}(\xi)\|+\|r_{b+1+k}(\zeta)\|\bigr).$$

여기서 $b$를 그대로 두고 $k\to\infty$로 보내면 $\mu_{b+1}/4\le0$이 되어 모순이다. 따라서 이 한 연산자 $T$의 닫힌 불변부분공간은 두 자명한 공간뿐이다.

끝으로 $\ell^2$는 완비 복소 내적공간이다. 각 $x\in\ell^2$에 대해 $\sum_{i<N}x_ie_i\to x$이므로 가산 정규직교족의 복소선형 생성공간이 조밀하다. 이 생성공간은 가분이고 그 폐포도 가분이다. 또한 $\langle e_i,e_j\rangle$는 $i=j$이면 $1$, 그 밖에는 $0$이므로 표준기저는 무한 선형독립족이다. 따라서 $\ell^2$는 무한차원이다.

양 끝 승수의 구성에서 긴 멱영 블록을 얻고, 각 블록의 도달성과 분할 근사를 누적 오차 부등식으로 연결하였다. 그 층열을 $\ell^2$에 매장하여 얻은 극한 연산자는 부호열 평균과 정사영 잔차의 모순에 의해 모든 비자명한 닫힌 불변부분공간을 배제한다. 원래 전칭명제가 참이라면 바로 이 공간과 이 $T$에 대해 닫힌 불변부분공간 $M$이 존재하면서 $M\ne\{0\}$이고 $M\ne H$여야 한다. 앞에서 얻은 두 결론 중 $M=\{0\}$은 첫 조건과 충돌하고 $M=H$는 둘째 조건과 충돌한다. 이로써 전칭명제의 부정이 증명된다.

[Solution.not_ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29) · [Statement.ISP](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [Statement.L2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [IspMinimal.ℓ2](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L47-L47) · [IspMinimal.tower](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [IspMinimal.exists_embed](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [IspMinimal.norm_sub_proj_le](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L201-L208) · [IspMinimal.Tower.proj_tendsto](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [IspMinimal.Tower.no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [IspMinimal.exists_no_invariant_subspace](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [IspMinimal.ℓ2_separable](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L45-L57) · [IspMinimal.ℓ2_not_finiteDimensional](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L59-L66)

수학적 동기는 교육 목적으로 재구성했습니다. 원문의 선언 간 관계와 표본 계산을 검사했습니다. 자연어 해설은 형식 검증 대상에 포함되지 않습니다.

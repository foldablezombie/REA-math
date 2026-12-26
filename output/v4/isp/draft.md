# 유한차원 멱영 블록에서 닫힌 불변부분공간이 없는 연산자까지

가분 무한차원 복소 힐베르트 공간의 모든 유계 선형연산자는 영공간과 전체 공간 이외의 닫힌 불변부분공간을 갖는가? 이 글에서는 복소수열 공간 $\ell^2$ 위에 이 명제의 반례를 구성한다. 복소 선형대수, 다항식의 나눗셈과 인수분해, 힐베르트 공간의 직교사영과 유계 선형연산자, 콤팩트성과 수열의 수렴에 익숙한 독자를 대상으로 한다. 구성의 출발점은 하나의 순환벡터를 갖는 유한차원 멱영 연산자이다. 이를 조금씩 섭동하여 더 큰 순환 블록을 만들고, 각 단계에서 얻은 양의 내적 하한을 이후의 모든 단계에서 이용할 수 있도록 한다. 마지막에는 연산자들의 강한 극한을 취하고, 단계마다 달라지는 다항식의 작용을 제어하여 불변부분공간의 존재와 모순을 얻는다.

## 불변부분공간을 배제하려면 무엇을 보여야 하는가

복소 힐베르트 공간 $H$ 위의 유계 선형연산자 $T$를 생각하자. 복소 선형부분공간 $M\subseteq H$가 $T$에 대해 불변이라는 말은

$$
x\in M\quad\Longrightarrow\quad Tx\in M
$$

이라는 뜻이다. 문제에서 요구하는 부분공간에는 이 조건 외에도 닫혀 있다는 조건과 $M\ne\{0\}$, $M\ne H$라는 두 조건이 붙는다.

이러한 $M$이 존재한다고 가정해 보자. $M$이 닫힌 진부분공간이므로 $M^\perp$에도 영이 아닌 벡터가 있다. 따라서

$$
\xi\in M,\qquad \zeta\in M^\perp,\qquad
\|\xi\|=\|\zeta\|=1
$$

인 두 벡터를 고를 수 있다.

불변성을 반복하면 모든 자연수 $j$에 대해 $T^j\xi\in M$이다. 선형결합을 취해도 $M$에 남으므로 모든 $p\in\mathbb C[X]$에 대해

$$
p(T)\xi\in M,\qquad
\langle\zeta,p(T)\xi\rangle=0.
$$

이제부터 내적은 둘째 변수에 대해 복소선형인 것으로 쓴다.

이 관찰을 뒤집으면 충분한 목표가 생긴다. 다음 성질을 갖는 연산자 $T$를 하나 구성하면 된다.

$$
\begin{gathered}
\forall \xi,\zeta\in H,\quad
\|\xi\|=\|\zeta\|=1\\
\Longrightarrow\quad
\exists p\in\mathbb C[X],\qquad
\langle\zeta,p(T)\xi\rangle\ne0.
\end{gathered}
$$

여기서 다항식은 두 벡터를 보고 선택해도 된다. 반면 연산자는 모든 벡터 쌍에 공통이어야 한다.

몇몇 기저벡터 사이에서 거듭제곱의 행렬계수가 영이 아니라는 사실만으로는 이 목표를 달성하기 어렵다. 일반적인 벡터를 대입하면 서로 다른 성분의 기여가 상쇄될 수 있기 때문이다. 그래서 앞으로는 행렬계수의 **실수부에 대한 양의 하한**을 구한다. 그러면 여러 행렬계수를 평균할 때도 하한을 추적할 수 있다.

구성할 공간은

$$
\ell^2=\left\{x=(x_i)_{i\ge0}\in\mathbb C^{\mathbb N}
  \ \middle|\ \sum_{i=0}^{\infty}|x_i|^2<\infty\right\}
$$

이다. 먼저 유한차원에서 원하는 벡터 사이에 작용을 만드는 방법을 찾고, 그 작용이 더 큰 공간에서도 유효하도록 만드는 과정을 살펴보자.

@lean Statement.ISP Statement.L2 IspMinimal.ℓ2 IspMinimal.Tower.aeval_mem IspMinimal.Tower.exists_unit IspMinimal.Tower.no_invariant_subspace Solution.not_ISP

## 다항식으로 벡터의 위치를 읽는 법

유한차원 복소 내적공간 $K$ 위의 연산자 $t$와 벡터 $x_0$가 주어졌다고 하자. 모든 벡터를 $f(t)x_0$로 나타낼 수 있다면 $t$를 한 번 적용하는 일은 다항식에 $X$를 곱하는 일과 같다.

$$
t\bigl(f(t)x_0\bigr)=(Xf)(t)x_0.
$$

이 표현으로 두 벡터 사이의 관계를 계산하려면 어느 다항식들이 같은 벡터를 나타내는지도 알아야 한다. 특히 여러 순환 블록의 직합을 사용하면 하나의 다항식이 각 성분에서 동시에 작용하므로 성분별 처방을 독립적으로 내리기 어렵다.

다음과 같이 하나의 블록을 사용하자. 자연수 $q$에 대해 $t$가 **크기 $q$인 블록**이라는 말은 어떤 $x_0\in K$가 다음 두 조건을 만족한다는 뜻이다.

$$
\begin{aligned}
&\forall \xi\in K,\quad
  \exists f\in\mathbb C[X],\quad f(t)x_0=\xi,\\
&\forall f\in\mathbb C[X],\quad
  f(t)x_0=0\ \Longleftrightarrow\ X^q\mid f.
\end{aligned}
$$

따라서 $K$를 벡터공간으로서 $\mathbb C[X]/(X^q)$와 동일시할 수 있다. 이 동일시는 내적을 보존할 필요가 없다.

모든 벡터가 $f(t)x_0$ 꼴이고 $X^qf$는 $X^q$의 배수이므로 $t^q=0$이다. 또한

$$
x_0,\ tx_0,\ \ldots,\ t^{q-1}x_0
$$

는 $K$를 생성한다. 이들 사이에 선형관계가 있으면 차수가 $q$보다 작은 다항식이 $X^q$의 배수여야 하므로 모든 계수가 영이다. 결국 이 벡터들은 기저이고 $\dim K=q$이다.

역으로 $\dim K=q$, $t^q=0$이고 순환벡터 $x_0$가 존재한다고 하자. 위의 $q$개 벡터가 전체 공간을 생성하므로 기저이다. 임의의 다항식을 $X^q$로 나누었을 때 나머지의 계수를 이 기저에서 읽으면 블록의 두 번째 조건도 따라온다. 나중에 큰 블록을 만들 때는 이 역방향을 사용한다.

이제 크기 $Q$인 블록 $T$ 안에서 $\xi$를 지정한 $v$로 보내고 싶다고 하자. $\xi=f(T)x_0$, $v=p(T)x_0$로 쓰면 풀어야 할 문제는

$$
hf\equiv p\pmod{X^Q}
$$

이다. $f$의 상수항이 영이 아니면 $f$를 법 $X^Q$에서 역으로 만들 수 있다. 그러나 $f=X$이고 $p=1$인 경우에는 왼쪽이 항상 $X$의 배수이므로 해가 없다.

앞으로는 작용시키는 다항식에 $X^2$라는 인수까지 요구한다. 그 이유는 이후 두 끝 좌표를 구별하는 이차식이 자연스럽게 만들어 내는 작용이 $t^2$이기 때문이다. 이를 위해

$$
\mathcal A_2(T)=\{T^2g(T)\mid g\in\mathbb C[X]\},
\qquad
\mathcal I_1(T)=\{A\in\mathcal A_2(T)\mid\|A\|\le1\}
$$

로 놓는다.

제약을 추가한 만큼 출발점과 도착점 사이에 충분한 거리가 필요하다. 정확한 도달 조건은 다음과 같다.

$$
\begin{gathered}
2k+1\le Q,\qquad
\xi\notin\operatorname{ran}T^k,\qquad T^kv=0\\
\Longrightarrow\quad
\exists A\in\mathcal A_2(T),\quad A\xi=v.
\end{gathered}
$$

이를 직접 증명해 보자. $f=X^\ell g$로 쓰되 $X\nmid g$가 되도록 $X$의 인수를 모두 꺼낸다. $\ell\ge k$이면 $\xi$가 $T^k$의 상에 속하므로 $\ell<k$이다. 한편 $T^kv=0$에서

$$
X^Q\mid X^kp,\qquad X^{Q-k}\mid p
$$

를 얻는다. 그런데

$$
Q-k\ge k+1\ge \ell+2.
$$

따라서 어떤 $m\ge0$과 다항식 $p'$에 대해 $p=X^{\ell+2+m}p'$로 쓸 수 있다. $g$와 $X^Q$는 서로소이므로 베주 항등식

$$
aX^Q+bg=1
$$

을 만족하는 다항식 $a,b$가 존재한다. 이제 $h=X^2X^mp'b$로 두면

$$
hf=X^{\ell+2+m}p'bg\equiv p\pmod{X^Q}.
$$

그러므로 $A=h(T)$가 원하는 작용이다.

예를 들어 $Q=5$, $k=2$이고 $\xi$와 $v$가 각각 $X+X^2$와 $X^3$으로 표현된다면

$$
X^2(1-X)(X+X^2)=X^3-X^5\equiv X^3\pmod{X^5}.
$$

$X^2$ 인수를 남긴 채 목표에 도달했다. 다만 이 계산은 $A$의 노름에 관해서는 아무것도 보장하지 않는다. 그 문제는 벡터 쌍을 제한하고 콤팩트성을 이용할 때 해결한다.

@lean IspMinimal.IsBlock IspMinimal.IsBlock.pow_eq_zero IspMinimal.span_pow_of_cyclic IspMinimal.IsBlock.finrank_eq IspMinimal.isBlock_of_cyclic IspMinimal.Alg2 IspMinimal.I1 IspMinimal.block_aeval_mul IspMinimal.block_pow_mul IspMinimal.IsBlock.reach

## 다항식의 작용은 섭동에 얼마나 민감한가

작은 블록을 큰 블록 안에 넣으면서 연산자를 조금 바꿀 예정이다. 이때 $t$의 변화량만 알고서는 $p(t)$의 변화량을 알 수 없다. 다항식의 계수가 얼마나 큰지가 함께 들어간다.

$p(X)=\sum_jp_jX^j$에 대해

$$
l_1(p)=\sum_j|p_j|,\qquad
\ell(p)=\sum_jj|p_j|
$$

로 놓자. 모든 합은 유한합이다. $\|A\|\le1$이면

$$
\|p(A)\|\le\sum_j|p_j|\|A^j\|\le l_1(p).
$$

두 번째 양 $\ell(p)$가 필요한 이유는 서로 다른 공간 사이의 작용을 비교하면 드러난다. $A$와 $B$를 각각 $E$와 $F$ 위의 수축연산자로, $W:F\to E$를 유계 선형사상으로 두자. 다음 항등식이 성립한다.

$$
A^{j+1}W-WB^{j+1}
=A(A^jW-WB^j)+(AW-WB)B^j.
$$

$j=0$에서 시작하여 귀납하면

$$
\|A^jW-WB^j\|\le j\|AW-WB\|.
$$

각 항에 $p_j$를 곱하고 더하면

$$
\boxed{\ \|p(A)W-Wp(B)\|
 \le\ell(p)\|AW-WB\|.\ }
$$

같은 공간에서 $W=I$를 대입하면

$$
\|p(A)-p(B)\|\le\ell(p)\|A-B\|
$$

도 얻는다.

여기에는 한 가지 문제가 남는다. $A\in\mathcal I_1(t)$에 대해 $A=t^2p(t)$라고 쓸 수 있지만, 아무 표현이나 고르면 계수가 얼마든지 커질 수 있다. 예를 들어 $t^q=0$이면 $p$에 $cX^q$를 더해도 작용은 그대로이고 $|c|$는 제한이 없다.

따라서 필요한 명제는 **각 작용에 대해 계수가 제어되는 표현을 하나씩 선택할 수 있다**는 것이다. 유한차원에서는 다음 상수 $L(t)\ge1$이 존재한다.

$$
\forall A\in\mathcal I_1(t),\quad
\exists p\in\mathbb C[X],\qquad
A=t^2p(t),\qquad l_1(p)+\ell(p)\le L(t).
$$

증명을 위해 선형사상

$$
\Phi:\mathbb C[X]\longrightarrow\mathcal L(K),
\qquad \Phi(p)=t^2p(t)
$$

의 상을 생각하자. $\mathcal L(K)$가 유한차원이므로 이 상에도 유한기저 $B_1,\ldots,B_r$가 있다. 각 $B_i$에 대해 $\Phi(p_i)=B_i$인 원상 하나를 고정한다.

$A=\sum_i a_iB_i$로 쓰면 좌표함수의 연속성에 의해 어떤 $C_i\ge0$에 대해 $|a_i|\le C_i\|A\|$이다. 그러므로 $p=\sum_i a_ip_i$를 택하면

$$
l_1(p)+\ell(p)
\le \|A\|\sum_i C_i\bigl(l_1(p_i)+\ell(p_i)\bigr).
$$

우변의 유한합보다 크고 $1$ 이상인 상수를 택하면 충분하다. 구체적인 최솟값은 필요하지 않다.

마지막으로 다항식 전체에 $X^2$를 곱하면 각 계수의 차수가 $2$씩 늘어난다. 따라서

$$
\ell(X^2p)=2l_1(p)+\ell(p)
\le2\bigl(l_1(p)+\ell(p)\bigr).
$$

특히 위에서 선택한 표현에 대해서는 $\ell(X^2p)\le2L(t)$이다.

여기서 $L(t)$는 연산자에 의존한다. 앞으로 차원이 커지면서 이 상수가 얼마나 커질지에 대한 일률적인 가정은 두지 않는다. 대신 다음 섭동을 정할 때 이미 알고 있는 $L(t)$를 반영한다.

@lean IspMinimal.l1 IspMinimal.ell IspMinimal.norm_aeval_le IspMinimal.norm_pow_intertwine IspMinimal.norm_aeval_intertwine IspMinimal.norm_aeval_sub_le IspMinimal.CoeffBound IspMinimal.exists_coeffBound' IspMinimal.exists_coeffBound IspMinimal.Lconst_spec IspMinimal.ell_X2_mul_le

## 한 벡터를 두 방향에서 복원하기

작은 공간의 벡터를 큰 공간으로 옮겼다가 다시 읽어 내는 방법을 먼저 정하자. 하나의 벡터를 서로 다른 두 방향에서 복원할 수 있으면, 각각의 방향에서 다른 다항식 작용을 선택할 여지가 생긴다.

$d\ge1$에 대해 $K$의 $d+1$개 복사본으로 이루어진 힐베르트 직합을

$$
K^{[d]}=\bigoplus_{j=0}^dK,\qquad
\|\xi\|^2=\sum_{j=0}^d\|\xi_j\|^2
$$

로 쓰자. 자연스러운 첫 시도는 $v$를 첫 좌표와 마지막 좌표에 그대로 놓는 것이다. 두 좌표 중 어느 쪽을 읽어도 $v$를 복원하지만, 매장한 벡터의 제곱 노름이 $2\|v\|^2$이 된다.

양 끝에 $v/\sqrt2$를 놓으면 등거리성이 회복된다. 이제 각 좌표를 읽을 때 $\sqrt2$를 곱해야 원래 벡터가 나온다. 복원사상의 노름이 $1$보다 커진다는 대가를 치른다. 여러 번 복원할 예정이므로 이 확대가 누적되는 방식을 살펴야 한다.

이를 이해하기 위한 유한 수치 모형에서는 양 끝에 곱하는 양의 실수의 제곱을 $a,b$로, 복원할 때 곱하는 양의 실수의 제곱을 $c,d'$로 두었다. 등거리성과 정확한 복원은 각각

$$
a+b=1,\qquad ac=bd'=1
$$

을 요구한다. 임의의 입력에서 첫 좌표, 마지막 좌표, 나머지 좌표들의 제곱 노름을 각각 $x,y,z$라 하면, 두 복원값의 제곱 노름 평균을 제어하는 조건은

$$
\frac{cx+d'y}{2}\le x+y+z
$$

이다.

비대칭으로 나누는 방법을 시험해 보자. $a=1/4$, $b=3/4$로 놓고 정확히 복원하려면 $c=4$, $d'=4/3$이다. 등거리성과 두 복원 등식은 모두 성립한다. 그러나 $(x,y,z)=(1/4,0,0)$에서는

$$
\frac{4(1/4)+(4/3)0}{2}
=\frac12>\frac14=x+y+z.
$$

이 후보는 $48$개 격자점 가운데 $21$개에서 평균 조건을 위반한다. 반대로 균등 분배 후 배율을 바꾸지 않고 읽으면 평균 조건은 만족하지만 $ac=bd'=1/2$가 된다.

사실 이 양의 실수 배율 모형에서는 모든 입력에 대한 평균 조건에 $y=z=0$과 $x=z=0$을 차례로 대입하여 $c,d'\le2$를 얻는다. 따라서 정확한 복원을 요구하면 $a,b\ge1/2$이고, 등거리성까지 요구하면 $a=b=1/2$로 결정된다. 이는 좌표를 섞는 일반적인 사상이나 복소 위상까지 비교한 결론은 아니다.

이제 실제 구성에서 사용할 사상을 정하자.

$$
\begin{aligned}
Vv&=(v/\sqrt2,0,\ldots,0,v/\sqrt2),\\
V_-\xi&=\sqrt2\,\xi_0,\qquad
V_+\xi=\sqrt2\,\xi_d.
\end{aligned}
$$

균등 분배와 역배율 복원은 유한 모형의 $48$개 점을 모두 통과한다. 일반적인 벡터에 대한 증명도 좌표별 계산에서 바로 나온다.

$$
\|Vv\|=\|v\|,\qquad V_-V=V_+V=I,
$$

그리고

$$
\boxed{\ 
\frac{\|V_-\xi\|^2+\|V_+\xi\|^2}{2}
=\|\xi_0\|^2+\|\xi_d\|^2\le\|\xi\|^2.
\ }
$$

한 방향만 보면 $\sqrt2$배까지 커질 수 있지만, 두 방향을 같은 비중으로 평균하면 제곱 노름이 증가하지 않는다. 이 차이가 여러 단계 뒤에 결정적인 역할을 한다.

@trial embed
@lean IspMinimal.Pw IspMinimal.Vmap IspMinimal.Vminus IspMinimal.Vplus IspMinimal.norm_sq_Pw IspMinimal.norm_Vmap IspMinimal.Vminus_Vmap IspMinimal.Vplus_Vmap IspMinimal.pyth_V IspMinimal.Tower.sum_norm_sq_Vs_le

## 작은 섭동에 두 가지 역할을 맡기기

크기 $q\ge1$인 블록 $t$와 실수 $\tau$가

$$
0<\tau,\qquad \|t\|+\tau\le1
$$

을 만족한다고 하자. 한 단계에서 만들려는 것은 더 큰 공간 $K^{[d]}$ 위의 연산자 $S$이다.

기존 작용을 보존하는 가장 간단한 방법은 모든 좌표에 $t$를 똑같이 작용시키는 것이다. 이 연산자를 $x$로 쓰자.

$$
(x\xi)_j=t\xi_j.
$$

그러면 $xV=Vt$이고 $\|x\|\le\|t\|$이다. 모든 다항식 $p$에 대해서도

$$
(p(x)\xi)_j=p(t)\xi_j.
$$

바로 이 등식이 한계를 보여 준다. 첫 좌표에만 있는 벡터를 $p(x)$로 마지막 좌표에 보낼 수 없다. 양 끝에 서로 다른 작용을 놓을 수도 없다.

따라서 $x$를 약간 바꾸어 하나의 큰 블록으로 연결하는 동시에 그 다항식으로 양 끝을 따로 선택할 수 있게 해야 한다. 앞으로 이를 각각 **도달**과 **분할**이라고 부르자.

두 기능을 함께 얻기 위해 보조 연산자 $Y$를 도입한다. 오른쪽으로 한 칸 이동하는 연산자를

$$
D(\xi_0,\ldots,\xi_d)=(0,\xi_0,\ldots,\xi_{d-1})
$$

로 놓고,

$$
Y=\operatorname{diag}(u_0t,\ldots,u_dt)+\eta D
$$

로 정한다. 양 끝의 승수는 $u_0=-1$, $u_d=1$로 하고, 내부에서는 $|u_j|\le\tau$를 요구한다. 이동항에도 $0<|\eta|\le\tau$를 요구한다.

양 끝의 부호 차이는 나중에 좌표를 선택하는 데 쓰인다. 이동항은 서로 다른 좌표 사이에 연결을 만든다. 이 $Y$를 실제로 $S$의 다항식으로 이용하려면

$$
S=x+\varepsilon R,\qquad S^q=\varepsilon Y,
\qquad \varepsilon\ne0
$$

가 되도록 구성하면 충분하다. 그러면 $Y=\varepsilon^{-1}S^q$이기 때문이다.

크기 $q(d+1)$인 블록을 얻으려면 $S^{q(d+1)}=0$이어야 한다. 위 관계를 만족하는 한 이를 보장하는 자연스러운 조건은 $Y^{d+1}=0$이다.

이제 $Y$의 거듭제곱을 살펴보자. $x$가 모든 좌표에 같은 $t$를 작용시키므로 $x$와 $Y$는 가환한다. 다음 순서로 곱을 정의한다.

$$
F_0=I,\qquad F_{k+1}=(Y-u_kx)F_k
\quad(0\le k\le d).
$$

$F_k\xi$의 처음 $k$개 좌표가 영이라고 하자. $Y-u_kx$를 적용하면 이동항은 처음 $k+1$개 좌표에서 영이고, $k$번째 좌표에서는 대각항도 $(u_k-u_k)t=0$이 된다. 귀납적으로 $F_{d+1}=0$이다.

하지만 이것만으로 $Y^{d+1}=0$이라고 할 수는 없다. 예를 들어 두 인수만 전개해도

$$
(Y-u_1x)(Y-u_0x)
=Y^2-(u_0+u_1)xY+u_0u_1x^2
$$

라는 혼합항이 생긴다.

혼합항을 한꺼번에 정리하기 위해

$$
P(X)=\prod_{j=0}^d(1-u_jX)=\sum_{j=0}^{d+1}P_jX^j
$$

로 놓자. 가환성을 사용해 곱을 전개하면

$$
F_{d+1}=\sum_{j=0}^{d+1}P_jx^jY^{d+1-j}.
$$

이것은 다항식의 각 항을 전체 차수 $d+1$에 맞추어 동차화한 식이다. $x^q=0$이므로 $j\ge q$인 항은 자동으로 사라진다. 따라서

$$
X^q\mid P(X)-1
$$

이면 나머지 항 중 $P_0Y^{d+1}=Y^{d+1}$만 남는다. $F_{d+1}=0$과 결합하여 원하는 멱영성을 얻는다.

다음 과제는 이제 복소다항식의 문제이다. 양 끝의 승수를 고정하고 내부 승수를 작게 유지하면서 이 합동식을 만족시켜야 한다. 또한 이후 도달 조건에 필요한 만큼 충분히 많은 좌표를 마련해야 한다.

@lean IspMinimal.lift IspMinimal.shift IspMinimal.lift_Vmap IspMinimal.aeval_lift IspMinimal.norm_lift_le IspMinimal.norm_shift_le IspMinimal.yDiag IspMinimal.yOp IspMinimal.flagProd IspMinimal.homog IspMinimal.flagProd_eq_homog IspMinimal.homogenise IspMinimal.yOp_commute IspMinimal.flagProd_apply_eq_zero IspMinimal.yOp_pow_eq_zero IspMinimal.exists_S IspMinimal.lemma2

## 작은 승수들로 낮은 차수의 항을 없애기

양 끝의 승수 $-1,1$이 만드는 두 인수의 곱은

$$
(1+X)(1-X)=1-X^2
$$

이다. $q\ge3$이면 이 자체로는 법 $X^q$에서 $1$이 되지 않는다. 내부 인수들의 곱으로 $1-X^2$의 역수를 필요한 차수까지 구현해야 한다.

우선 $q=5$인 작은 모형에서 어떻게 계수를 선택할지 계산해 보자. 내부 곱의 후보를

$$
(1+aX^2+bX^4)^n
$$

으로 둔다. $1-X^2$를 곱한 뒤 이차항과 사차항이 모두 없어지기 위한 조건은

$$
na=1,\qquad nb+\frac{n(n-1)}2a^2=na
$$

이다.

기하급수를 한 번만 절단한 $n=a=b=1$은 두 조건을 만족한다. 실제로

$$
(1-X^2)(1+X^2+X^4)=1-X^6.
$$

그러나 내부 승수의 절댓값을 $r$ 이하로 만들려면 근의 역수가 작아야 한다. 이를 보장하는 한 가지 충분조건은 $|z|\le1/r$인 원판에서 비상수항의 절댓값 합이 $1$보다 작은 것이다. 위 후보에서 $r=1/4$이면

$$
\frac{|a|}{r^2}+\frac{|b|}{r^4}=16+256=272.
$$

이 계산은 그 충분조건을 사용할 수 없음을 보여 준다. 충분조건의 실패만으로 실제 근의 위치를 판정할 수는 없다.

계수의 크기를 줄이기 위해 모형에서 $n=2/r^4+1$, $a=1/n$으로 놓자. $r=1/4$이면 $n=513$이다. $b=0$으로 두면 사차항의 잔차는

$$
\frac{n-1}{2n}-1=-\frac{257}{513}.
$$

반대로 $b=1/n$이면 잔차가 $256/513$이 된다. 두 후보 모두 원판 조건과 이차항 조건을 만족하면서 사차항 조건에서 실패한다. 네 반지름에 대한 통과와 실패 양상이 같아서 이 검사만으로 둘 사이의 우열은 정해지지 않는다.

사차항 조건을 정확히 풀면

$$
b=\frac{n+1}{2n^2}
$$

이다. 이 선택은 $r=1/4,1/3,1/2,1$의 네 경우에서 세 검사를 모두 통과한다. 이 계수들은 $(1-X^2)^{-1/n}$의 사차항까지의 전개와 일치한다. 여기까지는 일반적인 구성을 이해하기 위한 유한 모형이다.

이제 모든 자연수 $q$와 실수 $r>0$에 대해 필요한 승수를 구성하자. 다음 조건을 한꺼번에 만족시키는 것이 목표이다.

$$
\begin{gathered}
d\ge2q,\qquad d\ge1,\qquad u_0=-1,\quad u_d=1,\\
|u_j|\le r\quad(0<j<d),\\
X^q\mid\prod_{j=0}^d(1-u_jX)-1.
\end{gathered}
$$

$\delta=\min(r,1)$로 두고 $q\le2(N+1)$이 되도록 자연수 $N$을 고른다. 다음에는 양의 정수 $\nu$를 충분히 크게 선택하여

$$
N(\delta^{-2})^N<\nu
$$

가 되게 한다. 사용할 다항식은

$$
G(X)=\sum_{i=0}^N
\binom{-1/\nu}{i}(-X^2)^i
$$

이다.

먼저 합동식을 확인하자. 형식적 이항급수를

$$
B_a(Z)=\sum_{i\ge0}\binom ai Z^i
$$

로 쓰면 이항급수의 곱셈법칙 $B_aB_b=B_{a+b}$에 의해

$$
B_{-1/\nu}(Z)^\nu(1+Z)=1.
$$

차수 $N$까지 절단해도 이 등식은 법 $Z^{N+1}$에서 유지된다. 곱의 $N$차 이하 계수에는 각 인수의 $N$차 이하 계수만 관여하기 때문이다. 이제 $Z=-X^2$를 대입하면

$$
X^{2(N+1)}\mid G(X)^\nu(1-X^2)-1.
$$

따라서 법 $X^q$에서 원하는 합동식을 얻는다. 이 과정에는 무한급수의 해석적 수렴을 가정할 필요가 없다.

다음으로 근의 크기를 확인하자. $i\ge1$일 때

$$
\left|\binom{-1/\nu}{i}\right|
=\frac{(1/\nu)(1+1/\nu)\cdots(i-1+1/\nu)}{i!}
\le\frac1\nu.
$$

첫 인수를 제외한 각 인수를 차례로 $2,3,\ldots,i$로 상계한 결과이다. 만약 $G(\rho)=0$이고 $|\rho|\le\delta^{-1}$이라면 상수항이 $1$이라는 사실에서

$$
\begin{aligned}
1
&\le \sum_{i=1}^N
 \left|\binom{-1/\nu}{i}\right||\rho|^{2i}\\
&\le\frac{N(\delta^{-2})^N}{\nu}<1
\end{aligned}
$$

이라는 모순이 생긴다. 따라서 모든 근에 대해 $|\rho^{-1}|\le\delta\le r$이다.

$G(0)=1$이므로 근은 모두 영이 아니다. 복소수 위에서 중복도까지 포함해 인수분해하고 상수항을 비교하면

$$
G(X)=\prod_{\rho}(1-\rho^{-1}X).
$$

이 인수들을 $\nu$번 반복하여 내부 승수들을 얻는다. 길이가 더 필요하면 승수 $0$을 추가한다. $1-0X=1$이므로 합동식과 크기 조건은 변하지 않는다. 마지막으로 양 끝에 $-1,1$을 붙이면 모든 조건이 성립한다.

내부 승수를 작게 만드는 데 드는 비용은 반복 횟수와 공간 차원의 증가이다. 앞으로는 유한차원이라는 사실과 차원이 충분히 커진다는 사실만 필요하므로 이 비용을 허용할 수 있다.

@trial multipliers
@lean IspMinimal.norm_choose_le IspMinimal.binomialSeries_pow IspMinimal.binomialSeries_inv_pow IspMinimal.trunc_pow_mul IspMinimal.comp_neg_sq IspMinimal.gPoly IspMinimal.gPoly_dvd IspMinimal.gPoly_eval IspMinimal.one_le_of_root IspMinimal.gPoly_inv_root_le IspMinimal.eq_prod_one_sub_inv_roots IspMinimal.rootsGood_pow IspMinimal.exists_multipliers IspMinimal.homogenise IspMinimal.yOp_pow_eq_zero

## 짧은 사슬들을 하나의 순환 블록으로 잇기

이제 $x^q=0$, $Y^{d+1}=0$, $xY=Yx$가 성립한다. $t$의 순환벡터를 $x_0$라 하고, 이를 첫 좌표에만 놓은 벡터를

$$
e=(x_0,0,\ldots,0)
$$

로 쓰자. 다음 벡터들을 살펴볼 이유가 있다.

$$
b_{a,i}=x^aY^ie,\qquad 0\le a<q,\quad 0\le i<d+1.
$$

$i$를 고정하면 $x$가 $a$를 하나씩 증가시키다가 마지막 벡터를 영으로 보낸다. 따라서 이들이 기저라면 길이 $q$인 사슬들이 눈앞에 나타난다.

$Y$에는 대각항도 있으므로 $Y^ie$가 $i$번째 좌표에만 놓인다고 생각해서는 안 된다. 정확히 성립하는 것은

$$
(Y^ie)_j=0\quad(j>i),\qquad
(Y^ie)_i=\eta^ix_0
$$

이다. 이동항이 한 번에 한 좌표씩만 이동하고, $i$번 작용하여 $i$번째 좌표에 도달하려면 매번 이동항을 선택해야 하기 때문이다.

따라서 $b_{a,i}$의 $i$번째 좌표는 $\eta^it^ax_0$이고 그 뒤의 좌표는 모두 영이다. $\eta\ne0$이므로, 앞 좌표에만 놓인 모든 벡터를 이미 생성할 수 있다고 가정하면 $b_{a,i}$에서 앞 좌표들을 빼서 $i$번째 좌표에 $t^ax_0$만 놓인 벡터를 얻는다. $i$에 대한 귀납으로 전체 공간이 생성된다. 벡터의 수가 차원 $q(d+1)$과 같으므로 이들은 기저이다. 직교성은 사용하지 않았다.

사슬들을 어떻게 연결해야 $S^q=\varepsilon Y$까지 성립할까? 작은 대수 모형으로 연결 위치를 비교해 보자.

일반적인 사슬 구성에서 사슬 길이와 사슬 수가 모두 $2$인 경우를 생각한다. 보조 연산자를 $z^2=0$인 형식 변수 $z$의 곱셈으로 나타내고, 두 성분에 대한 연산자를

$$
S=\begin{pmatrix}
az&bz\\
c&dz
\end{pmatrix}
$$

로 쓴다. 이 모형에서 $a,b,c,d$는 스칼라 계수이다. 직접 곱하면

$$
S^2=
\begin{pmatrix}
bcz&0\\
c(a+d)z&bcz
\end{pmatrix}.
$$

따라서 입력의 두 상수 성분이 $x',y'$이면 $S^2$의 $z$ 계수는

$$
\bigl(bcx',\ c(a+d)x'+bcy'\bigr)
$$

이다. 시작 벡터의 세 번째 반복상이 마지막 기저에 도달하려면 그 계수 $bc^2$도 영이 아니어야 한다.

$\varepsilon=-1/2$, $x'=y'=-1$에서 목표는 $(1/2,1/2)$이다. 두 대각에 $\varepsilon z$를 더하는 선택은 $(0,1)$을 주고 $bc^2=0$이다. 사슬 끝을 다음 사슬의 두 위치에 모두 연결하는 $(a,b,c,d)=(0,\varepsilon,1,\varepsilon)$은 마지막 계수를 살리지만 제곱의 둘째 계수가 $1$이 된다. 내부 이동까지 $c=1-\varepsilon$로 약화하면 두 계수가 모두 $3/4$이 되고, $\varepsilon=1$에서는 내부 이동 자체가 사라진다.

반면

$$
(a,b,c,d)=(0,\varepsilon,1,0)
$$

은 $S^2=\varepsilon zI$를 정확히 만족하고 $bc^2=\varepsilon\ne0$이다. 이 후보는 $80$개 격자점에서 두 종류의 조건을 모두 만족한다. 이 모형은 연결 위치를 설명하기 위한 것이다. 사슬 수가 $2$이면 앞서 요구한 $d\ge2q$를 충족하지 못하며, 연산자 노름에 관한 결론도 이 모형에서 나오지 않는다.

실제 기저로 돌아가자. 사슬의 마지막에서만 작용하는 연산자 $R$을

$$
R b_{a,i}=
\begin{cases}
Y^{i+1}e,&a=q-1,\\
0,&a<q-1
\end{cases}
$$

로 정한다. 유한차원이므로 기저 위에서 정의한 이 선형연산자는 유계이다. $S=x+\varepsilon R$로 놓으면

$$
Sb_{a,i}=
\begin{cases}
b_{a+1,i},&a<q-1,\\
\varepsilon Y^{i+1}e,&a=q-1.
\end{cases}
$$

마지막 사슬의 끝에서는 $Y^{d+1}e=0$이다. 어느 기저벡터에서 시작하든 $q$번 이동하는 동안 사슬의 끝을 정확히 한 번 지나므로

$$
S^qb_{a,i}=\varepsilon Yb_{a,i}.
$$

여기서 $Yx^a=x^aY$를 사용했다. 기저 전체에서 성립하므로 $S^q=\varepsilon Y$이다. 또한

$$
S^{a+qi}e=\varepsilon^i x^aY^ie
=\varepsilon^ib_{a,i}.
$$

$\varepsilon\ne0$이면 이 벡터들이 전체 공간을 생성한다. 한편

$$
S^{q(d+1)}=\varepsilon^{d+1}Y^{d+1}=0.
$$

차원과 순환성을 함께 확인했으므로 $S$는 크기 $q(d+1)$인 블록이다.

이제 $\eta=\tau$로 정하고 그에 따라 $R$을 먼저 만든 뒤

$$
\varepsilon=\frac{\tau}{\|R\|+1}
$$

을 복소수로 보아 선택한다. 기저가 직교하지 않아 $\|R\|$이 매우 크더라도 $\varepsilon$은 영이 아니며

$$
\|S-x\|=\|\varepsilon R\|\le\tau,\qquad
\|S\|\le\|t\|+\tau\le1
$$

이다. 사슬을 연결하는 대수적 조건을 정확히 유지하면서 원하는 만큼 작은 섭동을 얻었다.

@trial chain
@lean IspMinimal.sing IspMinimal.finrank_Pw IspMinimal.yOp_pow_sing_zero IspMinimal.sum_sing IspMinimal.span_lift_yOp IspMinimal.yOp_commute IspMinimal.exists_chain IspMinimal.isBlock_of_cyclic IspMinimal.exists_S IspMinimal.step_eps IspMinimal.qual_reach IspMinimal.lemma2

## 첫 좌표에서 마지막 좌표까지의 도달과 공통 하한

새 블록 $S$가 만들어졌으니 이제 어느 벡터 쌍에서 앞의 도달 조건을 쓸 수 있는지 확인하자.

$Y$의 첫 좌표에는 앞에서 들어오는 이동항이 없다. 따라서 모든 $\xi$에 대해

$$
(Y^q\xi)_0=u_0^qt^q\xi_0=0.
$$

마지막 좌표에만 놓인 벡터에도 이동항은 아무 기여를 하지 않는다. 마지막 좌표에 $v$만 놓은 벡터를 $\iota_dv$로 쓰면

$$
Y^q\iota_dv=\iota_d(u_d^qt^qv)=0.
$$

한편 $S^q=\varepsilon Y$이므로

$$
S^{q^2}=\varepsilon^qY^q.
$$

결국 $\xi_0\ne0$인 벡터는 $\operatorname{ran}S^{q^2}$에 속할 수 없고, 마지막 좌표에만 놓인 벡터는 $\ker S^{q^2}$에 속한다.

앞서 블록의 크기를 충분히 크게 잡은 이유가 여기에 있다. $d\ge2q$와 $q\ge1$에서

$$
2q^2+1\le q(d+1)
$$

이므로 도달 조건에 $k=q^2$를 대입할 수 있다. $\xi_0\ne0$이고 $\zeta_d\ne0$이면 어떤 $A\in\mathcal A_2(S)$에 대해

$$
A\xi=\iota_d\zeta_d,\qquad
\langle\zeta,A\xi\rangle=\|\zeta_d\|^2\ne0
$$

를 얻는다.

이제 작용을 단위공 안으로 옮기자. 일반적으로 $w=\langle\zeta,A\xi\rangle\ne0$이면

$$
A'=\frac{\overline w}{|w|\|A\|}A
$$

는 $\mathcal I_1(S)$에 속하고

$$
\operatorname{Re}\langle\zeta,A'\xi\rangle
=\frac{|w|}{\|A\|}>0.
$$

하지만 이 양수가 모든 벡터 쌍에 공통인 하한이 되지는 않는다. 예를 들어 입력의 노름이 영에 가까워지면 노름이 $1$ 이하인 연산자의 행렬계수도 작아진다. 끝 좌표가 영에 접근할 때에는 방금 사용한 도달의 근거마저 사라질 수 있다.

따라서 필요한 범위만 정량화하자. 다음 집합을 생각한다.

$$
\mathcal K=
\left\{(\xi,\zeta)\ \middle|\
\begin{aligned}
&\|\xi\|\le2,\quad\|\zeta\|\le2,\\
&\|V_-\xi\|\ge1/2,\quad\|V_+\zeta\|\ge1/2
\end{aligned}
\right\}.
$$

이 범위 안에서는 두 끝 좌표가 영이 아니다. 또한 유한차원에서 닫히고 유계인 집합이므로 $\mathcal K$는 콤팩트하다.

자연수 $n$마다

$$
U_n=\left\{(\xi,\zeta)\ \middle|\
\exists A\in\mathcal I_1(S),\
\operatorname{Re}\langle\zeta,A\xi\rangle>
\frac1{n+1}\right\}
$$

로 놓자. 하나의 $A$를 고정하면 실수부는 두 벡터에 대해 연속이므로 $U_n$은 열린집합이다. 이들은 증가하고, 각 벡터 쌍에서 얻은 양의 실수부 때문에 $\mathcal K$를 덮는다. 유한 부분덮개를 택하고 그중 가장 큰 지수를 취하면 하나의 $U_n$이 $\mathcal K$ 전체를 덮는다.

그러므로 어떤 $\mu>0$이 존재하여

$$
\boxed{\ 
\forall(\xi,\zeta)\in\mathcal K,\quad
\exists A\in\mathcal I_1(S),\qquad
\operatorname{Re}\langle\zeta,A\xi\rangle\ge\mu.
\ }
$$

$\mu$는 이 단계의 공간과 연산자에 공통이고, $A$는 벡터 쌍에 따라 달라진다.

아직 이 결과는 제한된 벡터 쌍에만 적용된다. 뒤에서 임의의 두 단위벡터를 유한차원으로 사영한 뒤 여러 방향으로 복원하면, 충분히 많은 복원 경로에서 이 제한을 만족한다는 것을 보일 것이다. 그때 필요한 여유가 바로 $2$와 $1/2$라는 두 경계이다.

@lean IspMinimal.yOp_pow_apply_zero IspMinimal.yOp_pow_sing_last IspMinimal.IsBlock.reach IspMinimal.qual_reach IspMinimal.rescale_phase IspMinimal.reach_of_qual IspMinimal.lemma2

## 양 끝에 서로 다른 작용을 놓는 이차식

도달 조건은 한 벡터 쌍에 맞추어 하나의 작용을 제공한다. 여러 방향에서 각각 선택한 작용을 하나의 다항식으로 합치려면 다른 기능이 필요하다.

$A_+,A_-\in\mathcal I_1(t)$가 주어졌다고 하자. 큰 공간에서 만들고 싶은 연산자는

$$
C(\xi_0,\ldots,\xi_d)
=(A_-\xi_0,0,\ldots,0,A_+\xi_d)
$$

이다. 이 연산자의 노름은 $1$ 이하이다. 목표는 $C$를 $\mathcal I_1(S)$에 속하는 하나의 연산자로 근사하는 것이다.

먼저 이상적인 경우를 살펴보자. $\sigma_0=-1$, $\sigma_d=1$, 나머지 $\sigma_j=0$으로 놓고

$$
Z=\operatorname{diag}(\sigma_0t,\ldots,\sigma_dt)
$$

를 생각한다. $Z^2$는 양 끝에 모두 $t^2$을 놓는다. $xZ$는 양 끝에 부호가 반대인 $t^2$을 놓는다. 따라서 두 식을 적절히 합치면 한쪽 끝에서만 $t^2$이 남을 수 있다.

이를 확인하기 위한 실수 모형에서는 선택할 끝의 부호를 $s\in\{-1,1\}$로 두고 $t$의 역할을 실수 $\lambda$가 하도록 하였다. 후보 이차식 $aY^2+bSY+cS^2$의 이상적인 값은 선택한 끝, 반대쪽 끝, 내부에서 차례로

$$
(a+bs+c)\lambda^2,\qquad
(a-bs+c)\lambda^2,\qquad
c\lambda^2
$$

이다.

$s=-1$, $\lambda=-3/4$를 대입해 보자. $Y^2$만 사용하면 반대쪽에 $9/16$이 남고 $sSY$만 사용하면 $-9/16$이 남는다. $(S+sY)^2/4$에 해당하는 계수는 반대쪽을 없애지만 내부에 $9/64$를 남긴다.

섭동까지 허용한 같은 수치 모형에서 $\tau=1/64$로 놓고 $Y$의 이상적인 값에 $-2\tau$, $S$의 이상적인 값에 $-\tau$를 더하면 세 후보의 최대 오차는 각각

$$
\frac{625}{1024},\qquad
\frac{1225}{2048},\qquad
\frac{2209}{16384}
$$

이다. 모두 비교 기준 $9\tau/2=9/128$보다 크다.

세 종류의 좌표에서 이상적인 값을 정확히 맞추려면

$$
a+bs+c=1,\qquad a-bs+c=0,\qquad c=0
$$

이어야 한다. 따라서 $a=1/2$, $b=s/2$를 얻는다. 이 후보는 $360$개 격자점에서 모든 검사를 통과한다. 실수 모형은 비가환 연산자의 곱이나 뒤에 곱할 다항식의 영향을 다루지 않으므로 실제 노름 추정은 별도로 증명해야 한다.

실제 연산자에 대해

$$
W_s=\frac{Y^2+sSY}{2}
$$

로 놓자. $E_s$를 부호 $s$에 해당하는 끝 좌표에만 $t^2$을 놓는 연산자라고 하자. 좌표별로

$$
\frac{\sigma_j^2+s\sigma_j}{2}
=
\begin{cases}
1,&\sigma_j=s,\\
0,&\sigma_j\ne s
\end{cases}
$$

이므로

$$
E_s=\frac{Z^2+sxZ}{2}.
$$

또한 $Y=\varepsilon^{-1}S^q$이므로

$$
W_s=\frac12\left(
\varepsilon^{-2}S^{2q}
+s\varepsilon^{-1}S^{q+1}\right).
$$

$q\ge1$에 의해 두 지수는 모두 $2$ 이상이다. 따라서 $W_s\in\mathcal A_2(S)$이다. 앞에서 다항식 작용에 $X^2$ 인수를 요구한 이유가 이제 분명해진다.

내부 승수와 이동항의 크기 조건에서

$$
\|Y-Z\|\le2\tau,\qquad
\|Y\|\le2,\qquad\|Z\|\le1
$$

을 얻는다. 또한 $\|S-x\|\le\tau$, $\|S\|\le1$이다. 곱의 순서를 유지하여 차이를 전개하면

$$
\begin{aligned}
Y^2-Z^2&=Y(Y-Z)+(Y-Z)Z,\\
SY-xZ&=S(Y-Z)+(S-x)Z.
\end{aligned}
$$

따라서

$$
\|Y^2-Z^2\|\le6\tau,\qquad
\|SY-xZ\|\le3\tau
$$

이고,

$$
\|W_s-E_s\|\le\frac92\tau.
$$

이제 $A_s=t^2p_s(t)$로 표현하되 $l_1(p_s)+\ell(p_s)\le L(t)$이 되도록 고른다. $G_s=p_s(S)W_s$는 $\mathcal A_2(S)$에 속한다. 해당 끝에 $A_s$만 놓은 연산자를 $C_s$로 쓰면 $C_s=p_s(x)E_s$이므로

$$
\begin{aligned}
\|G_s-C_s\|
&\le\|p_s(S)\|\|W_s-E_s\|
 +\|p_s(S)-p_s(x)\|\|E_s\|\\
&\le\left(\frac92+1\right)L(t)\tau.
\end{aligned}
$$

두 부호에 대한 추정을 더하면 $C=C_++C_-$에 대해

$$
\|G_++G_--C\|\le 12L(t)\tau.
$$

여기서는 이후 계산의 편의를 위해 $11$보다 조금 큰 $12$를 사용했다. $\beta=12L(t)\tau$로 놓자. $\|C\|\le1$이므로 $\|G_++G_-\|\le1+\beta$이다. 단위공 안에 들어가도록

$$
G=\frac{G_++G_-}{1+\beta}
$$

로 정규화하면 $G\in\mathcal I_1(S)$이고

$$
\boxed{\ 
\|G-C\|\le
\frac{\beta+\beta\|C\|}{1+\beta}
\le24L(t)\tau.
\ }
$$

마지막으로 $C$의 행렬계수를 복원사상으로 표현하면

$$
\langle w,Cv\rangle
=\frac{
\langle V_+w,A_+V_+v\rangle+
\langle V_-w,A_-V_-v\rangle}{2}.
$$

결국 같은 $S$에서 도달과 분할을 모두 확보했다. 도달은 적절한 $A$를 선택할 수 있게 하고, 분할은 서로 다르게 선택한 두 작용의 평균을 다음 단계의 한 작용으로 근사하게 한다.

@trial selector
@lean IspMinimal.sigma IspMinimal.Zop IspMinimal.x2E IspMinimal.Wop IspMinimal.sigma_rel_plus IspMinimal.sigma_rel_minus IspMinimal.Z_sq_add_smul_xZ IspMinimal.Wop_mem IspMinimal.norm_y_sub_Z_le IspMinimal.norm_W_sub_aux IspMinimal.norm_W_sub_le IspMinimal.sepOp IspMinimal.norm_sepOp_le IspMinimal.inner_sepOp_V IspMinimal.split_one_sign IspMinimal.split IspMinimal.lemma2

## 모든 이전 단계의 하한을 보존하는 섭동 크기

한 단계의 구성을 무한히 반복하자. $n$번째 유한차원 공간과 연산자를 $K_n,T_n$으로 쓰고, 블록 크기를 $q_n$으로 쓴다. $\tau_n$은 섭동을 위한 여유이고, $\mu_n$은 그 단계의 도달 하한이다. 다항식 계수 상수는 $L_n=L(T_n)$으로 놓는다.

일단 섭동의 합이 유한하도록 $\tau_{n+1}\le\tau_n/2$를 요구하고 싶다. 그러나 분할의 오차는 $\tau_{n+1}$ 자체가 아니라

$$
\gamma_{n+1}=24L_n\tau_{n+1}
$$

이다. $L_n$이 커지면 단순히 $\tau_n$을 반으로 줄여도 오차가 충분히 작아지지 않을 수 있다.

또한 나중에 어느 단계에서 도달 하한을 고정하게 될지 아직 모른다. 그러므로 모든 $i\le n$에 대해

$$
\gamma_{n+1}\le2^{-n-3}\mu_i
$$

가 되도록 하자. 이렇게 하면 과거의 어느 단계에서 출발하더라도 이후 오차의 합을 그 단계의 하한과 비교할 수 있다.

이 두 요구의 차이를 수치로 살펴보자. 다음 비교는 $n=2$로 고정하고 초기 하한을 $1,h,m$으로 둔 유한 모형이다. 현재 섭동 한도를 $t'=hf/384$로, 현재의 계수 상수를 $L$로 둔다.

$(h,m,f,L)=(1/64,1/64,1/4,32)$일 때 단순 반감은

$$
24L\frac{t'}2
=24\cdot32\cdot\frac1{196608}
=\frac1{256}
$$

을 준다. 요구되는 $h/32=m/32=1/2048$의 여덟 배이다.

그러면 반감 조건에 현재 하한 $m$만 추가하면 어떨까? $(h,m,f,L)=(1/64,1/8,1/4,32)$에서는 $\gamma_3=1/256$이 현재 하한에 대한 조건을 만족하지만, 이전 하한 $h$에 대한 조건을 위반한다.

반대로 과거의 최소 하한만 사용하고 반감 조건을 버려도 문제가 생긴다. $(h,m,f,L)=(1/64,1/64,1/128,1)$에서는 이 방법이 주는 다음 섭동 한도 $1/49152$가 반감 상계 $1/6291456$보다 크다.

두 조건을 함께 사용하는 후보는 $144$개 격자점에서 모두 통과한다. 이 비교는 단계 사이의 수치 조건을 검사한 것이다. 각 수치 조합이 실제 블록에서 동시에 실현된다는 가정은 없으며, 다른 선택의 실패도 여기서 채택한 충분조건에 관한 것이다.

이제 실제 수열을 정의하자. 출발점은

$$
K_0=\mathbb C,\qquad T_0=0,\qquad q_0=1,\qquad
\tau_0=\mu_0=1
$$

이다. $T_0$는 순환벡터 $1$을 갖는 크기 $1$의 블록이다. 초기값 $\mu_0=1$은 이후 오차를 제한하기 위해 둔다. 실제 도달 조건은 첫 확장 단계부터 사용한다.

지금까지의 최소 하한을

$$
m_n=\min_{0\le i\le n}\mu_i
$$

로 두고

$$
\boxed{\ 
\tau_{n+1}
=\min\left\{\frac{\tau_n}{2},
\frac{2^{-n-3}m_n}{24L_n}\right\}.
\ }
$$

두 항이 모두 양수이므로 다음 섭동을 항상 선택할 수 있다. $\|T_n\|+\tau_n\le1$이라고 가정하면 $\|T_n\|+\tau_{n+1}\le1$이므로 앞의 한 단계 구성을 적용한다. 그 결과 어떤 $d\ge2$에 대해

$$
K_{n+1}=K_n^{[d]},\qquad
q_{n+1}=q_n(d+1),\qquad
T_{n+1}=S
$$

와 새로운 $\mu_{n+1}>0$을 얻는다. 다음 단계에도 여유가 남는지 확인하면

$$
\|T_{n+1}\|+\tau_{n+1}
\le\|T_n\|+2\tau_{n+1}
\le\|T_n\|+\tau_n\le1.
$$

따라서 귀납을 계속할 수 있다. 차원은 엄격히 증가한다.

단계 $n$에서 $n+1$로 가는 등거리 매장을 $V_n$, 두 복원사상을 $V_{n,-},V_{n,+}$로 쓰자. 기존 연산자를 모든 좌표에 반복한 연산자와 $T_{n+1}$의 차이가 $\tau_{n+1}$ 이하이므로

$$
\|T_{n+1}V_nv-V_nT_nv\|
\le\tau_{n+1}\|v\|.
$$

또한 모든 다항식 $p$에 대해

$$
\|p(T_{n+1})\|
\le\|p(T_n)\|+\ell(p)\tau_{n+1}.
$$

이 두 부등식은 이후 극한을 만들 때 서로 다른 역할을 맡는다.

이렇게 얻은 공간, 연산자, 매장, 복원사상과 도달 및 분할 조건의 수열을 탑이라고 부르자. 탑의 오차에 관해 지금 확보한 사실은

$$
\tau_n\le2^{-n},\qquad
0\le\gamma_{n+1}\le2^{-n-3}\mu_i
\quad(0\le i\le n)
$$

이다. 특히 $\mu_0=1$에서 $\gamma_{n+1}\le1/8$이다.

어느 단계 $n$을 고정하고 그 뒤의 $k$개 분할 오차를 합하면

$$
\begin{aligned}
\sum_{j=0}^{k-1}\gamma_{n+1+j}
&\le\mu_n\sum_{j=0}^{k-1}2^{-n-j-3}\\
&\le\mu_n\sum_{j=0}^{k-1}2^{-j-3}\\
&=\mu_n\left(\frac14-2^{-k-2}\right).
\end{aligned}
$$

여기에는 $\mu_n$ 자체의 감소율에 대한 가정이 전혀 없다. 뒤의 모든 섭동을 정할 때 이전 하한들을 계속 반영한 덕분이다.

@trial budget
@lean IspMinimal.Level IspMinimal.baseLevel IspMinimal.Link IspMinimal.Level.exists_next IspMinimal.levelSeq IspMinimal.linkSeq IspMinimal.μmin_le_μ IspMinimal.tower IspMinimal.Tower IspMinimal.Tower.gam_succ IspMinimal.Tower.τ_le_pow IspMinimal.Tower.gam_le IspMinimal.Tower.sum_gam_le

## 여러 복원 경로의 작용을 하나로 합치기

기준 단계 $b$와 자연수 $k$를 고정하자. 매장들을 차례로 합성하여 얻는 등거리사상을

$$
U_{b,k}:K_b\longrightarrow K_{b+k}
$$

로 쓰자. $U_{b,0}=I$이고 $U_{b,k+1}=V_{b+k}U_{b,k}$이다.

반대 방향으로는 매번 두 가지 복원 중 하나를 선택할 수 있다. 길이 $k$인 부호열 $s\in\{+,-\}^k$에 따라 가장 높은 단계에서부터 복원사상을 적용한 합성을

$$
D_s:K_{b+k}\longrightarrow K_b
$$

로 쓴다. 이 절에서는 기준 단계와 길이가 문맥에서 정해져 있다. 각 복원사상이 해당 매장의 왼쪽 역이므로

$$
D_sU_{b,k}=I
$$

이다.

한 경로만 따라가면 $\|D_s\|\le(\sqrt2)^k$라는 상계밖에 얻지 못한다. 처음의 근사 오차가 $1/8$이어도 이 상계는 $k$가 커질수록 쓸모가 없어진다.

대신 모든 경로를 평균하자. 한 단계에서 증명한 제곱 노름 부등식을 반복하면

$$
\boxed{\ 
\frac1{2^k}\sum_{s\in\{+,-\}^k}\|D_su\|^2
\le\|u\|^2.
\ }
$$

실제로 길이 $k+1$인 경로들을 맨 처음 선택한 부호에 따라 나누면, 길이 $k$인 경우의 귀납 가정에 의해 합은

$$
2^k\bigl(\|V_{b+k,+}u\|^2+\|V_{b+k,-}u\|^2\bigr)
\le2^{k+1}\|u\|^2
$$

이하이다. 특히 $a\in K_b$와 $v\in K_{b+k}$에 대해

$$
\frac1{2^k}\sum_s\|D_sv-a\|^2
\le\|v-U_{b,k}a\|^2
$$

이다. 각 차이를 $D_s(v-U_{b,k}a)$로 쓰면 된다.

이제 각 경로마다 $A_s\in\mathcal I_1(T_b)$를 서로 다르게 정했다고 하자. 이 작용들의 행렬계수를 평균하는 연산자를 만들어야 한다. 우선 한 단계에서

$$
\operatorname{Sep}_n(B_+,B_-)
=\frac12\left(
V_{n,+}^*B_+V_{n,+}+V_{n,-}^*B_-V_{n,-}
\right)
$$

로 놓는다. 앞서 양 끝에 서로 다른 작용을 놓은 연산자가 바로 이 식으로 표현된다.

두 입력 연산자의 노름이 모두 $M$ 이하이면

$$
\begin{aligned}
&|\langle w,\operatorname{Sep}_n(B_+,B_-)v\rangle|\\
&\quad\le\frac M2
 \sum_{\sigma\in\{+,-\}}\|V_{n,\sigma}w\|\|V_{n,\sigma}v\|\\
&\quad\le\frac M2
 \left(\sum_\sigma\|V_{n,\sigma}w\|^2\right)^{1/2}
 \left(\sum_\sigma\|V_{n,\sigma}v\|^2\right)^{1/2}\\
&\quad\le M\|w\|\|v\|.
\end{aligned}
$$

따라서

$$
\|\operatorname{Sep}_n(B_+,B_-)\|
\le \max\{\|B_+\|,\|B_-\|\}.
$$

두 쌍의 차이에도 같은 상계가 적용된다. 이는 두 갈래에서 생긴 근사 오차가 합쳐질 때 더 큰 오차 하나만큼만 기여한다는 뜻이다.

이제 $\operatorname{Sep}$을 $k$단계에 걸쳐 재귀적으로 적용한 연산자를 $C_{b,k}(A)$로 쓰자. $k=0$이면 유일한 $A_s$이고, $k+1$이면 첫 부호가 같은 경로들끼리 각각 합친 뒤 두 결과에 $\operatorname{Sep}_{b+k}$를 적용한다. 귀납에 의해

$$
\langle w,C_{b,k}(A)v\rangle
=\frac1{2^k}\sum_s\langle D_sw,A_sD_sv\rangle.
$$

아직 $C_{b,k}(A)$가 $T_{b+k}$의 다항식이라는 보장은 없다. 이때 한 단계 분할 근사를 반복한다. 누적 오차를

$$
\rho(b,k)=\sum_{j=0}^{k-1}\gamma_{b+1+j}
$$

로 두면 다음이 성립한다.

$$
\begin{gathered}
\forall s,\ A_s\in\mathcal I_1(T_b)\\
\Longrightarrow\quad
\exists A'\in\mathcal I_1(T_{b+k}),\qquad
\|A'-C_{b,k}(A)\|\le\rho(b,k).
\end{gathered}
$$

$k=0$이면 오차는 영이다. $k+1$의 경우 두 갈래에서 각각 오차 $\rho(b,k)$ 이하인 근사를 얻는다. 이들을 $\operatorname{Sep}$으로 합쳐도 앞의 노름 부등식에 의해 오차는 $\rho(b,k)$ 이하이다. 여기에 마지막 한 단계 분할 오차 $\gamma_{b+k+1}$을 더하면

$$
\rho(b,k)+\gamma_{b+k+1}=\rho(b,k+1)
$$

을 얻는다.

경로의 수는 $2^k$이지만 근사 오차에는 단계 수만큼의 합이 나타난다. 그러므로 앞에서 준비한 기하급수 상계를 그대로 사용할 수 있다.

@lean IspMinimal.Tower.up IspMinimal.Tower.W IspMinimal.Tower.Vs IspMinimal.Tower.Vs_up IspMinimal.Tower.sum_cons IspMinimal.Tower.sum_norm_sq_Vs_le IspMinimal.Tower.norm_Vm_le IspMinimal.Tower.norm_Vp_le IspMinimal.Tower.sep IspMinimal.Tower.inner_sep IspMinimal.Tower.sep_sub IspMinimal.Tower.cs2 IspMinimal.Tower.norm_sep_le IspMinimal.Tower.split_op IspMinimal.Tower.Cop IspMinimal.Tower.inner_Cop IspMinimal.Tower.rho IspMinimal.Tower.splitting

## 좋은 복원 경로가 남기는 내적의 하한

이제 도달과 분할을 결합할 준비가 되었다. 어느 단계 $b$에서 두 벡터 $a_0,c_0\in K_b$가

$$
\frac78\le\|a_0\|,\|c_0\|\le1
$$

을 만족한다고 하자. 한 단계 올린 벡터를

$$
a=V_ba_0,\qquad c=V_bc_0
$$

로 놓는다. 이들을 다시 $k$단계 올린 벡터에 가까운 $v,w\in K_{b+1+k}$를 생각한다.

$$
\|v-U_{b+1,k}a\|\le\frac18,\qquad
\|w-U_{b+1,k}c\|\le\frac18.
$$

이번에는 기준 단계를 $b+1$로 두고 복원사상 $D_s$를 사용한다. 각 경로에서의 오차를

$$
x_s=\|D_sv-a\|,\qquad y_s=\|D_sw-c\|
$$

로 쓰면 앞 절의 결과가

$$
\frac1{2^k}\sum_sx_s^2\le\frac1{64},
\qquad
\frac1{2^k}\sum_sy_s^2\le\frac1{64}
$$

를 준다.

$x_s<1/4$이고 $y_s<1/4$인 경로를 좋은 경로라고 하자. 이러한 경로에서는

$$
\|D_sv\|,\|D_sw\|\le1+\frac14<2.
$$

또한 $V_{b,-}a=a_0$, $V_{b,+}c=c_0$이고 각 복원사상의 노름은 $\sqrt2$ 이하이므로

$$
\begin{aligned}
\|V_{b,-}D_sv\|
&\ge\|a_0\|-\sqrt2\,x_s
>\frac78-\frac{\sqrt2}{4}>\frac12,\\
\|V_{b,+}D_sw\|
&\ge\|c_0\|-\sqrt2\,y_s
>\frac78-\frac{\sqrt2}{4}>\frac12.
\end{aligned}
$$

마지막 부등식에는 $\sqrt2<3/2$를 사용했다. 따라서 $\mu=\mu_{b+1}$로 놓으면 좋은 경로마다 적절한 $A_s\in\mathcal I_1(T_{b+1})$를 골라

$$
\operatorname{Re}\langle D_sw,A_sD_sv\rangle\ge\mu
$$

가 되게 할 수 있다. 나쁜 경로에는 $A_s=0$을 놓는다.

문제는 이렇게 버린 경로들이 평균을 얼마나 낮추느냐이다. 실수부 하한을 $\mu(1-F(x_s,y_s))$로 쓰려면 좋은 경로에서는 $F\ge0$이면 충분하고, 나쁜 경로에서는 $F\ge1$이어야 한다. 동시에 $F$의 평균은 $1/2$ 이하여야 원래 하한의 절반을 남길 수 있다.

이 요구들을 비교한 작은 모형에서는 네 경로를 사용했다. 첫 벡터의 오차를 한 경로에서 $(1+u)/8$, 나머지 세 경로에서 $(1-u)/8$로 놓고, 둘째 벡터에도 $v'$를 사용해 같은 방식으로 오차를 주었다. $u,v'$는 각각 $0,1/4,1/2,3/4,1$ 중 하나이다. 큰 오차가 같은 경로에 놓인 경우와 다른 경로에 놓인 경우를 모두 비교했다.

$u=v'=0$에서는 모든 경로에서 $x_s=y_s=1/8$이다. 선형 손실 $4(x_s+y_s)$과 합을 제곱한 손실 $16(x_s+y_s)^2$은 모두 $1$이므로 평균에 남기는 하한이 영이다. 반대로 $16(x_s-y_s)^2$은 이 경우에 손실이 영이며 다른 격자점에서도 평균 조건을 만족한다. 하지만 별도로 검사한 경계 $(x_s,y_s)=(1/4,1/8)$에서는

$$
16(1/4-1/8)^2=\frac14<1.
$$

나쁜 경로에서 영 연산자를 사용할 때 필요한 조건이 깨진다. 이 경계 검사는 실제 네 경로가 해당 오차를 동시에 실현한다는 주장을 포함하지 않는다.

두 제곱을 따로 더하는 손실

$$
F(x,y)=16(x^2+y^2)
$$

은 $25$개 격자점의 모든 검사를 통과한다. 실제 증명에서는 이 선택이 왜 모든 경로 수에 대해 유효한지 간단히 확인할 수 있다. 어느 한 오차라도 $1/4$ 이상이면 $F\ge1$이고, 항상 $F\ge0$이다. 따라서 모든 경로에서

$$
\operatorname{Re}\langle D_sw,A_sD_sv\rangle
\ge\mu(1-16x_s^2-16y_s^2)
$$

가 성립한다.

이 부등식을 평균하면

$$
\begin{aligned}
\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle
&\ge\mu\left(
1-\frac{16}{2^k}\sum_sx_s^2
-\frac{16}{2^k}\sum_sy_s^2\right)\\
&\ge\mu\left(1-\frac{16}{64}-\frac{16}{64}\right)\\
&=\frac{\mu}{2}.
\end{aligned}
$$

이 결과의 핵심은 $k$가 얼마든지 커져도 오른쪽이 $\mu_{b+1}/2$로 유지된다는 것이다. 유한 모형에서 따로 가정했던 경로별 작용의 존재는 실제로는 탑의 도달 조건에서 얻었다.

@trial fibers
@lean IspMinimal.Tower.sum_norm_sq_Vs_le IspMinimal.Tower.norm_Vm_le IspMinimal.Tower.norm_Vp_le IspMinimal.Tower.sqrt2_lt IspMinimal.zero_mem_I1 IspMinimal.Tower.inner_Cop IspMinimal.Tower.fibers

## 유한차원 탑을 하나의 힐베르트 공간에 넣기

지금까지 각 $K_n$은 별도의 공간이었다. 이제 이들을 $\ell^2$ 안에 넣어 서로 다른 단계의 연산자들을 같은 공간 위에서 비교하자.

차원 $q_n$인 $K_n$의 정규직교기저를 $\ell^2$의 처음 $q_n$개 표준 단위벡터로 보내면 등거리 매장

$$
J_n:K_n\longrightarrow\ell^2
$$

을 얻을 수 있다. 그러나 기저를 단계마다 독립적으로 선택하면 $J_{n+1}V_n$과 $J_n$이 일치할 이유가 없다. 그러면 탑 안에서 같은 벡터로 간주한 두 표현이 $\ell^2$에서는 달라질 수 있다.

이를 피하려면 $K_n$의 정규직교기저를 $V_n$으로 옮긴 뒤, 이 정규직교계를 $K_{n+1}$의 정규직교기저로 연장하면 된다. 앞 단계에서 옮겨 온 벡터들을 같은 순서로 처음에 놓는다. 이 과정을 반복해 얻은 $J_n$들은

$$
\boxed{\ J_{n+1}V_n=J_n\ }
$$

을 만족한다. 따라서 모든 $n,k$에 대해

$$
J_{n+k}U_{n,k}=J_n.
$$

차원이 엄격히 증가하므로 $q_n\to\infty$이다. 임의의 $x=(x_i)\in\ell^2$에 대해 표준 단위벡터 $e_i$를 사용한 좌표 부분합은

$$
\sum_{i=0}^{N-1}x_ie_i\longrightarrow x.
$$

충분히 큰 모든 $n$에서 이 부분합은 $J_nK_n$에 속한다. 즉,

$$
\forall x\in\ell^2,\ \forall\delta>0,\quad
\exists N,\ \forall n\ge N,\ \exists v\in K_n,\quad
\|x-J_nv\|\le\delta.
$$

이제 수반사상을 사용하자. $J_n$이 등거리사상이므로

$$
J_n^*J_n=I,\qquad \|J_n^*x\|\le\|x\|.
$$

$P_n=J_nJ_n^*$로 놓으면 $P_n$은 $J_nK_n$ 위의 직교사영이다. 실제로 모든 $u\in K_n$에 대해

$$
\langle J_nu,x-P_nx\rangle
=\langle u,J_n^*x\rangle-\langle u,J_n^*x\rangle=0.
$$

이 직교성을 사용하면

$$
\|x-J_nu\|^2
=\|x-P_nx\|^2+\|J_n(J_n^*x-u)\|^2.
$$

그러므로 $\|x-P_nx\|\le\|x-J_nu\|$이다. 앞에서 얻은 근사 가능성과 결합하여 모든 $x\in\ell^2$에 대해

$$
\boxed{\ \|x-P_nx\|\longrightarrow0.\ }
$$

한편 매장의 호환성에 $J_{n+k}^*$를 적용하면

$$
J_{n+k}^*J_n=U_{n,k}
$$

도 얻는다. 높은 단계에서 낮은 단계의 사영을 읽어 내는 이 등식이 마지막에 복원 경로에 관한 결과를 적용할 수 있게 해 준다.

@lean IspMinimal.ℓ2 IspMinimal.IsEmbed IspMinimal.embed_extend IspMinimal.embed_e_orthonormal IspMinimal.embed_iso IspMinimal.exists_embed IspMinimal.adj_J IspMinimal.inner_adj IspMinimal.norm_adj_le IspMinimal.proj IspMinimal.inner_sub_proj IspMinimal.norm_sub_proj_le IspMinimal.Tower.J_up IspMinimal.Tower.adj_J_up IspMinimal.Tower.proj_tendsto

## 강한 극한과 다항식의 두 가지 추정

각 유한차원 연산자를 $\ell^2$ 전체에 작용시키기 위해

$$
B_n=J_nT_nJ_n^*
$$

로 놓는다. $\|B_n\|\le1$이고 $B_nJ_nv=J_nT_nv$이다.

먼저 고정된 단계의 벡터에서 이후 작용을 비교하자. $m\ge n$이면 $J_nv$를 $K_m$의 벡터 $U_{n,m-n}v$로 나타낼 수 있다. 매장과 작용 사이의 한 단계 오차를 차례로 더하면

$$
\|B_mJ_nv-J_nT_nv\|
\le\left(\sum_{j=n}^{m-1}\tau_{j+1}\right)\|v\|.
$$

$\tau_{j+2}\le\tau_{j+1}/2$이므로

$$
\tau_{j+1}\le2\tau_{j+1}-2\tau_{j+2}.
$$

따라서 합을 망원합으로 상계하여

$$
\|B_mJ_nv-J_nT_nv\|
\le(2\tau_{n+1}-2\tau_{m+1})\|v\|
$$

를 얻는다.

이 추정은 $J_nK_n$에 속하는 벡터에 관한 것이다. 각 단계에서 새로 추가되는 모든 방향에 대한 연산자 노름 수렴이 여기서 바로 나오지는 않는다. 대신 임의의 $x\in\ell^2$를 하나 고정하자. $m\ge n$에 대해

$$
\begin{aligned}
\|B_mx-B_nx\|
&\le\|B_m(x-J_nv)\|\\
&\quad+\|B_mJ_nv-J_nT_nv\|\\
&\quad+\|B_n(x-J_nv)\|\\
&\le2\|x-J_nv\|+2\tau_{n+1}\|v\|.
\end{aligned}
$$

주어진 $\epsilon>0$에 대해 충분히 큰 모든 $n$에서 첫 근사 오차를 $\epsilon/3$ 이하로 만들 수 있다. 이때 $\|v\|\le\|x\|+\epsilon/3$이고 $\tau_{n+1}\to0$이므로 마지막 항도 충분히 큰 $n$에서 $\epsilon/3$보다 작아진다. 따라서 $(B_nx)$는 코시 수열이다.

$\ell^2$의 완비성에 의해

$$
Tx=\lim_{n\to\infty}B_nx
$$

를 정의할 수 있다. 고정된 벡터에서의 극한이므로 덧셈과 스칼라곱을 극한에 통과시켜 선형성을 얻고, $\|B_nx\|\le\|x\|$에서 $\|T\|\le1$을 얻는다. 이 수렴은 강한 연산자 수렴이다.

고정된 $J_nv$에 대한 추정에서 $m\to\infty$로 보내면

$$
\|TJ_nv-J_nT_nv\|
\le2\tau_{n+1}\|v\|.
$$

다항식의 작용을 비교하는 앞의 부등식에 $W=J_n$을 대입하여 모든 $n,p,v$에 대해

$$
\boxed{\ 
\|p(T)J_nv-J_np(T_n)v\|
\le2\ell(p)\tau_{n+1}\|v\|.
\ }
$$

이것이 첫 번째 추정이다.

마지막 증명에서는 $n$에 따라 다른 다항식을 선택한다. 따라서 $J_nK_n$ 밖의 벡터에 작용할 때 생기는 오차를 제어하려면 $\|p(T)\|$ 자체에 대한 추정도 필요하다. 고정된 다항식에 대한 수렴만으로는 이 요구를 충족하지 못한다.

탑에서 얻은 한 단계 다항식 노름 부등식을 합하면 $m\ge n$에 대해

$$
\|p(T_m)\|
\le\|p(T_n)\|
+2\ell(p)\tau_{n+1}-2\ell(p)\tau_{m+1}.
$$

첫 번째 추정을 이번에는 단계 $m$에서 적용하면

$$
\begin{aligned}
\|p(T)J_mv\|
&\le\bigl(\|p(T_m)\|+2\ell(p)\tau_{m+1}\bigr)\|v\|\\
&\le\bigl(\|p(T_n)\|+2\ell(p)\tau_{n+1}\bigr)\|J_mv\|.
\end{aligned}
$$

앞의 유한합에서 남겨 둔 음의 항이 극한과 비교하면서 생긴 오차를 정확히 상쇄한다.

이제 $n,p$를 고정하자. 위 부등식은 모든 $m\ge n$의 $J_mK_m$에서 성립하고, 이 공간들의 합집합은 조밀하다. 부등식을 만족하는 벡터들의 집합은 노름의 연속성에 의해 닫혀 있으므로 전체 공간에서 같은 부등식이 성립한다. 결국 두 번째 추정은

$$
\boxed{\ 
\|p(T)\|\le\|p(T_n)\|+2\ell(p)\tau_{n+1}.
\ }
$$

이 두 추정은 모든 복소다항식에 대해 성립한다. 따라서 나중에 각 단계에서 새롭게 선택한 다항식에도 적용할 수 있다.

@lean IspMinimal.Tower.τ_tendsto IspMinimal.Tower.exists_up' IspMinimal.Tower.exists_compress IspMinimal.Tower.exists_limit_op IspMinimal.Tower.norm_T_le_one IspMinimal.norm_aeval_intertwine IspMinimal.Tower.aeval_chain IspMinimal.Tower.IsLimit IspMinimal.Tower.isLimit_of_inter IspMinimal.Tower.exists_limit

## 하한을 고정하고 사영 오차만 영으로 보내기

이제 구성한 $T$에 대해 처음의 목표를 증명하자. 반대로 어떤 단위벡터 $\xi,\zeta\in\ell^2$가 모든 복소다항식 $Q$에 대해

$$
\langle\zeta,Q(T)\xi\rangle=0
$$

을 만족한다고 가정한다.

사영 오차가 영으로 수렴하므로 다음 두 조건을 동시에 만족하는 $b$를 하나 고를 수 있다.

$$
\|\xi-P_b\xi\|\le\frac18,\qquad
\|\zeta-P_b\zeta\|\le\frac18.
$$

여기서 어느 단계의 도달 하한을 사용할지가 중요하다. 단계가 높아질수록 사영 오차는 작아지지만, 각 단계의 $\mu_n$ 역시 매우 작아질 수 있다. 마지막 단계에서 매번 새 하한을 구하면 두 양의 상대적인 크기를 비교할 근거가 없다.

이 문제를 분명하게 보여 주는 수치 모형을 살펴보자. 모형에서만 $\mu_{b+1}=m$이고 그 뒤로 한 단계마다 하한이 $1/4$배가 된다고 가정한다. $s=2^{-j}$로 놓고 마지막 단계를 $b+1+2j$로 정한다. 그 단계의 두 사영 오차의 합은 $es^2$이라고 가정한다.

기준 단계의 하한을 $\mu$로, 그 단계에서 마지막 단계까지의 거리 $k$에 대해 $\theta=2^{-k}$로 쓰면, 앞의 유한합 추정을 사용한 뒤 남는 하한은

$$
\frac\mu2-\mu\left(\frac14-\frac\theta8\right)
=\mu\left(\frac14+\frac\theta8\right)
$$

이다. 마지막 단계에서 하한을 새로 구하면 $(\mu,\theta)=(ms^4,1)$이고, 중간 단계로 기준을 옮기면 $(ms^2,s)$이다. 처음 기준을 유지하면 $(m,s^2)$이다.

$m=1/16$, $s=1/4$, $e=1/32$인 경우 첫 두 방법이 남기는 하한은 각각

$$
\frac3{32768},\qquad \frac9{8192}
$$

이다. 두 값 모두 사영 오차에서 생기는 상계 $2es^2=1/256$보다 작고, 처음 하한의 사분의 일인 $1/64$에도 미치지 못한다. 반면 기준을 고정하면

$$
m\left(\frac14+\frac{s^2}{8}\right)
=\frac{33}{2048}>\frac1{64}.
$$

세 방법 모두 자기 기준의 하한에 대한 분할 및 다항식 오차 조건은 만족한다. 처음 두 방법은 $48$개 격자점에서 통과와 실패 양상이 같아 이 검사로는 둘 사이의 우열이 정해지지 않는다. 기준을 고정한 방법은 모든 검사를 통과한다. 이 유한 비교는 다른 기준 선택이 일반적으로 불가능하다는 증명이 아니며, 실제 증명에는 하한이나 사영 오차의 감소율에 대한 가정이 없다.

이제 실제 증명으로 돌아가서 $b$를 고정한다. 앞으로 변하는 자연수는 $k$뿐이다. 다음과 같이 놓자.

$$
N=b+1+k,\qquad \mu=\mu_{b+1}>0,
$$

$$
a_0=J_b^*\xi,\qquad c_0=J_b^*\zeta,\qquad
v=J_N^*\xi,\qquad w=J_N^*\zeta.
$$

수반사상은 수축이므로 네 벡터의 노름은 모두 $1$ 이하이다. 또한

$$
\|a_0\|=\|P_b\xi\|
\ge\|\xi\|-\|\xi-P_b\xi\|\ge\frac78
$$

이고 마찬가지로 $\|c_0\|\ge7/8$이다.

매장의 호환성을 사용하면

$$
J_N^*P_b\xi=U_{b+1,k}V_ba_0
$$

이다. 따라서

$$
\|v-U_{b+1,k}V_ba_0\|
=\|J_N^*(\xi-P_b\xi)\|\le\frac18.
$$

$w$에 대해서도 같은 방식으로

$$
\|w-U_{b+1,k}V_bc_0\|\le\frac18
$$

을 얻는다.

좋은 복원 경로의 평균 하한을 적용할 수 있다. 어떤 경로별 작용 $A_s\in\mathcal I_1(T_{b+1})$가 존재하여 $C=C_{b+1,k}(A)$에 대해

$$
\operatorname{Re}\langle w,Cv\rangle\ge\frac\mu2
$$

이다. 여러 단계의 분할 근사에 의해 어떤 $A'\in\mathcal I_1(T_N)$가

$$
\|A'-C\|\le\rho(b+1,k)
$$

를 만족한다.

이 $A'$를 $Q(T_N)$으로 표현하자. 계수에 대한 결과로부터

$$
Q=X^2p,\qquad Q(T_N)=A',\qquad
\ell(Q)\le2L_N
$$

이 되도록 선택할 수 있다. 따라서

$$
2\ell(Q)\tau_{N+1}
\le4L_N\tau_{N+1}
\le\gamma_{N+1}\le\frac18.
$$

극한 연산자의 다항식에 대해 얻은 두 추정은 이제

$$
\|Q(T)\|\le1+\gamma_{N+1}\le2
$$

와

$$
\|Q(T)J_Nv-J_NA'v\|
\le\gamma_{N+1}\|v\|
$$

를 준다.

여기서 $Q$는 $k$에 따라 달라질 수 있다. 그래도 $\|Q(T)\|\le2$라는 상계는 모든 $k$에 공통이다. 계수 상수 $L_N$에 맞추어 다음 섭동의 크기를 줄인 효과이다.

마지막으로 모든 오차를 한 식에서 비교하자. $J_Nv=P_N\xi$, $J_Nw=P_N\zeta$이고 $J_N$이 내적을 보존하므로

$$
\begin{aligned}
0
&=\langle\zeta,Q(T)\xi\rangle\\
&=\langle\zeta-P_N\zeta,Q(T)\xi\rangle\\
&\quad+\langle P_N\zeta,Q(T)(\xi-P_N\xi)\rangle\\
&\quad+\langle J_Nw,Q(T)J_Nv-J_NA'v\rangle\\
&\quad+\langle w,(A'-C)v\rangle\\
&\quad+\langle w,Cv\rangle.
\end{aligned}
$$

첫 두 항의 절댓값 합은 코시–슈바르츠 부등식과 $\|Q(T)\|\le2$에 의해

$$
2\bigl(\|\xi-P_N\xi\|+\|\zeta-P_N\zeta\|\bigr)
$$

이하이다. 셋째 항의 절댓값은 $\gamma_{N+1}$ 이하이고 넷째 항의 절댓값은 $\rho(b+1,k)$ 이하이다.

이 두 오차는 연속한 $k+1$개 항의 합이므로

$$
\begin{aligned}
\rho(b+1,k)+\gamma_{N+1}
&=\sum_{j=0}^{k}\gamma_{b+2+j}\\
&\le\mu_{b+1}\left(\frac14-2^{-k-3}\right)\\
&\le\frac\mu4.
\end{aligned}
$$

마지막 항의 실수부는 $\mu/2$ 이상이다. 각 오차항의 실수부는 그 절댓값의 음수 이상이라는 사실을 사용하여 전체 등식의 실수부를 비교하면

$$
\frac\mu2
\le2\bigl(\|\xi-P_N\xi\|+\|\zeta-P_N\zeta\|\bigr)
+\frac\mu4.
$$

결국 모든 $k\ge0$에 대해

$$
\boxed{\ 
\frac{\mu_{b+1}}4
\le2\left(
\|\xi-P_{b+1+k}\xi\|
+\|\zeta-P_{b+1+k}\zeta\|
\right).
\ }
$$

왼쪽은 이미 고정한 양수이다. 오른쪽은 $k\to\infty$일 때 영으로 수렴한다. 따라서 $\mu_{b+1}/4\le0$이라는 모순을 얻는다.

이 극한에서 다항식들의 수렴을 요구한 적은 없다. 각 $k$에서 그때 필요한 다항식을 하나 선택했고, 모든 다항식의 행렬계수가 영이라는 가정을 그 다항식에 적용했다. 극한을 취한 대상은 마지막의 실수 부등식이다.

@trial limit
@lean IspMinimal.Tower.J_up IspMinimal.Tower.adj_J_up IspMinimal.Tower.fibers IspMinimal.Tower.splitting IspMinimal.Lconst_spec IspMinimal.ell_X2_mul_le IspMinimal.Tower.gam_le IspMinimal.Tower.sum_gam_le IspMinimal.Tower.IsLimit IspMinimal.Tower.proj_tendsto IspMinimal.Tower.limit_step IspMinimal.Tower.no_invariant_subspace

## 닫힌 불변부분공간 문제의 부정

지금까지 얻은 결과를 처음 문제의 양화 순서에 맞추어 정리하자.

먼저 유한차원 블록의 탑을 구성했다. 이 탑에 대해 호환되는 등거리 매장 $J_n:K_n\to\ell^2$를 선택하고, 수축연산자들의 강한 극한으로 하나의 유계 복소선형 연산자 $T:\ell^2\to\ell^2$를 얻었다. 이 선택들은 이후에 등장하는 벡터 쌍이나 부분공간에 의존하지 않는다.

이 $T$에 대해 임의의 닫힌 복소 선형부분공간 $M$이

$$
\forall x\in M,\qquad Tx\in M
$$

을 만족한다고 하자. $M\ne\{0\}$이고 $M\ne\ell^2$라고 가정하면 닫힘에 의해 $M$은 완비이고, 직교분해에 의해 $M^\perp\ne\{0\}$이다. 각각에서 영이 아닌 벡터를 골라 정규화하면 단위벡터 $\xi\in M$, $\zeta\in M^\perp$를 얻는다.

모든 $j\ge0$에 대해 $T^j\xi\in M$이므로 모든 $Q\in\mathbb C[X]$에 대해 $Q(T)\xi\in M$이다. 따라서

$$
\forall Q\in\mathbb C[X],\qquad
\langle\zeta,Q(T)\xi\rangle=0.
$$

앞 절에서 바로 이 가정으로부터 모순을 얻었다. 그러므로 구성한 연산자는

$$
\forall M\subseteq\ell^2,\qquad
\left.
\begin{gathered}
M\text{은 닫힌 복소 선형부분공간},\\
T(M)\subseteq M
\end{gathered}
\right\}
\Longrightarrow
M=\{0\}\ \text{또는}\ M=\ell^2
$$

를 만족한다.

남은 일은 이 공간이 문제의 모든 가정을 충족하는지 확인하는 것이다. 복소수열 공간 $\ell^2$는 표준 내적에 대해 완비이다. 표준 단위벡터들의 집합은 가산이고 그 선형생성공간은 좌표 부분합의 수렴에 의해 조밀하다. 이 생성공간에서 각 유한 선형결합의 계수를 실수부와 허수부가 유리수인 복소수로 근사할 수 있으므로 $\ell^2$는 가분이다. 또한 표준 단위벡터들은 무한 정규직교계이므로 선형독립이고, 따라서 $\ell^2$는 유한차원일 수 없다.

이제 모든 가분 무한차원 복소 힐베르트 공간과 그 위의 모든 유계 선형연산자에 대해 비자명한 닫힌 불변부분공간이 존재한다는 명제 $\mathrm{ISP}$를 가정하자. 이를 방금 확인한 $\ell^2$와 구성한 $T$에 적용하면 어떤 $M$이 동시에

$$
M\text{은 닫혀 있다},\qquad
M\ne\{0\},\qquad M\ne\ell^2,\qquad T(M)\subseteq M
$$

을 만족해야 한다. 그러나 첫째와 넷째 조건을 $T$의 성질에 대입하면 $M=\{0\}$ 또는 $M=\ell^2$이다. 어느 경우든 나머지 두 조건 중 하나와 모순된다. 따라서

$$
\boxed{\neg\mathrm{ISP}.}
$$

이 글에서는 형식적 이항급수의 곱셈법칙 자체, 정규직교계의 기저 연장, 유한차원 좌표함수의 연속성과 힐베르트 공간의 직교분해에 관한 일반 정리의 증명은 생략했다. 동차화의 계수별 귀납, 중복도를 포함한 복소근의 인수분해와 유한 직합의 좌표 계산은 구성에 필요한 핵심 등식을 중심으로 설명했다. 수치 모형들은 선택의 이유와 제약의 비용을 살펴보기 위한 것이며, 결론을 이끌어 낸 것은 임의의 단계와 벡터에 대해 증명한 부등식들이다.

특히 유한차원에서 얻은 양의 하한이 차원이 커져도 일률적으로 유지된다는 가정은 필요하지 않았다. 두 단위벡터를 충분히 잘 근사하는 한 단계를 먼저 고정하고, 그다음 단계의 양의 하한을 모든 이후 단계에 전달했다. 그 결과 사영 오차만 영으로 보내면서 양의 하한을 남길 수 있었다.

@lean Statement.L2 Statement.ISP IspMinimal.ℓ2 IspMinimal.tower IspMinimal.exists_embed IspMinimal.Tower.exists_limit IspMinimal.Tower.exists_unit IspMinimal.Tower.aeval_mem IspMinimal.Tower.proj_tendsto IspMinimal.Tower.limit_step IspMinimal.Tower.no_invariant_subspace IspMinimal.exists_no_invariant_subspace IspMinimal.ℓ2_separable IspMinimal.ℓ2_not_finiteDimensional Solution.not_ISP

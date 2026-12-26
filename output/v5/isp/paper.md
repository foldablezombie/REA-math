# 무한 차원 가분 복소 힐베르트 공간의 불변부분공간 문제와 비자명한 닫힌 불변부분공간이 없는 유계 복소 선형 연산자의 구성

무한 차원 가분 복소 힐베르트 공간의 모든 유계 복소 선형 연산자는 영공간도 전체 공간도 아닌 닫힌 불변부분공간을 가질까? 이 글에서는 주어진 증명을 따라 $\ell^2(\mathbb N,\mathbb C)$ 위에 그러한 부분공간을 갖지 않는 수축연산자를 구성한다. 유한 차원에서 멱영 연산자의 사슬을 길게 연결하고, 서로 다른 다항식 연산자를 두 끝 좌표에 따로 배치하는 것이 구성의 핵심이다. 무한 차원으로 넘어갈 때에는 한 단계에서 얻은 양의 하한을 고정하고, 이후 모든 단계에서 발생하는 오차를 그 하한의 일부로 제한한다. 복소 선형대수, 다항식의 인수분해, 힐베르트 공간의 직교사영과 유계 연산자, 유한 차원에서의 콤팩트성에 익숙한 독자를 대상으로 한다.

## 1. 불변부분공간을 두 벡터의 문제로 바꾸기

복소 힐베르트 공간 $H$ 위의 유계 복소 선형 연산자를 $T$라 하자. 복소 선형 부분공간 $M$이 $T$에 대해 불변이라는 말은

$$
x\in M\quad\Longrightarrow\quad Tx\in M
$$

이라는 뜻이다. 문제의 명제 $\mathrm{ISP}$는 모든 무한 차원 가분 복소 힐베르트 공간 $H$와 모든 그러한 $T$에 대하여

$$
M\text{은 닫혀 있고},\qquad
\{0\}\ne M\ne H,\qquad T(M)\subseteq M
$$

을 만족하는 $M$이 존재한다는 주장이다.

먼저 한 연산자에 대하여 이 주장을 어떻게 검사할 수 있는지 알아보자. 내적은 두 번째 변수에서 복소 선형인 관례를 쓴다.

가령 위와 같은 $M$이 있다면 $M$에서 단위벡터 $\xi$를 고를 수 있다. 또한 $M$이 닫힌 진부분공간이므로 $M^\perp$에서도 단위벡터 $\zeta$를 고를 수 있다. 여기서 닫힘은 중요하다. 조밀한 진부분공간은 직교여공간이 영공간일 수 있기 때문이다.

불변성을 반복하면 모든 정수 $j\geq 0$에 대해 $T^j\xi\in M$이다. 따라서

$$
\langle\zeta,p(T)\xi\rangle=0
\qquad\text{모든 }p\in\mathbb C[X]
\tag{1}
$$

을 얻는다.

역으로 단위벡터 $\xi,\zeta$가 (1)을 만족한다면

$$
M=\overline{\{p(T)\xi:p\in\mathbb C[X]\}}
$$

로 놓자. 다항식들의 선형결합은 다시 다항식이고, $T$를 한 번 더 작용시키는 것은 다항식에 $X$를 곱하는 일이다. $T$의 연속성까지 이용하면 $M$은 닫힌 불변부분공간이다. 상수다항식 $1$에 의해 $\xi\in M$이고, (1)에 의해 $M\subseteq\zeta^\perp$이다. 따라서 $M$은 비자명하다.

이제 두 방향이 보인다. 긍정 방향에서는 주어진 모든 $T$에 대하여 (1)을 만족하는 한 쌍을 찾으면 된다. 부정 방향에서는 한 공간과 한 연산자 $T$를 정한 뒤

$$
\forall \xi,\zeta\in H,\quad
\|\xi\|=\|\zeta\|=1
\ \Longrightarrow\
\exists p\in\mathbb C[X],\quad
\langle\zeta,p(T)\xi\rangle\ne0
\tag{2}
$$

을 보이면 된다. 이는 모든 비영벡터의 다항식 궤도가 조밀하다는 조건과 동치이다. 가산 조밀집합에서 고른 벡터들에 대해서만 궤도의 조밀성을 확인해서는 이 전칭조건을 얻을 수 없다.

증명을 보기 전에 마련된 연구 제안에서는 긍정 방향의 세 방법을 비교했다.

**유한 압축과 근사 고유벡터를 이용하는 Ritz 방법**은 유한 차원 직교사영 $P_m$에 대한 압축의 고유벡터 $x$에서 출발한다. 원래 공간에서 $Tx=\lambda x+r$라면

$$
T^kx-\lambda^kx
=\sum_{j=0}^{k-1}\lambda^{k-1-j}T^jr.
$$

따라서 $x$에 직교하는 $y$를 택하고 잔차 $r$를 작게 만들면 여러 차수의 직교 오차를 함께 제어할 수 있다.

그런데 이 목표를 너무 강하게 요구하면 문제가 생긴다. 단위벡터 $x_m$이 강수렴하고 잔차 $r_m$이 영으로 수렴한다고 하자. 압축의 고유값은 유계이므로 부분열을 취해 $\lambda_m\to\lambda$라 할 수 있다. 그러면 극한에서 $Tx=\lambda x$이고 $\|x\|=1$이다. 실제 고유벡터를 얻은 셈이다.

한편 $\ell^2$의 단측 전진 이동

$$
(x_0,x_1,\ldots)\longmapsto(0,x_0,x_1,\ldots)
$$

에는 비영 고유벡터가 없다. 고유값이 영이면 이동의 단사성으로 충분하고, 고유값이 영이 아니면 첫 좌표부터 차례로 모든 좌표가 영이 된다. 그러므로 잔차 전체를 없애면서 강수렴까지 얻는 방식은 일반적인 해법이 될 수 없다. 필요한 직교 방향에서만 오차를 제어할 방법이 더 필요하다.

**다항식 궤도와 거리 하한을 이용하는 Orbit 방법**은

$$
K_d(x)=\operatorname{span}\{x,Tx,\ldots,T^{d-1}x\}
$$

를 만들고 고정된 단위벡터 $f$와의 거리를 조사한다. $f$의 직교 잔차를 정규화하면 처음 $d$개의 직교 관계를 정확히 만족하는 벡터를 얻는다. 같은 $x$에 대해

$$
\inf_{d\geq1}\operatorname{dist}(f,K_d(x))>0
$$

이면 원하는 결론이 따른다. 어려움은 유한한 각 $d$에서 양수인 거리가 $d\to\infty$일 때 영으로 감소할 수 있다는 점이다. 차수마다 $x$를 바꾸면 서로 다른 궤도에서 얻은 정보를 한 극한에 모아야 한다.

**불변 그래프를 이용하는 Graph 방법**은 $H=E\oplus F$로 직교분해하고

$$
T=
\begin{pmatrix}
A&B\\ C&D
\end{pmatrix}
$$

로 쓴다. 두 공간이 모두 비영이라고 하자. 유계 선형사상 $G:E\to F$의 그래프 위에서는

$$
T(u,Gu)=(Au+BGu,Cu+DGu)
$$

이므로 그래프의 불변성은

$$
C+DG=GA+GBG
\tag{3}
$$

과 동치이다. 해를 찾으면 그래프가 곧 닫힌 비자명한 불변부분공간이다. 우선 선형사상 $G\mapsto GA-DG$를 조사할 수 있지만, 임의의 $T$에서 좋은 직교분해와 안정적인 역을 얻을 수 있는지는 별개의 문제이다. 비선형항 $GBG$도 남아 있다.

세 방법은 모두 유한 차원의 후보를 무한 차원의 벡터쌍으로 옮기는 문제를 만난다. 다음 절에서는 이 과정에서 무엇을 측정할 수 있고 무엇이 여전히 부족한지 살펴본다.

[`Statement.ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [`IspMinimal.Tower.exists_unit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L440-L445) · [`IspMinimal.Tower.aeval_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596)

## 2. 유한 모형의 비교와 증명의 방향 전환

사전 제안의 공통 목표는 단위벡터열 $x_n,y_n$을 찾아

$$
\max_{0\leq k\leq n}|\langle y_n,T^kx_n\rangle|
\leq\frac1n
$$

을 만족시키는 것이었다. 여기에는 극한을 위한 조건이 더 붙는다. 고정된 단위벡터 $e,f$와 $\delta>0$에 대하여

$$
|\langle e,x_n\rangle|^2\geq\delta,\qquad
|\langle f,y_n\rangle|^2\geq\delta
$$

를 요구하고, 고정된 정규직교기저의 처음 $m$개 좌표로의 사영을 $P_m$이라 할 때

$$
\lim_{m\to\infty}\sup_n\|(I-P_m)x_n\|^2=0
\tag{4}
$$

을 요구한다.

왜 한쪽 벡터열에는 이런 강한 조건이 필요할까? $T=I$이고 $e,g_1,g_2,\ldots$가 정규직교족인 경우를 보자.

$$
x_n=\frac{e+g_n}{\sqrt2},\qquad
y_n=\frac{e-g_n}{\sqrt2}
$$

로 놓으면 모든 차수에서 직교 관계가 정확히 성립한다. 그런데 두 약극한은 모두 $e/\sqrt2$이다. 극한의 내적은 $1/2$이다. 두 약수렴만으로는 내적을 극한에 전달할 수 없다.

조건 (4)가 있으면 유한 개 좌표에서 수렴하는 부분열을 차례로 고른 뒤, 나머지 좌표의 노름을 균일하게 작게 하여 강수렴 부분열을 얻는다. 같은 부분열에서 $y_n$의 약수렴 부분열을 다시 취한다. 두 고정 좌표의 하한은 극한이 영이 되는 것을 막는다. 이제 각 고정된 $k$에 대해 $T^kx_n$이 강수렴하므로 극한에서 직교 관계가 성립한다.

사전 실험은 이 충분조건의 여러 부분을 분리해 조사했다. 다음 계산의 수치들은 그 실험의 허용오차이다.

먼저 Seed 모형에서는 정규직교기저 $e,g,f$에 대해

$$
Te=ag+cf,\qquad Tg=g+bf,\qquad Tf=-f
$$

로 놓았다. 후보 부분공간으로의 직교사영을 $Q$라 하면 두 고정 좌표의 보존량은

$$
p=\|Qe\|^2,\qquad q=\|(I-Q)f\|^2
$$

이다.

Graph 방법에서 $G(e)=uf$, $G(g)=vf$라 놓으면 불변성은

$$
c-u=av,\qquad b-v=v
$$

를 준다. 따라서 $v=b/2$, $u=c-ab/2$이며 그래프의 법선은 $-ue-vg+f$이다. 예를 들어 $(a,b,c)=(1/2,-1,1)$이면 $u=5/4$, $v=-1/2$이므로

$$
p=\frac{1+v^2}{1+u^2+v^2}=\frac49,\qquad
q=\frac1{1+u^2+v^2}=\frac{16}{45}.
$$

그래프는 정확히 불변이지만 두 값 모두 실험의 기준 $1/2$보다 작다. 고정 좌표의 보존량에 대한 검사가 불변부분공간 자체의 존재 여부와 어떻게 다른지 보여 주는 예이다.

Return 모형에서는 여기에 네 번째 직교 방향 $h$를 추가하고

$$
Tf=-f+th,\qquad Th=rf
$$

로 바꾼다. 처음 세 좌표로의 압축을 $S$라 하고 $f$ 직선으로의 사영을 $F_f$라 하자. 처음 세 좌표에서 출발하여 그 좌표들로 돌아오는 $T^2$의 작용은

$$
S^2+trF_f
$$

이다. 중간에 $h$를 거치는 경로가 하나 더 있기 때문이다. 같은 이유로 $T^3$의 압축은 $S^3+tr(SF_f+F_fS)$이다.

세 후보를 같은 수치에서 비교해 보자.

$$
(a,b,c,t,r)=\left(\frac12,0,\frac14,\frac34,3\right).
$$

Graph에서는 $u=1/4$, $v=0$이므로 정규화한 두 벡터가

$$
x=\frac{4e+f}{\sqrt{17}},\qquad
y=\frac{-e+4f}{\sqrt{17}}
$$

이다. 압축에서는 그래프가 불변이므로 $\langle y,S^jx\rangle=0$이다. 그러나 $tr=9/4$이고 $\langle y,F_fx\rangle=4/17$이므로

$$
|\langle y,T^2x\rangle|^2
=\left(\frac94\frac4{17}\right)^2
=\frac{81}{289}.
$$

또한 $Sx=2g/\sqrt{17}$이고 $Sf=-f$이므로 세 번째 거듭제곱에서도 오차의 제곱은 $81/289$이다. 두 값 모두 허용치 $1/16$을 넘는다. 같은 점에서 Ritz의 두 값은 각각 $45/196$이고, Orbit의 두 값은 $1/5$과 $81/320$이다. 이 예에서는 세 후보 모두 두 조건을 함께 통과하지 못한다.

Orbit에는 압축 밖으로의 이동과 별개인 어려움도 있다. 같은 $a,b,c$에서 $t=1/8$, $r=1$로 바꾸면 $x=e$, $y=(-g+2f)/\sqrt5$가 된다. 처음 두 직교 관계는 성립하지만

$$
\langle y,T^2e\rangle
=\left\langle y,\frac12g-\frac14f+\frac1{32}h\right\rangle
=-\frac1{\sqrt5}.
$$

처음 두 생성벡터로 만든 궤도공간이 다음 차수의 직교성까지 보장하지는 않는다.

마지막 Escape 모형에서는 압축 크기를 늘리며 좌표 질량이 뒤쪽으로 빠져나가는 현상을 조사했다. $n=3m$으로 절단하고 $b=c=0$인 경우, Ritz에서 선택한 고유값 영의 벡터는 $e$의 계수를 $1$로 맞추면 나머지 $2n$개 좌표의 계수가 모두 $-a$이다. 제곱노름은 $1+6ma^2$이므로 $j>m$인 좌표들의 정규화된 제곱합은

$$
\frac{4ma^2}{1+6ma^2}.
$$

$a=1/32$, $m=32$에서는 이 값이 $2/19$로 허용치 $1/16$을 넘는다. 고정된 $a>0$에서 $m$을 무한대로 보내면 $2/3$으로 수렴한다. 이 모형에는 이미 $f$가 생성하는 불변직선이 있다. 여기서 드러난 한계는 선택한 압축 고유벡터에 관한 것이다.

세 실험의 기본 격자와 추가 격자를 합친 여섯 격자에서, 최대 실패율을 먼저 최소화하고 그다음 동일 가중 평균 실패율을 비교한 사전 순위는 다음 순서였다. Graph의 두 수치는 $11/18$, $1331/2592$이고, Orbit은 $7/9$, $95/162$이며, Ritz는 $29/36$, $1613/2592$이다. Seed에서는 Orbit이, Return에서는 Ritz가 두 격자 모두 가장 좋은 결과를 냈다. Escape에서는 Graph가 두 격자에서 모두 $108$개 중 $54$개 점에서 실패했다. 종합 기준에서는 Graph가 단독으로 선택되었고, 각 실험을 하나씩 제외해도 선택이 유지되었다.

이 선택은 후속 연구의 우선순위를 정한 것이다. 일반적인 그래프 방정식 (3)의 가해성, 압축 밖으로 나갔다 돌아오는 성분의 제어, 후보 벡터열의 균일한 꼬리 추정은 여전히 남아 있었다. 특히 지정된 모형들은 일반적인 비선형항 $GBG$의 처리 가능성을 검사하지 않았다.

**여기서부터 주어진 Lean 증명에서 얻은 수학으로 전환한다.** 실제 증명은 (2)의 방향으로 진행한다. 유한 차원 멱영 블록을 반복해서 확대하여 하나의 연산자를 만든 뒤, 가정한 불변부분공간과 그 직교여공간에서 두 단위벡터를 고정한다. 두 벡터 사이에 다항식으로 양의 실수부를 만들어 직교 가정을 깨뜨린다.

앞으로 등장할 블록의 구체적인 형태, 작은 승수, 양 끝의 분리식, 부호열별 평균, 오차 배분 상수에 관한 일곱 비교 실험은 모두 증명을 읽은 뒤의 교육적 재구성이다. 이들의 유한 계산은 각 선택의 역할을 이해하는 데 사용한다. 일반적인 결론은 이어지는 증명으로 얻는다.

**전략 단계에서 고정한 연구 방향**

- 사전 선택 · 블록 분해와 불변 그래프
- 공통 실험 3개에서 기본 표본과 추가 표본을 각각 검사했다. 아래 수치는 실험별 실패율의 최댓값과 평균이다.
- 블록 분해와 불변 그래프　11/18 / 1331/2592
- 다항식 궤도와 거리 하한　7/9 / 95/162
- 유한 압축과 근사 고유벡터　29/36 / 1613/2592
- 유한 모형 안에서의 연구 우선순위다. 실패는 모형의 조건을 위반했다는 뜻이다.
- 증명과 대조 · 다른 방향　사전 경로에는 일반적인 그래프 방정식의 가해성, 압축 밖으로 나갔다 돌아오는 성분의 제어, 가변 벡터열의 균일한 꼬리 추정이 남아 있었다. 실제 증명은 이 과제들을 해결하는 대신 반대 방향의 구성을 수행한다. 블록 확대, 양 끝 좌표의 분리, 부호열별 도달과 오차 배분은 사전 선택에서 예측되지 않았다.

[`Statement.ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [`Statement.L2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [`IspMinimal.exists_no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [`Solution.not_ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29)

## 3. 여러 복사본에 같은 벡터를 넣고 두 끝에서 읽기

유한 차원에서 (2)를 그대로 이루려 하면 즉시 장애를 만난다. 복소 유한 차원 연산자에는 고유벡터가 있으므로 차원이 $2$ 이상이면 고유직선이 비자명한 불변부분공간이다. 따라서 유한 단계에서는 더 제한된 도달 성질을 얻고, 그 성질이 극한에서 모든 벡터쌍을 다루게 해야 한다.

먼저 한 유한 단계의 공간을 $K$, 연산자를 $t$라 하자. 벡터를 다항식으로 표현할 수 있으면 도달 문제를 계산하기 쉽다. 이를 위해 어떤 $x_0\in K$와 양의 정수 $q$가 존재하여

$$
K=\{f(t)x_0:f\in\mathbb C[X]\},
\qquad
f(t)x_0=0\ \Longleftrightarrow\ X^q\mid f
\tag{5}
$$

인 연산자를 길이 $q$의 **순환 멱영 블록**이라 부르자.

이 조건은 $K$를 벡터공간으로서 $\mathbb C[X]/(X^q)$와 동일시한다. 이 표현에서 $t$는 $X$를 곱하는 연산이다. 실제로 임의의 $f$에 대해 $X^qf$가 $X^q$의 배수이므로 $t^q=0$이다. 또

$$
x_0,tx_0,\ldots,t^{q-1}x_0
$$

는 공간을 생성하고, 이들의 선형관계가 있다면 차수가 $q$ 미만인 다항식이 $X^q$의 배수여야 하므로 모든 계수가 영이다. 따라서 $\dim K=q$이다.

역으로 $\dim K=q$, $t^q=0$이고 $x_0$가 순환벡터라면 위 $q$개 벡터가 생성계이자 기저가 된다. 다항식을 $X^q$로 나눈 나머지에 이 기저의 선형독립성을 적용하면 (5)가 따른다. 새 블록을 만들 때에는 이 역방향 판정을 쓰게 된다.

이제 $K$의 복사본을 $d+1$개 마련하여

$$
\mathcal K=\bigoplus_{j=0}^d K,\qquad
\|v\|^2=\sum_{j=0}^d\|v_j\|^2
$$

로 놓자. $d\geq1$이고 각 좌표에 똑같이 $t$를 작용시키는 연산자를

$$
L=\operatorname{diag}(t,\ldots,t)
$$

라 하자. $\|L\|\leq\|t\|$이고 $p(L)$도 $p(t)$의 복제이다.

단순한 복제만 하면 서로 다른 좌표를 연결할 방법이 없다. $p(L)$은 어느 다항식을 쓰더라도 각 좌표를 보존한다. 따라서 $L$에서 조금 벗어나 하나의 더 긴 사슬을 만들어야 한다.

그에 앞서 이전 공간의 벡터를 어떻게 보존할지 정하자. 처음 좌표에만 $x$를 넣는 매장은 등거리이지만, 마지막 좌표에서는 $x$에 관한 정보를 전혀 읽을 수 없다. 양 끝을 독립적으로 사용할 수 있도록

$$
Vx=\left(\frac{x}{\sqrt2},0,\ldots,0,\frac{x}{\sqrt2}\right)
$$

로 넣고, 두 복원 사상을

$$
V_-v=\sqrt2\,v_0,\qquad V_+v=\sqrt2\,v_d
$$

로 정한다. 그러면

$$
\|Vx\|=\|x\|,\qquad
V_-V=V_+V=I,\qquad LV=Vt.
\tag{6}
$$

두 복원 사상은 각각 노름이 $\sqrt2$까지 커질 수 있다. 대신

$$
\frac{\|V_-v\|^2+\|V_+v\|^2}{2}
=\|v_0\|^2+\|v_d\|^2
\leq\|v\|^2
\tag{7}
$$

라는 평균 제곱 부등식이 성립한다.

이 매장의 또 다른 장점을 보자. $K$ 위의 두 연산자 $A_+,A_-$를 골라 마지막 좌표에는 $A_+$를, 처음 좌표에는 $A_-$를 작용시키고 내부 좌표에는 영을 작용시키는 연산자를 $C(A_+,A_-)$라 하자. 직접 내적을 계산하면

$$
\begin{aligned}
\langle w,C(A_+,A_-)v\rangle
={}&\frac12\langle V_+w,A_+V_+v\rangle\\
&+\frac12\langle V_-w,A_-V_-v\rangle.
\end{aligned}
\tag{8}
$$

따라서 양 끝에 서로 다른 연산자를 배치할 수 있다면 두 내적의 평균을 하나의 내적으로 나타낼 수 있다. 우리가 만들 새 블록 $S$에는 두 역할이 필요하다. 처음 좌표와 마지막 좌표를 다항식으로 연결할 수 있어야 하고, 이전 단계의 두 연산자를 (8)의 형태로 근사할 수도 있어야 한다.

[`IspMinimal.IsBlock`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [`IspMinimal.IsBlock.pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L382-L387) · [`IspMinimal.span_pow_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L389-L397) · [`IspMinimal.IsBlock.finrank_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L400-L425) · [`IspMinimal.isBlock_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L427-L439) · [`IspMinimal.Pw`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L31-L31) · [`IspMinimal.lift`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L55-L55) · [`IspMinimal.Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L88-L89) · [`IspMinimal.Vminus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L70-L71) · [`IspMinimal.Vplus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L74-L75) · [`IspMinimal.norm_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L268-L276) · [`IspMinimal.Vminus_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L279-L280) · [`IspMinimal.Vplus_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L283-L284) · [`IspMinimal.lift_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L286-L290) · [`IspMinimal.pyth_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [`IspMinimal.sepOp`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L92-L93) · [`IspMinimal.inner_sepOp_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L329-L338)

## 4. 왜 다항식에서 처음 두 차수를 버리는가

양 끝에 다른 연산자를 배치하는 문제를 이상적인 대각 모형에서 먼저 풀어 보자. 처음 좌표에 $-1$, 마지막 좌표에 $1$, 내부에 $0$을 주는 수를 $\sigma_j$라 하고

$$
Z=\operatorname{diag}(\sigma_jt)
$$

로 놓는다. 복제 연산자 $L$과 함께 쓰면 $j$번째 좌표에서 $L$은 $t$, $Z$는 $\sigma_jt$로 작용한다.

두 끝에서 각각 $1$과 $0$을 주는 가장 간단한 보간식은 $(1+\sigma)/2$와 $(1-\sigma)/2$이다. 그러나 내부의 $\sigma=0$에서는 두 값이 모두 $1/2$이다. 내부까지 소거하려면 세 점 $-1,0,1$에서 원하는 값을 지정해야 한다.

$$
\frac{\sigma^2+\sigma}{2},\qquad
\frac{\sigma^2-\sigma}{2}
$$

가 바로 그 역할을 한다. 이 식을 $L,Z$로 구현하면

$$
\frac{Z^2+LZ}{2},\qquad
\frac{Z^2-LZ}{2}
\tag{9}
$$

를 얻는다. 첫 식은 마지막 좌표에만 $t^2$을 남기며, 둘째 식은 처음 좌표에만 $t^2$을 남긴다.

여기서 대가가 드러난다. 손쉽게 분리할 수 있는 연산자는 $t^2$을 인자로 갖는 연산자이다. 그래서 각 단계에서 사용할 집합을

$$
\mathcal A_2(t)=\{t^2p(t):p\in\mathbb C[X]\},
\qquad
\mathcal I_1(t)=\{A\in\mathcal A_2(t):\|A\|\leq1\}
\tag{10}
$$

로 제한한다.

이 제한은 실제로 강하다. 길이가 $2$ 이하인 블록에서는 $\mathcal A_2(t)=\{0\}$이다. 더 긴 블록에서도 시작벡터의 최초 비영 차수보다 적어도 두 차수 뒤에 있는 성분만 만들 수 있다. 이제 그 손실을 감당할 만큼 긴 블록에서 어떤 목표까지 도달할 수 있는지 정확히 계산하자.

길이 $Q$의 블록 $t$와 정수 $k\geq0$에 대해

$$
2k+1\leq Q,\qquad
\xi\notin\operatorname{Im}t^k,\qquad
v\in\ker t^k
\tag{11}
$$

라고 하자. 그러면

$$
\exists A\in\mathcal A_2(t),\qquad A\xi=v
\tag{12}
$$

이다.

이를 보이기 위해 (5)의 절단 다항식 표현을 쓰자. $\xi$를 나타내는 다항식을 $X^lg$로 쓰되 $X\nmid g$라 하자. $\xi$가 $t^k$의 상에 속하지 않으므로 $l<k$이다. 한편 $v$를 나타내는 다항식을 $p$라 하면 $t^kv=0$에서

$$
X^Q\mid X^kp,\qquad X^{Q-k}\mid p
$$

를 얻는다.

시작벡터의 최초 차수가 가장 불리하게 $l=k-1$일 수 있다. 여기에 $X^2$을 곱하면 최초 차수는 $k+1$이다. 모든 허용 목표에 도달하려면 목표의 최초 가능한 차수 $Q-k$가 적어도 $k+1$이어야 한다. 이것이 $2k+1\leq Q$의 유래이다. 실제로 $Q=2k$라면 시작벡터 $X^{k-1}$에서 목표 $X^k$를 $X^2$의 배수로 만들 수 없다.

(11) 아래에서는 $Q-k\geq l+2$이므로 어떤 $m\geq0$과 $p'$에 대해

$$
p=X^{l+2+m}p'
$$

로 쓸 수 있다. $g$와 $X^Q$는 서로소이므로 다항식 $a,b$를 택하여

$$
aX^Q+bg=1
$$

로 만든다. 그러면 $X^Q$를 법으로

$$
X^2X^mp'b\cdot X^lg
\equiv X^{l+2+m}p'=p.
$$

따라서 $A=(X^2X^mp'b)(t)$가 (12)를 만족한다.

작은 계산으로 역다항식의 역할을 확인해 보자. 교육용 모형에서 $Q=9$, $k=4$로 놓고

$$
\xi=X^3(1+aX+bX^2),\qquad
v=X^5(1+cX+dX^2+eX^3)
$$

를 택한다. $X^2(1+rX+sX^2+uX^3)$을 곱하여 목표를 만들려면 여섯째부터 여덟째 차수의 계수가

$$
r+a,\qquad s+ar+b,\qquad u+as+br
$$

가 된다.

$(a,b,c,d,e)=(-2,-1,-1,-1,-1)$에서 목표 계수를 그대로 복사하여 $(r,s,u)=(-1,-1,-1)$로 놓으면 세 값은 $-3,0,2$이다. 상수항에서 벗어난 부분을 한 번만 빼서 고치면 일곱째 차수가 $-5$가 되고, 일차항만 고려한 역다항식을 쓰면 그 차수가 $-2$가 된다.

반면 앞 차수부터 순서대로

$$
r=c-a,\qquad s=d-ar-b,\qquad u=e-as-br
$$

로 결정하면 $(r,s,u)=(1,2,4)$이다. 실제로

$$
1-2=-1,\qquad
2-2-1=-1,\qquad
4-4-1=-1.
$$

이 순차 보정은 지정된 $405$개 격자점에서 모두 목표를 맞추었다. 일반 증명에서의 베주 항등식이 이 계산을 임의의 길이에 대해 수행한다. 다만 지금까지 얻은 것은 정확한 도달 가능성이다. 연산자의 노름을 제한하면 내적이 얼마나 남는지는 아직 알 수 없다.

**계산으로 비교하기 · 순환 블록에서 시작 벡터의 최초 비영 성분이 뒤쪽에 있을 때 이차 이상 다항식으로 목표 벡터의 모든 남은 좌표를 맞추려면 어떤 역다항식 보정이 필요한가?**

- 시작 차수만 이동하고 목표 계수를 그대로 사용 · 27 / 405 · 여섯째 차수의 목표 성분을 얻는다 위반 · a=-2, c=-1일 때 -3 ≠ -1
- 상수항에서 벗어난 부분을 한 번 빼서 보정 · 81 / 405 · 일곱째 차수의 목표 성분을 얻는다 위반 · a=-2, b=-1, c=-1, d=-1일 때 -5 ≠ -1
- 일차항만 반영한 역다항식으로 보정 · 135 / 405 · 일곱째 차수의 목표 성분을 얻는다 위반 · a=-2, b=-1, c=-1, d=-1일 때 -2 ≠ -1
- 남은 모든 차수에서 역다항식의 계수를 순차적으로 결정 · 405 / 405 · 이 범위에서 반례 미발견

블록의 다항식 표현에서 X의 9제곱을 0으로 놓고 Q=9, k=4로 정한다. 이는 2k+1≤Q의 경계이다. 시작 벡터는 X³(1+aX+bX²)이고 목표 벡터는 X⁵(1+cX+dX²+eX³)이다. 시작 벡터는 네 번째 거듭제곱의 상에 속하지 않고 목표 벡터는 네 번째 거듭제곱의 핵에 속한다. 사용할 연산자는 X²(1+rX+sX²+tX³)로 정한다. 증명의 서로소 관계에서 얻는 역다항식을 이 경우에 필요한 세 차수까지만 전개할 수 있다. 검사는 목표의 여섯째부터 여덟째 차수까지의 계수를 대상으로 한다. 다섯째 차수는 공통으로 맞춰져 있다. 이 실험은 정확한 도달 가능성만 다루며 연산자의 노름 정규화와 콤팩트성은 포함하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.IsBlock`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [`IspMinimal.Alg2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L47-L48) · [`IspMinimal.I1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [`IspMinimal.IsBlock.reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [`IspMinimal.sigma_rel_plus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L142-L148) · [`IspMinimal.sigma_rel_minus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L151-L157) · [`IspMinimal.x2E_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L244-L248)

## 5. 작은 섭동을 다항식에 대입할 때 드는 비용

새 블록 $S$를 복제 연산자 $L$에서 조금만 벗어나게 만들더라도, 다항식에 대입한 뒤의 차이가 작다고 곧바로 말할 수는 없다. 예를 들어 $X^j$의 경우 한 번의 섭동이 $j$번의 곱셈 중 어느 위치에서도 발생할 수 있다.

다항식 $p=\sum_jp_jX^j$에 대해 두 양을 도입하자.

$$
\ell_1(p)=\sum_j|p_j|,\qquad
\ell(p)=\sum_jj|p_j|.
$$

$\|A\|\leq1$이면 $\|A^j\|\leq1$이므로

$$
\|p(A)\|\leq\ell_1(p).
\tag{13}
$$

또 서로 다른 공간에 작용할 수도 있는 두 수축연산자 $A,B$와 그 공간을 잇는 유계 선형사상 $W$에 대해

$$
A^jW-WB^j
=\sum_{i=0}^{j-1}A^{j-1-i}(AW-WB)B^i
$$

이다. 따라서

$$
\begin{aligned}
\|A^jW-WB^j\|&\leq j\|AW-WB\|,\\
\|p(A)W-Wp(B)\|&\leq\ell(p)\|AW-WB\|.
\end{aligned}
\tag{14}
$$

같은 공간에서 $W=I$로 놓으면

$$
\|p(A)-p(B)\|\leq\ell(p)\|A-B\|.
\tag{15}
$$

문제는 (10)에서 연산자 노름을 제한했다는 사실만으로 다항식의 계수를 제한할 수 없다는 것이다. $t^q=0$이면 어떤 표현에 $X^q$의 임의의 배수를 더해도 대입 결과는 변하지 않는다. 따라서 모든 표현에 계수 상한을 요구할 수는 없다.

필요한 것은 각 연산자에 대해 계수가 제어되는 표현을 하나씩 고를 수 있다는 사실이다.

유한 차원 공간 $K$ 위의 $t$를 고정하고 선형사상

$$
\Phi:\mathbb C[X]\longrightarrow\mathcal L(K),
\qquad \Phi(p)=t^2p(t)
$$

를 생각하자. 그 상은 유한 차원이다. 상의 기저 $B_1,\ldots,B_s$를 택하고 $\Phi(p_i)=B_i$인 다항식 $p_i$를 미리 골라 둔다. $A=\sum_i a_i(A)B_i$로 쓰면 좌표함수의 연속성에 의해

$$
|a_i(A)|\leq c_i\|A\|
$$

인 상수 $c_i$가 존재한다. 이제 $p=\sum_i a_i(A)p_i$를 택하면

$$
\ell_1(p)+\ell(p)
\leq
\|A\|\sum_i c_i\bigl(\ell_1(p_i)+\ell(p_i)\bigr).
$$

따라서 각 $t$마다 실수 $L(t)\geq1$을 정하여

$$
\forall A\in\mathcal I_1(t),\quad
\exists p,\quad
A=t^2p(t),\qquad \ell_1(p)+\ell(p)\leq L(t)
\tag{16}
$$

이 되게 할 수 있다. 복제 연산자 $L$과 구별하기 위해 이후 계수 상한은 항상 인수를 붙여 $L(t)$로 쓴다.

특히

$$
\ell(X^2p)
=\sum_j(j+2)|p_j|
\leq2\bigl(\ell_1(p)+\ell(p)\bigr)
\tag{17}
$$

이다. 단계마다 다른 다항식을 선택하더라도 해당 단계의 계수 상한을 이용하여 섭동 비용을 결정할 수 있게 되었다.

이제 한 번의 확대에서 얻어야 할 결과를 정확히 적을 수 있다. 길이 $q\geq1$의 블록 $t$와

$$
\tau>0,\qquad \|t\|+\tau\leq1
$$

이 주어졌다고 하자. 어떤 $d\geq2$와 $\mathcal K$ 위의 길이 $q(d+1)$인 블록 $S$를 구성하여

$$
\|S-L\|\leq\tau,\qquad \|S\|\leq1
\tag{18}
$$

을 만족시키려 한다. 이와 동시에 다음 두 성질을 얻어야 한다.

첫째, 어떤 $\mu>0$이 존재하여

$$
\|v\|,\|w\|\leq2,\qquad
\|V_-v\|,\|V_+w\|\geq\frac12
$$

인 모든 $v,w$에 대해

$$
\exists A\in\mathcal I_1(S),\qquad
\operatorname{Re}\langle w,Av\rangle\geq\mu.
\tag{19}
$$

둘째, 모든 $A_+,A_-\in\mathcal I_1(t)$에 대해

$$
\exists G\in\mathcal I_1(S),\qquad
\|G-C(A_+,A_-)\|\leq24L(t)\tau.
\tag{20}
$$

(19)는 벡터쌍을 연결하는 성질이고 (20)은 두 연산자를 분리해 배치하는 성질이다. 중요한 차이는 $\mu$가 새 블록을 만든 뒤에 주어지지만, (20)의 비용에 들어가는 $L(t)$는 확대하기 전에 이미 정해져 있다는 점이다.

[`IspMinimal.l1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L54-L54) · [`IspMinimal.ell`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L57-L57) · [`IspMinimal.CoeffBound`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62) · [`IspMinimal.norm_aeval_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L204-L208) · [`IspMinimal.norm_pow_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L212-L234) · [`IspMinimal.norm_aeval_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [`IspMinimal.norm_aeval_sub_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L252-L254) · [`IspMinimal.exists_coeffBound'`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L285-L330) · [`IspMinimal.exists_coeffBound`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L333-L339) · [`IspMinimal.Lconst`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L342-L342) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [`IspMinimal.ell_X2_mul_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 6. 두 끝의 부호를 보존하면서 멱영성을 얻는 작은 승수

복제 연산자 $L$에 가까운 $S$를 만들면서 (9)의 $Z$도 $S$의 다항식으로 근사하려 한다. 이를 위해 먼저 $Z$에 가까운 보조연산자 $Y$를 만들고, 나중에

$$
S^q=\varepsilon Y,\qquad \varepsilon\ne0
\tag{21}
$$

이 되게 하자. 그러면 $Y=\varepsilon^{-1}S^q$이므로 $S$만으로 $Y$를 사용할 수 있다.

좌표를 한 칸 앞으로 보내는 이동을

$$
N(v_0,v_1,\ldots,v_d)=(0,v_0,\ldots,v_{d-1})
$$

라 하고

$$
Y=\operatorname{diag}(u_jt)+\eta N,\qquad \eta=\tau
\tag{22}
$$

로 놓는다. $u_0=-1$, $u_d=1$로 정하고 내부 승수 $u_j$를 작게 택하면 $Y$는 $Z$에 가까워진다. 이동항은 서로 다른 복사본을 연결하는 역할을 한다.

$d+1=D$라 쓰자. (21)에서 $S^{qD}=0$을 얻으려면 $Y^D=0$이 필요하다. 내부 승수를 모두 영으로 두는 가장 쉬운 선택을 시험해 보자.

$Y$와 $L$은 가환한다. 또한 $Y-u_jL$을 $j=0,1,\ldots,d$의 순서로 작용시키면 처음부터 한 좌표씩 사라진다. 이미 처음 $j$개 좌표가 영인 벡터에서는 이동항이 $j$번째 좌표로 아무것도 보내지 못하고, 그 좌표의 대각항은 $u_jL$을 빼면서 소거되기 때문이다. 따라서

$$
\prod_{j=0}^d(Y-u_jL)=0.
\tag{23}
$$

내부 승수가 모두 영이면 이 식은

$$
Y^D-L^2Y^{D-2}=0
$$

이 된다. $q\geq3$이면 $L^2$이 사라진다는 보장이 없다. 실제로 첫 좌표에 순환벡터 $x_0$만 넣은 벡터에 $L^2Y^{D-2}$를 작용시키면 $D-2$번째 좌표는 $\eta^{D-2}t^2x_0\ne0$이다. 이 경우 $Y^D$도 영이 아니다.

(23)의 전개를 바꾸어야 한다. 다항식

$$
P(X)=\prod_{j=0}^d(1-u_jX)=\sum_{j=0}^DP_jX^j
$$

를 생각하면 가환성에 의해

$$
\prod_{j=0}^d(Y-u_jL)=\sum_{j=0}^DP_jL^jY^{D-j}.
\tag{24}
$$

$L^q=0$이므로 $j\geq q$인 항은 저절로 사라진다. 따라서 충분한 조건은

$$
P(X)\equiv1\pmod{X^q}.
\tag{25}
$$

양 끝에서 이미 $1-X^2$이라는 인자를 사용했으니, 내부에서 그 역을 낮은 차수까지 구현해야 한다. 동시에 모든 내부 승수가 작아야 한다.

먼저 $q=5$이고 허용 크기가 $1/m$인 모형을 보자. 내부 인자의 곱을 $G^n$으로 놓고

$$
G=1+aX^2+bX^4
$$

로 택한다. $(1-X^2)G^n$의 이차항과 사차항은 각각

$$
na-1,\qquad nb+\frac{n(n-1)}2a^2-na
\tag{26}
$$

이다.

$m=2$일 때 $G=1+X^2+X^4$를 한 번 사용하면 두 계수가 사라진다. 그러나 이 다항식의 근은 절댓값이 $1$이어서 역근의 절댓값도 $1$이다. 허용 크기 $1/2$를 넘는다.

이번에는 $n=33$, $a=1/33$, $b=0$으로 놓자. 작은 이차 인자를 여러 번 사용한 것이다. 이차항은 사라지지만 사차항은

$$
\frac{33\cdot32}{2\cdot33^2}-1
=-\frac{17}{33}
$$

이다. 작은 인자를 반복하는 과정에서 새로 생기는 교차항을 보정해야 한다.

(26)을 동시에 영으로 만드는 값은

$$
a=\frac1n,\qquad b=\frac{n+1}{2n^2}.
$$

이는 $(1-X^2)^{-1/n}$을 사차항까지 전개한 결과이다. 실험에서는 $n=2m^4+1$을 택한 이 방법이 다섯 격자점에서 모두 조건을 만족했다.

이제 임의의 $q\geq1$과 허용 크기 $r>0$에 대해 같은 원리를 증명하자. 다음과 같이 정한다.

$$
\delta=\min(r,1),\qquad
h=\left\lfloor\frac{q-1}{2}\right\rfloor,\qquad
\nu>h(\delta^{-2})^h,
$$

여기서 $\nu$는 양의 정수이다. 형식적 이항급수를 이용해 다항식

$$
G(X)=\sum_{i=0}^h
\binom{-1/\nu}{i}(-X^2)^i
\tag{27}
$$

를 만든다.

절단하기 전에는 형식적 멱급수의 항등식

$$
\bigl((1+X)^{-1/\nu}\bigr)^\nu(1+X)=1
$$

이 성립한다. $h$차까지의 계수만 남겨도 곱의 $h$차 이하 계수에는 영향이 없다. 그다음 $X$에 $-X^2$을 대입하면

$$
X^{2(h+1)}\mid G(X)^\nu(1-X^2)-1.
\tag{28}
$$

$2(h+1)\geq q$이므로 합동 조건을 만족한다. 여기에는 멱급수의 해석적 수렴을 사용할 필요가 없다.

남은 문제는 $G$의 근이다. $i\geq1$이면

$$
\left|\binom{-1/\nu}{i}\right|
=\frac{(1/\nu)(1/\nu+1)\cdots(1/\nu+i-1)}{i!}
\leq\frac1\nu.
$$

만약 $G(\rho)=0$이고 $|\rho|<\delta^{-1}$이라면 상수항이 $1$이라는 사실로부터

$$
1\leq\sum_{i=1}^h
\left|\binom{-1/\nu}{i}\right||\rho|^{2i}
\leq\frac{h(\delta^{-2})^h}{\nu}<1
$$

이라는 모순을 얻는다. 따라서 모든 근의 역수는 절댓값이 $\delta$ 이하이다.

$G(0)=1$이므로 복소수 위에서 중복도를 포함하여

$$
G(X)=\prod_{\rho}(1-\rho^{-1}X)
$$

로 인수분해할 수 있다. 이 인자들을 $\nu$번 반복하면 내부 승수의 목록을 얻는다. 각 승수의 절댓값은 $r$ 이하이고, 양 끝에 $-1,1$을 붙이면 (28)에 의해 (25)가 성립한다. 승수 영을 원하는 만큼 추가해도 곱은 변하지 않는다.

특히 $d\geq2q$가 되게 할 수 있다. 이 길이의 의미는 곧 드러난다. 작은 승수를 얻는 대가는 복사본의 수가 매우 커질 수 있다는 것이다. 이후 증명에는 차원의 효율적인 상한이 필요하지 않다.

**계산으로 비교하기 · 양 끝 승수를 −1과 1로 정한 상태에서 내부 승수를 작게 유지하면서 곱의 낮은 차수 항을 어떻게 소거할 수 있는가?**

- 내부 승수를 모두 0으로 선택 · 0 / 5 · 전체 곱의 이차항이 사라진다 위반 · -1 ≠ 0
- 역급수를 사차항까지 한 번에 보정 · 1 / 5 · 사차 보정 인자의 역근 크기가 허용 범위에 있다 위반 · m=2일 때 1 \> 1/16
- 작은 이차 보정 인자를 반복 · 0 / 5 · 전체 곱의 사차항이 사라진다 위반 · m=1일 때 -2/3 ≠ 0
- 분수 지수의 이항급수를 사차항까지 절단하여 반복 · 5 / 5 · 이 범위에서 반례 미발견

q=5와 허용 크기 1/m을 택한다. 양 끝 인자의 곱은 1−X²이다. 내부 인자의 곱을 G의 n제곱으로 나타내고 G=1+aX²+bX⁴로 둔다. 증명의 절단 이항급수에서는 절단에 쓰는 지수가 2이고 반복 횟수는 2m⁴+1이다. 전체 곱의 상수항은 1이고 홀수차 항은 0이므로 이차항과 사차항의 소거가 X의 5제곱에 관한 합동 조건이다. b가 양수인 후보에서는 a²이 4b보다 작아 X²에 관한 두 근이 서로 켤레이며 각 역근의 절댓값의 네제곱이 b이다. b가 0인 후보에서는 역근의 절댓값의 제곱이 a이다. 따라서 아래 두 크기 검사는 이 후보군에서 내부 승수의 조건을 판별한다. 필요한 길이는 승수 0을 추가할 수 있으므로 별도로 비교하지 않는다. 임의의 q에 대한 근의 추정과 인수분해의 존재 증명은 생략한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.norm_choose_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L91-L102) · [`IspMinimal.binomialSeries_inv_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L114-L121) · [`IspMinimal.trunc_pow_mul`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L134-L141) · [`IspMinimal.gPoly`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L158-L159) · [`IspMinimal.gPoly_dvd`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L162-L164) · [`IspMinimal.gPoly_inv_root_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L200-L225) · [`IspMinimal.eq_prod_one_sub_inv_roots`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L231-L263) · [`IspMinimal.rootsGood_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L283-L287) · [`IspMinimal.exists_multipliers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L297-L353) · [`IspMinimal.flagProd_eq_homog`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L108-L115) · [`IspMinimal.homogenise`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L117-L136) · [`IspMinimal.yOp_pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190)

## 7. 짧은 사슬들을 하나의 긴 사슬로 연결하기

앞 절에서 얻은 승수들을 $r=\tau$에 대해 사용하자. $Y$는 (22)로 정의하고 $D=d+1$로 놓는다. (23), (24), (25)를 결합하면

$$
Y^D=0,\qquad L^q=0,\qquad YL=LY.
\tag{29}
$$

이제 두 연산자의 작용을 동시에 볼 수 있는 기저를 찾자. 처음 좌표에만 $x_0$를 넣은 벡터를 $e$라 하고

$$
b_{a,i}=L^aY^ie,\qquad
0\leq a<q,\quad 0\leq i<D
\tag{30}
$$

로 놓는다.

$Y$를 한 번 작용할 때 좌표는 최대 한 칸만 앞으로 나간다. 따라서 $Y^ie$는 $i$보다 뒤의 좌표에서 영이고, $i$번째 좌표에서는 정확히 $\eta^ix_0$이다. 그 좌표에 도달하려면 매번 이동항을 선택해야 하기 때문이다.

그러므로 $b_{a,i}$의 $i$번째 좌표는 $\eta^it^ax_0$이다. $i$보다 앞의 좌표들을 이미 생성했다고 가정하면, 그 성분을 빼고 $\eta^i\ne0$으로 나누어 $i$번째 좌표에만 $t^ax_0$를 넣은 벡터를 얻는다. $a=0,\ldots,q-1$을 모두 쓰면 $i$번째 복사본 전체를 생성한다.

좌표에 대한 귀납법으로 (30)이 $\mathcal K$를 생성한다. 벡터 수가 $\dim\mathcal K=qD$와 같으므로 기저이다.

이 기저에서 $L$은 각 $i$마다

$$
b_{0,i}\longmapsto b_{1,i}\longmapsto\cdots
\longmapsto b_{q-1,i}\longmapsto0
$$

이라는 짧은 사슬을 만든다. 우리는 이 사슬들을 하나로 연결하면서 $S^q=\varepsilon Y$도 얻어야 한다.

작은 모형에서 연결 위치의 차이를 살펴보자. $q=2$, $D=3$으로 놓고 $Y$에 해당하는 사슬 이동을 $\Phi b_{a,i}=b_{a,i+1}$로 쓴다. 범위를 벗어난 벡터는 영이다. 후보 연산자를

$$
\begin{aligned}
Sb_{0,i}&=b_{1,i}+p\,b_{0,i+1},\\
Sb_{1,i}&=r\,b_{0,i+1}+s\,b_{1,i+1}
\end{aligned}
$$

로 두면

$$
S^2b_{0,i}
=r\,b_{0,i+1}+(p+s)b_{1,i+1}+p^2b_{0,i+2}.
$$

어느 위치에서나 같은 이동을 더하는 $p=s=\varepsilon$, $r=0$은 다음 사슬의 첫 벡터로 연결하는 항이 없다. 실제로 $S^5b_{0,0}$의 마지막 방향 계수는 $r^2=0$이다. $p=-s=\varepsilon$, $r=\varepsilon$으로 바꾸면 $p+s$는 사라지지만 $p^2$은 남는다. $\tau=1/64$, $\varepsilon=\tau/2$에서 이 후보의 거듭제곱 오차 검사값은 $1/134217728$이다. 작더라도 (21)의 정확한 등식에는 부족하다.

$p=s=0$, $r=1$로 놓으면 연결은 정확하지만 이 모형의 정규직교기저에서 섭동의 제곱노름이 $1$이다. 허용치 $1/4096$을 훨씬 넘는다. $p=s=0$, $r=\varepsilon$으로 작게 연결하는 후보는 네 격자점에서 모두 조건을 만족했다.

이 실험의 $D=3$은 $q=2$일 때 앞 절의 $d\geq2q$를 만족하지 않는다. 사슬 연결 자체를 분리한 모형이기 때문이다. 실제 기저 (30)이 정규직교라는 보장도 없다. 일반적인 구성은 두 문제를 다음과 같이 처리한다.

기저 위에서 선형사상 $R$을

$$
Rb_{a,i}=
\begin{cases}
0& a<q-1,\\
Y^{i+1}e& a=q-1
\end{cases}
$$

로 정의한다. 유한 차원이므로 $R$은 유계이다. 이제

$$
S=L+\varepsilon R,\qquad
\varepsilon=\frac{\tau}{\|R\|+1}>0
\tag{31}
$$

로 정한다. 그러면 $\|S-L\|\leq\tau$이고

$$
\|S\|\leq\|t\|+\tau\leq1.
$$

사슬의 마지막 위치를 지나기 전에는 $S$와 $L$의 작용이 같다. 마지막 위치에서는 다음 사슬의 첫 벡터에 $\varepsilon$을 곱하여 보낸다. 따라서

$$
S^qY^ie=\varepsilon Y^{i+1}e.
$$

임의의 $a<q$에 대해 $b_{a,i}=S^aY^ie$이므로

$$
\begin{aligned}
S^qb_{a,i}
&=S^aS^qY^ie\\
&=\varepsilon L^aY^{i+1}e
=\varepsilon Yb_{a,i}.
\end{aligned}
$$

마지막 등식에는 $L$과 $Y$의 가환성을 썼다. 기저 전체에서 성립하므로 (21)을 얻는다.

이제

$$
S^{qD}=\varepsilon^DY^D=0,\qquad
S^{a+qi}e=\varepsilon^ib_{a,i}.
$$

$\varepsilon$이 영이 아니므로 $e$의 다항식 궤도가 기저 (30)을 모두 생성한다. 차원과 멱영성, 순환성을 함께 이용하면 $S$는 길이 $qD$인 하나의 블록이다.

**계산으로 비교하기 · 여러 멱영 사슬을 하나의 순환 블록으로 연결하면서 정해진 거듭제곱 관계와 작은 섭동 조건을 동시에 만족시키려면 어느 위치를 연결해야 하는가?**

- 모든 사슬 위치에 같은 방향의 이동을 추가 · 0 / 4 · 여섯 차원의 마지막 기저 방향까지 순환 궤도가 도달한다 위반 · 0 = 0
- 끝과 시작을 크기 조정 없이 연결 · 1 / 4 · 섭동의 두 열의 노름이 각각 허용 크기 이하이다 위반 · tau=1/64일 때 1 \> 1/4096
- 끝과 시작을 연결하고 두 위치에 반대 방향 보정을 추가 · 0 / 4 · 두 번 작용한 결과가 모든 기저 벡터에서 eps Φ와 일치한다 위반 · tau=1/64일 때 1/134217728 ≠ 0
- 각 사슬의 끝에서 다음 사슬의 시작으로만 작은 연결을 추가 · 4 / 4 · 이 범위에서 반례 미발견

사슬 구성 정리에서 q=2, D=3인 경우를 취한다. 기저 벡터를 b0j와 b1j로 쓰며 j는 0부터 2까지이다. L은 b0j를 b1j로 보내고 b1j를 0으로 보낸다. Φ는 첫 번째 지표를 유지하면서 j를 하나 증가시키며 범위 밖의 벡터는 0이다. 후보 S는 b0j를 b1j+p b0,j+1로, b1j를 r b0,j+1+s b1,j+1로 보낸다. eps는 S²=eps Φ에서 요구하는 영이 아닌 계수이다. 다섯 번째 거듭제곱에서 b00의 마지막 성분은 r²이고 여섯 번째 거듭제곱은 0이다. 섭동의 크기를 계산할 때만 이 기저가 정규직교한다고 가정한다. 이때 두 열의 제곱노름과 그람 행렬의 행렬식으로 노름 상한을 검사할 수 있다. 실제 증명은 기저의 직교성을 가정하지 않고 구성한 R의 연산자 노름에 따라 eps를 선택한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.yOp_commute`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L143-L150) · [`IspMinimal.flagProd_apply_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L164-L178) · [`IspMinimal.yOp_pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190) · [`IspMinimal.yOp_pow_sing_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L232-L264) · [`IspMinimal.span_lift_yOp`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L276-L322) · [`IspMinimal.finrank_Pw`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L203-L205) · [`IspMinimal.exists_chain`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [`IspMinimal.exists_S`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427-L437) · [`IspMinimal.step_eps`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L32-L39) · [`IspMinimal.isBlock_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L427-L439) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 8. 처음 좌표에서 마지막 좌표로 도달하기

길이 $qD$의 새 블록 $S$를 얻었다. 이제 처음 좌표가 비영인 벡터 $\xi$와 마지막 좌표가 비영인 벡터 $\zeta$를 택하자.

목표벡터 $v$를 마지막 좌표에만 $\zeta_d$를 넣은 벡터로 정하면, $A\xi=v$인 연산자에 대해

$$
\langle\zeta,A\xi\rangle=\|\zeta_d\|^2>0
$$

이다. 여기서 $\xi$가 순환벡터라는 가정은 없다. 앞서 증명한 도달 조건 (11)을 이용하려면 알맞은 $k$를 찾아야 한다.

핵심은 처음 좌표로는 이동항이 들어오지 않고 마지막 좌표에서 출발한 이동항은 공간 밖으로 사라진다는 사실이다. 모든 $z\in\mathcal K$에 대해

$$
(Y^qz)_0=u_0^qt^qz_0=0.
$$

한편 마지막 좌표에만 지지된 $v$에 대해서도

$$
Y^qv=0
$$

이다. 그런데 (21)에서

$$
S^{q^2}=(S^q)^q=\varepsilon^qY^q
$$

를 얻는다. 따라서

$$
\xi\notin\operatorname{Im}S^{q^2},
\qquad
v\in\ker S^{q^2}.
$$

여기서 $k=q^2$을 택하게 된다. 길이 조건은

$$
2q^2+1\leq q(d+1)
$$

이어야 한다. $d\geq2q$와 $q\geq1$이면 오른쪽은 $2q^2+q$ 이상이다. 앞에서 승수 영을 추가하며 확보한 길이가 바로 이 조건을 보장한다.

도달 정리를 적용하면 어떤 $A\in\mathcal A_2(S)$에 대해 $A\xi=v$이다. 특히 양 끝의 해당 좌표가 비영인 모든 벡터쌍에 대해 비영 내적을 만들 수 있다.

이제 연산자의 노름과 내적의 방향을 함께 조절해야 한다. 일반적으로 $z=\langle w,Av\rangle\ne0$이면

$$
A'=\frac{\overline z}{|z|\|A\|}A
$$

로 놓자. 그러면 $A'\in\mathcal I_1(S)$이고

$$
\operatorname{Re}\langle w,A'v\rangle
=\frac{|z|}{\|A\|}>0.
\tag{32}
$$

복소 위상까지 맞추는 까닭은 나중에 여러 내적을 평균할 때 서로 상쇄되는 것을 막기 위해서이다.

이 조정을 첫 블록의 작은 모형에서 확인할 수 있다. $q=1$, $t=0$, $d=2$이면 세 좌표 이동 $N$을 이용하여

$$
S=\frac{\tau^2}{1+\tau}N
$$

으로 만들 수 있다. 실수 $a,b,c,h$와 절댓값 $1$인 복소수 $\omega$를 사용하여

$$
v=(a,b,0),\qquad
w=(bc,-ac,h\omega)
$$

로 놓자. $\langle w,v\rangle=0$이고 $N^2v=(0,0,a)$이다. 따라서

$$
\operatorname{Re}\langle w,N^2v\rangle
=ah\operatorname{Re}\omega,\qquad
\operatorname{Re}\langle w,\omega N^2v\rangle=ah.
$$

예를 들어 $a=h=3/8$, $b=c=-1$, $\omega=1$이면 한 번 이동한 내적의 실수부는

$$
-a^2c+bh=-\frac{15}{64}.
$$

더구나 $N$은 이 모형에서 $\mathcal A_2(S)$에 속하지 않는다. $\omega=-i$로 바꾸면 $S^2$과 $N^2$ 모두 내적의 실수부가 영이다. $S^2$을 그대로 쓰는 방법은 크기까지 작아 지정된 $810$개 점에서 전부 목표 하한에 미달했다. 노름만 맞춘 $N^2$도 $540$개 점에서 하한에 미달했다. 위상을 함께 맞추면 모든 점에서 실수부가 $1/8$ 이상이었다.

이 $1/8$은 모형의 하한이다. 일반 블록에서는 (32)의 값이 벡터쌍에 따라 얼마든지 달라질 수 있으므로 별도의 균일화 과정이 필요하다.

다음 집합을 생각하자.

$$
\mathcal D=
\left\{(v,w):
\|v\|,\|w\|\leq2,\
\|V_-v\|,\|V_+w\|\geq\frac12
\right\}.
$$

유한 차원에서 닫히고 유계이므로 콤팩트하다. 자연수 $n$마다 열린집합

$$
U_n=
\left\{(v,w):
\exists A\in\mathcal I_1(S),\
\operatorname{Re}\langle w,Av\rangle>\frac1{n+1}
\right\}
$$

을 정의한다. 고정된 $A$에 대한 내적의 연속성으로 각 $U_n$은 열려 있다. (32)에 의해 이들은 $\mathcal D$를 덮으며 $U_n\subseteq U_{n+1}$이다.

콤팩트성으로 유한 부분덮개를 얻고 그중 가장 큰 지수를 택하면 하나의 $U_n$이 $\mathcal D$ 전체를 덮는다. $\mu=1/(n+1)$로 정하면 (19)가 성립한다.

여기서 양화 순서를 기억하자. 새 블록마다 하나의 $\mu>0$을 정할 수 있으며, 그 뒤에 주어지는 각 벡터쌍에 대해 알맞은 $A$를 선택한다. 모든 단계에 공통인 $\mu$를 얻었다는 주장은 없다.

**계산으로 비교하기 · 불변부분공간에서 얻을 수 있는 직교 벡터쌍을 배제하려면 작은 이동 연산자의 어떤 다항식을 택해야 내적의 실수부에 균일한 양의 하한을 얻을 수 있는가?**

- 한 번 이동한 뒤 노름 정규화 · 0 / 810 · 다항식에 일차항이 없어 앞의 두 차수가 모두 사라진다 위반 · 1 ≠ 0
- 두 번 이동한 다항식 그대로 사용 · 0 / 810 · 내적의 실수부가 양 끝 좌표 조건에서 얻는 하한 이상이다 위반 · a=3/8, b=-1, c=-1, h=3/8, t=-1, tau=1/8일 때 0 \< 1/8
- 두 번 이동한 뒤 노름만 정규화 · 270 / 810 · 내적의 실수부가 양 끝 좌표 조건에서 얻는 하한 이상이다 위반 · a=3/8, b=-1, c=-1, h=3/8, t=-1일 때 0 \< 1/8
- 두 번 이동한 뒤 노름과 복소 위상 조정 · 810 / 810 · 이 범위에서 반례 미발견

사전 실험의 순위는 Graph, Orbit, Ritz 순이며 선택된 Graph는 임의의 연산자에서 불변 그래프를 찾는 긍정 방향의 제안이다. 일반적인 그래프 방정식의 가해성과 압축 밖의 누출 제어는 미해결 과제로 남았다. 실제 증명은 ℓ² 위에 연산자 하나를 구성하고 모든 다항식에 대한 직교 관계를 배제하는 부정 방향으로 진행한다. 이 실험과 이후 실험의 구체적인 구성은 증명을 읽은 뒤에 얻은 가설이다. 첫 단계의 보조정리에서 q=1, d=2, 이전 연산자가 0인 경우를 취한다. N은 세 좌표의 전진 이동이고 S는 N의 tau²/(1+tau)배이다. v=(a,b,0), w=(bc,−ac,h(r+si))로 두며 r과 s는 단위원 위의 유리수 좌표이다. 두 벡터는 직교하고 노름이 2 이하이며 필요한 양 끝 좌표의 크기 조건을 만족한다. l, yr, yi는 각각 N의 계수와 N²의 복소 계수의 실수부 및 허수부이다. 각 후보에서 두 차수 중 하나만 사용하므로 normSq는 정확한 연산자 노름의 제곱이다. 양 끝 좌표의 크기 조건으로부터 얻는 곱의 하한 1/8을 이 모형의 목표로 삼는다. 일반 블록에서의 공통 하한은 콤팩트성으로 얻으며 이 수치로 고정되지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.baseLevel`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [`IspMinimal.step_eps`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L32-L39) · [`IspMinimal.yOp_pow_apply_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L200-L203) · [`IspMinimal.yOp_pow_sing_last`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L226-L229) · [`IspMinimal.IsBlock.reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [`IspMinimal.inner_sing`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L237-L244) · [`IspMinimal.qual_reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [`IspMinimal.rescale_phase`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L65-L81) · [`IspMinimal.reach_of_qual`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 9. 두 다항식 연산자를 한 다항식으로 분리해 놓기

이제 한 단계 확대의 두 번째 목표 (20)을 증명하자. 이전 단계에서 $A_+,A_-\in\mathcal I_1(t)$가 주어졌다. (16)에 의해

$$
A_\pm=t^2p_\pm(t),\qquad
\ell_1(p_\pm)+\ell(p_\pm)\leq L(t)
$$

인 표현을 택할 수 있다.

먼저 (9)의 이상적인 분리식을

$$
F_\pm=\frac{Z^2\pm LZ}{2}
$$

로 쓰자. $F_+$는 마지막 좌표에만 $t^2$을, $F_-$는 처음 좌표에만 $t^2$을 놓는다. 그러므로

$$
C(A_+,A_-)=p_+(L)F_++p_-(L)F_-.
\tag{33}
$$

실제로 사용할 수 있는 연산자는 $S$의 다항식이어야 한다. $L,Z$를 각각 근사하는 $S,Y$를 이용하여

$$
W_\pm=\frac{Y^2\pm SY}{2}
$$

를 만들자. (21)에 의해

$$
W_\pm
=\frac12\left(\varepsilon^{-2}S^{2q}
\pm\varepsilon^{-1}S^{q+1}\right).
\tag{34}
$$

$2q\geq2$, $q+1\geq2$이므로 $W_\pm\in\mathcal A_2(S)$이다. 이차 인자를 갖는 연산자로 시작한 덕분에 새 분리식도 같은 집합에 들어간다.

내부 좌표의 소거가 얼마나 중요한지는 좌표별 모형에서도 드러난다. 이전 블록을 세 차원 이동의 $(1-\tau)$배로 두고 잔여 다항식 $p_+,p_-$를 각각 실수 상수 $a_+,a_-$로 제한하자. $Y^2,SY,S^2$의 선형결합으로 두 끝의 값을 맞추려 한다.

부호에 대한 일차 보간은 $S^2$의 계수가 $(a_++a_-)/2$이고, 합과 차를 각각 제곱하는 방식은 그 계수가 $(a_++a_-)/4$이다. 두 방식 모두 이상적인 양 끝은 맞추지만 내부에 $S^2$의 일부가 남는다.

$a_+=a_-=-1$, $\tau=1/256$이고 모형의 두 섭동 방향을 모두 $-1$로 정하면 첫 방식의 내부 계수는 $-1$, 둘째 방식은 $-1/2$이다. 정규화 후 전체 오차는 각각

$$
\frac{16129}{17152},\qquad
\frac{8065}{17152}
$$

로, 허용치 $24\tau=3/32$를 넘는다. (34)처럼 제곱항과 혼합항만 남기면 내부의 이상적인 값은 영이 된다.

그러나 이 후보도 정규화하지 않은 채로는 같은 점에서 노름이 $66049/65536$이다. 오차가 작다는 사실만으로 단위 공 안에 있다는 결론은 나오지 않는다. 이 문제까지 해결하는 일반 추정을 구해 보자.

내부 승수의 절댓값과 이동항의 크기가 모두 $\tau$ 이하이고 $\|t\|\leq1$이므로

$$
\|Y-Z\|\leq2\tau,\qquad
\|Y\|\leq2,\qquad \|Z\|\leq1.
$$

또한 $\|S-L\|\leq\tau$, $\|S\|\leq1$이다. 곱의 차를 순서를 보존하여 전개하면

$$
Y^2-Z^2=Y(Y-Z)+(Y-Z)Z,
$$

$$
SY-LZ=S(Y-Z)+(S-L)Z.
$$

따라서

$$
\|Y^2-Z^2\|\leq6\tau,\qquad
\|SY-LZ\|\leq3\tau,
$$

이고

$$
\|W_\pm-F_\pm\|\leq\frac92\tau.
\tag{35}
$$

한쪽 끝에 대한 다항식까지 포함하면

$$
\begin{aligned}
&\|p_\pm(S)W_\pm-p_\pm(L)F_\pm\|\\
&\quad\leq
\|p_\pm(S)\|\,\|W_\pm-F_\pm\|
+\|p_\pm(S)-p_\pm(L)\|\,\|F_\pm\|\\
&\quad\leq\left(\frac92+1\right)L(t)\tau.
\end{aligned}
$$

여기에는 (13), (15), (16)과 $\|F_\pm\|\leq1$을 사용했다.

이제

$$
G_0=p_+(S)W_++p_-(S)W_-,
\qquad
\beta=12L(t)\tau
$$

로 놓자. 두 끝의 오차를 더하면

$$
\|G_0-C(A_+,A_-)\|\leq\beta.
$$

$G_0$는 $\mathcal A_2(S)$에 속한다. 한편 $C=C(A_+,A_-)$는 서로 다른 좌표에 두 수축연산자를 놓은 것이므로 $\|C\|\leq1$이다. 따라서 $\|G_0\|\leq1+\beta$이고

$$
G=\frac{G_0}{1+\beta}
$$

로 정하면 $G\in\mathcal I_1(S)$이다. 정규화에 따른 오차까지 계산하면

$$
\begin{aligned}
\|G-C\|
&=\frac{\|(G_0-C)-\beta C\|}{1+\beta}\\
&\leq\frac{2\beta}{1+\beta}
\leq24L(t)\tau.
\end{aligned}
\tag{36}
$$

이것으로 (20)을 얻었다.

좌표별 실험에서는 정규화 전 후보가 $324$개 중 $116$개 점에서 단위 공 조건을 위반했고, 전체 합을 정규화한 후보는 모두 통과했다. 이 실험에는 좌표 사이의 이동과 정확한 거듭제곱 관계 (21)가 들어 있지 않다. 실제 연산자의 다항식 소속은 (34)가, 연산자 노름 오차는 (35), (36)이 보장한다.

**계산으로 비교하기 · 서로 다른 두 다항식 연산자를 양 끝 좌표에 배치할 때 내부 좌표를 소거하고 섭동 이후에도 단위 공의 조건을 유지하려면 어떤 이차 결합이 필요한가?**

- 양 끝의 부호에 대한 일차 보간 · 108 / 324 · 섭동과 정규화 이전에 내부 좌표가 사라진다 위반 · ap=-1, am=-1일 때 -1 ≠ 0
- 합과 차를 각각 제곱하여 분리 · 108 / 324 · 섭동과 정규화 이전에 내부 좌표가 사라진다 위반 · ap=-1, am=-1일 때 -1/2 ≠ 0
- 제곱항과 혼합항으로 분리한 뒤 크기를 유지 · 208 / 324 · 섭동 이후 결합한 연산자의 노름이 1 이하이다 위반 · ap=-1, am=-1, tau=1/256, u=-1, v=-1일 때 66049/65536 \> 1
- 제곱항과 혼합항으로 분리한 뒤 전체 합을 정규화 · 324 / 324 · 이 범위에서 반례 미발견

이전 연산자를 세 차원 이동 N의 x배로 두고 x=1−tau로 정한다. 두 다항식의 나머지 인자는 실수 상수 ap와 am으로 제한하여 계수 상한으로 1을 쓸 수 있게 한다. 이상적인 좌표에서 S와 y의 N 계수는 각각 x와 부호가 붙은 x이며 내부에서는 y의 계수가 0이다. 후보는 y², Sy, S²의 선형결합이고 각 계수는 aa, ab, bb이다. 섭동된 계수는 S에서 tau v만큼, y에서 2tau u만큼 변화시킨다. 이는 증명에서 사용하는 두 노름 오차의 범위에 있는 좌표별 모형이다. scale은 합친 연산자의 정규화 계수이다. 단위 공 조건과 24tau 오차를 정규화 뒤에 검사한다. 실제 증명에서는 S의 q제곱과 y의 정확한 관계를 이용하여 다항식 소속을 증명하며 여기서는 그 관계와 좌표 사이 이동을 생략한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.sigma`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L103-L103) · [`IspMinimal.Zop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L106-L106) · [`IspMinimal.sigma_rel_plus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L142-L148) · [`IspMinimal.sigma_rel_minus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L151-L157) · [`IspMinimal.x2E_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L244-L248) · [`IspMinimal.Wop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L113-L114) · [`IspMinimal.Wop_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L230-L240) · [`IspMinimal.norm_y_sub_Z_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L203-L227) · [`IspMinimal.norm_yOp_le_two`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L192-L200) · [`IspMinimal.norm_W_sub_aux`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L54-L83) · [`IspMinimal.norm_W_sub_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L251-L268) · [`IspMinimal.split_one_sign`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L273-L304) · [`IspMinimal.norm_sepOp_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L305-L312) · [`IspMinimal.split`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L310-L378) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 10. 어느 단계의 양의 하한도 잃지 않도록 오차를 정하기

한 번의 확대를 무한히 반복하자. 처음 자료는

$$
K_0=\mathbb C,\qquad T_0=0,\qquad q_0=1,
\qquad \tau_0=\mu_0=1
$$

로 둔다. $T_0$는 $1$을 순환벡터로 갖는 길이 $1$의 블록이다. $\mu_0$는 이후 오차 추정에도 사용할 초기값이다.

단계 $n$의 공간과 연산자를 $K_n,T_n$이라 하자. 이전에 얻은 모든 양의 하한을 $\mu_0,\ldots,\mu_n$이라 쓰고, 다음 확대에 허용할 섭동 크기를 $\tau_{n+1}$이라 쓰자.

단순히 $\tau_{n+1}=\tau_n/2$로 놓으면 섭동 크기의 합은 유한하다. 하지만 실제 분리 비용은

$$
\gamma_{n+1}=24L(T_n)\tau_{n+1}
\tag{37}
$$

이다. 계수 상한 $L(T_n)$이 증가할 수 있으므로 섭동 크기의 합만으로는 이 비용의 합을 제어할 수 없다. 또한 새로 얻는 $\mu_{n+1}$과 이전 하한 사이에는 단조성이 주어지지 않는다.

어느 하한을 보존해야 하는지 잠시 생각해 보자. 나중에 불변부분공간을 가정하여 두 벡터를 고르면, 그 벡터들이 충분히 잘 근사되는 단계에서 도달 성질을 사용할 것이다. 구성하는 지금은 그 단계가 어디인지 모른다. 모든 과거 단계의 하한을 보존해야 한다.

이 차이를 살펴보기 위한 유한 모형에서는 첫 도달 하한을 $m$으로 고정하고 이후 두 번의 분리와 한 번의 극한 전달을 비교했다. 세 단계의 비용을 $g_2,g_3,g_4$라고 하자. 사영 잔차 두 개의 노름의 합은 $mr$로 표현했다. 검사하려는 마지막 여유는

$$
\frac m2-(g_2+g_3+g_4)-2mr
$$

이다.

세 단계의 하한이 모두 $1/8$이고 계수 상한도 변하지 않으며 $r=0$인 점에서, 이 모형의 단순 반감 방식은

$$
g_2+g_3+g_4
=\frac1{16}+\frac1{32}+\frac1{64}
=\frac7{64}
$$

를 준다. 목표 상한 $7m/32=7/256$보다 크고 마지막 여유는 $-3/64$이다.

직전 하한만 반영하는 방법에도 문제가 있다. 하한이 차례로 $1/64,1/8,1/8$이고 두 후속 계수 상한의 배율이 $8,1$이며 $r=7/64$인 경우, 세 비용의 합은 $21/4096$이다. 따라서

$$
\frac1{128}-\frac{21}{4096}
-2\cdot\frac1{64}\cdot\frac7{64}
=-\frac3{4096}.
$$

첫 번째 하한에 비해 뒤의 하한들이 커지면서 앞서 필요했던 작은 비용을 유지하지 못했다.

첫 하한만 계속 기준으로 쓰는 후보는 실험의 마지막 양성 조건을 모두 통과했다. 그러나 하한이 $1/8,1/8,1/64$인 점에서는 모든 과거 하한에 대한 배분 조건을 기준의 $8$배까지 위반했다. 이 결과는 첫 하한만 쓰는 방법 자체의 불가능성을 뜻하지 않는다. 첫 단계가 어디가 될지 모르는 일반 증명에 필요한 충분조건을 보장하지 못한다는 뜻이다.

실제 구성에서는

$$
m_n=\min_{0\leq i\leq n}\mu_i
$$

를 보관하고

$$
\boxed{
\tau_{n+1}=
\min\left\{
\frac{\tau_n}{2},
\frac{2^{-n-3}m_n}{24L(T_n)}
\right\}
}
\tag{38}
$$

로 정한다. 유한 개의 양수의 최솟값이고 $L(T_n)\geq1$이므로 $\tau_{n+1}>0$이다. 새 단계의 하한 $\mu_{n+1}$을 알기 전에 결정할 수 있는 값이다.

귀납적으로 $\|T_n\|+\tau_n\leq1$이라고 하자. 한 단계 확대를 $\tau=\tau_{n+1}$로 적용하여 $K_{n+1},T_{n+1},\mu_{n+1}$을 얻는다. 복제 연산자를 $L_n$이라 쓰면

$$
\begin{aligned}
\|T_{n+1}\|+\tau_{n+1}
&\leq\|L_n\|+2\tau_{n+1}\\
&\leq\|T_n\|+\tau_n\leq1.
\end{aligned}
$$

따라서 다음 단계에도 같은 구성을 적용할 수 있다. 차원은 $q_n$에서 $q_n(d+1)$로 엄격히 증가한다.

각 확대에서 얻은 등거리 매장을 $V_n$, 복원 사상을 $V_{n,-},V_{n,+}$라 쓰자. (6)과 (18)을 이용하면

$$
\|T_{n+1}V_n-V_nT_n\|\leq\tau_{n+1}.
\tag{39}
$$

또한 복제와 다항식 대입이 가환하므로 모든 다항식 $p$에 대해

$$
\begin{aligned}
\|p(T_{n+1})\|
&\leq\|p(L_n)\|+\ell(p)\tau_{n+1}\\
&\leq\|p(T_n)\|+\ell(p)\tau_{n+1}.
\end{aligned}
\tag{40}
$$

(39)는 이전 공간에서 올라온 벡터를 비교하고, (40)은 새 공간 전체에서 다항식 연산자의 노름을 비교한다. 극한에서는 둘 다 필요하다.

(38)에 의해

$$
\tau_n\leq2^{-n},\qquad
\gamma_{n+1}\leq2^{-n-3}\mu_i
\quad(0\leq i\leq n).
\tag{41}
$$

특히 $\mu_0=1$이므로 $\gamma_{n+1}\leq1/8$이다.

임의의 시작 단계 $n$과 깊이 $k\geq0$에 대해 누적 분리 비용을

$$
\rho(n,k)=\sum_{j=0}^{k-1}\gamma_{n+1+j}
$$

로 정의하자. 빈 합은 영이다. 각 항에 (41)을 적용하면

$$
\begin{aligned}
\rho(n,k)
&\leq\mu_n\sum_{j=0}^{k-1}2^{-n-j-3}\\
&\leq\mu_n\sum_{j=0}^{k-1}2^{-j-3}\\
&=\mu_n\left(\frac14-2^{-k-2}\right).
\end{aligned}
\tag{42}
$$

따라서 어느 단계의 하한을 나중에 선택하더라도 그 뒤의 비용을 모두 합한 값은 그 하한의 $1/4$ 이하이다.

누적 최솟값을 사용한 유한 모형은 $972$개 점에서 모두 조건을 만족했다. 세 비용만 비교한 실험에서 더 나아가 무한히 많은 단계가 실제로 존재하고 모든 시작 단계에서 (42)가 성립하는 이유는 (38)의 귀납적 구성에 있다.

**계산으로 비교하기 · 단계별 도달 하한과 다항식 계수 상한이 변할 때 어느 단계까지의 정보를 사용해 섭동 크기를 정해야 최종 직교 모순에 필요한 양의 여유가 남는가?**

- 섭동 크기를 매번 절반으로 축소 · 0 / 972 · 각 단계의 오차가 앞서 얻은 모든 도달 하한에 대한 기하급수적 배분 조건을 만족한다 위반 · m=1/8, y=1/8, z=1/8, j=1, h=1일 때 8 \> 1
- 직전 단계의 도달 하한과 계수 상한만 반영 · 556 / 972 · 각 단계의 오차가 앞서 얻은 모든 도달 하한에 대한 기하급수적 배분 조건을 만족한다 위반 · m=1/8, y=1/64, z=1/8, j=1, h=16일 때 8 \> 1
- 첫 도달 단계의 하한을 고정하여 이후 오차를 배분 · 520 / 972 · 각 단계의 오차가 앞서 얻은 모든 도달 하한에 대한 기하급수적 배분 조건을 만족한다 위반 · m=1/8, y=1/8, z=1/64, j=1, h=1일 때 8 \> 1
- 지금까지 얻은 모든 도달 하한의 최솟값을 반영 · 972 / 972 · 이 범위에서 반례 미발견

첫 도달 단계를 1로 고정하고 이후 두 번의 분리와 한 번의 극한 전달을 비교한다. m,y,z는 각각 1,2,3단계의 양의 도달 하한이며 그 사이의 단조성은 가정하지 않는다. 공통 기준 계수 상한을 L로 두고 0,1,2,3단계의 계수 상한을 각각 L,L,jL,hL로 가정한다. s2,s3,s4는 해당 단계의 섭동 크기에 24L을 곱한 값이다. 첫 값은 단계 0의 조건에 맞춰 1/8로 놓는다. g2,g3,g4는 증명의 단계별 오차이며 앞의 두 값은 분리 오차, 마지막 값은 다항식 전달 오차의 상한으로 사용된다. X²p의 가중 계수합이 계수 상한의 두 배 이하이므로 마지막 전달 오차 자체는 g4/6 이하이다. r은 두 사영 꼬리 노름의 합을 m으로 나눈 값이다. 사전 Graph 경로는 가변 벡터열의 균일한 꼬리 제어와 강수렴 및 약수렴의 결합을 요구했다. 실제 증명은 가정한 불변부분공간과 그 직교여공간에서 단위벡터를 하나씩 고정하고, 두 사영 오차가 1/8 이하인 기저 단계를 먼저 정한 뒤 그 단계의 양의 하한을 고정한 채 분기 깊이를 무한대로 보낸다. 이 모형은 유한한 세 오차만 비교하며 실제 계수 상한의 실현이나 무한합 및 강한 연산자 극한의 존재를 검증하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.Level`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L36-L52) · [`IspMinimal.baseLevel`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [`IspMinimal.Link`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L77-L95) · [`IspMinimal.Level.exists_next`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [`IspMinimal.levelSeq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L165-L167) · [`IspMinimal.linkSeq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L170-L171) · [`IspMinimal.μmin_le_μ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L173-L184) · [`IspMinimal.tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [`IspMinimal.Tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L60-L109) · [`IspMinimal.aeval_lift`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L157-L164) · [`IspMinimal.norm_lift_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L222-L223) · [`IspMinimal.Tower.gam`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L120-L122) · [`IspMinimal.Tower.τ_le_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L138-L141) · [`IspMinimal.Tower.gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [`IspMinimal.Tower.sum_gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [`IspMinimal.Tower.rho`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L365-L365)

## 11. 모든 부호열을 따라 내려오고 다시 하나의 연산자로 합치기

이제 유한 차원 확대가 여러 번 반복되었을 때의 효과를 살펴보자. $K_n$에서 $K_{n+k}$까지 순서대로 올리는 등거리 매장을

$$
U_{n,k}=V_{n+k-1}\cdots V_n,\qquad U_{n,0}=I
$$

라 하자.

높은 단계에서 한 단계 내려올 때에는 $V_{j,+}$와 $V_{j,-}$ 중 하나를 선택할 수 있다. 길이 $k$인 부호열 $s=(s_1,\ldots,s_k)\in\{+,-\}^k$에 대해 높은 단계부터 순서대로 그 부호를 선택하여 내려오는 사상을 $D_s:K_{n+k}\to K_n$이라 쓰자. 첫 부호는 가장 높은 단계의 복원에 쓰인다.

어느 부호를 골라도 이전 단계의 매장을 되돌리므로

$$
D_sU_{n,k}=I.
\tag{43}
$$

그런데 높은 단계의 벡터 $v$가 $U_{n,k}a$와 조금 다르면 어떻게 될까? 개별 복원 사상의 노름은 $\sqrt2$까지 커질 수 있다. 한 부호열만 고집하면

$$
\|D_sv-a\|\leq(\sqrt2)^k\|v-U_{n,k}a\|
$$

라는 추정밖에 얻지 못한다. 고정된 초기 오차로는 깊이 $k$를 계속 늘릴 수 없다.

모든 부호열을 함께 사용하면 상황이 달라진다. (7)을 반복하여

$$
\frac1{2^k}\sum_{s\in\{+,-\}^k}\|D_su\|^2
\leq\|u\|^2
\tag{44}
$$

를 얻을 수 있다. 실제로 깊이 $k+1$의 합을 첫 부호에 따라 둘로 나누고 각각에 깊이 $k$의 귀납가정을 적용하면, 평균은

$$
\frac{\|V_{n+k,+}u\|^2+\|V_{n+k,-}u\|^2}{2}
$$

이하이다. 다시 (7)을 쓰면 된다.

따라서 $\|v-U_{n,k}a\|\leq1/8$이면 (43), (44)에 의해

$$
\frac1{2^k}\sum_s\|D_sv-a\|^2
\leq\frac1{64}.
\tag{45}
$$

이 상한에는 깊이 $k$가 들어 있지 않다.

다음 과제는 각 부호열마다 다른 연산자를 선택할 자유를 확보하는 것이다. $K_n$ 위의 연산자 $B_+,B_-$에 대해

$$
\operatorname{Sep}_n(B_+,B_-)
=\frac12\left(
V_{n,+}^*B_+V_{n,+}
+V_{n,-}^*B_-V_{n,-}
\right)
$$

로 정의하자. (8)과 같은 내적 평균을 주는 연산자이다.

두 연산자의 노름이 각각 $M$ 이하이면 코시–슈바르츠 부등식에 의해

$$
\begin{aligned}
&|\langle w,\operatorname{Sep}_n(B_+,B_-)v\rangle|\\
&\quad\leq\frac M2
\sum_{\sigma\in\{+,-\}}
\|V_{n,\sigma}w\|\,\|V_{n,\sigma}v\|\\
&\quad\leq\frac M2
\left(\sum_\sigma\|V_{n,\sigma}w\|^2\right)^{1/2}
\left(\sum_\sigma\|V_{n,\sigma}v\|^2\right)^{1/2}\\
&\quad\leq M\|w\|\,\|v\|.
\end{aligned}
$$

따라서

$$
\|\operatorname{Sep}_n(B_+,B_-)\|
\leq\max(\|B_+\|,\|B_-\|).
\tag{46}
$$

두 쌍의 차에도 같은 추정이 성립한다. 이것이 이후 오차가 분기 수에 비례하여 커지는 것을 막는다.

길이 $k$인 각 부호열에 $K_n$ 위의 연산자 $A_s$를 배정하자. 이들을 첫 부호에 따라 둘로 나누고 각각 재귀적으로 합친 뒤 마지막에 $\operatorname{Sep}_{n+k-1}$을 적용한다. 그렇게 얻은 $K_{n+k}$ 위의 연산자를 $C_{n,k}(A)$라고 쓰자. 깊이 영에서는 유일한 부호열에 배정한 연산자 그 자체이다.

한 단계의 내적 평균을 반복하면

$$
\langle w,C_{n,k}(A)v\rangle
=\frac1{2^k}\sum_s
\langle D_sw,A_sD_sv\rangle.
\tag{47}
$$

$C_{n,k}(A)$ 자체가 $T_{n+k}$의 다항식일 필요는 없다. 그러나 각 $A_s\in\mathcal I_1(T_n)$이면

$$
\exists A'\in\mathcal I_1(T_{n+k}),\qquad
\|A'-C_{n,k}(A)\|\leq\rho(n,k)
\tag{48}
$$

가 성립한다.

깊이 영에서는 명백하다. 깊이 $k+1$에서 두 부호로 나눈 각각의 부분에 귀납가정을 적용하여 $K_{n+k}$ 위의 두 근사 연산자를 얻자. 두 근사 오차가 각각 $\rho(n,k)$ 이하이므로 (46)에 의해 이를 합쳐도 오차는 $\rho(n,k)$ 이하이다. 마지막으로 (20)에 의해 합친 연산자를 한 다항식 연산자로 바꾸는 비용은 $\gamma_{n+k+1}$ 이하이다. 따라서 전체 오차는

$$
\rho(n,k)+\gamma_{n+k+1}=\rho(n,k+1).
$$

두 가지 평균의 역할이 이제 분명해졌다. (44)는 벡터를 복원할 때의 오차를 제어하고, (46)은 연산자를 다시 합칠 때의 오차를 제어한다. 둘 중 하나라도 단계마다 이전 오차를 두 배로 만들었다면 (42)의 배분만으로는 충분하지 않았을 것이다.

[`IspMinimal.Tower.up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L170-L172) · [`IspMinimal.Tower.W`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L187-L189) · [`IspMinimal.Tower.Vs`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L198-L200) · [`IspMinimal.Tower.Vs_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [`IspMinimal.Tower.sum_cons`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L216-L219) · [`IspMinimal.Tower.sum_norm_sq_Vs_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [`IspMinimal.Tower.sep`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L257-L259) · [`IspMinimal.Tower.inner_sep`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L261-L266) · [`IspMinimal.Tower.sep_sub`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L268-L272) · [`IspMinimal.Tower.norm_sep_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L326-L328) · [`IspMinimal.Tower.split_op`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L332-L338) · [`IspMinimal.Tower.Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L343-L346) · [`IspMinimal.Tower.inner_Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [`IspMinimal.Tower.rho_succ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370) · [`IspMinimal.Tower.splitting`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399)

## 12. 평균 제곱오차에서 양의 내적을 얻기

기준 단계 $b$에서 두 벡터 $a_0,c_0\in K_b$를 택하여

$$
\frac78\leq\|a_0\|,\|c_0\|\leq1
$$

이라고 하자. 한 단계 올려

$$
a=V_ba_0,\qquad c=V_bc_0
$$

로 놓는다. 이 단계에서 얻은 도달 하한을 $\mu=\mu_{b+1}$이라 하자.

더 높은 단계 $K_{b+1+k}$의 두 벡터 $v,w$가

$$
\|v-U_{b+1,k}a\|\leq\frac18,\qquad
\|w-U_{b+1,k}c\|\leq\frac18
\tag{49}
$$

을 만족한다고 가정한다. 길이 $k$의 부호열에 따른 복원 오차를

$$
\alpha_s=\|D_sv-a\|,\qquad
\delta_s=\|D_sw-c\|
$$

라 쓰자. (45)에 의해

$$
\frac1{2^k}\sum_s\alpha_s^2\leq\frac1{64},\qquad
\frac1{2^k}\sum_s\delta_s^2\leq\frac1{64}.
\tag{50}
$$

개별 오차에는 이와 같은 상한이 없으므로 모든 부호열에 (19)를 적용할 수는 없다. 먼저 어떤 부호열에서 적용할 수 있는지 계산하자.

$\alpha_s<1/4$, $\delta_s<1/4$라면 복원된 두 벡터의 노름은 각각 $1+1/4<2$이다. 또

$$
\begin{aligned}
\|V_{b,-}D_sv\|
&\geq\|V_{b,-}a\|-\|V_{b,-}(D_sv-a)\|\\
&\geq\frac78-\frac{\sqrt2}{4}>\frac12.
\end{aligned}
$$

마지막 부등식은 $\sqrt2<3/2$에서 나온다. 같은 계산으로 $\|V_{b,+}D_sw\|>1/2$이다.

따라서 두 오차가 모두 $1/4$ 미만인 부호열에는 (19)를 적용하여

$$
A_s\in\mathcal I_1(T_{b+1}),\qquad
\operatorname{Re}\langle D_sw,A_sD_sv\rangle\geq\mu
$$

가 되게 한다. 나머지 부호열에는 $A_s=0$을 배정한다.

이제 두 경우를 한꺼번에 평균하고 싶다. 어느 정도의 손실을 허용해야 할까? 오차 중 하나가 $1/4$에 도달하는 순간에는 영만 보장된다. 따라서 제곱오차에 비례하는 손실을 쓰려면 그때 적어도 $1$을 빼야 한다. 계수 $16$은

$$
16\left(\frac14\right)^2=1
$$

에서 나온다. 모든 부호열에 대해

$$
\operatorname{Re}\langle D_sw,A_sD_sv\rangle
\geq\mu(1-16\alpha_s^2-16\delta_s^2)
\tag{51}
$$

가 성립한다. 두 오차가 작으면 오른쪽이 $\mu$ 이하이고, 어느 하나라도 기준에 도달하면 오른쪽이 영 이하이다.

유한 모형에서는 길이 $4$의 부호열 $16$개를 사용하여 이러한 하한들을 비교했다. 한 부호열에서 오차가 $(1/4,0)$이고 나머지 열다섯 개에서 각각 $(1/16,1/16)$이라고 하자. 선형 손실 $1-4(\alpha+\delta)$를 쓰면 첫 부호열의 하한은 영이고 나머지는 $1/2$이다. 평균은

$$
\frac{0+15\cdot(1/2)}{16}=\frac{15}{32}
$$

로 원하는 $1/2$에 미달한다. 제곱합을 쓰되 계수를 $8$로 줄이면 $(1/4,0)$에서 무려 $1/2$을 요구한다. 영 연산자를 배정한 부호열에서 정당화할 수 없는 하한이다.

한편 $1-16\max(\alpha^2,\delta^2)$와 (51)의 제곱합 방식은 실험의 $180$개 점을 모두 통과하여 우열이 판별되지 않았다. 증명에서는 각 벡터에 대해 따로 얻은 (50)을 곧바로 사용할 수 있는 제곱합 방식을 택한다. 실험은 이러한 오차들이 실제 벡터에서 동시에 실현되는지, 임의 깊이에서도 같은 평균 추정이 성립하는지까지 검사하지 않았다.

일반적인 경우 (51)을 평균하면 (47), (50)에 의해

$$
\begin{aligned}
\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle
&\geq\mu\left(
1-\frac{16}{64}-\frac{16}{64}
\right)\\
&=\frac\mu2.
\end{aligned}
\tag{52}
$$

이것이 부호열마다 다른 연산자를 허용한 이유이다. 복원 오차가 작은 곳에서는 그 벡터쌍에 맞추어 내적을 양수로 만들고, 오차가 큰 곳에서는 영을 택하여 손실을 제한했다. 그 선택들을 (48)에 의해 다시 하나의 다항식 연산자로 근사할 수 있다.

무엇보다 (52)의 $\mu$는 $b+1$단계에서 정한 값이다. 깊이 $k$가 아무리 커져도 이 하한은 바뀌지 않는다.

**계산으로 비교하기 · 각 부호열에서 두 벡터의 오차가 서로 다를 때 어떤 점별 하한을 사용하면 평균 제곱오차만으로 도달 내적의 절반을 보존할 수 있는가?**

- 두 오차의 산술합에 비례하여 하한을 감소 · 140 / 180 · 전체 평균에서 단계별 도달 하한의 절반 이상을 확보한다 위반 · a=1/4, b=0, c=1/16, d=1/16일 때 15/32 \< 1/2
- 두 오차의 평균 제곱에 비례하여 하한을 감소 · 144 / 180 · 영 연산자를 배정한 부호열에서는 하한이 0을 넘지 않는다 위반 · a=1/4, b=0일 때 1/2 \> 0
- 두 오차 가운데 큰 값의 제곱으로 하한을 조정 · 180 / 180 · 이 범위에서 반례 미발견
- 두 오차의 제곱합을 각각의 임계값으로 환산하여 차감 · 180 / 180 · 이 범위에서 반례 미발견

네 번 분기하여 생기는 16개 부호열을 모형화한다. 한 부호열의 두 오차는 a,b이고 나머지 15개에서는 각각 c,d이다. 모든 입력에서 각 벡터의 평균 제곱오차는 1/64 이하이다. 첫 부호열은 a가 1/4 이상이므로 도달 정리를 적용하지 않고 영 연산자를 배정한다. 나머지 부호열에서는 두 오차가 모두 1/4 미만이다. 증명에서는 원래 두 벡터의 노름이 7/8 이상 1 이하이고 양 끝을 읽는 사상의 노름이 제곱근 2 이하라는 점을 이용하여 이 경우에 도달 정리의 조건을 얻는다. bad와 good은 각각 해당 내적의 실수부를 단계별 양의 하한으로 나눈 값에 대한 하한 후보이다. 점별로 실제 보장량을 넘지 않으면서 전체 평균이 1/2 이상이어야 한다. 부호열의 오차를 실제 벡터에서 동시에 실현하는 문제와 임의 깊이의 귀납 증명은 생략한다. 같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.pyth_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [`IspMinimal.Tower.Vs_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [`IspMinimal.Tower.sum_norm_sq_Vs_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [`IspMinimal.Tower.norm_Vm_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [`IspMinimal.Tower.norm_Vp_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251) · [`IspMinimal.Tower.inner_Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [`IspMinimal.Tower.fibers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [`IspMinimal.zero_mem_I1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L154-L155)

## 13. 유한 단계들을 하나의 힐베르트 공간에 넣기

아직 $T_n$들은 서로 다른 공간 $K_n$에 작용한다. 이제 이들을 공통 공간

$$
H=\ell^2(\mathbb N,\mathbb C)
$$

에 넣어 극한 연산자를 만들자.

각 $K_n$의 정규직교기저를 $H$의 처음 $\dim K_n$개 표준기저에 대응시키면 등거리 매장 $J_n:K_n\to H$를 얻을 수 있다. 다만 단계마다 기저를 독립적으로 고르면 이전 단계에서 올린 벡터가 같은 $H$의 벡터를 나타낸다는 보장이 없다.

따라서 $K_0$에서 정규직교기저를 하나 고른 뒤, 이미 고른 $K_n$의 기저를 $V_n$으로 옮겨 $K_{n+1}$의 정규직교기저로 확장한다. 옮겨 온 벡터들이 처음 기저벡터들이 되도록 순서를 정한다. 이 기저들을 이용하여 $J_n$을 정의하면

$$
J_{n+1}V_n=J_n
\tag{53}
$$

이 성립한다. 반복하면

$$
J_{n+k}U_{n,k}=J_n.
\tag{54}
$$

차원이 엄격히 증가하므로 $n\leq\dim K_n$이다. 따라서 $\ell^2$의 임의의 유한 좌표 절단은 충분히 높은 모든 단계의 상에 들어간다. 좌표 부분합이 원래 벡터로 노름 수렴하므로

$$
\overline{\bigcup_n J_nK_n}=H.
\tag{55}
$$

보다 구체적으로 모든 $x\in H$와 $\delta>0$에 대해 어떤 $N$이 존재하여, 모든 $n\geq N$에서 $\|x-J_nv\|\leq\delta$인 $v\in K_n$을 고를 수 있다.

$J_n^*$를 수반사상이라 하고

$$
P_n=J_nJ_n^*
$$

로 놓자. $J_n$이 등거리이므로 $J_n^*J_n=I$이며 $\|J_n^*x\|\leq\|x\|$이다. 또한

$$
\langle J_nu,x-P_nx\rangle=0
$$

이므로 $P_n$은 $J_nK_n$으로의 직교사영이다. 피타고라스 정리에 의해

$$
\|x-P_nx\|\leq\|x-J_nu\|\qquad(u\in K_n).
$$

(55)의 근사 성질을 적용하면 모든 고정된 $x\in H$에 대해

$$
\lim_{n\to\infty}\|x-P_nx\|=0.
\tag{56}
$$

여기서 얻은 수렴은 사전 제안의 (4)와 양화 순서가 다르다. 이제는 하나의 $x$를 고정한 뒤 사영 차원을 증가시킨다. 두 벡터를 고정할 수 있는 부정 방향의 증명에서는 이 점별 수렴으로 충분하다.

[`IspMinimal.ℓ2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L47-L47) · [`IspMinimal.IsEmbed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60) · [`IspMinimal.embed_extend`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L64-L86) · [`IspMinimal.embed_iso`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L111-L122) · [`IspMinimal.exists_embed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [`IspMinimal.adj_J`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L178-L182) · [`IspMinimal.norm_adj_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L187-L191) · [`IspMinimal.proj`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L194-L194) · [`IspMinimal.inner_sub_proj`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L197-L198) · [`IspMinimal.norm_sub_proj_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L201-L208) · [`IspMinimal.Tower.J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L399-L403) · [`IspMinimal.Tower.adj_J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L406-L408) · [`IspMinimal.Tower.proj_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419)

## 14. 강한 극한과 다항식 연산자 전체의 노름

공통 공간 $H$ 위에

$$
B_n=J_nT_nJ_n^*
$$

를 정의한다. $\|B_n\|\leq1$이고 $B_nJ_nv=J_nT_nv$이다.

이 연산자열을 연산자 노름으로 비교하려 하면 새로 추가된 직교 방향에서 문제가 생긴다. (39)는 이전 단계에서 올라온 벡터의 작용만 비교해 준다. 대신 그 벡터들에서 차이를 합산한 뒤 조밀성을 이용하자.

$m\geq n$이고 $v\in K_n$이라고 하자. $u=U_{n,m-n}v$라 놓으면 $J_mu=J_nv$이고 $\|u\|=\|v\|$이다. 한 단계의 오차 (39)를 차례로 더하면

$$
\|J_mT_mu-J_nT_nv\|
\leq\sum_{j=n}^{m-1}\tau_{j+1}\|v\|.
$$

반감 조건은

$$
\tau_{j+1}\leq2\tau_{j+1}-2\tau_{j+2}
$$

를 주므로

$$
\|B_mJ_nv-B_nJ_nv\|
\leq(2\tau_{n+1}-2\tau_{m+1})\|v\|.
\tag{57}
$$

고정된 $x\in H$에 대해 $v=J_n^*x$를 택하면 $J_nv=P_nx$이다. 두 수축연산자가 사영 잔차에 작용하는 오차까지 더하면 $m\geq n$에서

$$
\|B_mx-B_nx\|
\leq2\|x-P_nx\|+2\tau_{n+1}\|x\|.
$$

(41), (56)에 의해 오른쪽은 영으로 수렴한다. 따라서 $(B_nx)$는 코시열이고 $H$의 완비성에 의해

$$
Tx=\lim_{n\to\infty}B_nx
\tag{58}
$$

를 정의할 수 있다. 각 $B_n$의 선형성과 수축성이 극한에 전달되므로 $T$는 유계 복소 선형 연산자이며 $\|T\|\leq1$이다. 이 수렴은 각 벡터에 대한 노름 수렴, 곧 강한 연산자 수렴이다.

(57)에서 $m\to\infty$로 보내면

$$
\|TJ_nv-J_nT_nv\|\leq2\tau_{n+1}\|v\|.
$$

따라서 다항식에 대한 (14)를 적용하여 모든 $n,p,v$에 대해

$$
\|p(T)J_nv-J_np(T_n)v\|
\leq2\ell(p)\tau_{n+1}\|v\|
\tag{59}
$$

를 얻는다.

여기서 한 가지 더 증명해야 한다. 마지막 직교 모순에서는 사영하고 남은 잔차에도 $p(T)$를 작용시킨다. 그 잔차는 일반적으로 $J_nK_n$에 속하지 않는다. (59)만으로는 잔차에 대한 작용을 제어할 수 없다. $\|p(T)\|$ 자체의 상한이 필요하다.

이를 위해 (40)을 $n$부터 $m$까지 반복하자. (57)에서와 같은 합산을 사용하면

$$
\|p(T_m)\|
\leq\|p(T_n)\|
+2\ell(p)\bigl(\tau_{n+1}-\tau_{m+1}\bigr)
\tag{60}
$$

이다. 이제 $m\geq n$에서 $u\in K_m$을 택하여 (59)를 $m$단계에 적용하면

$$
\begin{aligned}
\|p(T)J_mu\|
&\leq\bigl(\|p(T_m)\|+2\ell(p)\tau_{m+1}\bigr)\|u\|\\
&\leq\bigl(\|p(T_n)\|+2\ell(p)\tau_{n+1}\bigr)\|J_mu\|.
\end{aligned}
$$

(60)의 음의 $\tau_{m+1}$ 항과 (59)의 양의 $\tau_{m+1}$ 항이 상쇄된다. 상한이 이제 $m$에 의존하지 않는다.

$m\geq n$인 단계의 상들의 합집합은 조밀하다. 양변이 벡터에 대해 연속이므로 전체 공간에서

$$
\boxed{
\|p(T)\|\leq\|p(T_n)\|+2\ell(p)\tau_{n+1}
}
\tag{61}
$$

이 성립한다.

(59)와 (61)은 모든 단계와 모든 다항식에 대해 성립하는 부등식이다. 이로써 마지막에 깊이에 따라 서로 다른 다항식을 선택하더라도 그때그때의 계수 상한을 이용하여 극한 연산자에서의 비용을 계산할 수 있다.

[`IspMinimal.Tower.τ_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L223-L229) · [`IspMinimal.Tower.exists_up'`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L234-L252) · [`IspMinimal.Tower.exists_compress`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L256-L266) · [`IspMinimal.Tower.exists_limit_op`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325) · [`IspMinimal.norm_aeval_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [`IspMinimal.Tower.aeval_chain`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L327-L336) · [`IspMinimal.Tower.IsLimit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [`IspMinimal.Tower.isLimit_of_inter`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [`IspMinimal.Tower.exists_limit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394)

## 15. 기준 단계는 고정하고 분기 깊이만 무한대로 보내기

이제 구성한 $T$가 (2)를 만족함을 증명하자. 반대로 단위벡터 $\xi,\zeta\in H$가 존재하여

$$
\langle\zeta,p(T)\xi\rangle=0
\qquad\text{모든 }p\in\mathbb C[X]
\tag{62}
$$

이라고 가정한다.

가장 단순한 시도는 높은 단계마다 사영한 두 벡터에 도달 정리를 새로 적용하는 것이다. 그런데 단계가 높아질 때 $\mu_n$이 얼마나 작아지는지에 관한 하한은 없다. 사영 오차가 영으로 수렴하더라도 $\mu_n$이 더 빨리 작아진다면 모순을 얻지 못한다.

그래서 먼저 (56)을 이용하여

$$
\|\xi-P_b\xi\|\leq\frac18,\qquad
\|\zeta-P_b\zeta\|\leq\frac18
\tag{63}
$$

을 동시에 만족하는 $b$를 한 번만 고정한다. 그리고

$$
a_0=J_b^*\xi,\qquad c_0=J_b^*\zeta,\qquad
\mu=\mu_{b+1}>0
$$

로 정한다. 두 벡터의 노름은 각각 $1$ 이하이고

$$
\|a_0\|=\|P_b\xi\|
\geq1-\|\xi-P_b\xi\|\geq\frac78
$$

이다. $c_0$에도 같은 하한이 성립한다.

이후 $b$와 $\mu$는 바꾸지 않는다.

임의의 정수 $k\geq0$을 택하고

$$
N=b+1+k,\qquad
v=J_N^*\xi,\qquad w=J_N^*\zeta
$$

로 놓자. $\|v\|,\|w\|\leq1$이다. 일관된 매장 관계 (54)로부터 모든 $x\in H$에 대해

$$
J_N^*P_bx
=U_{b+1,k}V_bJ_b^*x
$$

를 얻는다. 따라서

$$
\begin{aligned}
\|v-U_{b+1,k}V_ba_0\|
&=\|J_N^*(\xi-P_b\xi)\|\leq\frac18,\\
\|w-U_{b+1,k}V_bc_0\|
&=\|J_N^*(\zeta-P_b\zeta)\|\leq\frac18.
\end{aligned}
$$

정확히 (49)의 가정이다. 따라서 (52)와 (48)을 차례로 적용하면 어떤 연산자 $C$와 $A'\in\mathcal I_1(T_N)$이 존재하여

$$
\operatorname{Re}\langle w,Cv\rangle\geq\frac\mu2,
\qquad
\|A'-C\|\leq\rho(b+1,k)
\tag{64}
$$

이다. 여기서 $C$는 부호열마다 선택한 연산자들을 평균한 연산자이다.

이제 $A'$를 다항식으로 나타내자. (16)에 의해

$$
A'=f(T_N),\qquad
f=X^2p,\qquad
\ell_1(p)+\ell(p)\leq L(T_N)
$$

인 $p$가 존재한다. (17), (37)에 의해

$$
2\ell(f)\tau_{N+1}
\leq4L(T_N)\tau_{N+1}
=\frac{\gamma_{N+1}}6
\leq\gamma_{N+1}.
\tag{65}
$$

$\|A'\|\leq1$이고 $\gamma_{N+1}\leq1/8$이므로 (61)에서

$$
\|f(T)\|\leq1+\gamma_{N+1}\leq2
\tag{66}
$$

를 얻는다. 또한 (59)에서

$$
\|f(T)J_Nv-J_NA'v\|
\leq\gamma_{N+1}.
\tag{67}
$$

이제 직교 가정과 양의 내적을 직접 비교하자. $P_N\xi=J_Nv$, $P_N\zeta=J_Nw$를 이용하여 (62)의 내적을 전개하면

$$
\begin{aligned}
0={}&\langle\zeta,f(T)\xi\rangle\\
={}&\langle\zeta-P_N\zeta,f(T)\xi\rangle\\
&+\langle P_N\zeta,f(T)(\xi-P_N\xi)\rangle\\
&+\langle J_Nw,f(T)J_Nv-J_NA'v\rangle\\
&+\langle w,(A'-C)v\rangle\\
&+\langle w,Cv\rangle.
\end{aligned}
\tag{68}
$$

이 식에서 앞의 두 항은 사영 잔차의 영향이다. (66)에 의해 각각의 절댓값은

$$
2\|\zeta-P_N\zeta\|,\qquad
2\|\xi-P_N\xi\|
$$

이하이다. 세 번째 항은 다항식을 극한 연산자로 옮기는 비용이므로 (67)에 의해 $\gamma_{N+1}$ 이하이다. 네 번째 항은 부호열별 선택을 한 다항식으로 바꾸는 비용이므로 (64)에 의해 $\rho(b+1,k)$ 이하이다.

한편 마지막 항의 실수부는 $\mu/2$ 이상이다. 따라서 (68)의 실수부를 비교하면

$$
\frac\mu2
\leq
2\bigl(\|\xi-P_N\xi\|+\|\zeta-P_N\zeta\|\bigr)
+\gamma_{N+1}+\rho(b+1,k).
\tag{69}
$$

여기서 마지막 두 비용이 정확히 연속된 단계들의 합이라는 점이 중요하다. $N=b+1+k$이므로 (42)에 의해

$$
\begin{aligned}
\rho(b+1,k)+\gamma_{N+1}
&=\rho(b+1,k+1)\\
&\leq\mu\left(\frac14-2^{-k-3}\right)
\leq\frac\mu4.
\end{aligned}
$$

이를 (69)에 대입하면 모든 $k\geq0$에 대해

$$
\boxed{
\frac{\mu_{b+1}}4
\leq
2\bigl(
\|\xi-P_{b+1+k}\xi\|
+\|\zeta-P_{b+1+k}\zeta\|
\bigr).
}
\tag{70}
$$

왼쪽은 $b$를 정할 때 이미 고정된 양수이다. 오른쪽은 같은 두 벡터 $\xi,\zeta$에 대한 사영 잔차이므로 (56)에 의해 $k\to\infty$일 때 영으로 수렴한다. 모순이다.

각 $k$에서 (68)에 사용한 다항식 $f$는 달라질 수 있다. 다항식열의 수렴이나 차수에 대한 공통 상한은 사용하지 않았다. 모든 다항식에 대한 직교라는 가정이 각 단계의 선택을 허용하고, 단계별 계수 상한과 오차 배분이 그 선택의 비용을 감당한다.

[`IspMinimal.Tower.J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L399-L403) · [`IspMinimal.Tower.adj_J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L406-L408) · [`IspMinimal.Tower.proj_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [`IspMinimal.Tower.fibers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [`IspMinimal.Tower.splitting`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [`IspMinimal.ell_X2_mul_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [`IspMinimal.Tower.gam_succ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L124-L124) · [`IspMinimal.Tower.gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [`IspMinimal.Tower.sum_gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [`IspMinimal.Tower.IsLimit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [`IspMinimal.Tower.limit_step`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564)

## 16. 불변부분공간 문제의 결론

구성한 $T$에 대하여 임의의 닫힌 복소 선형 부분공간 $M\subseteq H$가 $T(M)\subseteq M$을 만족한다고 하자.

만약 $M\ne\{0\}$이고 $M\ne H$라면 $M$과 $M^\perp$에서 각각 단위벡터 $\xi,\zeta$를 고를 수 있다. $M$의 불변성과 선형성에 의해 모든 복소 다항식 $p$에 대해 $p(T)\xi\in M$이므로

$$
\langle\zeta,p(T)\xi\rangle=0.
$$

그러나 앞 절에서는 바로 이 가정으로부터 (70)을 얻어 모순을 도출했다. 따라서 구성한 연산자는

$$
\forall M\subseteq H,\quad
\bigl(M\text{은 닫힌 복소 선형 부분공간이고 }
T(M)\subseteq M\bigr)
\ \Longrightarrow\
M=\{0\}\ \text{또는}\ M=H
$$

를 만족한다.

마지막으로 사용한 공간이 원래 명제의 모든 가정을 충족하는지 확인하자. $\ell^2(\mathbb N,\mathbb C)$는 완비 복소 내적공간이다. 표준 좌표 단위벡터들의 복소 선형생성공간은 좌표 부분합의 수렴에 의해 조밀하다. 이 생성공간에서 계수의 실수부와 허수부를 유리수로 제한한 유한 선형결합들은 가산 조밀집합을 이루므로 공간은 가분이다. 또한 표준 좌표 단위벡터들은 무한 정규직교족이어서 선형독립이므로 공간은 유한 차원이 아니다.

결국

$$
\begin{gathered}
H=\ell^2(\mathbb N,\mathbb C),\\
\exists T\in\mathcal L(H),\qquad \|T\|\leq1,\\
\forall M\text{ 닫힌 복소 선형 부분공간},\qquad
T(M)\subseteq M
\ \Longrightarrow\
M=\{0\}\ \text{또는}\ M=H
\end{gathered}
$$

를 얻었다.

$\mathrm{ISP}$가 참이라고 가정하여 이 $H$와 $T$를 대입하면 닫히고 불변이며 $M\ne\{0\}$, $M\ne H$인 부분공간이 존재해야 한다. 위 결론의 두 경우는 각각 이 두 부등식 중 하나와 모순된다. 따라서

$$
\boxed{\neg\mathrm{ISP}.}
$$

증명의 중심에는 서로 다른 두 유한 차원 성질의 결합이 있다. 긴 순환 멱영 사슬은 양 끝 사이의 도달을 가능하게 한다. 두 끝을 구별하는 이차식은 부호열마다 독립적으로 선택한 연산자들을 다시 하나의 다항식으로 합칠 수 있게 한다. 평균 제곱 부등식은 복원 오차가 깊이에 따라 커지는 것을 막고, 과거 하한의 최솟값을 사용한 섭동 선택은 어느 단계에서 시작하더라도 그 하한의 일부를 끝까지 보존한다.

이 글에서는 형식적 이항급수의 곱셈과 절단에 관한 계수별 증명, 유한 정규직교족의 기저 확장, 유한 차원 좌표함수의 연속성에 관한 세부 증명은 개요로 다루었다. 승수의 크기와 합동 조건, 사슬 연결, 도달과 분리의 양화 순서, 마지막 극한에 필요한 노름 추정은 각각의 역할과 함께 전개했다. 유한 모형의 비교 결과를 일반 명제로 확장하는 가정은 결론에 사용하지 않았다.

[`Statement.L2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [`Statement.ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [`IspMinimal.tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [`IspMinimal.exists_embed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [`IspMinimal.Tower.exists_limit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [`IspMinimal.Tower.aeval_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [`IspMinimal.Tower.proj_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [`IspMinimal.Tower.limit_step`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [`IspMinimal.exists_no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [`IspMinimal.ℓ2_separable`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L45-L57) · [`IspMinimal.ℓ2_not_finiteDimensional`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L59-L66) · [`Solution.onL2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L18-L19) · [`Solution.not_ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29)

---

교육을 위해 재구성한 발견 경로다. Lean 선언 링크는 근거 위치를 표시한다. 해설의 수학적 의미는 별도로 검토해야 한다.

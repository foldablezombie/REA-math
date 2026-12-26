# 무한 차원 가분 복소 힐베르트 공간에서 비자명한 닫힌 불변부분공간이 없는 유계 선형 연산자의 구성

무한 차원 가분 복소 힐베르트 공간 위의 모든 유계 선형 연산자는 영공간도 전체 공간도 아닌 닫힌 불변부분공간을 갖는가? 이 글에서는 $\ell^2(\mathbb N;\mathbb C)$ 위에 이 질문에 부정적인 답을 주는 수축연산자를 구성한다. 필요한 배경은 학부 선형대수학과 해석학, 복소 다항식의 인수분해, 힐베르트 공간의 직교사영과 유계 연산자에 관한 기본 지식이다.

구성의 핵심은 유한 차원에서 두 벡터를 다항식으로 분리하는 능력을 확보한 뒤, 공간을 계속 확대해도 그 분리의 효과가 남도록 하는 데 있다. 이를 위해 순환 멱영 연산자를 작은 섭동으로 연결하고, 서로 다른 다항식 작용을 두 끝 좌표에 배치한다. 마지막에는 여러 단계의 끝 좌표를 따라 내려오는 모든 경로에 대해 제곱노름의 평균을 계산한다. 이 평균 덕분에 처음 확보한 양의 하한을 고정한 채 극한으로 갈 수 있다.

## 1. 불변부분공간을 찾는 문제와 두 벡터를 분리하는 문제

복소 힐베르트 공간 $H$ 위의 유계 복소선형 연산자 $T$를 생각하자. 복소 선형 부분공간 $M$이 $T$에 불변이라는 말은

$$
x\in M\quad\Longrightarrow\quad Tx\in M
$$

이라는 뜻이다. 우리가 부정하려는 명제 $\mathrm{ISP}$는 모든 무한 차원 가분 복소 힐베르트 공간 $H$와 모든 유계 복소선형 연산자 $T$에 대해

$$
M\text{이 닫혀 있고},\qquad
\{0\}\ne M\ne H,\qquad T(M)\subseteq M
$$

을 만족하는 $M$이 존재한다는 주장이다.

따라서 한 공간에서 한 연산자를 잘 구성하면 충분하다. 공간은 앞으로

$$
H=\ell^2(\mathbb N;\mathbb C)
=\left\{x=(x_j)_{j\ge0}:\sum_{j=0}^{\infty}|x_j|^2<\infty\right\}
$$

로 정한다. 내적은 둘째 변수에 대해 선형인 관례를 따른다.

우선 $T$와 영벡터가 아닌 $\xi$가 주어졌다고 하자. $\xi$를 포함하는 가장 작은 닫힌 불변부분공간은

$$
K_T(\xi)
=\overline{\operatorname{span}\{T^j\xi:j\ge0\}}
=\overline{\{p(T)\xi:p\in\mathbb C[X]\}}
$$

이다. 실제로 다항식 궤도의 선형생성공간에 $T$를 작용시키면 다시 그 공간에 들어가며, $T$의 연속성이 폐포에서도 이 성질을 보존한다.

그러므로 모든 $\xi\ne0$에 대해 $K_T(\xi)=H$가 되도록 $T$를 만들면 된다. 이를 직교성으로 바꾸어 쓰면 다음 목표를 얻는다.

$$
\forall \xi,\zeta\in H,\quad
\|\xi\|=\|\zeta\|=1
\quad\Longrightarrow\quad
\exists p\in\mathbb C[X],\quad
\langle\zeta,p(T)\xi\rangle\ne0.
\tag{1}
$$

왜 이것으로 충분한지 직접 확인해 보자. 비자명한 닫힌 불변부분공간 $M$이 있다면 $M$과 $M^\perp$에서 각각 단위벡터 $\xi,\zeta$를 택할 수 있다. 모든 $j\ge0$에 대해 $T^j\xi\in M$이므로

$$
\langle\zeta,p(T)\xi\rangle=0
\qquad(p\in\mathbb C[X]).
\tag{2}
$$

이는 (1)과 모순이다. 여기서 $M$의 닫힘은 진부분공간 $M$의 직교여공간에서 영벡터가 아닌 벡터를 얻는 데 쓰인다.

목표를 이렇게 바꾸어도 어려움은 남아 있다. 가령 가산 조밀집합의 각 벡터 $u$에서 목표 기저벡터 $e_j$를 다항식으로 근사했다고 하자. 그러면

$$
\|p(T)\xi-e_j\|
\le \|p(T)u-e_j\|+\|p(T)\|\|\xi-u\|.
$$

첫 항이 작아도 $u$에 따라 $\|p(T)\|$가 커지면 둘째 항을 작게 만드는 근방은 매우 좁아진다. 중심들이 조밀하다는 사실만으로 이 근방들이 단위구면 전체를 덮는다고 결론낼 수 없다. 특히 무한 차원 단위구면은 노름 위상에서 콤팩트하지 않다.

결국 우리가 해결해야 할 문제는 모든 벡터쌍을 다룰 수 있는 구성과 그 구성에서 생기는 노름의 제어를 함께 얻는 것이다.

[`Statement.ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [`Statement.L2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [`IspMinimal.ℓ2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L47-L47) · [`IspMinimal.Tower.exists_unit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L440-L445) · [`IspMinimal.Tower.aeval_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [`Solution.not_ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29)

## 2. 세 가지 출발점과 유한 모형에서 배울 수 있는 것

먼저 증명을 읽기 전에 제안된 세 가지 연구 방향을 살펴보자. 이들은 모두

$$
\langle\zeta,T^j\xi\rangle,\qquad j=0,1,2,\ldots
$$

가 두 비영벡터에 대해 동시에 사라지는 일을 막으려는 시도이다.

**방향 A는 궤도 사슬과 다항식 근사를 이용한다.** 정규직교기저를 긴 유한 사슬로 나누고 가중 이동을 정한 뒤, 사슬 끝에서 앞선 좌표의 선형결합으로 돌아오는 항을 둔다. 유한 지지 입력에서 각 기저벡터를 근사하는 다항식을 얻고, 그 근사가 유지되는 반지름을 계산하여 단위구면을 덮으려는 계획이다.

이 방법에서는 작은 이동 가중치를 다항식 계수로 보상하는 비용이 문제가 된다. 예를 들어 가중치가 모두 $s\in(0,1)$인 사슬에서 $j$칸 떨어진 기저벡터를 정확히 복원하려면 $s^{-j}X^j$을 쓸 수 있다. 계수는 $s^{-j}$로 커진다. 이 계수만으로 입력 오차를 제어하면 허용 반지름은 $s^j$에 비례하여 줄어든다. 임의의 $\ell^2$ 벡터의 꼬리가 그보다 빨리 작아질 이유는 없다.

**방향 B는 대각 연산자와 해석함수의 유일성을 이용한다.** $H$를 $\ell^2\oplus\mathbb C$의 형태로 보고

$$
T(h,s)=(Dh+su,\ v^*h+\alpha s)
$$

를 생각한다. $D$는 유계 대각 연산자이고 $u,v\in\ell^2$이다. 충분히 큰 $|z|$에서 $R=(zI-D)^{-1}$과 $\Delta=z-\alpha-v^*Ru$를 쓰면, 연립방정식을 풀어

$$
(g^*,b)(zI-T)^{-1}(h,s)
=g^*Rh+\frac{(g^*Ru+b)(s+v^*Rh)}{\Delta}
$$

를 얻는다. 좌변의 무한대 근방 급수에서 계수들이 바로 조사하려는 내적들이다.

모든 계수가 사라진다면 우변도 항등적으로 사라진다. 여기서 $h,s$ 또는 $g,b$가 모두 영임을 이끌어 내는 것이 목표이다. 그러나 무한히 많은 대각 성분이 축적될 때 외부 영역에서 얻은 항등식을 개별 성분 근처까지 연장할 수 있는지, 여러 분수항의 상쇄를 어떻게 배제할지는 별도로 증명해야 한다.

**방향 C는 불변부분공간에 대응하는 직교사영의 질량을 추적한다.** 공간을 유한 차원 직교 블록으로 나누고 이웃 블록들을 양방향으로 결합한다. 불변부분공간에 대한 직교사영을 $Q$라 하면

$$
Q^2=Q=Q^*,\qquad (I-Q)TQ=0.
$$

앞부분 블록들에 대한 직교사영 $P$를 사용하면

$$
PQP-(PQP)^2=PQ(I-P)QP
$$

가 성립한다. 양변을 벡터에 적용하여 내적을 취하면 압축된 사영의 오차와 바깥 좌표의 제곱노름을 연결할 수 있다. 서로 겹치지 않는 후속 블록들에 충분한 양의 질량이 강제된다면 제곱합 가능성과 모순될 것이다.

하지만 위 항등식은 질량이 어느 후속 블록에 나타나는지 알려 주지 않는다. 같은 꼬리 질량을 여러 번 세지 않으면서 발산하는 하한을 얻어야 한다. 또한 불변성이 주는 조건은 $(I-Q)TQ=0$이다. 일반적으로 $QT=TQ$까지 요구할 수 없다.

세 방향을 비교하기 위해 사전 제안에서는 다음 세 개의 3차원 수축행렬을 사용했다.

$$
S_A=
\begin{pmatrix}
0&0&1\\
4/5&0&0\\
0&3/5&0
\end{pmatrix},
\qquad
S_B=\frac12
\begin{pmatrix}
-1&0&1\\
0&1&1\\
1&-1&0
\end{pmatrix},
$$

$$
S_C=\frac15
\begin{pmatrix}
0&1&0\\
4&0&3\\
0&4&0
\end{pmatrix}.
$$

복소 유한 차원에서는 고유벡터가 존재하므로 차원이 $2$ 이상인 한 모든 비영벡터의 다항식 궤도가 공간 전체를 생성하는 행렬을 기대할 수 없다. 따라서 세 검사는 제한된 입력과 분리의 정량적 여유를 비교한다.

Head는 $x=(1,\lambda,0)$에 직교하는 행벡터 $y^*=(-\lambda,1,0)$를 정하고 처음 두 모멘트를 조사한다. Span은 $x=(1,t,z)$에서 $t,z$를 실수로 놓고, 이 입력에 직교하는 모든 복소 방향을 조사한다. Tail은 앞 세 좌표로의 압축을 보존하는 수축 연장과 벡터의 꼬리가 허용될 때, 분리가 유지되는 충분조건을 검사한다.

Span에서 방향 A에 대해 계산 하나를 해 보자. $t=z=1$이면

$$
x=(1,1,1),\quad
S_Ax=(1,4/5,3/5),\quad
S_A^2x=(3/5,4/5,12/25).
$$

$y^*=(-1,1,0)$를 택하면 두 모멘트는 $-1/5$와 $1/5$이다. 오차 한계 $h=1/4$에 대해 요구하는 이차형식의 이 방향에서의 값은

$$
\begin{aligned}
&|y^*S_Ax|^2+|y^*S_A^2x|^2
-h^2\|x\|^2\|y\|^2\\
&=\frac{2}{25}-\frac{6}{16}
=-\frac{59}{200}.
\end{aligned}
$$

따라서 정량적 분리는 실패한다. 그런데 직접 행렬식을 계산하면

$$
\det[x,S_Ax,S_A^2x]=\frac{13}{125}\ne0.
$$

이 입력의 궤도는 이미 공간 전체를 생성한다. 생성 가능성과 정해진 크기의 분리 여유 사이에 차이가 있음을 보여 주는 예이다.

연장에 관한 장애도 좀 더 자세히 볼 필요가 있다. 앞 세 좌표에 대한 직교사영을 $P$라 하고 그 공간에서 $PT=S$라고 하자. 앞부분의 벡터 $x,y$에 대해

$$
y^*T^2x=y^*S^2x+y^*T(I-P)Tx.
$$

첫 단계의 압축을 그대로 유지해도 둘째 거듭제곱에서는 바깥 좌표를 거쳐 돌아오는 항이 생긴다. 방향 B의 경우 실제로 이 항이 기존 분리를 없앨 수 있다. 다음 연장을 생각하자.

$$
\widetilde T=\frac12
\begin{pmatrix}
-1&0&1&1\\
0&1&1&-1\\
1&-1&0&0\\
1&1&0&0
\end{pmatrix}.
$$

첫 두 좌표의 합과 차를 정규화하여 입력과 출력의 직교기저를 각각 바꾸면, 두 부분에서 모두

$$
\begin{pmatrix}
-1/2&1/\sqrt2\\
1/\sqrt2&0
\end{pmatrix}
$$

의 작용을 얻는다. 이 행렬의 고윳값은 $-1$과 $1/2$이므로 $\|\widetilde T\|=1$이다. 한편

$$
\widetilde T e_2=\frac{e_2+e_4-e_3}{2},
\qquad
\widetilde T(e_4-e_3)=-e_2.
$$

따라서 $\operatorname{span}\{e_2,e_4-e_3\}$는 불변이고 모든 $j\ge0$에 대해 $e_1^*\widetilde T^je_2=0$이다. 원래 $S_B$에서는 $e_1^*S_B^2e_2=-1/4$이었다. 수축성만으로 기존 분리를 보존하기에는 부족하다.

이와 달리 방향 A의 Tail 검사에서 $(s,t,r)=(0,-2,2/5)$일 때 판정값이 $0$으로 나온 것은 충분조건의 실패이다. 그 계산만으로 실제 상쇄가 일어났다고 할 수 없다.

사전 비교는 각 검사와 격자 조합에서의 최대 실패율을 먼저 최소화하고, 동률이면 동일 가중 평균 실패율을 비교했다. 기본 격자의 순위는 A, C, B이고 추가 격자의 순위는 A, B, C이다. 여섯 조합을 합친 순위는 A, B, C이다. A의 최대 실패율은 $7/18$, 평균 실패율은 $1261/4320$이다. B와 C의 최대 실패율은 모두 $2/3$이고 평균은 각각 $149/360$, $557/1080$이다. 기본 Span에서 A와 B는 $7/45$로 같았고 추가 Span에서는 각각 $11/48$, $16/48$이었다.

이에 따라 사전 제안은 **방향 A를 선택했다.** 추가 격자는 독립적인 관측자료가 아니며 이 순위는 유한 모형을 바탕으로 정한 연구 우선순위이다. 귀환항을 갖는 무한 사슬의 존재, 근사 반지름의 전체 덮개, 미충족 조건을 나타내는 나무의 무한 가지 배제는 여전히 증명이 필요한 과제로 남았다.

이제부터는 제공된 Lean 증명에서 확인한 수학으로 넘어간다. 실제 구성에는 A와 마찬가지로 사슬과 다항식, 후속 섭동의 제어가 등장한다. 다만 유한 사슬은 멱영성을 유지하도록 접합한다. 기저벡터별 근사 영역을 덮는 대신 두 벡터의 끝 성분을 분리하고, 부호열마다 얻은 분리를 하나의 다항식 작용으로 결합한다.

앞으로 살펴볼 승수의 합동식, 새 연산자의 지정된 거듭제곱, 두 끝 사상, 부호열 평균, 누적 최솟값을 이용하는 섭동 규칙과 극한 다항식의 공통 노름 상한은 모두 증명을 읽고 확인한 구조이다. 이하 일곱 가지 국소 비교도 그 구조를 이해하기 위해 사후에 설정한 것이다. 이 비교들을 사전 선택의 근거로 소급하지 않는다.

**전략 단계에서 고정한 연구 방향**

- 사전 선택 · 궤도 사슬과 다항식 근사
- 공통 실험 3개에서 기본 표본과 추가 표본을 각각 검사했다. 아래 수치는 실험별 실패율의 최댓값과 평균이다.
- 궤도 사슬과 다항식 근사　7/18 / 1261/4320
- 대각 연산자와 해석함수의 유일성　2/3 / 149/360
- 블록 결합과 불변사영의 질량 전파　2/3 / 557/1080
- 유한 모형 안에서의 연구 우선순위다. 실패는 모형의 조건을 위반했다는 뜻이다.
- 증명과 대조 · 일부 일치　사슬, 다항식, 후속 섭동 제어라는 공통점은 있다. 앞 좌표로의 귀환, 기저벡터별 근사 반지름의 전체 덮개, 무한 가지 배제는 이 증명에서 확립되지 않는다. 승수의 합동식, S^q=εY, 두 끝 사상, 부호열 평균, 누적 최솟값에 따른 오차 선택과 극한 다항식의 공통 노름 상한은 증명을 읽고 확인한 추가 구조이다.

[`IspMinimal.IsBlock`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [`IspMinimal.exists_chain`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83) · [`IspMinimal.Tower.fibers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [`IspMinimal.Tower.splitting`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [`IspMinimal.Tower.limit_step`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596)

## 3. 순환 멱영 사슬에서 어디까지 갈 수 있는가

유한 차원에서 하나의 긴 사슬을 수식으로 표현해 보자. $K$ 위의 연산자 $t$와 양의 정수 $q$에 대해 어떤 $x_0\in K$가 존재하여

$$
K=\{f(t)x_0:f\in\mathbb C[X]\},
$$

$$
f(t)x_0=0\quad\Longleftrightarrow\quad X^q\mid f
\tag{3}
$$

를 만족하면 $t$를 길이 $q$의 블록이라고 부르자.

(3)은 벡터의 계산을 $\mathbb C[X]/(X^q)$에서의 계산으로 바꾸어 준다. 특히 $t^q=0$이고

$$
x_0,tx_0,\ldots,t^{q-1}x_0
$$

가 $K$의 기저이다. 생성성은 다항식을 $X^q$로 나눈 나머지에서 나오고, 선형독립성은 차수가 $q$보다 작은 다항식 중 $X^q$의 배수가 영다항식뿐이라는 사실에서 나온다.

역으로 $\dim K=q$, $t^q=0$이고 $x_0$가 순환벡터이면 위 $q$개의 벡터가 공간을 생성하므로 기저가 된다. 이로부터 (3)도 복원된다. 이 역방향은 나중에 새 블록을 만들 때 유용하다.

이제 어떤 다항식들을 다음 단계로 가져갈 것인지 생각하자. 이를 위해 앞으로 필요한 연산 하나를 미리 계산해 보자.

기존 블록을 여러 번 복사한 연산자를 $L$이라 하고, 첫 복사본에서는 $-t$, 마지막 복사본에서는 $t$, 내부에서는 $0$으로 작용하는 연산자를 $Z$라 하자. 끝 좌표를 나타내는 승수는 $-1$과 $1$이다. 승수 $\sigma$에 대해 일차식으로 두 끝을 구분하면

$$
\frac{1+\sigma}{2},\qquad \frac{1-\sigma}{2}
$$

가 자연스럽다. 그러나 내부의 $\sigma=0$에서도 두 값은 모두 $1/2$이다. 내부를 없애려면 세 점 $-1,0,1$에서 값을 지정해야 한다. 그러면

$$
\frac{\sigma^2+\sigma}{2},\qquad
\frac{\sigma^2-\sigma}{2}
$$

가 적당하다. 실제 연산자에서 이에 대응하는 식은

$$
\frac{Z^2+LZ}{2},\qquad \frac{Z^2-LZ}{2}.
\tag{4}
$$

첫 식은 마지막 복사본에서만 $t^2$으로 작용하고 둘째 식은 첫 복사본에서만 $t^2$으로 작용한다.

이 계산에는 비용이 있다. 양 끝을 분리하는 과정에서 $t$의 거듭제곱을 두 개 사용했다. 따라서 이 방법으로 전달하기에 적합한 연산자들을

$$
\mathcal A_2(t)=\{t^2p(t):p\in\mathbb C[X]\},
\qquad
\mathcal I_1(t)=\{A\in\mathcal A_2(t):\|A\|\le1\}
\tag{5}
$$

로 정한다. $\mathcal A_2(t)$는 덧셈과 스칼라배에 닫혀 있고, $t$의 임의의 다항식을 곱해도 그 안에 남는다.

상수항과 일차항을 포기했으니 이제 입력 $\xi$에서 목표 $v$까지 여전히 도달할 수 있는지 따져야 한다. 길이 $Q$의 블록 $t$에서

$$
\xi=f(t)x_0,\qquad v=p(t)x_0
$$

라고 쓰자. 원하는 것은 $X^2$의 배수 $h$로

$$
hf\equiv p\pmod{X^Q}
$$

를 푸는 일이다. $f=X^\ell g$이고 $X\nmid g$라면 $g$에는 나머지류환에서 역원이 있다. 그러나 $hf$는 반드시 $X^{\ell+2}$의 배수이다. 목표 $p$에 이만큼의 인수가 없다면 도달할 수 없다.

예를 들어 $\xi=t^{k-1}x_0$에서 $v=t^kx_0$로 가려 하면 한 칸 이동이 필요한데, (5)의 연산자들은 적어도 두 칸을 이동시킨다. 이 계산으로부터 다음 충분조건을 얻는다.

**블록 도달 정리.** 정수 $k\ge0$에 대해

$$
2k+1\le Q,\qquad
\xi\notin\operatorname{ran}(t^k),\qquad
t^kv=0
\tag{6}
$$

이면 어떤 $A\in\mathcal A_2(t)$가 존재하여 $A\xi=v$이다.

실제로 입력 조건에서 $\ell<k$이다. 출력 조건은 $X^Q\mid X^kp$를 뜻하므로 $X^{Q-k}\mid p$이다. 이제

$$
Q-k\ge k+1\ge\ell+2.
$$

따라서 $Q=k+\ell+2+m$인 음이 아닌 정수 $m$과 다항식 $p'$를 사용하여 $p=X^{\ell+2+m}p'$로 쓸 수 있다. $X^Q$와 $g$는 서로소이므로 베주 항등식에서

$$
bg\equiv1\pmod{X^Q}
$$

인 $b$를 얻는다. 그러면 $h=X^2X^mp'b$가 요구한 답이다.

이 단계에서는 $A$의 노름을 제한하지 않았다. 먼저 정확히 보낼 수 있음을 알아낸 뒤, 그중 필요한 내적만 양수로 남도록 정규화할 것이다.

[`IspMinimal.IsBlock`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L42-L44) · [`IspMinimal.IsBlock.pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L382-L387) · [`IspMinimal.span_pow_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L389-L397) · [`IspMinimal.IsBlock.finrank_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L400-L425) · [`IspMinimal.isBlock_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L427-L439) · [`IspMinimal.Alg2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L47-L48) · [`IspMinimal.I1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [`IspMinimal.aeval_mul_mem_Alg2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L167-L170) · [`IspMinimal.IsBlock.reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [`IspMinimal.sigma_rel_plus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L142-L148) · [`IspMinimal.sigma_rel_minus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L151-L157) · [`IspMinimal.x2E_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L244-L248)

## 4. 다항식의 크기와 섭동에 대한 민감도

한 단계에서 얻은 다항식이 다음 단계에서 얼마나 달라지는지 계산해 두자. 다항식 $p(X)=\sum_j c_jX^j$에 대해

$$
l_1(p)=\sum_j|c_j|
$$

라고 쓰면 수축연산자 $A$에 대해

$$
\|p(A)\|\le l_1(p)
$$

이다. 그러나 두 작용의 차이를 추정할 때는 차수도 중요하다. 이미 $p=X^2$인 경우

$$
A^2-B^2=A(A-B)+(A-B)B
$$

이고 수축 조건으로 얻는 상한은 $2\|A-B\|$이다.

서로 다른 공간 위의 수축연산자 $A,B$와 그 공간들을 연결하는 유계 선형사상 $W$를 생각하자. $AW$와 $WB$가 정의되는 방향으로 $W$를 잡는다. 거듭제곱의 차이를 전개하면 $j\ge1$에 대해

$$
A^jW-WB^j
=\sum_{i=0}^{j-1}A^{j-1-i}(AW-WB)B^i.
$$

따라서

$$
\|A^jW-WB^j\|\le j\|AW-WB\|.
$$

이제 필요한 두 번째 계수합이 나타난다.

$$
\ell(p)=\sum_j j|c_j|.
$$

위 부등식을 계수별로 더하면

$$
\|p(A)W-Wp(B)\|
\le\ell(p)\|AW-WB\|.
\tag{7}
$$

특히 $W=I$이면 같은 공간 위의 두 연산자에 대한 섭동 추정이 된다. 또한 두 칸의 이동을 미리 사용한 대가는

$$
\ell(X^2p)
=\sum_j(j+2)|c_j|
\le2\bigl(l_1(p)+\ell(p)\bigr)
\tag{8}
$$

로 제어된다.

다음 문제는 하나의 연산자 $A=t^2p(t)$에 대해 다항식 표현이 유일하지 않다는 점이다. 블록에서는 $t^q=0$이므로 높은 차수의 항을 얼마든지 더할 수 있다. 연산자 노름이 작다는 사실만으로 임의의 표현에 대한 계수는 제어되지 않는다.

우리가 필요한 순서는 이렇다. 먼저 현재 단계의 $t$를 알고, 다음 단계에서 허용할 섭동 크기를 정한다. 그 뒤에 어떤 $A\in\mathcal I_1(t)$가 주어져도 적절한 표현을 선택할 수 있어야 한다. 이를 위해 $t$에만 의존하는 상수 $\Lambda(t)\ge1$을 구하여

$$
\forall A\in\mathcal I_1(t),\quad
\exists p\in\mathbb C[X],\quad
A=t^2p(t),\qquad
l_1(p)+\ell(p)\le\Lambda(t)
\tag{9}
$$

가 되게 하자.

유한 차원이 이 문제를 해결해 준다. 선형사상

$$
\Phi:\mathbb C[X]\longrightarrow\mathcal L(K),
\qquad \Phi(p)=t^2p(t)
$$

의 상공간에 기저 $B_1,\ldots,B_m$을 잡고, 각 $B_i$의 원상 $p_i$를 미리 하나씩 고른다. $A=\sum_i a_iB_i$라고 하면 유한 차원에서 좌표함수가 연속이므로 어떤 상수 $C_i$에 대해 $|a_i|\le C_i\|A\|$이다.

이때 $p=\sum_i a_ip_i$를 택하면 $\Phi(p)=A$이고

$$
l_1(p)+\ell(p)
\le
\left(\sum_i C_i\bigl(l_1(p_i)+\ell(p_i)\bigr)\right)\|A\|.
$$

따라서 충분히 큰 $\Lambda(t)$에 대해 (9)가 성립한다. 상공간이 영공간인 경우에는 $p=0$을 선택하면 된다.

이 상수는 현재 블록 전체에 쓸 수 있다. 앞으로 블록을 확대할 때 $\Lambda(t)$가 얼마나 커질지는 제한하지 않는다. 그만큼 다음 섭동을 더 작게 선택하는 방식으로 문제를 해결할 것이다.

[`IspMinimal.l1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L54-L54) · [`IspMinimal.ell`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L57-L57) · [`IspMinimal.norm_aeval_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L204-L208) · [`IspMinimal.norm_pow_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L212-L234) · [`IspMinimal.norm_aeval_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [`IspMinimal.norm_aeval_sub_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L252-L254) · [`IspMinimal.ell_X2_mul_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [`IspMinimal.CoeffBound`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L61-L62) · [`IspMinimal.exists_bound_submodule`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L278-L281) · [`IspMinimal.l1_sum_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L117-L120) · [`IspMinimal.ell_sum_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L122-L125) · [`IspMinimal.exists_coeffBound'`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L285-L330) · [`IspMinimal.exists_coeffBound`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L333-L339) · [`IspMinimal.Lconst`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L342-L342) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345)

## 5. 두 끝에서 같은 벡터를 읽을 수 있도록 공간을 확대하기

길이 $q$인 블록 $t$가 유한 차원 복소 힐베르트 공간 $K$에 주어졌다고 하자. 다음 단계에서는 $K$의 $d+1$개 복사본을 힐베르트 직합으로 묶는다.

$$
K'=\bigoplus_{j=0}^d K,
\qquad
\|v\|^2=\sum_{j=0}^d\|v_j\|^2.
$$

여기서 $d\ge1$이다. $K$의 연산자 $A$를 모든 복사본에 동일하게 작용시킨 연산자를 $\widehat A$라고 쓰고, 특히 $L=\widehat t$로 둔다.

기존 공간을 새 공간에 넣는 가장 간단한 방법은 첫 좌표에만 벡터를 넣는 것이다. 이 방법은 $L$과 잘 맞지만 마지막 좌표에서는 기존 벡터를 읽어 낼 수 없다. 뒤에서 입력은 첫 좌표를 통해, 상대 벡터는 마지막 좌표를 통해 분리할 것이므로 두 위치에 모두 정보가 필요하다.

양 끝에 $a$를 그대로 넣으면 노름이 $\sqrt2\|a\|$가 된다. 이를 보정하여

$$
Va=\frac1{\sqrt2}(a,0,\ldots,0,a)
$$

로 두자. 그러면 $V:K\to K'$는 선형 등거리사상이다. 두 끝을 읽는 사상은

$$
V_-v=\sqrt2\,v_0,\qquad
V_+v=\sqrt2\,v_d
$$

로 정한다. 이때

$$
V_-V=V_+V=I,\qquad LV=Vt.
\tag{10}
$$

각 끝 사상은 벡터를 $\sqrt2$배까지 확대할 수 있다. 여러 단계를 거슬러 올라가려면 이 확대가 위험해 보인다. 그러나 두 끝을 함께 계산하면

$$
\frac{\|V_-v\|^2+\|V_+v\|^2}{2}
=\|v_0\|^2+\|v_d\|^2
\le\|v\|^2.
\tag{11}
$$

개별 경로의 확대와 두 경로의 평균 사이에 있는 이 차이가 극한 논증에서 결정적이다.

이제 $K$ 위의 두 연산자 $A_+,A_-$를 서로 다른 끝에 놓고 싶다. 이를 정확히 수행하는 연산자를

$$
C(A_+,A_-)v=(A_-v_0,0,\ldots,0,A_+v_d)
$$

로 두면

$$
\|C(A_+,A_-)\|\le\max\{\|A_+\|,\|A_-\|\}
$$

이고

$$
\begin{aligned}
\langle w,C(A_+,A_-)v\rangle
=\frac12\bigl(&\langle V_+w,A_+V_+v\rangle\\
&+\langle V_-w,A_-V_-v\rangle\bigr).
\end{aligned}
\tag{12}
$$

하지만 $L$의 다항식은 모든 복사본에서 동일한 작용을 하므로 일반적으로 $C(A_+,A_-)$를 나타낼 수 없다. 따라서 $L$을 조금 바꾸어 새 연산자 $S$를 만들어야 한다.

양수 $\tau$가 주어지고 $\|t\|+\tau\le1$이라고 하자. 한 단계 확대에서 달성할 목표는 다음 세 가지이다.

첫째, $S$는 길이 $q(d+1)$의 블록이고

$$
\|S-L\|\le\tau,\qquad \|S\|\le1
\tag{13}
$$

이어야 한다.

둘째, 어떤 $\mu>0$이 존재하여 모든 $v,w\in K'$에 대해

$$
\|v\|,\|w\|\le2,\qquad
\|V_-v\|,\|V_+w\|\ge\frac12
$$

이면 각각의 쌍에 맞는 $A\in\mathcal I_1(S)$를 골라

$$
\operatorname{Re}\langle w,Av\rangle\ge\mu
\tag{14}
$$

로 만들 수 있어야 한다.

셋째, 임의의 $A_+,A_-\in\mathcal I_1(t)$에 대해 어떤 $G\in\mathcal I_1(S)$가 존재하여

$$
\|G-C(A_+,A_-)\|
\le24\Lambda(t)\tau
\tag{15}
$$

여야 한다.

(14)는 새로운 벡터쌍을 분리하는 성질이고 (15)는 이전 단계에서 얻은 두 작용을 한 단계 위의 다항식 하나로 결합하는 성질이다. 이제 두 성질을 동시에 실현하는 $S$를 구성하자.

[`IspMinimal.Pw`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L31-L31) · [`IspMinimal.lift`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L55-L55) · [`IspMinimal.Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L88-L89) · [`IspMinimal.Vminus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L70-L71) · [`IspMinimal.Vplus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L74-L75) · [`IspMinimal.norm_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L268-L276) · [`IspMinimal.Vminus_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L279-L280) · [`IspMinimal.Vplus_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L283-L284) · [`IspMinimal.lift_Vmap`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L286-L290) · [`IspMinimal.pyth_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [`IspMinimal.sepOp`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L92-L93) · [`IspMinimal.norm_sepOp_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L305-L312) · [`IspMinimal.inner_sepOp_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L329-L338) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 6. 작은 내부 승수로 낮은 차수의 항을 소거하기

앞서 (4)에서 양 끝의 부호를 구별하는 연산자 $Z$를 사용했다. 이제 이 부호 구별을 유지하면서 복사본들을 하나의 사슬로 연결해야 한다.

좌표를 한 칸 옮기는 연산자를

$$
U(v_0,\ldots,v_d)=(0,v_0,\ldots,v_{d-1})
$$

로 두자. $\|U\|\le1$이다. 복소수 $u_0,\ldots,u_d$와 $\eta\ne0$을 이용하여

$$
Y=\operatorname{diag}(u_0t,\ldots,u_dt)+\eta U
\tag{16}
$$

를 만든다. 끝의 승수는 $u_0=-1$, $u_d=1$로 고정하고 내부에서는 $|u_j|\le\tau$, 이동에서는 $0<|\eta|\le\tau$를 요구한다. 이러면 $Y$는 $Z$에 가깝다.

왜 내부 승수를 모두 $0$으로 두지 않는지 알아보자. $Y$는 $L$과 가환한다. 따라서

$$
(Y-u_dL)\cdots(Y-u_0L)
$$

을 전개할 수 있다. 오른쪽부터 한 인자씩 작용시키면 첫 인자는 첫 좌표를 없애고 다음 인자는 앞의 두 좌표를 없앤다. 이 과정을 끝까지 진행하면 곱 전체가 영연산자가 된다.

내부 승수가 모두 $0$이면 이 곱은

$$
(Y-L)Y^{d-1}(Y+L)
=Y^{d+1}-L^2Y^{d-1}
$$

이다. 그러므로 얻어지는 관계는 $Y^{d+1}=L^2Y^{d-1}$이다. $q>2$인 경우 $L^2$은 일반적으로 영연산자가 아니다. 실제로 첫 좌표에만 $x_0$를 넣은 벡터에 $L^2Y^{d-1}$을 작용시키면 $d-1$번째 좌표에 $\eta^{d-1}t^2x_0\ne0$이 남는다.

우리는 뒤에서 $S^q=\varepsilon Y$를 실현하고 $S^{q(d+1)}=0$을 얻고 싶다. 그러려면 $Y^{d+1}=0$이어야 한다. 위 전개에 나타나는 불필요한 항들을 없애기 위해

$$
P(X)=\prod_{j=0}^d(1-u_jX)
$$

의 계수들을 살펴보자. 곱의 동차 전개는

$$
(Y-u_dL)\cdots(Y-u_0L)
=\sum_{j=0}^{d+1}[X^j]P\,L^jY^{d+1-j}
\tag{17}
$$

이다. $j\ge q$인 항은 $L^q=0$ 때문에 사라진다. 따라서 필요한 조건은

$$
\prod_{j=0}^d(1-u_jX)\equiv1\pmod{X^q}.
\tag{18}
$$

끝의 두 인자가 이미 $1-X^2$을 만든다. 내부 승수들은 작아야 하면서 동시에 이 곱의 낮은 차수 항들을 정확히 상쇄해야 한다.

먼저 $q=5$인 국소 모형에서 어떤 보정이 필요한지 계산해 보자. 내부 인자들의 곱을

$$
(1+aX^2+bX^4)^m
$$

으로 놓으면 전체 곱에서 $X^2$과 $X^4$의 계수는 각각

$$
ma-1,\qquad mb+\frac{m(m-1)}2a^2-ma
\tag{19}
$$

이다. $m=1$, $a=b=1$로 택하면 두 항이 사라진다. 그러나 $1+aX^2+bX^4$를 일차 인자들로 분해할 때 승수들의 제곱은

$$
y^2+ay+b=0
$$

의 두 근이다. 승수 크기를 $r$ 이하로 하려면 적어도 $b\le r^4$이어야 한다. $r=1/4$일 때 $b=1$은 허용량 $1/256$을 크게 넘는다.

그래서 보정을 여러 인자에 나누어 보자. $m=n$이고 $a=1/n$이면 이차항은 사라진다. $b=0$으로 두면 사차항은

$$
\frac{n-1}{2n}-1=-\frac{n+1}{2n}
$$

이어서 사라지지 않는다. $b$도 똑같이 $1/n$로 나누면 사차항은 $(n-1)/(2n)$이다. 특히 $n=2$에서는 $1/4$이 남는다. 여러 인자를 곱하면서 발생하는 교차항 때문이다.

(19)를 직접 풀면

$$
a=\frac1n,\qquad b=\frac{n+1}{2n^2}
\tag{20}
$$

를 얻는다. 이 두 수는 $(1-X^2)^{-1/n}$의 이차항과 사차항 계수이다.

사후의 50점 비교에서 (20)을 사용하는 방법은 29점에서 모든 조건을 만족했다. 한 인자에 보정을 집중하는 방법은 10점, 두 계수를 각각 균등하게 분산하는 방법은 1점에서 통과했고 이차항만 분산하는 방법은 모든 점에서 실패했다. 어느 후보도 모든 점을 통과하지 못했다. 특히 (20)도 $r=1/4,n=1$에서는 승수의 크기를 만족하지 못한다.

일반 증명에서는 반복 횟수 자체를 충분히 크게 선택한다. 임의의 양수 $r$에 대해

$$
\delta=\min\{r,1\}
$$

로 놓고, $q\le2(N+1)$인 음이 아닌 정수 $N$을 고른다. 실제 선택으로는 자연수의 뺄셈을 사용하여 $N=\lfloor(q-1)/2\rfloor$을 쓸 수 있다. 여기서는 $q\ge1$이다. 이어서 양의 정수 $\nu$를

$$
\nu>N(\delta^{-2})^N
\tag{21}
$$

이 되도록 택한다. 형식적 이항급수를 절단한 다항식

$$
G(X)=\sum_{i=0}^N\binom{-1/\nu}{i}(-X^2)^i
$$

을 생각하자. 형식적 멱급수에서

$$
\bigl((1+X)^{-1/\nu}\bigr)^\nu(1+X)=1
$$

이다. 차수 $N$까지 절단한 뒤 거듭제곱과 곱을 취해도 차수 $N$까지의 계수는 보존된다. 여기에 $-X^2$을 대입하면

$$
G(X)^\nu(1-X^2)\equiv1
\pmod{X^{2(N+1)}}.
\tag{22}
$$

특히 (18)에 필요한 차수까지 소거가 성립한다. $q=5$에서는 $N=2$이므로 (21)의 충분조건은 $\nu>2/\delta^4$이다. 앞의 유한 비교에서는 이 충분조건을 미리 강제하지 않았다.

이제 근의 크기를 확인해야 한다. $i\ge1$이면

$$
\left|\binom{-1/\nu}{i}\right|
=\frac{(1/\nu)(1/\nu+1)\cdots(1/\nu+i-1)}{i!}
\le\frac1\nu.
$$

첫 인자 이후의 각 인자를 차례로 $2,3,\ldots,i$로 상계하면 된다. 만일 $G$에 $|\rho|<\delta^{-1}$인 근이 있다면 상수항을 다른 쪽으로 넘겨

$$
1
\le\sum_{i=1}^N
\left|\binom{-1/\nu}{i}\right||\rho|^{2i}
\le\frac{N(\delta^{-2})^N}{\nu}<1
$$

이라는 모순을 얻는다. 따라서 모든 근에 대해 $|\rho^{-1}|\le\delta$이다.

$G(0)=1$이므로 복소근을 중복도까지 세어

$$
G(X)=\prod_{\rho}(1-\rho^{-1}X)
$$

로 인수분해할 수 있다. 이 역근 목록을 $\nu$번 반복하면 $G^\nu$에 필요한 작은 승수들이 얻어진다. 승수가 $0$인 인자는 곱을 바꾸지 않으므로 필요한 수만큼 덧붙일 수 있다. 마지막으로 목록의 양 끝에 $-1$과 $1$을 배치한다.

이로써 임의의 $q\ge1$과 $r>0$에 대해

$$
\begin{gathered}
d\ge2q,\qquad u_0=-1,\qquad u_d=1,\\
|u_j|\le r\quad(0<j<d),\\
X^q\mid\prod_{j=0}^d(1-u_jX)-1
\end{gathered}
\tag{23}
$$

을 동시에 만족시킬 수 있다. 길이가 크게 늘어날 수 있다는 것이 이 구성의 비용이다. 대신 내부 승수를 원하는 만큼 작게 하면서 낮은 차수의 소거를 정확히 얻었다.

**계산으로 비교하기 · 양 끝의 승수를 −1과 1로 고정하면서 내부 승수의 크기를 줄이고 낮은 차수의 계수를 동시에 소거하려면 보정 다항식을 어떻게 구성해야 하는가?**

- 한 인자에 역급수 보정을 집중 · 10 / 50 · 두 근의 합이 허용하는 크기 범위에 있다 위반 · r=1/4일 때 1 \> 1/8
- 이차항만 균등하게 분산 · 0 / 50 · 전체 곱의 사차항이 소거된다 위반 · n=1일 때 -1 ≠ 0
- 역급수의 두 계수를 각각 균등하게 분산 · 1 / 50 · 전체 곱의 사차항이 소거된다 위반 · n=2일 때 1/4 ≠ 0
- 분수 지수 이항급수를 절단하여 반복 · 29 / 50 · 두 근의 합이 허용하는 크기 범위에 있다 위반 · r=1/4, n=1일 때 1 \> 1/8

증명에서 확인한 승수 구성의 q가 5인 경우를 다룬다. 양 끝 인자의 곱은 1−X²이다. 내부 인자들의 곱을 (1+aX²+bX⁴)의 m제곱으로 놓는다. n은 사용할 수 있는 반복 횟수이고 r은 양의 내부 승수 상한이다. 부족한 길이는 승수가 0인 인자로 채워 d가 10 이상이 되게 할 수 있다. 내부 승수의 제곱은 방정식 y²+ay+b=0의 근이다. 여기서 a와 b는 음이 아니므로 두 근의 절댓값이 모두 r² 이하인 조건을 합과 곱 및 −r²에서의 다항식 값으로 검사할 수 있다. 원문의 절단 이항급수는 이 경우 네 차수까지 사용하며 n이 2/r⁴보다 큰 경우를 충분조건으로 택한다. 격자에서는 그 선택 조건을 미리 강제하지 않고 실제 계수와 근의 조건을 검사한다. 임의의 q에 대한 인수분해와 연산자 거듭제곱의 소거는 별도 의무이다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.shift`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L59-L61) · [`IspMinimal.yDiag`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L56-L57) · [`IspMinimal.yOp`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L61-L62) · [`IspMinimal.Zop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L106-L106) · [`IspMinimal.binomialSeries_inv_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L114-L121) · [`IspMinimal.trunc_pow_mul`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L134-L141) · [`IspMinimal.comp_neg_sq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L144-L152) · [`IspMinimal.gPoly`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L158-L159) · [`IspMinimal.gPoly_dvd`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L162-L164) · [`IspMinimal.norm_choose_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L91-L102) · [`IspMinimal.gPoly_eval`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L166-L171) · [`IspMinimal.gPoly_inv_root_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L200-L225) · [`IspMinimal.eq_prod_one_sub_inv_roots`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L231-L263) · [`IspMinimal.rootsGood_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L283-L287) · [`IspMinimal.exists_multipliers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L297-L353) · [`IspMinimal.homogenise`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L117-L136) · [`IspMinimal.yOp_pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190)

## 7. 작은 섭동으로 여러 사슬을 하나로 접합하기

이제 (23)에서 $r=\tau$로 택하고 (16)에서 $\eta=\tau$로 둔다. $D=d+1$이라 쓰자. 앞서 얻은 두 연산자 $L,Y$는

$$
LY=YL,\qquad L^q=0,\qquad Y^D=0
\tag{24}
$$

을 만족한다.

마지막 등식을 한 번 더 확인하자. $Y-u_jL$을 $j=0$부터 차례로 작용시킨다. 앞 $j$개 좌표가 이미 사라졌다면 새 이동항은 $j$번째 좌표에 아무것도 전달하지 못한다. 그 위치의 대각항도 $u_jt-u_jt=0$이므로 앞 $j+1$개 좌표가 사라진다. $D$개 인자를 모두 적용하면 영연산자가 된다.

다른 한편 (17)에서 $1\le j<q$인 항은 합동식으로, $j\ge q$인 항은 $L^q=0$으로 사라진다. 따라서 곱은 $Y^D$이다. 이 계산은 $Y$의 역원을 사용하지 않으며 $Y$가 멱영이라는 결론과도 잘 맞는다.

이제 $Y$를 새 연산자의 거듭제곱으로 표현하고 싶다. 만일

$$
S^q=\varepsilon Y,\qquad \varepsilon\ne0
\tag{25}
$$

이라면 $Y$와 $S$를 사용해 만든 식을 $S$ 하나의 다항식으로 바꿀 수 있다. 또 (24)에서 $S^{qD}=0$이 자동으로 따라온다.

간단한 사슬 두 개에서 (25)를 어떻게 실현할지 먼저 계산해 보자. 이 사후 모형에서는 $q=D=2$이고 기저를 $e_0,\ldots,e_3$으로 쓴다. $L$은

$$
Le_0=se_1,\qquad Le_2=se_3,\qquad
Le_1=Le_3=0
$$

인 두 사슬이고, $Y$는 $e_0,e_1$을 각각 $e_2,e_3$으로 보내며 나머지를 없앤다.

$L$과 가환하는 $Y$를 그대로 더해 $S=L+aY$로 놓으면

$$
S^2=2aLY,\qquad S^3=0.
$$

그러므로 처음 네 궤도 벡터는 선형독립일 수 없고 $S^2=\varepsilon Y$도 얻지 못한다.

대신 첫 사슬의 끝과 둘째 사슬의 시작을 이어서

$$
Se_0=se_1,\quad
Se_1=be_2,\quad
Se_2=se_3,\quad
Se_3=0
$$

으로 두면 $S^2=sbY$이다. $b=\varepsilon/s$로 놓는 것만으로 원하는 거듭제곱 관계와 순환성을 모두 얻는다.

다만 $\varepsilon$을 허용 섭동 $h$와 같게 놓는다면 $s=1/8$, $h=1/64$일 때

$$
\|S-L\|=b=\frac{h}{s}=\frac18>\frac1{64}.
$$

마지막에서 처음으로 돌아오는 귀환항까지 두면 또 다른 문제가 생긴다. $Se_3=ce_0$으로 바꾸면

$$
S^4e_0=s^2bc\,e_0
$$

이므로 $bc\ne0$일 때 멱영성이 깨진다. 실제 사후 비교에서도 귀환을 추가한 후보는 순환성 검사를 통과하지만 지정한 제곱 관계와 네제곱 소거 조건을 모두 위반했다.

접합만 남기고 $\varepsilon=sh/(1+s)$로 택하면 $b=h/(1+s)\le h$이다. 이 선택은 16개 격자점 모두에서 조건을 충족했다. 여기서 $D=2$인 모형은 접합 원리만을 시험한다. 일반적인 도달성에 필요한 $d=D-1\ge2q$ 조건까지 갖춘 모형은 아니다.

이제 일반 증명으로 돌아가자. $t$의 순환벡터를 $x_0$라 하고 첫 좌표에만 $x_0$를 넣은 벡터를 $e$라 하자. $Y$가 한 번에 한 칸까지만 이동시킨다는 사실에서

$$
(Y^ie)_j=0\quad(j>i),\qquad
(Y^ie)_i=\eta^ix_0
$$

을 귀납적으로 얻는다. 따라서

$$
b_{a,i}=L^aY^ie,
\qquad 0\le a<q,\quad 0\le i<D
\tag{26}
$$

의 $i$번째 좌표는 $\eta^it^ax_0$이고 그 뒤의 좌표들은 모두 영이다.

먼저 $i=0$인 벡터들로 첫 복사본을 생성한다. 다음에는 $i=1$인 벡터들에서 이미 생성한 첫 좌표를 제거한다. $\eta\ne0$이고 $t^ax_0$들이 $K$의 기저이므로 둘째 복사본도 생성할 수 있다. 같은 방법을 반복하면 (26)이 $K'$ 전체를 생성한다. 벡터의 수가 $\dim K'=qD$와 같으므로 기저이다.

이 기저에 대해 접합 연산자 $R$을

$$
Rb_{a,i}=
\begin{cases}
Y^{i+1}e,&a=q-1,\\
0,&a<q-1
\end{cases}
$$

로 정의한다. $Y^D=0$이므로 맨 마지막 사슬의 끝에서는 자동으로 $0$이다.

$S=L+\varepsilon R$로 놓으면 하나의 사슬 안에서는 $S$와 $L$이 같은 방식으로 움직이고 사슬 끝에서만 $\varepsilon$배의 다음 사슬로 넘어간다. 따라서

$$
S^aY^ie=L^aY^ie\quad(0\le a<q),
$$

$$
S^qY^ie=\varepsilon Y^{i+1}e.
$$

$S$의 거듭제곱끼리 가환하고 $L,Y$도 가환하므로 각 기저벡터에 대해

$$
S^qb_{a,i}
=\varepsilon L^aY^{i+1}e
=\varepsilon Yb_{a,i}.
$$

이것이 (25)이다. 나아가

$$
S^{a+qi}e=\varepsilon^i b_{a,i}.
$$

따라서 모든 $\varepsilon\ne0$에서 $e$는 $S$의 순환벡터이고 $S^{qD}=0$이므로 $S$는 길이 $qD$인 블록이다.

기저 (26)은 정규직교기저일 필요가 없어서 $\|R\|$가 클 수 있다. 유한 차원이므로 그 노름은 유한하다. 이제야

$$
\varepsilon=\frac{\tau}{\|R\|+1}>0
$$

으로 택한다. 그러면

$$
\|S-L\|\le\tau,\qquad
\|S\|\le\|t\|+\tau\le1.
$$

원하는 대수적 관계를 모든 비영 $\varepsilon$에 대해 먼저 얻어 둔 덕분에 마지막에 노름을 맞출 자유가 생겼다.

**계산으로 비교하기 · 기존 블록의 복사본들을 작은 섭동으로 연결할 때 순환벡터의 존재와 지정된 거듭제곱 관계 및 멱영성을 함께 확보할 수 있는가?**

- 두 복사본 사이에 가환하는 이동을 직접 추가 · 0 / 16 · 첫 기저벡터의 처음 네 궤도 벡터가 선형독립이다 위반 · s=1/8일 때 0 = 0
- 사슬을 접합하고 마지막에서 처음으로 귀환 · 0 / 16 · 제곱 연산자가 지정된 보조 이동의 e배이다 위반 · s=1/8, h=1/64일 때 1/165888 ≠ 0
- 섭동의 크기를 보정하지 않고 사슬 끝을 접합 · 0 / 16 · 기존 복사 연산자와의 거리가 허용 섭동 이하이다 위반 · s=1/8, h=1/64일 때 1/8 \> 1/64
- 접합 연산자의 노름을 반영하여 사슬 끝만 접합 · 16 / 16 · 이 범위에서 반례 미발견

사전 제안 A의 가중 사슬과 귀환항을 실제 증명의 사슬 접합과 비교한다. 증명을 읽은 뒤 확인한 핵심 관계는 새 연산자의 q제곱이 보조 연산자의 작은 상수배라는 것이다. 사슬 접합 보조정리에서 q와 D가 모두 2인 경우를 택한다. 기저를 0부터 세어 L은 첫째와 셋째 기저벡터를 각각 바로 다음 벡터의 s배로 보내고 나머지는 0으로 보낸다. 보조 연산자는 첫 두 기저벡터를 두 칸씩 옮기고 나머지는 0으로 보낸다. 후보 S의 네 열은 순서대로 (0,s,a,0), (0,0,b,a), (0,0,0,s), (d,0,0,0)이다. e는 목표 거듭제곱의 비례상수이고 h는 섭동 상한이다. 모든 후보에서 ab가 0이므로 섭동 노름은 세 계수의 절댓값 중 최댓값이다. 이 모형은 사슬 접합 보조정리만 다루며 이후의 도달성에 필요한 d가 2q 이상이라는 별도 조건은 적용하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.yOp_commute`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L143-L150) · [`IspMinimal.flagProd`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L47-L49) · [`IspMinimal.flagProd_apply_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L164-L178) · [`IspMinimal.flagProd_eq_homog`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L108-L115) · [`IspMinimal.homogenise`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L117-L136) · [`IspMinimal.yOp_pow_eq_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L180-L190) · [`IspMinimal.yOp_pow_sing_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L232-L264) · [`IspMinimal.span_lift_yOp`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L276-L322) · [`IspMinimal.finrank_Pw`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L203-L205) · [`IspMinimal.exists_chain`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L330-L417) · [`IspMinimal.exists_S`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427-L437) · [`IspMinimal.isBlock_of_cyclic`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L427-L439) · [`IspMinimal.step_eps`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L32-L39) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 8. 첫 성분과 마지막 성분에서 얻는 공통 분리 하한

새 블록 $S$가 만들어졌으니 (14)를 증명하자. 먼저

$$
\xi_0\ne0,\qquad \zeta_d\ne0
$$

인 두 벡터를 잡는다. $\xi$를 마지막 좌표에만 $\zeta_d$를 넣은 벡터 $v$로 보낼 수 있다면

$$
\langle\zeta,v\rangle=\|\zeta_d\|^2>0
$$

을 얻는다.

블록 도달 정리 (6)에 어떤 거듭제곱을 사용해야 할까? $S$의 좌표별 작용은 접합 기저를 통해 정의되었지만, $S^q$의 작용은 $Y$로 명시되어 있다. 따라서 한 번 더 $q$제곱하여

$$
S^{q^2}=\varepsilon^qY^q
$$

를 살펴보자.

$Y$의 첫 좌표에는 다른 좌표에서 들어오는 이동항이 없다. 그러므로 모든 $w$에 대해

$$
(Y^qw)_0=u_0^qt^qw_0=0.
$$

또한 마지막 좌표에만 지지된 벡터는 더 이동할 곳이 없으므로 $Y^qv=0$이다. 따라서

$$
\xi\notin\operatorname{ran}(S^{q^2}),
\qquad
S^{q^2}v=0.
$$

이제 길이의 제한을 정확히 계산할 수 있다. $Q=q(d+1)$, $k=q^2$를 (6)에 대입하려면

$$
2q^2+1\le q(d+1)
\tag{27}
$$

이어야 한다. $d\ge2q$로 정해 두었으므로 오른쪽은 $2q^2+q$ 이상이다. $q\ge1$에서 (27)이 성립한다.

이것이 내부 승수 목록에 영인 승수까지 덧붙여 길이를 늘린 이유이다. 충분한 길이가 있어야 두 칸 이상의 이동만 허용한 다항식으로도 요구한 목표에 도달할 수 있다.

결론적으로 어떤 $A\in\mathcal A_2(S)$가 존재하여 $A\xi=v$이다. 특히

$$
\langle\zeta,A\xi\rangle\ne0.
\tag{28}
$$

이제 노름 제한을 생각하자. 벡터를 정확히 복원하는 조건을 고집하면 필요한 확대가 클 수 있다. 이 차이를 네 좌표의 국소 모형에서 확인할 수 있다.

순방향 이동 $J$에 대해

$$
\xi=(a,t,0,0),\qquad
\zeta=(0,0,u,b),\qquad |b|=B
$$

로 두고 $a,t,u$는 실수, $a,B>0$이라고 하자. $J^2\xi=(0,0,a,t)$이므로

$$
\operatorname{Re}\langle\zeta,J^2\xi\rangle
=ua+t\operatorname{Re}b.
$$

사후 격자에서 $a=B=1/2$, $t=u=-1$이고

$$
b=B\frac{1-h^2+2hi}{1+h^2},\qquad h=-2
$$

이면 $b=-3/10-2i/5$이다. 따라서 위 실수부는

$$
-\frac12+\frac3{10}=-\frac15.
$$

수축연산자 $J^2$만으로는 이 쌍을 원하는 방향으로 분리하지 못한다.

셋째 기저벡터의 정확한 복원을 목표로 하면

$$
A=\frac1aJ^2-\frac{t}{a^2}J^3
$$

을 사용할 수 있다. 위 수치에서는 $A=2J^2+4J^3$이므로 수축 조건을 위반한다. 실제로 $A=cJ^2+(d+fi)J^3$의 두 비영 열에 대한 그람 행렬을 항등행렬에서 뺀 행렬의 둘째 대각성분과 행렬식은

$$
1-c^2,\qquad (1-c^2)^2-d^2-f^2
$$

이다. $c=2,d=4,f=0$이면 이 값들은 $-3,-7$이다. 마지막 기저벡터를 정확히 복원하려고 $J^3/a$를 쓰면 행렬식은 $-3$이다.

그러나 목표가 내적의 양의 실수부라면

$$
A=\frac bB J^3
$$

로 충분하다. 이 연산자의 노름은 $1$이고

$$
\langle\zeta,A\xi\rangle
=\overline b\,\frac bB a=aB.
$$

격자에서는 $a,B\ge1/2$이므로 $aB\ge1/4$이다. 이 방법은 405점 모두에서 통과했다. 여기서 $1/4$은 이 모형의 수치이다.

일반 증명에서는 (28)에서 시작하여 $z=\langle\zeta,A\xi\rangle$라고 쓴다. $z\ne0$이면 $A\ne0$이므로

$$
A'=\frac{\overline z}{|z|\|A\|}A
$$

가 정의된다. 그러면 $A'\in\mathcal I_1(S)$이고

$$
\operatorname{Re}\langle\zeta,A'\xi\rangle
=\frac{|z|}{\|A\|}>0.
$$

남은 문제는 이 양수가 벡터쌍마다 달라진다는 것이다. 이를 해결하기 위해 끝 성분이 지나치게 작아지는 경우를 제외한다. 끝 성분이 영에 접근하도록 허용하면 지금 얻은 양의 내적도 영으로 접근할 수 있기 때문이다.

유한 차원 공간 $K'\times K'$에서

$$
\mathcal D=\left\{(\xi,\zeta):
\|\xi\|,\|\zeta\|\le2,\ 
\|V_-\xi\|,\|V_+\zeta\|\ge\frac12
\right\}
$$

를 생각하자. 닫히고 유계이므로 콤팩트하다. 각 자연수 $n$에 대해

$$
\mathcal U_n=
\bigcup_{A\in\mathcal I_1(S)}
\left\{(\xi,\zeta):
\operatorname{Re}\langle\zeta,A\xi\rangle>
\frac1{n+1}\right\}
$$

로 둔다. 각각은 열린집합이고 $n$에 따라 증가한다. 앞의 정규화로 $\mathcal D\subseteq\bigcup_n\mathcal U_n$이다.

콤팩트성에서 어떤 하나의 $n$에 대해 $\mathcal D\subseteq\mathcal U_n$을 얻는다. 따라서 $\mu=1/(n+1)>0$으로 정하면 (14)가 성립한다.

이때 하나의 $\mu$가 모든 허용 벡터쌍에 적용된다. 연산자 $A$는 각 쌍을 본 뒤에 선택한다. 이 양화 순서가 여러 경로를 결합할 때 필요하다.

**계산으로 비교하기 · 다항식으로 목표 기저벡터를 복원하는 방법과 주어진 두 벡터의 내적을 양의 실수로 만드는 방법은 연산자 노름 제한 아래에서 어떤 차이가 있는가?**

- 두 칸 이동 · 151 / 405 · 내적의 실수부가 공통 분리 하한에 도달한다 위반 · a=1/2, t=-1, u=-1, B=1/2, h=-2일 때 -1/5 \< 1/4
- 셋째 기저벡터의 정확한 복원 · 15 / 405 · 둘째 열의 제곱노름이 1 이하이다 위반 · a=1/2일 때 -3 \< 0
- 마지막 기저벡터의 정확한 복원 · 27 / 405 · 항등행렬에서 그람 행렬을 뺀 행렬의 행렬식이 음이 아니다 위반 · a=1/2일 때 -3 \< 0
- 끝 성분에 맞춘 위상 보정과 노름 정규화 · 405 / 405 · 이 범위에서 반례 미발견

사전 순위 A, B, C에서 선택된 A는 각 기저벡터의 근사와 단위구면 전체의 덮개를 제안했다. 실제 증명은 닫힌 불변부분공간과 그 직교여공간에서 얻은 단위벡터 쌍에 대해 모든 다항식 내적이 사라진다는 가정에서 출발한다. 끝 성분을 이용한 분리와 위상 보정은 증명을 읽은 뒤 설정한 비교 대상이다. q가 1이고 d가 3인 허용 블록에서 J를 네 좌표의 순방향 이동으로 두고 S를 J의 양의 상수배로 둔다. 입력은 (a,t,0,0), 상대 벡터는 (0,0,u,b)이며 b의 실수부와 허수부는 각각 br과 bi이다. 두 벡터의 노름은 2 이하이고 양 끝의 확대된 성분 노름은 1/2 이상이다. 후보 연산자는 cJ²+(d+fi)J³이다. 두 열의 그람 행렬로 수축 여부를 검사한다. 1/4은 이 격자에서 요구하는 공통 분리 하한이다. 일반 블록에서 양의 하한을 얻는 콤팩트성 논증과 무한 차원의 덮개 문제는 이 모형에 포함되지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.yOp_pow_apply_zero`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L200-L203) · [`IspMinimal.yOp_pow_sing_last`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L226-L229) · [`IspMinimal.inner_sing`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L237-L244) · [`IspMinimal.IsBlock.reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L445-L470) · [`IspMinimal.qual_reach`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L42-L59) · [`IspMinimal.rescale_phase`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L65-L81) · [`IspMinimal.reach_of_qual`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L86-L129) · [`IspMinimal.I1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L51-L51) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 9. 서로 다른 두 다항식 작용을 하나로 결합하기

이제 한 단계 확대의 마지막 목표 (15)를 증명하자. 두 끝에서 서로 다른 값을 만들면서 내부에서의 작용을 작게 유지해야 한다.

앞서 이차식 (4)을 도입한 이유를 조금 더 구체적인 모형에서 확인해 보자. 기존 블록은 세 좌표 이동 $J$의 $\lambda$배이고, 첫 끝과 마지막 끝의 목표 작용은 각각 $mJ^2,pJ^2$이라고 하자. 기존 블록의 복사 연산자는 $L$이고 보조 연산자 $Y$에는 크기 $h$의 좌표 이동이 들어 있다.

다음 형태를 시험한다.

$$
\frac{aL^2+bLY+cY^2}{\lambda^2}.
$$

이상적인 승수 $\sigma$를 가진 좌표에서 대각 작용의 계수는 $a+b\sigma+c\sigma^2$이다. 양 끝에서 $m,p$를 얻으려면

$$
a-b+c=m,\qquad a+b+c=p.
$$

제곱항만 사용하면 양 끝의 값은 $(p+m)/2$로 같아진다. $m=-1,p=0$이라면 두 끝 모두 $-1/2$이므로 구별에 실패한다.

양 끝만 일차 보간하면 $a=(p+m)/2$, $b=(p-m)/2$, $c=0$이다. 이때는 내부에 상수항이 남는다. 예를 들어 사후 비교에서

$$
\lambda=\frac12,\qquad h=\frac1{1024},\qquad m=p=-1
$$

이면 $\lambda^{-2}(-L^2)$가 되어 내부 입력의 출력 제곱노름은 $1$이다. 해당 모형의 허용량은

$$
\left(\frac{9h(|p|+|m|)}{2\lambda^2}\right)^2
=\frac{81}{65536}
$$

에 불과하다.

내부의 이상적인 승수 $0$에서도 값이 $0$이도록 요구하면 $a=0$이 되고

$$
b=\frac{p-m}{2},\qquad c=\frac{p+m}{2}
$$

가 결정된다. 이 조합은 729점의 국소 비교를 모두 통과했다. 이 검사는 $L$을 사용한 특정 내부 입력의 계산이다. 실제 증명에서는 $L$을 $S$로 바꾸고 전체 연산자 노름을 추정해야 한다.

이제 일반적인 $t,S,Y$로 돌아오자. $\sigma_0=-1$, $\sigma_d=1$, 내부에서 $\sigma_j=0$이라 두고

$$
Z=\operatorname{diag}(\sigma_jt)_{j=0}^d
$$

로 쓴다. 첫 좌표와 마지막 좌표에 대한 직교사영을 각각 $E_-,E_+$라 하면

$$
L^2E_+=\frac{Z^2+LZ}{2},\qquad
L^2E_-=\frac{Z^2-LZ}{2}.
\tag{29}
$$

이를 근사할 실제 연산자는

$$
W_+=\frac{Y^2+SY}{2},\qquad
W_-=\frac{Y^2-SY}{2}
$$

이다. $Y=\varepsilon^{-1}S^q$이므로

$$
W_\pm
=\frac12\left(\varepsilon^{-2}S^{2q}
\ \pm\ \varepsilon^{-1}S^{q+1}\right).
$$

$q\ge1$이어서 두 지수 $2q,q+1$은 모두 $2$ 이상이다. 따라서

$$
W_+,W_-\in\mathcal A_2(S).
$$

처음에 상수항과 일차항을 포기한 선택이 이 지점에서 다시 같은 종류의 연산자를 만들어 준다.

오차를 계산하자. $\|t\|+\tau\le1$이므로 $\tau\le1$이고 모든 승수의 절댓값은 $1$ 이하이다. 내부 승수와 이동항의 크기에서

$$
\|Y-Z\|\le2\tau,\qquad
\|Y\|\le2,\qquad \|Z\|\le1
$$

을 얻는다. 이미 $\|S-L\|\le\tau$, $\|S\|\le1$도 알고 있다. 곱의 차이를 전개하면

$$
\begin{aligned}
\|Y^2-Z^2\|
&\le\|Y\|\|Y-Z\|+\|Y-Z\|\|Z\|\\
&\le6\tau,
\end{aligned}
$$

$$
\begin{aligned}
\|SY-LZ\|
&\le\|S\|\|Y-Z\|+\|S-L\|\|Z\|\\
&\le3\tau.
\end{aligned}
$$

따라서 (29)에서

$$
\|W_\pm-L^2E_\pm\|\le\frac92\tau.
\tag{30}
$$

이제 $A_+,A_-\in\mathcal I_1(t)$를 임의로 잡고 (9)를 적용하여

$$
A_\pm=t^2p_\pm(t),\qquad
l_1(p_\pm)+\ell(p_\pm)\le\Lambda(t)
$$

인 다항식들을 고른다. 한쪽 부호에 대해 $p=p_\pm$라 쓰면, 해당 좌표에만 $A_\pm$가 놓인 연산자는 $p(L)L^2E_\pm$이다. (7)과 (30)을 사용하면

$$
\begin{aligned}
&\|p(S)W_\pm-p(L)L^2E_\pm\|\\
&\le
\|p(S)\|\|W_\pm-L^2E_\pm\|
+\|p(S)-p(L)\|\|L^2E_\pm\|\\
&\le\left(\frac92+1\right)\Lambda(t)\tau.
\end{aligned}
$$

두 부호를 더하여

$$
G_0=p_+(S)W_++p_-(S)W_-,
\qquad C=C(A_+,A_-)
$$

로 두자. $G_0\in\mathcal A_2(S)$이고, 두 오차를 더한 뒤 상수를 조금 넉넉하게 취하면

$$
\|G_0-C\|\le\beta,\qquad
\beta=12\Lambda(t)\tau.
$$

$\|C\|\le1$이므로 $\|G_0\|\le1+\beta$이다. 그대로는 다음 단계에서 요구하는 단위 노름 조건을 넘을 수 있다. 다시

$$
G=\frac{G_0}{1+\beta}
$$

로 정규화하자. 그러면 $G\in\mathcal I_1(S)$이고

$$
\begin{aligned}
\|G-C\|
&=\frac{\|(G_0-C)-\beta C\|}{1+\beta}\\
&\le\frac{2\beta}{1+\beta}
\le24\Lambda(t)\tau.
\end{aligned}
$$

이로써 (15)가 증명되었다. (13), (14)와 합치면 임의의 길이 $q\ge1$인 블록과 양수 $\tau$에 대해 $\|t\|+\tau\le1$인 한 다음 단계의 블록을 구성할 수 있다. 확대된 공간의 복사본 수는 적어도 세 개이며 새 분리 하한 $\mu$는 양수이다.

**계산으로 비교하기 · 양 끝에 서로 다른 다항식 작용을 배치하면서 중간 좌표로 전달되는 성분을 작게 유지하려면 어떤 이차 결합이 필요한가?**

- 부호를 구분하지 않는 제곱항 · 243 / 729 · 이상적인 첫 복사본에서 지정한 작용을 구현한다 위반 · m=-1, p=0일 때 -1/2 ≠ -1
- 양 끝의 값만 이용한 일차 보간 · 297 / 729 · 내부 입력에서 생기는 전체 출력이 허용 오차 이하이다 위반 · t=1/2, h=1/1024, m=-1, p=-1, z=-1, v=-1일 때 1 \> 81/65536
- 보조 연산자의 제곱과 혼합항을 이용한 부호별 분리 · 729 / 729 · 이 범위에서 반례 미발견

실제 증명에서 확인한 부호별 분리 연산자를 비교한다. 기존 블록은 세 좌표의 순방향 이동 J의 t배이고 양 끝의 목표 작용은 각각 mJ²과 pJ²이다. L은 기존 블록의 복사 연산자이고 Y는 각 복사본에서 승수를 곱한 기존 블록에 크기 h의 좌표 이동을 더한 연산자이다. 후보는 (aL²+bLY+cY²)/t²이다. 이상적인 끝 승수는 −1과 1이고 내부의 연속한 두 승수는 hz와 hv이다. 내부 한 복사본의 첫 기저벡터에 작용시켜 서로 직교하는 세 출력의 제곱노름을 계산한다. 내부 오차 한계는 원문의 한 부호당 9h/2 추정에 목표 계수의 크기를 반영한 것이다. 실제 증명은 L 자리에 새 연산자 S를 넣고 S의 거듭제곱 관계로 다항식 소속을 확보하며 두 작용을 더한 뒤 다시 정규화한다. 이 모형은 그 섭동과 최종 정규화 이전의 분리 단계만 검사한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.sigma`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L103-L103) · [`IspMinimal.Zop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L106-L106) · [`IspMinimal.sigma_rel_plus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L142-L148) · [`IspMinimal.sigma_rel_minus`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L151-L157) · [`IspMinimal.Z_sq_add_smul_xZ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L161-L169) · [`IspMinimal.x2E_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L244-L248) · [`IspMinimal.Wop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L113-L114) · [`IspMinimal.Wop_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L230-L240) · [`IspMinimal.norm_yOp_le_two`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L192-L200) · [`IspMinimal.norm_y_sub_Z_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L203-L227) · [`IspMinimal.norm_W_sub_aux`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L54-L83) · [`IspMinimal.norm_W_sub_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L251-L268) · [`IspMinimal.split_one_sign`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L273-L304) · [`IspMinimal.split`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L310-L378) · [`IspMinimal.lemma2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2.lean#L45-L83)

## 10. 이전의 모든 분리 하한을 보존하는 섭동 크기

한 단계 확대를 무한히 반복하려면 두 종류의 크기를 관리해야 한다. 현재 블록의 계수 상한은 클 수 있고, 새로 얻은 분리 하한은 작을 수 있다. 어느 단계에서 출발하더라도 그 뒤의 결합 오차가 처음 확보한 분리를 소진하지 않아야 한다.

단순히 매번 섭동을 절반으로 줄이면 어떨까? 사후 비교에서는 세 단계의 분리 하한을 $m,w,z$, 계수 상한을 $L,H,L$로 놓고 세 연결의 오차를 계산했다. 첫 섭동이 $t=1/192$이고 $m=w=z=1/64$, $L=H=1$일 때 단순 반감으로 얻는 오차합은

$$
24\left(\frac t2+\frac t4+\frac t8\right)
=\frac7{64}.
$$

첫 분리 하한에 대해 요구한 유한합 상한 $7m/32=7/2048$보다 크다.

직전 단계의 하한만 반영해도 문제가 생길 수 있다. $t=1/192$, $m=z=1/64$, $w=1/4$, $L=1$, $H=32$인 경우 이 규칙의 오차합은 $73/8192$로, 첫 단계가 허용하는 $7/2048$을 넘는다. 뒤에서 큰 분리 하한을 얻었다고 해도 앞에서 확보한 더 작은 하한을 잊을 수 없다.

반대로 지금까지의 분리 하한의 최솟값만 반영하고 반감을 생략하면 오차합을 지키더라도 섭동 크기가 다시 커질 수 있다. 세 하한이 모두 $1/64$이고 $L=1,H=4$인 위 첫 섭동의 예에서는 반감 조건의 초과량이 $1/65536$이다. 다음 단계의 연산자가 수축으로 남을 여유도 관리해야 한다.

이제 실제 수열을 구성하자. 처음에는

$$
K_0=\mathbb C,\qquad T_0=0,\qquad q_0=1,
\qquad \tau_0=\mu_0=1
$$

로 정한다. 영연산자는 $\mathbb C$ 위에서 길이 $1$의 블록이다.

$n$단계까지 구성했고

$$
\|T_n\|+\tau_n\le1
\tag{31}
$$

이 유지된다고 하자. 다음 기호를 쓴다.

$$
\Lambda_n=\Lambda(T_n),\qquad
m_n=\min_{0\le j\le n}\mu_j.
$$

이미 정해진 유한 개의 양수만 사용하므로 $m_n>0$이다. 다음 섭동 크기를 먼저

$$
\boxed{\displaystyle
\tau_{n+1}
=\min\left\{\frac{\tau_n}{2},
\frac{2^{-n-3}m_n}{24\Lambda_n}\right\}}
\tag{32}
$$

로 정한다.

이제 한 단계 확대 정리에 $t=T_n$, $\tau=\tau_{n+1}$을 대입한다. 그 결과로 $K_{n+1}$, 블록 $T_{n+1}$, 양수 $\mu_{n+1}$ 및 등거리사상 $V_n$과 두 끝 사상 $V_{n,-},V_{n,+}$를 얻는다. 새 분리 하한은 새 블록을 만든 뒤에 얻어도 된다.

$\|T_{n+1}\|\le\|T_n\|+\tau_{n+1}$이므로

$$
\|T_{n+1}\|+\tau_{n+1}
\le\|T_n\|+2\tau_{n+1}
\le\|T_n\|+\tau_n\le1.
$$

따라서 (31)이 보존된다. 새 블록의 길이는 $q_{n+1}=q_n(d+1)$이고 $d\ge2$이므로 차원도 엄격히 증가한다.

앞의 유한 비교에서 (32)에 대응하는 규칙은 729점 모두를 통과했다. 그 비교의 매개변수는 실제 블록에서 나오는 수열을 재현한 것이 아니다. 무한히 많은 단계에 대한 보장은 지금부터의 귀납과 기하급수 계산에서 얻는다.

하나의 연결에서 보존되는 다른 성질도 기록하자. (10), (13)과 다항식 섭동 추정에 의해 모든 $v\in K_n$과 $p\in\mathbb C[X]$에 대해

$$
\|T_{n+1}V_nv-V_nT_nv\|
\le\tau_{n+1}\|v\|,
\tag{33}
$$

$$
\|p(T_{n+1})\|
\le\|p(T_n)\|+\ell(p)\tau_{n+1}.
\tag{34}
$$

두 번째 식에서는 $p(\widehat{T_n})=\widehat{p(T_n)}$이고 복사 연산자의 노름이 원래 연산자의 노름 이하인 사실을 사용했다.

한 단계에서 두 작용을 결합하는 오차를

$$
\gamma_0=0,\qquad
\gamma_{n+1}=24\Lambda_n\tau_{n+1}
$$

로 두자. (32)에서 모든 $j\le n$에 대해

$$
0\le\gamma_{n+1}\le2^{-n-3}\mu_j.
\tag{35}
$$

특히 $\mu_0=1$이므로 $\gamma_{n+1}\le1/8$이다.

$b$단계에서 출발하여 $k$번 결합할 때 허용할 누적 오차를

$$
\rho(b,k)=\sum_{j=0}^{k-1}\gamma_{b+1+j}
$$

로 정의한다. 빈 합은 $0$이다. (35)를 각 항에 적용하면

$$
\begin{aligned}
\rho(b,k)
&\le\mu_b\sum_{j=0}^{k-1}2^{-b-j-3}\\
&\le\mu_b\sum_{j=0}^{k-1}2^{-j-3}\\
&=\mu_b\left(\frac14-2^{-k-2}\right).
\end{aligned}
\tag{36}
$$

또한

$$
\rho(b,k+1)=\rho(b,k)+\gamma_{b+k+1}.
\tag{37}
$$

결국 출발점이 어디이든 그 이후 결합 오차의 합은 그 출발점의 분리 하한의 $1/4$을 넘지 않는다. 마지막에 유한 단계의 다항식을 극한 연산자로 옮기는 오차까지 이 합에 포함시킬 것이다.

**계산으로 비교하기 · 단계마다 다항식 계수 상한과 분리 하한이 달라질 때 어떤 섭동 선택 규칙이 앞서 확보한 모든 분리 하한을 보존하는가?**

- 섭동 크기만 매번 절반으로 축소 · 247 / 729 · 단계 1 이후 세 연결의 오차합이 해당 유한합 상한 이내이다 위반 · t=1/192, m=1/64, L=1, H=1일 때 7/64 \> 7/2048
- 직전 분리 하한과 계수 상한만 반영 · 685 / 729 · 단계 1 이후 세 연결의 오차합이 해당 유한합 상한 이내이다 위반 · t=1/192, m=1/64, w=1/4, z=1/64, L=1, H=32일 때 73/8192 \> 7/2048
- 누적 최솟값과 계수 상한을 반영하되 절반 조건 생략 · 195 / 729 · 연속한 섭동의 크기가 매번 절반 이하로 감소한다 위반 · t=1/192, m=1/64, w=1/64, z=1/64, L=1, H=4일 때 1/65536 \> 0
- 누적 최솟값과 계수 상한 및 절반 조건을 함께 적용 · 729 / 729 · 이 범위에서 반례 미발견

사전 제안 A는 후속 연장에서 다항식 근사를 보존할 정량적 추정을 요구했다. 실제 증명에서 확인한 규칙은 각 단계의 계수 상한과 지금까지의 분리 하한의 최솟값을 함께 사용한다. 단계 1부터 3까지의 분리 하한을 m,w,z로 두고 계수 상한은 차례로 L,H,L로 둔다. t는 단계 1의 양의 섭동 크기이며 u,v,f는 다음 세 단계의 섭동 크기이다. 각 연결의 분리 오차는 24에 직전 계수 상한과 새 섭동 크기를 곱한 값이다. 세 출발점에서 원문의 유한합 추정을 각각 적용한다. 적어도 한 단계 전의 섭동을 절반 이하로 줄여야 하는 조건도 독립적으로 검사한다. 이 수치들은 구조의 부등식을 시험하기 위한 매개변수이며 실제 블록에서 선택되는 계수 상한과 분리 하한의 연쇄를 재현하지 않는다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.Level`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L36-L52) · [`IspMinimal.baseLevel`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L57-L73) · [`IspMinimal.Link`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L77-L95) · [`IspMinimal.Level.exists_next`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99-L162) · [`IspMinimal.levelSeq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L165-L167) · [`IspMinimal.linkSeq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L170-L171) · [`IspMinimal.μmin_le_μ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L173-L184) · [`IspMinimal.tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [`IspMinimal.Tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L60-L109) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [`IspMinimal.aeval_lift`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L157-L164) · [`IspMinimal.norm_lift_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L222-L223) · [`IspMinimal.Tower.gam`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L120-L122) · [`IspMinimal.Tower.gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [`IspMinimal.Tower.rho`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L365-L365) · [`IspMinimal.Tower.rho_succ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370) · [`IspMinimal.Tower.sum_gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165)

## 11. 부호열에 따른 평균과 다항식의 반복 결합

이제 한 단계의 두 끝을 여러 단계에 걸쳐 읽어 보자. $K_b$에서 $K_{b+k}$로 올라가는 등거리사상을

$$
U_{b,k}=V_{b+k-1}\cdots V_b,\qquad U_{b,0}=I
$$

로 둔다.

반대로 높은 단계에서 낮은 단계로 내려올 때에는 매번 두 끝 중 하나를 선택할 수 있다. 길이 $k$의 부호열 $s\in\{+,-\}^k$를 정하고 가장 높은 단계에서 첫 부호에 해당하는 끝 사상을 적용한 뒤 차례로 내려오자. 이 합성사상을

$$
D_s:K_{b+k}\longrightarrow K_b
$$

라고 쓰겠다. $D_s$가 어느 단계까지 내려오는지는 문맥의 $b,k$로 정한다.

(10)에 의해 모든 부호열에 대해

$$
D_sU_{b,k}=I.
\tag{38}
$$

그러나 $\|V_{n,\pm}\|\le\sqrt2$이므로 각각의 경로만 따라가면

$$
\|D_sv-a\|
\le(\sqrt2)^k\|v-U_{b,k}a\|
$$

밖에 얻지 못한다. 작은 오차가 긴 경로에서 커질 수 있다.

이때 (11)을 모든 경로에 적용하자. 길이 $k+1$의 부호열을 첫 부호에 따라 나누고 나머지 $k$개의 부호에 대한 귀납가정을 사용하면

$$
\begin{aligned}
\sum_{|s|=k+1}\|D_su\|^2
&\le2^k\bigl(\|V_{b+k,+}u\|^2+
\|V_{b+k,-}u\|^2\bigr)\\
&\le2^{k+1}\|u\|^2.
\end{aligned}
$$

길이가 $0$인 경우는 자명하다. 따라서 모든 $k$에 대해

$$
2^{-k}\sum_{|s|=k}\|D_su\|^2\le\|u\|^2.
\tag{39}
$$

특히 (38)을 함께 사용하면

$$
2^{-k}\sum_{|s|=k}\|D_sv-a\|^2
\le\|v-U_{b,k}a\|^2.
\tag{40}
$$

평균 제곱편차의 상한은 $k$에 의존하지 않는다.

이제 각 경로에서 서로 다른 연산자 $A_s$를 골랐다고 하자. 이들을 높은 단계의 한 연산자로 결합하되, 경로 수 $2^k$에 비례하여 오차가 커지지 않게 해야 한다.

한 단계의 결합을 수반연산자로 표현하면

$$
\operatorname{Sep}_n(B_+,B_-)
=\frac12\left(
V_{n,+}^*B_+V_{n,+}
+V_{n,-}^*B_-V_{n,-}
\right).
\tag{41}
$$

구체적인 복사본 공간에서는 앞서 정의한 $C(B_+,B_-)$와 같은 작용이다. 수반의 정의에서 (12)의 내적 공식이 다시 나온다.

$\|B_+\|,\|B_-\|\le M$이라고 하자. 두 항의 노름을 따로 추정하면 $2M$까지 얻을 수 있지만, 두 항을 함께 추정하면 더 좋은 결과가 나온다. 코시–슈바르츠 부등식과 (11)에 의해

$$
\begin{aligned}
&|\langle w,\operatorname{Sep}_n(B_+,B_-)v\rangle|\\
&\le\frac M2
\sum_{\sigma\in\{+,-\}}
\|V_{n,\sigma}w\|\|V_{n,\sigma}v\|\\
&\le\frac M2
\left(\sum_\sigma\|V_{n,\sigma}w\|^2\right)^{1/2}
\left(\sum_\sigma\|V_{n,\sigma}v\|^2\right)^{1/2}\\
&\le M\|w\|\|v\|.
\end{aligned}
$$

따라서

$$
\|\operatorname{Sep}_n(B_+,B_-)\|\le M.
\tag{42}
$$

특히 두 쌍의 연산자를 결합한 결과의 차이도 각 부호에서의 차이의 최댓값으로 상계된다.

길이 $k$의 부호열마다 $K_b$ 위의 연산자 $A_s$가 주어졌을 때, (41)을 재귀적으로 적용한 연산자를 $C_{b,k}(A)$라고 하자. $k=0$이면 하나뿐인 연산자를 그대로 쓴다. $k+1$에서는 첫 부호가 $+$인 부류와 $-$인 부류를 각각 $k$단계만큼 결합한 뒤, 두 결과에 $\operatorname{Sep}_{b+k}$를 적용한다.

내적 공식을 귀납적으로 계산하면

$$
\langle w,C_{b,k}(A)v\rangle
=2^{-k}\sum_{|s|=k}
\langle D_sw,A_sD_sv\rangle.
\tag{43}
$$

여기까지는 각 $A_s$가 다항식일 필요도 없었다. 이제 모든 $A_s\in\mathcal I_1(T_b)$라고 가정하자. 결합 연산자 자체가 $T_{b+k}$의 다항식이라는 보장은 없다. 하지만 다음 근사가 성립한다.

$$
\exists A'\in\mathcal I_1(T_{b+k}),\qquad
\|A'-C_{b,k}(A)\|\le\rho(b,k).
\tag{44}
$$

$k=0$에서는 $A'$로 주어진 연산자를 택하면 된다. $k+1$의 경우 두 부류에 각각 귀납가정을 적용하여 $A'_+,A'_-\in\mathcal I_1(T_{b+k})$를 얻는다. (42)에 의해 이 둘을 결합할 때 기존의 두 근사 오차는 합쳐서도 $\rho(b,k)$ 이하이다. 한 단계 확대의 (15)를 사용하면 새로 $\gamma_{b+k+1}$만큼의 오차가 더해진다. (37)에 의해 전체 오차는 $\rho(b,k+1)$ 이하이다.

이로써 임의로 많은 경로에서 따로 선택한 연산자들을 하나의 다항식 작용으로 근사할 수 있게 되었다. 오차의 크기는 경로 수가 아니라 거쳐 온 단계들의 오차합으로 결정된다.

[`IspMinimal.Tower.up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L170-L172) · [`IspMinimal.Tower.W`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L187-L189) · [`IspMinimal.Tower.Vs`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L198-L200) · [`IspMinimal.Tower.Vs_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [`IspMinimal.Tower.sum_cons`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L216-L219) · [`IspMinimal.Tower.sum_norm_sq_Vs_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [`IspMinimal.Tower.norm_Vm_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [`IspMinimal.Tower.norm_Vp_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251) · [`IspMinimal.pyth_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [`IspMinimal.Tower.sep`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L257-L259) · [`IspMinimal.Tower.inner_sep`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L261-L266) · [`IspMinimal.Tower.sep_sub`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L268-L272) · [`IspMinimal.Tower.inner_sep_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L299-L323) · [`IspMinimal.Tower.norm_sep_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L326-L328) · [`IspMinimal.Tower.split_op`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L332-L338) · [`IspMinimal.Tower.Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L343-L346) · [`IspMinimal.Tower.inner_Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [`IspMinimal.Tower.splitting`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399)

## 12. 좋은 경로에서만 분리해도 충분한 이유

이제 (40)과 (43)을 사용하여 높은 단계의 벡터쌍에 대한 분리 하한을 얻자.

기준 단계 $b$에서 두 벡터 $a_0,c_0\in K_b$를 고르고

$$
\frac78\le\|a_0\|,\|c_0\|\le1
$$

이라고 하자. 한 단계 올려서

$$
a=V_ba_0,\qquad c=V_bc_0
$$

로 둔다. 이 단계에서 양 끝을 읽으면 $a_0,c_0$를 정확히 복원할 수 있다.

임의의 $k\ge0$에 대해 $v,w\in K_{b+1+k}$가

$$
\|v-U_{b+1,k}a\|\le\frac18,\qquad
\|w-U_{b+1,k}c\|\le\frac18
\tag{45}
$$

을 만족한다고 하자. 이번에는 부호열을 따라 $K_{b+1}$까지 내려온다. 각 경로에서의 편차를

$$
e_s=\|D_sv-a\|,\qquad
f_s=\|D_sw-c\|
$$

로 두면 (40)에서

$$
2^{-k}\sum_s e_s^2\le\frac1{64},\qquad
2^{-k}\sum_s f_s^2\le\frac1{64}.
\tag{46}
$$

어떤 경로들을 선택해야 (14)의 가정을 만족하면서 충분히 큰 평균을 남길 수 있을까?

문턱을 지나치게 좁히면 많은 경로를 잃는다. 반대로 넓히면 단계를 하나 더 내려가서 두 끝을 읽을 때 필요한 성분이 사라질 수 있다. 사후 비교에서 두 편차의 평균 제곱의 제곱근에 대한 상한을 각각 $x,y$라 하자.

$e_s+f_s<1/4$을 요구하면 선택되지 않는 비율은 $16(x+y)^2$로 상계할 수 있다. $x=1/16$, $y=1/8$이면 선택되는 비율의 하한은

$$
1-16\left(\frac1{16}+\frac18\right)^2
=1-\frac9{16}=\frac7{16}.
$$

이는 필요한 $1/2$에 미치지 못한다.

한편 $e_s^2+f_s^2<1/8$을 요구하면 평균에 관한 추정은 좋아지지만 하나의 편차가 $1/\sqrt8$에 가까울 수 있다. 끝 사상의 노름이 $\sqrt2$까지 가능하므로 기준 노름이 $7/8$일 때 끝 성분을 $1/2$ 이상으로 보장하기 위한 제곱 여유는

$$
\left(\frac78-\frac12\right)^2-2\cdot\frac18
=-\frac7{64}
$$

이다. 이 두 계산은 각각 사용한 충분조건의 한계를 보여 준다.

각 편차를 따로 $1/4$ 미만으로 제한하는 방식과 각 기준 노름의 여유에 비례하여 문턱을 정하는 방식은 144점의 비교에서 모두 통과했다. 이 실험으로 두 방식의 우열은 결정되지 않는다.

증명에서는 고정된 문턱을 사용한다. 다음 두 조건을 모두 만족하는 부호열을 좋은 경로라고 하자.

$$
e_s<\frac14,\qquad f_s<\frac14.
\tag{47}
$$

좋은 경로에서 $\|D_sv\|,\|D_sw\|\le1+1/4<2$이다. 또한 (10)과 $\|V_{b,-}\|,\|V_{b,+}\|\le\sqrt2$에서

$$
\begin{aligned}
\|V_{b,-}D_sv\|
&\ge\|a_0\|-\sqrt2\,e_s\\
&>\frac78-\frac{\sqrt2}{4}>\frac12,
\end{aligned}
$$

$$
\|V_{b,+}D_sw\|
>\frac78-\frac{\sqrt2}{4}>\frac12.
$$

마지막 부등식에는 $\sqrt2<3/2$를 사용했다.

따라서 (14)를 $b+1$단계에서 적용할 수 있다. 앞으로 이 단계의 양의 분리 하한을 $\mu=\mu_{b+1}$로 고정한다. 좋은 각 경로에서 $A_s\in\mathcal I_1(T_{b+1})$를 골라

$$
\operatorname{Re}\langle D_sw,A_sD_sv\rangle\ge\mu
$$

로 만들고, 나머지 경로에서는 $A_s=0$으로 둔다.

모든 경로에 대해 하나의 부등식으로 쓰면

$$
\operatorname{Re}\langle D_sw,A_sD_sv\rangle
\ge\mu(1-16e_s^2-16f_s^2).
\tag{48}
$$

좋은 경로에서는 오른쪽이 $\mu$ 이하이므로 성립한다. 좋은 경로가 아니면 적어도 한 편차가 $1/4$ 이상이어서 오른쪽이 $0$ 이하이고 왼쪽은 $0$이다.

이제 (43), (46), (48)을 결합하면

$$
\begin{aligned}
\operatorname{Re}\langle w,C_{b+1,k}(A)v\rangle
&\ge\mu\left(1-\frac{16}{64}-\frac{16}{64}\right)\\
&=\frac\mu2.
\end{aligned}
\tag{49}
$$

이 결과에서 중요한 것은 임의의 $k$에 대해 같은 $\mu_{b+1}/2$가 남는다는 점이다. 경로별 연산자도 전체 결합 연산자도 $k$에 따라 달라질 수 있다.

사전 제안에서 어려웠던 전체 덮개의 문제와 비교해 보자. 지금은 기준 단계에서 두 벡터를 하나씩 고르고 그 두 벡터의 근처에서 생기는 모든 경로의 평균을 제어했다. 다음에는 임의의 두 단위벡터에 대해 (45)를 만족하는 기준 단계를 얻으면 된다.

**계산으로 비교하기 · 부호열마다 두 벡터의 편차가 어느 범위에 있을 때만 분리 연산자를 선택해야 도달 조건과 평균 분리 하한을 함께 보장할 수 있는가?**

- 두 편차의 합을 1/4 미만으로 제한 · 117 / 144 · 평균 분리 하한으로 μ의 절반 이상을 확보한다 위반 · x=1/16, y=1/8일 때 7/16 \< 1/2
- 두 제곱편차의 합을 1/8 미만으로 제한 · 16 / 144 · 선택한 입력의 첫 끝 좌표 노름이 1/2 이상임을 보장한다 위반 · a=7/8일 때 -7/64 \< 0
- 각 편차를 따로 1/4 미만으로 제한 · 144 / 144 · 이 범위에서 반례 미발견
- 각 기준 노름의 여유에 비례하는 문턱 · 144 / 144 · 이 범위에서 반례 미발견

사전 제안 A에서 미해결이었던 전체 덮개 대신 실제 증명은 두 벡터를 고정하고 모든 길이의 부호열에 대해 제곱편차의 평균을 제어한다. 이 비교는 증명을 읽은 뒤 설정했다. a와 b는 기준 단계에서 두 벡터를 압축한 노름이며 x²과 y²은 각각 부호열에 대한 평균 제곱편차의 상한이다. r2와 s2는 선택한 영역에서 각 편차에 허용하는 제곱반지름이고 loss는 선택하지 못하는 부호열의 비율에 대한 상한이다. 직사각형에서는 두 제곱편차를 각 문턱의 제곱으로 나누어 더한다. 편차의 합을 제한할 때는 평균 제곱합에 대한 코시 부등식을 쓰고 원형 영역에서는 두 평균 제곱편차를 더한다. 끝 좌표 사상의 노름은 √2 이하이다. 선택한 부호열에서만 분리 하한 μ를 얻고 나머지에는 영연산자를 쓴다고 가정한다. 부호열별 실제 벡터와 연산자를 구성하는 과정은 생략한다. 같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.pyth_V`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Slots.lean#L299-L303) · [`IspMinimal.Tower.Vs_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L210-L213) · [`IspMinimal.Tower.sum_norm_sq_Vs_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L225-L237) · [`IspMinimal.Tower.norm_Vm_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L240-L244) · [`IspMinimal.Tower.norm_Vp_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L247-L251) · [`IspMinimal.Tower.sqrt2_lt`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L403-L405) · [`IspMinimal.zero_mem_I1`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L154-L155) · [`IspMinimal.Tower.inner_Cop`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L349-L362) · [`IspMinimal.Tower.fibers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504)

## 13. 유한 차원 공간열을 $\ell^2$에 넣고 극한 연산자를 만들기

지금까지 $K_n$들은 각각 따로 구성한 유한 차원 공간이었다. 이들을 하나의 힐베르트 공간 안에 넣으려면 단계 사이의 등거리사상 $V_n$과 호환되는 매장이 필요하다.

각 $K_n$의 정규직교기저를 독립적으로 고르면 이전 단계에서 같은 벡터였던 것들이 새 좌표계에서는 다르게 보일 수 있다. 따라서 $K_0$의 정규직교기저에서 시작하여, 이미 정한 $K_n$의 기저를 $V_n$으로 옮기고 이 정규직교계를 $K_{n+1}$의 기저로 연장한다.

이렇게 정한 기저들을 $\ell^2$의 처음 $\dim K_n$개 표준기저벡터에 순서대로 대응시키면 선형 등거리사상

$$
J_n:K_n\longrightarrow H
$$

을 얻는다. 구성에 의해

$$
J_{n+1}V_n=J_n.
\tag{50}
$$

차원이 엄격히 증가하므로 $\dim K_n\ge n$이다. 모든 유한 좌표 부분합은 충분히 큰 모든 $J_n(K_n)$에 속한다. $\ell^2$에서 좌표 부분합은 원래 벡터로 수렴하므로 이 증가하는 부분공간들의 합집합은 조밀하다.

수반연산자를 사용하여

$$
P_n=J_nJ_n^*
$$

로 두자. $J_n^*J_n=I$이고 $P_n$은 $J_n(K_n)$에 대한 직교사영이다. 특히

$$
\|J_n^*x\|=\|P_nx\|\le\|x\|.
$$

$x-P_nx$가 $J_n(K_n)$에 직교하므로 임의의 $v\in K_n$에 대해

$$
\|x-P_nx\|\le\|x-J_nv\|.
$$

따라서 모든 고정된 $x\in H$에서

$$
\lim_{n\to\infty}\|x-P_nx\|=0.
\tag{51}
$$

또한 (50)을 반복하여

$$
J_{b+k}U_{b,k}=J_b,\qquad
J_{b+k}^*J_b=U_{b,k}
\tag{52}
$$

를 얻는다.

이제 $H$ 전체에 정의된 연산자

$$
B_n=J_nT_nJ_n^*
$$

을 생각하자. 각 $B_n$은 수축이고 $B_nJ_nv=J_nT_nv$이다.

이 연산자들이 연산자 노름으로 수렴한다고 전제할 수는 없다. (33)은 이전 공간에서 올라온 벡터에 적용되는 추정이고, 매번 새로운 직교 방향들이 추가되기 때문이다. 각 $x\in H$에 대해 $B_nx$가 수렴하는지를 증명하자.

$m\ge n$이고 $v\in K_n$일 때 (33), (50)을 반복하면

$$
\|B_mJ_nv-J_nT_nv\|
\le\left(\sum_{j=n}^{m-1}\tau_{j+1}\right)\|v\|.
$$

반감 조건에서

$$
\tau_{j+1}\le2\tau_{j+1}-2\tau_{j+2}
$$

이므로 유한합을 정리하여

$$
\|B_mJ_nv-J_nT_nv\|
\le(2\tau_{n+1}-2\tau_{m+1})\|v\|.
\tag{53}
$$

$\tau_0=1$이고 매번 적어도 절반으로 줄어드므로 $\tau_n\le2^{-n}$이다.

임의의 $x\in H$를 잡자. $m\ge n$에서

$$
\begin{aligned}
\|B_mx-B_nx\|
&\le\|B_m(x-P_nx)\|\\
&\quad+\|B_mP_nx-B_nP_nx\|\\
&\quad+\|B_n(P_nx-x)\|\\
&\le2\|x-P_nx\|+2\tau_{n+1}\|x\|.
\end{aligned}
$$

여기서는 (53)에 $v=J_n^*x$를 적용했다. 오른쪽은 $n\to\infty$일 때 $0$으로 수렴하고 $m\ge n$에 관해서는 같은 상한이다. 그러므로 $(B_nx)$는 코시 수열이다.

완비성을 사용하여

$$
Tx=\lim_{n\to\infty}B_nx
$$

로 정의한다. 벡터별 극한에서 덧셈과 복소 스칼라배가 보존되므로 $T$는 복소선형이다. 각 $B_n$이 수축이어서 $\|Tx\|\le\|x\|$, 따라서 $\|T\|\le1$이다.

마지막으로 (53)에서 $n,v$를 고정하고 $m\to\infty$로 보내면

$$
\|TJ_nv-J_nT_nv\|
\le2\tau_{n+1}\|v\|.
\tag{54}
$$

우리가 사용할 극한은 이렇게 얻은 강한 연산자 극한이다. 다음 단계에서는 다항식 작용의 노름까지 별도로 제어해야 한다.

[`IspMinimal.IsEmbed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L56-L60) · [`IspMinimal.embed_extend`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L64-L86) · [`IspMinimal.embed_iso`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L111-L122) · [`IspMinimal.exists_embed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [`IspMinimal.adj`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L176-L176) · [`IspMinimal.adj_J`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L178-L182) · [`IspMinimal.norm_adj_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L187-L191) · [`IspMinimal.proj`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L194-L194) · [`IspMinimal.norm_sub_proj_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L201-L208) · [`IspMinimal.Tower.J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L399-L403) · [`IspMinimal.Tower.adj_J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L406-L408) · [`IspMinimal.Tower.proj_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [`IspMinimal.Tower.τ_le_pow`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L138-L141) · [`IspMinimal.Tower.τ_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L223-L229) · [`IspMinimal.Tower.exists_up'`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L234-L252) · [`IspMinimal.Tower.exists_compress`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L256-L266) · [`IspMinimal.Tower.exists_limit_op`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325)

## 14. 다항식이 계속 바뀌어도 꼬리 오차를 제어하는 방법

(54)에 다항식의 섭동 추정 (7)을 적용하면 모든 $n$, 모든 $p\in\mathbb C[X]$, 모든 $v\in K_n$에 대해

$$
\|p(T)J_nv-J_np(T_n)v\|
\le2\ell(p)\tau_{n+1}\|v\|
\tag{55}
$$

를 얻는다.

이 부등식은 $J_n(K_n)$ 안에 있는 입력을 잘 다룬다. 그러나 임의의 $\xi\in H$를 $P_n\xi$로 바꾸면 추가로

$$
\|p(T)(\xi-P_n\xi)\|
\le\|p(T)\|\|\xi-P_n\xi\|
$$

가 생긴다. 사용할 다항식은 단계마다 바뀔 예정이므로 $\|p(T)\|\le l_1(p)$만으로는 충분하지 않다.

먼저 유한 모형에서 두 추정의 역할을 구별해 보자. 세 좌표 순방향 이동 $J$와 $s>0$을 사용하여

$$
T_N=sJ,\qquad p(X)=\frac{X^2}{s^2}
$$

로 두면 $p(T_N)=J^2$이고

$$
\|p(T_N)\|=1,\qquad
l_1(p)=\frac1{s^2},\qquad
\ell(p)=\frac2{s^2}.
$$

$s$가 작아질수록 이 연산자를 표현하는 계수합은 커진다. 사후 비교에서는 극한 연산자의 모형을 $(s+2\tau y)J$로 두고

$$
\tau=\frac{\mu s^2}{768},
\qquad \rho=\frac\mu{16}
$$

로 정했다. 여기서 $\mu$는 비교를 위해 가정한 기준 분리 하한이다.

$s=1/2,\mu=1/16,y=1$이면

$$
\tau=\frac1{49152}.
$$

이때 계수합만으로 계산한 변화량 상한은

$$
D=\frac{2\tau}{s^2}=\frac1{6144}
$$

이다. 그러나 실제 변화량은

$$
\begin{aligned}
\left|\frac{(s+2\tau)^2}{s^2}-1\right|
&=\left(1+\frac1{12288}\right)^2-1\\
&=\frac{24577}{150994944}\\
&>\frac1{6144}.
\end{aligned}
$$

일차 변화량만큼을 간신히 맞춘 계산에 양의 이차항이 남았다. 이 $D$를 사용하여 $1+D$로 극한 작용의 노름을 상계하려 해도 같은 이유로 실패한다.

변화량에는 가중 계수합을 사용하여 $D=4\tau/s^2$로 고칠 수 있다. 하지만 꼬리에는 여전히 $1/s^2$을 곱한다면 문제가 남는다. 비교에서 두 꼬리 노름의 합을 $\mu f$로 두었을 때 $s=1/16$, $\mu=1/16$, $y=-1$, $f=1/64$에서는

$$
\frac\mu2-\rho-D-\frac{\mu f}{s^2}
=-\frac{685}{3072}.
$$

실제 다항식 작용의 노름보다 훨씬 큰 계수합을 사용하여 분리의 여유를 잃은 것이다.

이제 일반 증명에서 필요한 더 강한 부등식을 구하자. $n$과 다항식 $p$를 고정한다. $m\ge n$에 대해 (34)를 더하고 (53)에서 사용했던 유한합 계산을 적용하면

$$
\|p(T_m)\|
\le\|p(T_n)\|
+2\ell(p)\tau_{n+1}
-2\ell(p)\tau_{m+1}.
\tag{56}
$$

마지막 음의 항을 남겨 둔 이유는 $m$단계에서 극한과 비교할 때 드러난다. $v\in K_m$에 대해 (55)와 (56)을 함께 쓰면

$$
\begin{aligned}
\|p(T)J_mv\|
&\le\bigl(\|p(T_m)\|+2\ell(p)\tau_{m+1}\bigr)\|v\|\\
&\le\bigl(\|p(T_n)\|+2\ell(p)\tau_{n+1}\bigr)\|J_mv\|.
\end{aligned}
$$

두 식에서 $m+1$에 해당하는 오차가 정확히 상쇄된다. 이제 오른쪽의 상수는 $m$에 의존하지 않는다. 모든 $m\ge n$에 대한 $J_m(K_m)$의 합집합이 조밀하고 $p(T)$가 연속이므로 전체 공간에서

$$
\boxed{\displaystyle
\|p(T)\|\le\|p(T_n)\|+2\ell(p)\tau_{n+1}}
\tag{57}
$$

가 성립한다.

이것이 (55)와 함께 사용할 두 번째 극한 추정이다.

특히 $N$단계에서 $A'\in\mathcal I_1(T_N)$을 얻었다고 하자. (9)를 이용하여 이번에는 그 연산자를 계수가 제어되는 다항식으로 다시 표현한다.

$$
Q(X)=X^2p(X),\qquad
Q(T_N)=A',\qquad
l_1(p)+\ell(p)\le\Lambda_N.
\tag{58}
$$

(8)에서

$$
2\ell(Q)\tau_{N+1}
\le4\Lambda_N\tau_{N+1}
\le\gamma_{N+1}.
\tag{59}
$$

따라서 (55)와 (57)은

$$
\|Q(T)J_Nv-J_NA'v\|
\le\gamma_{N+1}\|v\|,
\tag{60}
$$

$$
\|Q(T)\|\le1+\gamma_{N+1}\le2
\tag{61}
$$

를 준다.

이제 (60)에는 해당 단계에서 정한 작은 오차를 사용하고, 임의의 벡터의 사영 꼬리에는 (61)의 공통 상한 $2$를 사용할 수 있다.

사후 비교에서 이 방법에 대응하는 $D=\mu/32$, 노름 상한 $2$는 변화량과 노름 및 $\rho+D\le\mu/4$에 관한 조건을 모두 만족했다. 그래도 $s=1/16,\mu=1/16,y=-1,f=1/4$에서는 남은 분리 하한이

$$
\frac\mu2-\frac\mu{16}-\frac\mu{32}-2\mu f
=-\frac3{512}
$$

이었다. 네 가지 후보 가운데 450점 모두에서 모든 조건을 만족한 후보는 없다. 유한 단계에서 꼬리가 아직 크다면 (61)만으로 양의 하한을 보장할 수 없다는 뜻이다.

실제 증명에는 그 모형에 없는 자유가 하나 더 있다. 기준 단계의 $\mu$를 고정한 채 $N$을 계속 증가시켜 두 사영 꼬리를 $0$으로 보낼 수 있다.

**계산으로 비교하기 · 유한 단계에서 선택한 다항식을 극한 연산자에 적용할 때 계수합과 차수 가중 계수합 및 연산자 노름을 각각 어디에 사용해야 분리의 양의 여유를 확보할 수 있는가?**

- 변화량과 꼬리 모두에 계수합 사용 · 153 / 450 · 추정한 변화량이 실제 다항식 작용의 차이를 덮는다 위반 · s=1/2, mu=1/16, y=1일 때 1/6144 \< 24577/150994944
- 변화량에는 차수 가중 계수합을 쓰고 꼬리에는 계수합 사용 · 195 / 450 · 두 사영 꼬리의 영향까지 뺀 내적 실수부의 하한이 양수이다 위반 · s=1/16, mu=1/16, f=1/64일 때 -685/3072 ≤ 0
- 유한 단계의 작용 노름에 계수합으로 계산한 변화량을 추가 · 396 / 450 · 추정한 변화량이 실제 다항식 작용의 차이를 덮는다 위반 · s=1/2, mu=1/16, y=1일 때 1/6144 \< 24577/150994944
- 단계별 분리 오차 상한과 공통 연산자 노름 상한 사용 · 375 / 450 · 두 사영 꼬리의 영향까지 뺀 내적 실수부의 하한이 양수이다 위반 · s=1/16, mu=1/16, f=1/4일 때 -3/512 ≤ 0

단계 N의 연산자를 세 좌표 이동 J의 s배로 두고 다항식을 X²/s²으로 택한다. 유한 단계의 다항식 작용은 J²이며 계수합은 1/s²이고 차수 가중 계수합은 2/s²이다. 극한 작용의 모형은 이동 가중치를 s에서 s+2τy로 바꾼 것이다. τ는 μs²/768로 두어 24τ/s²이 μ/32가 되게 한다. μ는 고정한 기준 단계의 분리 하한이며 이전 분리 오차의 상한은 μ/16, 두 사영 꼬리 노름의 합은 μf로 가정한다. 후보의 D는 다항식 작용의 변화량 상한이고 H는 극한 다항식 연산자 노름의 상한이다. 사전 제안 A의 계수합에 의한 꼬리 제어와 비교하여 실제 증명은 단계별 다항식이 달라져도 극한에서 노름 상한 2를 사용한다. 원문에서는 두 벡터의 기준 단계 b를 먼저 고정하고 모든 k에 대해 N=b+1+k에서 μ의 1/4 이하로 전체 분리 오차를 제어한 뒤 k를 무한대로 보낸다. 이 격자는 그 극한이나 임의의 벡터에 대한 사영 수렴을 대신하지 않는다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`IspMinimal.ell`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L57-L57) · [`IspMinimal.ell_X2_mul_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L129-L144) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [`IspMinimal.norm_aeval_intertwine`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L237-L249) · [`IspMinimal.Tower.aeval_chain`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L327-L336) · [`IspMinimal.Tower.exists_limit_op`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L270-L325) · [`IspMinimal.Tower.IsLimit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L341-L345) · [`IspMinimal.Tower.isLimit_of_inter`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L348-L389) · [`IspMinimal.Tower.exists_limit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [`IspMinimal.Tower.gam_succ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L124-L124) · [`IspMinimal.Tower.gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L144-L148) · [`IspMinimal.Tower.limit_step`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564)

## 15. 기준 단계는 고정하고 사영 오차만 영으로 보내기

이제 구성한 수축연산자 $T$가 (1)을 만족함을 증명하자. 모순을 위해 두 단위벡터 $\xi,\zeta\in H$가 존재하여

$$
\langle\zeta,Q(T)\xi\rangle=0
\qquad\text{모든 }Q\in\mathbb C[X]
\tag{62}
$$

라고 가정한다.

사영의 수렴 (51)을 두 벡터에 적용한다. 어떤 하나의 자연수 $b$를 선택하여

$$
\|\xi-P_b\xi\|\le\frac18,\qquad
\|\zeta-P_b\zeta\|\le\frac18
\tag{63}
$$

이 되게 한다. 이 $b$를 끝까지 고정한다. 따라서

$$
\mu=\mu_{b+1}>0
$$

도 고정된다. 만약 앞으로 단계가 증가할 때마다 그 단계의 새 하한 $\mu_N$을 사용한다면, 하한 자체가 $0$으로 접근하는 가능성을 배제할 수 없다.

이제 임의의 $k\ge0$을 잡고

$$
N=b+1+k
$$

로 둔다. 기준 단계와 높은 단계에서의 벡터를 각각

$$
a_0=J_b^*\xi,\qquad c_0=J_b^*\zeta,
\qquad
v=J_N^*\xi,\qquad w=J_N^*\zeta
$$

로 정한다. 모두 노름이 $1$ 이하이고 (63)에서

$$
\|a_0\|=\|P_b\xi\|
\ge1-\|\xi-P_b\xi\|\ge\frac78
$$

이다. 마찬가지로 $\|c_0\|\ge7/8$이다.

또한 (50), (52)에 의해

$$
J_N^*P_b\xi=U_{b+1,k}V_ba_0.
$$

따라서

$$
\begin{aligned}
\|v-U_{b+1,k}V_ba_0\|
&=\|J_N^*(\xi-P_b\xi)\|\\
&\le\|\xi-P_b\xi\|\le\frac18.
\end{aligned}
$$

$\zeta$에 대해서도

$$
\|w-U_{b+1,k}V_bc_0\|\le\frac18.
$$

이로써 (45)의 모든 가정을 확인했다.

평균 분리 부등식 (49)를 적용하여 각 부호열에 맞는 연산자 $A_s\in\mathcal I_1(T_{b+1})$와 그 결합 연산자

$$
C=C_{b+1,k}(A)
$$

를 얻는다. 이들은

$$
\operatorname{Re}\langle w,Cv\rangle\ge\frac\mu2
\tag{64}
$$

를 만족한다. 반복 결합 정리 (44)를 적용하면 어떤 $A'\in\mathcal I_1(T_N)$에 대해

$$
\|A'-C\|\le\rho(b+1,k).
\tag{65}
$$

다시 (58)에 따라 $Q$를 고르면 $Q(T_N)=A'$이고 (60), (61)이 성립한다. 이 다항식은 $k$마다 새로 골라도 된다. (62)가 모든 다항식에 대한 가정이기 때문이다.

이제 내적을 직접 다섯 항으로 분해하자. $P_N\xi=J_Nv$, $P_N\zeta=J_Nw$를 사용하면

$$
\begin{aligned}
0
={}&\langle\zeta,Q(T)\xi\rangle\\
={}&\langle\zeta-P_N\zeta,Q(T)\xi\rangle\\
&+\langle P_N\zeta,Q(T)(\xi-P_N\xi)\rangle\\
&+\langle J_Nw,Q(T)J_Nv-J_NA'v\rangle\\
&+\langle w,(A'-C)v\rangle\\
&+\langle w,Cv\rangle.
\end{aligned}
\tag{66}
$$

첫째 항은 상대 벡터의 사영 꼬리에서 생긴다. (61)과 $\|\xi\|=1$에 의해 절댓값은 $2\|\zeta-P_N\zeta\|$ 이하이다.

둘째 항은 입력 벡터의 사영 꼬리에서 생긴다. $\|P_N\zeta\|\le1$이고 같은 노름 상한을 쓸 수 있으므로 절댓값은 $2\|\xi-P_N\xi\|$ 이하이다.

셋째 항은 유한 단계에서 극한으로 다항식을 옮기는 비용이다. (60)과 $\|v\|,\|w\|\le1$에서 절댓값은 $\gamma_{N+1}$ 이하이다.

넷째 항은 부호열별로 선택한 작용을 하나의 다항식으로 근사하는 비용이다. (65)에 의해 절댓값은 $\rho(b+1,k)$ 이하이다.

마지막 항의 실수부는 (64)에 의해 $\mu/2$ 이상이다. 따라서 (66)의 실수부를 취하면

$$
\begin{aligned}
\frac\mu2
\le{}&
2\bigl(\|\xi-P_N\xi\|+\|\zeta-P_N\zeta\|\bigr)\\
&+\gamma_{N+1}+\rho(b+1,k).
\end{aligned}
\tag{67}
$$

여기서 마지막 두 오차를 정확히 합칠 수 있다. $N=b+1+k$이므로 (36), (37)에 의해

$$
\begin{aligned}
\rho(b+1,k)+\gamma_{N+1}
&=\rho(b+1,k+1)\\
&\le\mu_{b+1}\left(\frac14-2^{-k-3}\right)\\
&\le\frac\mu4.
\end{aligned}
$$

이를 (67)에 대입하면 모든 자연수 $k$에 대해

$$
\boxed{\displaystyle
\frac{\mu_{b+1}}4
\le
2\bigl(
\|\xi-P_{b+1+k}\xi\|
+\|\zeta-P_{b+1+k}\zeta\|
\bigr).}
\tag{68}
$$

이제 $k\to\infty$로 보낸다. 오른쪽은 (51)에 의해 $0$으로 수렴한다. 왼쪽은 처음에 고정한 양수이다. 모순이다.

이 증명에서 다항식들의 수열이 수렴한다고 주장할 필요는 없다. 각 $k$에서 필요한 다항식을 골라 (68)을 얻은 뒤, 다항식이 더 이상 등장하지 않는 부등식에서 극한을 취했다. 따라서 임의의 두 단위벡터가 (62)를 만족할 수 없으며 (1)이 성립한다.

[`IspMinimal.norm_adj_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L187-L191) · [`IspMinimal.norm_proj_eq`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L210-L210) · [`IspMinimal.Tower.adj_J_up`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L406-L408) · [`IspMinimal.Tower.proj_tendsto`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L411-L419) · [`IspMinimal.Tower.fibers`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L412-L504) · [`IspMinimal.Tower.splitting`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L374-L399) · [`IspMinimal.Lconst_spec`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Blocks.lean#L344-L345) · [`IspMinimal.Tower.sum_gam_le`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L152-L165) · [`IspMinimal.Tower.rho`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L365-L365) · [`IspMinimal.Tower.rho_succ`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L369-L370) · [`IspMinimal.Tower.limit_step`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451-L564) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596)

## 16. 닫힌 불변부분공간의 배제와 명제의 부정

마지막으로 구성한 공간과 연산자를 처음의 전칭명제에 대입하자.

지금까지 유한 차원의 순환 멱영 블록 $T_n$과 등거리사상 $V_n$을 구성하고, 이들과 호환되는 매장 $J_n$을 통해 $\ell^2(\mathbb N;\mathbb C)$ 위의 수축연산자 $T$를 얻었다. 이 $T$는 모든 단위벡터 $\xi,\zeta$에 대해 어떤 복소 다항식 $Q$가 존재하여

$$
\langle\zeta,Q(T)\xi\rangle\ne0
$$

이 되는 성질을 갖는다.

임의의 닫힌 복소 선형 부분공간 $M\subseteq\ell^2$를 잡고 $T(M)\subseteq M$이라고 하자. 만일 $M\ne\{0\}$이고 $M\ne\ell^2$이면 $M$의 닫힘과 힐베르트 공간의 직교분해에 의해 $M^\perp\ne\{0\}$이다. 따라서

$$
\xi\in M,\qquad \zeta\in M^\perp,\qquad
\|\xi\|=\|\zeta\|=1
$$

인 두 벡터를 택할 수 있다.

불변성에 대한 귀납으로 모든 $j\ge0$에서 $T^j\xi\in M$이다. $M$이 복소 선형 부분공간이므로 그 유한 선형결합인 $Q(T)\xi$도 모든 $Q\in\mathbb C[X]$에 대해 $M$에 속한다. 그러므로

$$
\langle\zeta,Q(T)\xi\rangle=0
\qquad(Q\in\mathbb C[X]).
$$

앞 절에서 배제한 바로 그 상황이다. 따라서

$$
\forall M\subseteq\ell^2\text{ 복소 선형 부분공간},\qquad
\left.
\begin{gathered}
M\text{이 닫혀 있고}\\
T(M)\subseteq M
\end{gathered}
\right\}
\ \Longrightarrow\
M=\{0\}\ \text{또는}\ M=\ell^2.
\tag{69}
$$

남은 것은 선택한 공간이 $\mathrm{ISP}$의 적용 대상이라는 사실이다. $\ell^2(\mathbb N;\mathbb C)$는 완비 복소 내적공간이다. 각 표준기저벡터를 $e_j$라 하면 모든 $x\in\ell^2$에서

$$
\sum_{j=0}^{N-1}x_je_j\longrightarrow x.
$$

따라서 가산 집합 $\{e_j:j\in\mathbb N\}$의 복소 선형생성공간이 조밀하다. 유한 선형결합의 계수를 유리수 실수부와 허수부를 갖는 복소수로 근사하면 가산 조밀집합을 얻으므로 $\ell^2$는 가분이다. 또한 $(e_j)_{j\ge0}$는 무한 정규직교계이므로 선형독립이고, 따라서 공간은 유한 차원일 수 없다.

이 공간과 구성한 $T$에 $\mathrm{ISP}$를 적용할 수 있다고 가정하면, 닫혀 있고 $T$에 불변이며 영공간도 전체 공간도 아닌 $M$이 존재한다. (69)에 의해 그 $M$은 영공간이거나 전체 공간이어야 한다. 어느 경우에도 모순이다. 따라서

$$
\boxed{\neg\,\mathrm{ISP}}.
$$

논증에서 형식적 이항급수의 절단과 곱의 계수 항등식, 복소 다항식의 중복근을 포함한 인수분해, 유한 차원의 기저 연장과 좌표함수의 연속성에 관한 기술적 증명은 사용되는 원리와 계산을 중심으로 개략적으로 설명했다. 이들에 필요한 조건과 그로부터 얻는 추정은 각각의 구성 단계에 명시했다.

전체 구성을 관통하는 사실은 유한 단계의 분리 하한들에 공통의 양의 하한을 요구하지 않아도 된다는 것이다. 두 벡터를 정한 뒤 기준 단계를 한 번 선택하고, 그 단계의 분리 하한을 부호열 평균과 누적 오차 추정으로 보존한다. 이렇게 얻은 고정된 양수와 영으로 수렴하는 사영 오차의 충돌이 비자명한 닫힌 불변부분공간을 배제한다.

[`Statement.L2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L17-L17) · [`Statement.ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Statement.lean#L27-L29) · [`IspMinimal.tower`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L187-L214) · [`IspMinimal.exists_embed`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L128-L163) · [`IspMinimal.Tower.exists_limit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391-L394) · [`IspMinimal.Tower.exists_unit`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L440-L445) · [`IspMinimal.Tower.aeval_mem`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L422-L437) · [`IspMinimal.Tower.no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L568-L596) · [`IspMinimal.exists_no_invariant_subspace`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L30-L35) · [`IspMinimal.ℓ2_separable`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L45-L57) · [`IspMinimal.ℓ2_not_finiteDimensional`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Main.lean#L59-L66) · [`Solution.onL2`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L18-L19) · [`Solution.not_ISP`](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Solution.lean#L22-L29)

---

교육을 위해 재구성한 발견 경로다. Lean 선언 링크는 근거 위치를 표시한다. 해설의 수학적 의미는 별도로 검토해야 한다.

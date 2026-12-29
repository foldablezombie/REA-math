# 색 수가 무한히 커질 때 다색 삼각형 램지 수의 $k$제곱근은 무한대로 발산한다

완전그래프의 변을 $k$가지 색으로 칠할 때, 아무리 잘 칠해도 단색 삼각형이 생기는 최소 꼭짓점 수를 $R(k)$라 하자. 이 글의 목표는
$$
\lim_{k\to\infty}R(k)^{1/k}=+\infty
$$
를 증명하는 것이다. 유한 그래프의 색칠, 이항계수와 팩토리얼, 로그와 지수함수의 기본 성질을 아는 독자를 대상으로 한다. 핵심은 작은 색칠을 여러 블록에 복사하면서 블록 내부의 색을 블록 사이에서도 안전하게 재사용하는 방법이다. 이를 위해 색마다 꼭짓점에 표지를 붙이고, 두 표지 벡터 사이의 일치 좌표를 찾는 문제를 푼다. 이어 충분히 많은 블록을 확보하는 조합적 추정과 그 추정을 모든 큰 색 수로 옮기는 계산을 결합한다.

## 1. 단색 삼각형을 피하는 색칠은 얼마나 클 수 있는가

완전그래프 $K_n$의 각 변에 $k$가지 색 중 하나를 붙이자. 모든 색을 실제로 사용할 필요는 없다. 색 $c$의 변만 남겨 얻는 그래프를 $G_c$라 쓰겠다. 모든 $G_c$에 삼각형이 없으면 이 색칠을 **허용 색칠**이라 부르자.

$R(k)$는 허용 색칠이 존재하지 않는 자연수 $n$들의 집합의 하한으로 정의한다. 먼저 이 집합이 비어 있지 않음을 확인하자.

색이 하나도 없으면 두 점 사이의 변을 칠할 수 없다. 이제 $n$점에서 $k$색으로 단색 삼각형이 강제된다고 가정하고, $1+(k+1)n$점에 $(k+1)$색 허용 색칠이 있다고 해 보자. 한 점을 고르면 그 점에서 나가는 $(k+1)n$개의 변 중 적어도 $n$개가 같은 색 $c$이다.

그 이웃 $n$개 사이에는 $c$색 변이 하나도 없다. 그런 변이 하나라도 있으면 처음 고른 점과 함께 단색 삼각형을 이루기 때문이다. 따라서 이웃들에 제한한 색칠에서 $c$를 지우고 나머지 색의 이름을 바꾸면 $n$점의 $k$색 허용 색칠을 얻는다. 가정에 모순이다.

귀납에 의해 모든 $k$에 대해 강제되는 크기가 존재한다. 자연수의 공집합이 아닌 부분집합에는 최소 원소가 있으므로 $R(k)$ 자체에서도 단색 삼각형이 강제된다.

허용 색칠을 일부 꼭짓점에 제한하면 여전히 허용 색칠이다. 따라서 강제 성질은 꼭짓점 수가 증가할수록 유지된다. 앞으로 구성에서 사용할 결론은 다음의 엄격한 부등식이다.
$$
n\text{점의 }k\text{색 허용 색칠이 존재하면}\quad n<R(k).
$$
또한 $k\le \ell$이면 기존 색을 서로 다른 $\ell$색의 일부로 바꾸어 쓸 수 있으므로
$$
R(k)\le R(\ell).
$$

이제 $F(k)=R(k)-1$이라 두면 $F(k)$는 허용 색칠의 최대 꼭짓점 수이다. 특히 $F(0)=1$이다. 위의 이웃 논증은 색 수에 관한 상한도 준다.
$$
R(k+1)\le 1+(k+1)R(k).
$$
이를 반복하면 $R(k)\le 4k!$을 얻을 수 있다. 그러나 이 상한에서 색 하나가 추가될 때마다 붙는 인자는 계속 커진다. 어떤 고정된 $C$에 대해 $R(k)\le C^k$라는 결론을 얻기에는 부족하다.

우리의 문제는 이와 반대 방향에서 해결된다. 어떤 밑을 미리 정하더라도 결국 그 밑의 지수함수보다 큰 허용 색칠을 구성할 것이다.

[`ErdosProblems.MulticolourTriangleRamsey.TriangleFree`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L8-L10) · [`ErdosProblems.MulticolourTriangleRamsey.ForcesMonochromaticTriangle`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L226-L227) · [`ErdosProblems.MulticolourTriangleRamsey.triangleFree_deleteUnusedColour`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L198-L224) · [`ErdosProblems.MulticolourTriangleRamsey.forcesMonochromaticTriangle_zero`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L236-L239) · [`ErdosProblems.MulticolourTriangleRamsey.forcesMonochromaticTriangle_succ`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L241-L310) · [`ErdosProblems.MulticolourTriangleRamsey.exists_forcesMonochromaticTriangle`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L312-L319) · [`ErdosProblems.MulticolourTriangleRamsey.forcesMonochromaticTriangle_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L229-L234) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L321-L322) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_forces`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L324-L326) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_factorial_upper`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L334-L362) · [`ErdosProblems.MulticolourTriangleRamsey.triangleFree_lt_triangleRamseyNumber`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L364-L373) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L375-L383)

## 2. 색칠을 확대하는 세 가지 출발점

먼저 증명을 읽기 전에 제안된 세 경로를 살펴보자. 이들은 어떤 유한 색칠을 찾아야 하는지를 이해하는 데 유용하다.

두 허용 색칠에 서로 겹치지 않는 색 집합을 사용하자. 첫 번째 색칠의 각 꼭짓점을 두 번째 색칠의 복사본으로 바꾸고, 서로 다른 복사본 사이의 변은 첫 번째 색칠을 따른다. 세 점이 한 복사본에 있거나 서로 다른 세 복사본에 있으면 기존 색칠의 성질을 이용할 수 있다. 두 복사본에 걸치면 내부 변과 외부 변의 색 집합이 다르다. 따라서
$$
F(r+s)\ge F(r)F(s).
$$
임의의 $b>1$에 대해 어떤 양의 정수 $q$에서 $F(q)>b^q$인 예를 찾는 것만으로도 충분한 이유가 여기에 있다. $k=tq+r$, $0\le r<q$로 쓰면
$$
F(k)\ge F(q)^t,\qquad \frac tk\longrightarrow\frac1q.
$$
그러므로 충분히 큰 모든 $k$에서 $F(k)^{1/k}>b$가 된다.

첫 번째 경로인 **Sum**은 꼭짓점을 $0,1,\ldots,L$로 두고 두 점의 양의 차이로 변의 색을 정한다. 세 점의 차이는 $x,y,x+y$ 꼴이다. 각 색에 배정된 차이 집합 $A$가
$$
x,y\in A\quad\Longrightarrow\quad x+y\notin A
$$
를 만족하면 단색 삼각형이 생길 수 없다.

기존의 각 $A$를 $A\cup(2L+1+A)$로 확대하고 가운데 구간 $\{L+1,\ldots,2L+1\}$에 새 색을 주어 보자. 낮은 복사본의 두 수를 더하면 높은 복사본에 닿지 않는다. 낮은 수와 높은 수의 합이 높은 복사본에 들어가면 원래 집합의 무합 조건에 어긋난다. 높은 두 수의 합은 전체 구간을 벗어난다. 가운데 구간 자체도 무합이다. 이렇게 한 색을 더 써서 기존 $N=L+1$점에서 $3N-1$점으로 갈 수 있다.

이 공식을 반복해서 얻는 성장의 밑은 $3$에 묶인다. 더 많은 평행이동 복사본을 배치하려면 복사본끼리 생기는 덧셈 관계와 빈 구간을 칠하는 데 필요한 색 수를 함께 제어해야 한다.

두 번째 경로인 **Code**는 좌표마다 삼각형 없는 그래프 $J_i$를 두고 그 꼭짓점을 문자로 쓴다. 길이 $d$인 단어들의 집합 $W$에서 서로 다른 두 단어가 적어도 한 좌표의 그래프에서 인접한다고 하자. 두 단어 사이의 변을 그러한 좌표 하나로 칠하면 된다. 같은 좌표의 색으로 삼각형이 생기면 그 좌표의 문자 세 개가 $J_i$에서 삼각형을 이루기 때문이다.

작은 예로 두 좌표 모두에 길이 $5$인 순환그래프를 쓰자. 단어
$$
(i,2i\bmod 5),\qquad i=0,1,2,3,4
$$
를 고르면 두 지표의 차이가 $5$를 법으로 $\pm1$일 때 첫 좌표에서, $\pm2$일 때 둘째 좌표에서 인접한다. 따라서 두 색으로 다섯 점을 얻는다.

여기에는 중요한 제약이 있다. 한 유한 그래프 $J$만 계속 사용하고 그 그래프를 $\chi(J)$개의 표지로 올바르게 꼭짓점 색칠해 보자. 각 단어의 문자를 해당 표지로 바꾸면 서로 다른 두 허용 단어는 어떤 좌표에서 반드시 다른 표지를 갖는다. 그러므로 이 변환은 단사이고
$$
|W|\le \chi(J)^d.
$$
임의로 큰 밑을 얻으려면 문자 그래프 자체도 변화시켜야 한다. 그래프의 색수가 크더라도 모든 단어 쌍을 동시에 구별하는 큰 집합이 존재한다는 보장은 아직 없다.

세 번째 경로인 **Local**은 외부 허용 색칠의 꼭짓점 $v$에 실제로 접하는 색의 수 $d_v$를 이용한다. $v$를 내부 색칠로 치환할 때 그 $d_v$개 색을 제외하면 두 부분에 걸치는 단색 삼각형을 막을 수 있다. 외부 색칠이 총 $q$색을 사용한다면 $k\ge q$에서
$$
F(k)\ge \sum_v F(k-d_v).
$$
따라서 모든 $d_v$가 양수인 틀에서 $\sum_v b^{-d_v}\ge1$이면 초기 유한 구간에 맞추어 충분히 작은 $c>0$을 고른 뒤 $F(k)\ge cb^k$를 귀납할 수 있다. 관건은 큰 $b$에 대해서도 접속 색 수가 작은 꼭짓점을 충분히 많이 확보하는 일이다.

세 경로의 기본 확장 공식을 같은 조건에서 비교해 보자. 연속한 세 색 수에서 필요한 종류의 색칠로 각각 $n,nx,nx^2$점 이상의 하한을 얻었다고 가정한다. 여기서 $x>1$이다. 다음 색 수에서 $nx^3$을 보장하는지 묻는 사전 실험이 Growth이다.

Sum의 보장량은 $3nx^2-1$이다. Code는 두 좌표의 다섯 단어를 곱하여 $5nx$를 얻는다. Local은 한 중심에서 나가는 변을 한 색으로 칠하고 다섯 잎 사이를 두 색의 오각형으로 칠한 틀을 사용한다. 중심의 접속 색 수는 $1$, 각 잎의 접속 색 수는 $3$이므로 보장량은 $nx^2+5n$이다.

가령 Code에서 $n=1$, $x=9/4$이면 목표와의 차이는
$$
5x-x^3
=\frac94\left(5-\frac{81}{16}\right)
=-\frac9{64}.
$$
이 공식의 전파 조건은 정확히 $x\le\sqrt5$이다. Local의 조건은 $x^{-1}+5x^{-3}\ge1$이며 $n=1$, $x=11/5$에서 차이는 $-101/125$이다.

다만 실수 하한을 대입하는 과정에서 생긴 실패에는 주의해야 한다. Sum에서 $n=1$, $x=59/20$이면
$$
x^2(3-x)-1=-\frac{4519}{8000}.
$$
실제 기존 점 수 $N$은 정수이므로 $N\ge\lceil3481/400\rceil=9$이다. 따라서 이 경우에는 $3N-1\ge26>(59/20)^3$이다. 이 계산은 실험의 충분조건과 실제 구성의 가능성 사이에 차이가 있음을 보여 준다. 세 초기 하한의 동시 존재 역시 이 실험의 가정으로 남아 있다.

[`ErdosProblems.MulticolourTriangleRamsey.TriangleFree`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L8-L10) · [`ErdosProblems.MulticolourTriangleRamsey.triangleFree_lt_triangleRamseyNumber`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L364-L373) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L375-L383) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1058-L1084) · [`ErdosProblems.MulticolourTriangleRamsey.exists_recursivePaletteStage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2044-L2085)

## 3. 색을 공유할 때 치르는 비용과 실제 증명의 출발점

세 경로를 더 구체적으로 비교하려면 복사본 사이에서 색을 어떻게 사용하는지 보아야 한다. 사전 실험 Palette는 여섯 점의 외부 색칠을 고정하고 처음 세 점을 각각 $2^x,2^y,2^z$점으로 치환했다. 내부에서는 이진 단어의 처음 다른 자리로 변을 칠한다. 길이가 $x$인 이진 단어에는 정확히 $x$가지 색이 필요하다.

Sum의 외부 색칠에서는 차이 집합을 $\{1\},\{2,3\},\{4,5\}$로 나눈다. Code에서는 두 세 점 집합 사이를 한 색으로 칠하고 각 세 점 집합 안에서 연속한 두 쌍과 양 끝 쌍에 서로 다른 두 색을 준다. Local에서는 앞서 본 중심과 다섯 잎의 틀을 사용한다.

처음 세 점에서 만나는 색 수는 각각 $(3,3,2)$, $(3,2,3)$, $(1,3,3)$이다. 외부의 한 이웃으로 가는 모든 변이 빨강인 부분을 생각해 보자. 이 부분에 빨간 내부 변을 하나라도 넣으면 그 이웃과 단색 삼각형을 이룬다. 따라서 이 치환 방식에서는 각 부분의 접속 색을 내부에서 제외해야 한다. 반면 서로 다른 부분끼리는 내부 색을 재사용할 수 있다.

이에 따라 필요한 색 수는 차례로
$$
\begin{aligned}
&\max(3+x,3+y,2+z),\\
&\max(3+x,2+y,3+z),\\
&\max(1+x,3+y,3+z)
\end{aligned}
$$
이다. $(x,y,z,k)=(1,1,2,4)$에서는 Sum만 네 색 안에 들어오고 나머지 두 방식에는 다섯 색이 필요하다.

이 결과는 치환할 위치에 민감하다. 실제로 위치를 자유롭게 바꾼 추가 비교에서는 접속 색 수의 다중집합이 같은 Sum과 Code가 기본 격자에서 각각 $21/81$, 확대 격자에서 각각 $53/108$의 같은 실패 횟수를 기록했다.

이번에는 빨강을 공유한 뒤 꼭짓점을 삭제해 보자. 사전 실험 Overlap에서는 처음 세 부분에 각각 $a$개의 서로 겹치지 않는 빨간 변을, 나머지 세 부분에 각각 $b$개의 서로 겹치지 않는 빨간 변을 넣었다. 내부의 다른 변들은 외부 색과 분리된 보조 색으로 안전하게 칠한다. 전체 점 수는 $6(a+b)$이다.

삭제 후 빨간 외부 이웃이 남은 부분에서는 각 빨간 쌍의 한 끝점만 남길 수 있다. 빨간 외부 이웃이 모두 사라진 부분에서는 두 끝점을 모두 남길 수 있다. Code의 외부 빨간 그래프는 두 세 점 집합 사이의 완전이분그래프이므로 양쪽을 남기면 최대 $3a+3b$점, 한쪽만 남기면 최대 $6\max(a,b)$점이다. 큰 쪽만 남기면 후자의 상한을 달성한다.

Sum의 빨간 그래프는 여섯 점의 경로이다. 연속한 두 점씩 세 쌍으로 묶으면 각 쌍에서 남길 수 있는 수는 각각 $2a,2\max(a,b),2b$ 이하이다. $a\ge b$이면 번호가 $0,2,4,5$인 부분을 남겨 이 합을 달성할 수 있고, $b\ge a$이면 순서를 뒤집으면 된다. Local의 빨간 그래프는 별이므로 중심을 비우면 $4a+6b$점이 남는다. 중심만 남기거나 중심과 잎을 함께 남기는 경우에도 이보다 커지지 않는다.

따라서 $(a,b)=(3,2)$에서는 전체 $30$점 중 세 방식이 각각 최대 $16,18,24$점을 남긴다. 요구 비율이 $5/8$이면 필요한 수는 $75/4$이므로 Local만 통과한다. 이 수치에는 교차 변을 다시 칠할 자유가 없다는 전제가 들어 있다.

사전 제안은 세 실험의 기본 격자와 확대 격자를 통틀어 가장 큰 실패율을 먼저 최소화했다. 정해진 순위는 Code, Local, Sum이며 최대 실패율은 각각 $27/40$, $7/8$, $15/16$이다. 이에 따라 **Code가 선택되었다**. 평균 실패율로는 Local이 가장 낮았고 Growth를 제외해도 Local이 앞섰다. 이 선택은 유한 비교의 평가 기준에 의존한다.

선택된 제안의 다음 과제는 공통된 $N$개 점 위에서 삼각형 없는 그래프들을 재배치하고, 어느 좌표에서도 덮이지 않은 쌍들을 변으로 하는 그래프의 최대 차수 $\Delta$를 제어하는 것이었다. 이 그래프에서 한 점을 고르고 그 이웃과 함께 지우기를 반복하면 한 번에 최대 $\Delta+1$점을 지우므로 크기 $N/(\Delta+1)$ 이상의 독립집합을 얻는다. 임의의 $b>1$에 대해
$$
\frac{N}{\Delta+1}>b^d
$$
가 되도록 $d$개의 그래프를 구성할 수 있다면 원하는 부호가 생긴다. 이러한 일반적 구성이나 이를 대신할 직접적인 독립집합 하한은 사전 제안에서 해결되지 않았다.

여기서부터는 **제공된 Lean 증명에서 확인되는 수학적 구성**으로 넘어간다. 실제 증명은 각 블록에서 내부에 쓰지 않을 색의 집합을 달리하고, 색별 그래프의 올바른 꼭짓점 표지를 유지한다. 교차 변마다 그 표지를 이용해 색을 고른다. 좌표를 사용한다는 점은 Code와 공통되지만, 미피복 그래프의 최대 차수를 추정하거나 고정 부호를 이어 붙이는 과정은 등장하지 않는다.

앞으로 다룰 결손 색 집합의 분리 조건, 양방향 표지 예측, 포화 행렬과 예외 열, 팩토리얼 손실과 인접 단계의 상수에 관한 비교는 모두 증명을 읽은 뒤 마련한 가설과 국소 모형이다. 이들은 사전 순위를 바꾸는 근거로 사용하지 않는다.

**전략 단계에서 고정한 연구 방향**

- 사전 선택 · 삼각형 없는 그래프 부호
- 공통 실험 3개에서 기본 표본과 추가 표본을 각각 검사했다. 아래 수치는 실험별 실패율의 최댓값과 평균이다.
- 삼각형 없는 그래프 부호　27/40 / 2821/4860
- 국소 색 집합에 따른 재귀 치환　7/8 / 1663/3240
- 차이의 무합 분할　15/16 / 4549/7776
- 표본 집합이나 조건을 바꾸면 최우선 후보군이 달라진다.
- 유한 모형 안에서의 연구 우선순위다. 실패는 모형의 조건을 위반했다는 뜻이다.
- 증명과 대조 · 다른 방향　좌표를 사용한다는 공통점만으로 사전 경로가 적중했다고 볼 수 없다. 미피복 그래프의 차수 추정, 독립집합에 의한 임의 밑의 부호 구성, 고정 부호의 이어 붙이기는 실제 증명의 단계가 아니다. 그 제안 자체의 핵심 존재 의무는 여전히 별도이다. 결손 색 집합의 분리, 표지의 일치 조건, 포화 행렬과 예외 열, 팩토리얼 손실 및 인접 단계의 상수는 증명을 읽은 뒤 도입된 가설이다. 사전 순위는 지정된 유한 격자와 평가 규칙에 한정된다.

[`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1058-L1084) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBlockVector`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L936-L945) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteColouring`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1355-L1370) · [`ErdosProblems.MulticolourTriangleRamsey.exists_recursivePaletteStage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2044-L2085) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_adjacent_scaled_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2483-L2529) · [`ErdosProblems.MulticolourTriangleRamsey.divergentRamseyRoot`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2999-L3033)

## 4. 외부의 한 점이 보는 내부 이웃을 제한하자

빨간 내부 변을 허용하면서도 빨간 교차 변을 쓰고 싶다. 앞의 삭제 실험에서 문제가 된 것은 외부의 한 점이 빨간 내부 변의 두 끝점과 모두 빨강으로 연결되었다는 사실이다. 따라서 외부의 각 점이 보는 빨간 내부 이웃들이 독립집합을 이루도록 만들면 된다.

독립집합을 매번 새로 찾는 대신 내부의 빨간 그래프에 올바른 꼭짓점 색칠을 하나 준비하자. 같은 꼭짓점 색을 가진 점들은 자동으로 독립집합이 된다. 변의 색과 구별하기 위해 이 꼭짓점 색을 **표지**라고 부르겠다.

이제 $[N]=\{0,\ldots,N-1\}$이라 쓰자. $N$은 확대 후 사용할 변의 색 수이다. 기존에 $n$점의 $(N-t)$색 허용 색칠 $C$가 있고, 각 색 그래프를 $j$개 표지로 올바르게 칠할 수 있다고 가정한다. 여기서 $0\le t\le N$이다.

블록 하나마다 크기 $t$인 집합 $P\subseteq[N]$를 정한다. 이 블록 안에서는 $P$에 속한 색을 사용하지 않는다. $P$를 그 블록의 **결손 색 집합**이라 하자. 전단사
$$
\phi_P\colon [N-t]\longrightarrow [N]\setminus P
$$
를 골라 기존 색칠의 색 이름을 바꾼다. $c\notin P$이면 내부 $c$색 그래프는 기존의 $\phi_P^{-1}(c)$색 그래프와 같으므로 그 표지 함수도 가져올 수 있다. 이를
$$
\lambda_{P,c}\colon [n]\longrightarrow[j]
$$
라 쓰면 내부 $c$색 변 $uu'$에 대해
$$
\lambda_{P,c}(u)\ne\lambda_{P,c}(u')
$$
이다. $c\in P$이면 내부 $c$색 변이 전혀 없다. 이 과정에서 내부의 단색 삼각형 부재도 보존된다.

이제 교차 변에 쓸 색을 생각하자. 먼저 세 블록 사이의 단색 삼각형을 저렴하게 막고 싶다. 어떤 색 $c$가 각 블록에서 빠져 있는지를 $0$과 $1$로 표시한다. 모든 $c$색 교차 변의 양 끝에서 이 값이 달라지도록 요구하면 어떨까. 세 개의 이진값이 쌍마다 다를 수 없으므로 세 블록에 걸친 단색 삼각형은 불가능하다.

그러나 두 블록만 걸치는 경우에는 이 조건만으로 부족하다. $c$가 빠지지 않은 블록의 두 점을 다른 블록의 한 점과 모두 $c$로 연결해도 두 교차 변에서 소속 여부는 달라진다. 두 점 사이에 내부 $c$색 변이 있으면 여전히 삼각형이다.

그래서 다음 두 조건을 함께 요구한다. $P,Q$가 서로 다른 블록의 결손 색 집합일 때, 교차 변에 주는 색 $c$는 $P,Q$ 중 정확히 하나에 속해야 한다. 또한 $c\notin P$이고 $P$의 두 점 $u,u'$가 같은 외부 점 $v$와 모두 $c$로 연결되면
$$
\lambda_{P,c}(u)=\lambda_{P,c}(u')
$$
여야 한다. 두 번째 조건은 어느 블록이 두 점을 제공하더라도 적용한다.

이제 단색 삼각형이 없음을 완전히 확인할 수 있다. 한 블록 안에서는 기존 가정이 적용된다. 세 블록에 걸치면 소속 여부에 관한 이진값 논증이 적용된다. 두 블록에 걸치면 두 점이 들어 있는 블록에서 해당 색이 빠져 있거나, 두 점의 표지가 같다. 어느 경우에도 두 점 사이에 그 색의 내부 변이 있을 수 없다.

한 가지 이득이 더 있다. 전체 $c$색 그래프의 표지를 다음처럼 정하자.
$$
\Lambda_c(P,u)=
\begin{cases}
j,&c\in P,\\
\lambda_{P,c}(u),&c\notin P.
\end{cases}
$$
기존 표지는 $0,\ldots,j-1$이므로 $j$는 새 표지이다. 내부 변에서는 기존의 올바른 표지가 유지되고, 교차 변에서는 한쪽만 새 표지를 갖는다. 따라서 확대 후의 각 색 그래프에는 $j+1$개 표지면 충분하다.

블록 수가 아무리 많아도 표지 수의 증가는 하나이다. 이 사실이 재귀를 가능하게 한다. 이제 모든 교차 변에 두 조건을 만족하는 색을 실제로 배정해야 한다.

[`ErdosProblems.MulticolourTriangleRamsey.activeColourEquiv`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L94-L100) · [`ErdosProblems.MulticolourTriangleRamsey.activeColourPreimage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L102-L105) · [`ErdosProblems.MulticolourTriangleRamsey.paletteRelabel`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L107-L111) · [`ErdosProblems.MulticolourTriangleRamsey.paletteRelabel_adj_iff`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L113-L136) · [`ErdosProblems.MulticolourTriangleRamsey.paletteRelabel_missing_no_adj`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L138-L149) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBlockLabel`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L151-L158) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBlockLabel_valid`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L160-L170) · [`ErdosProblems.MulticolourTriangleRamsey.paletteRelabel_cliqueFree`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L172-L189) · [`ErdosProblems.MulticolourTriangleRamsey.no_three_pairwise_palette_disagreements`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L385-L394) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1058-L1084) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.noMonochromaticTriangle`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1088-L1135) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.globalLabel`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1137-L1146) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.colourGraph_colorable`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1148-L1178)

## 5. 두 표지로 교차 변을 모두 칠하는 작은 모형

두 블록만 놓고 표지가 $0,1$ 두 가지인 경우부터 살펴보자. 왼쪽 내부에서 사용할 수 있고 오른쪽에서 빠진 색을 $+1$, 반대로 오른쪽에서 사용할 수 있고 왼쪽에서 빠진 색을 $-1$로 표시한다. 이 부호는 두 색의 이름이다.

왼쪽 두 점의 $+1$색 표지를 $x,u$, 오른쪽 두 점의 $-1$색 표지를 $y,v$라 하자. 왼쪽 표지 $x$와 오른쪽 표지 $y$를 가진 점 사이에 줄 색을 $D(x,y)$라 쓰겠다.

모든 교차 변을 $+1$로 고정하면 $(x,u,y,v)=(0,1,0,0)$에서 문제가 생긴다. 오른쪽 한 점과 $+1$로 연결된 왼쪽 두 점의 표지가 다르다. 따라서 이 두 점 사이에 $+1$색 내부 변이 놓일 가능성을 제거하지 못한다.

왼쪽 표지만 보고 $D(x,y)=2x-1$로 정하면 $+1$을 받은 왼쪽 점들의 표지는 모두 $1$이다. 그런데 $(x,u,y,v)=(0,0,0,1)$에서는 왼쪽 한 점이 표지가 서로 다른 오른쪽 두 점과 모두 $-1$로 연결된다. 이번에는 오른쪽에서 같은 문제가 생긴다.

$x\ne y$일 때만 $+1$로 칠하는 방법도 생각할 수 있다. 고정된 $y$에 대해 $x=1-y$로 정해지므로 왼쪽 표지 조건은 만족한다. 하지만 $x=y$인 변에 색이 없다.

남은 변을 살펴보면 필요한 정보가 이미 있다. $x=y$인 변에 $-1$을 주면 고정된 $x$에 대해 오른쪽 표지 $y$가 하나로 정해진다. 따라서
$$
D(x,y)=
\begin{cases}
+1,&x=1-y,\\
-1,&y=x
\end{cases}
$$
로 두면 모든 교차 변을 칠하면서 양쪽 표지 조건을 지킨다.

이 국소 모형에서 표지 네 개의 가능한 조합은 $16$개이다. 고정색 방식은 $8$개, 왼쪽 표지만 사용하는 방식은 $12$개, 한 방향의 일치만 사용하는 방식은 $2$개에서 모든 조건을 만족했다. 양방향 규칙은 $16$개를 모두 만족한다. 이 검사는 두 블록에 관한 것이다. 세 블록의 안전성은 앞 절의 소속 여부 조건이 따로 보장한다.

표지 수가 늘어나면 왜 좌표도 늘려야 할까. 한 좌표에 $H$개의 기호가 있다고 하자. $x=f(y)$로 처리할 수 있는 순서쌍은 $H$개이고 $y=g(x)$로 처리할 수 있는 순서쌍도 $H$개이다. 합쳐도 최대 $2H$개이다. $H>2$이면 $2H<H^2$이므로 이 두 방식으로 모든 쌍을 덮을 수 없다.

따라서 여러 색에서 얻은 표지를 벡터로 모으고, 어느 한 좌표에서만 예측이 맞아도 그 좌표의 색을 쓸 수 있도록 일반화할 필요가 있다.

**계산으로 비교하기 · 두 블록 사이의 색을 양쪽 꼭짓점 표지에 어떻게 의존시켜야 어느 쪽에 내부 변이 있더라도 단색 삼각형을 막을 수 있는가?**

- 블록 사이에 한 색을 고정하는 방식 · 8 / 16 · 오른쪽 한 점에서 색 1로 연결된 왼쪽 두 점의 표지가 같아야 한다 위반 · x=0, u=1일 때 1 ≠ 0
- 왼쪽 표지만으로 방향을 정하는 방식 · 12 / 16 · 왼쪽 한 점에서 색 -1로 연결된 오른쪽 두 점의 표지가 같아야 한다 위반 · x=0, y=0, v=1일 때 1 ≠ 0
- 정방향 예측이 맞는 변만 지정하는 방식 · 2 / 16 · 모든 교차 변에 색이 지정되어야 한다 위반 · x=0, u=0, y=0, v=0일 때 0 ≠ 1
- 정방향 예측과 역방향 예측을 차례로 사용하는 방식 · 16 / 16 · 이 범위에서 반례 미발견

사전 제안의 색 공유 실험에서는 꼭짓점을 삭제했다. 증명에서 확인한 별도의 방법은 교차 변의 색을 정할 때 내부 색 그래프의 올바른 꼭짓점 표지를 이용하는 것이다. 한 좌표와 두 기호를 두고 왼쪽에서 사용할 수 있고 오른쪽에서 빠진 색을 1, 반대 방향의 색을 -1, 미지정 상태를 0으로 표시한다. x와 u는 왼쪽 두 점의 색 1에 대한 표지이고 y와 v는 오른쪽 두 점의 색 -1에 대한 표지이다. xy, uy, xv는 해당 교차 변의 색이다. 내부에서는 표지가 다른 두 점을 해당 색으로 이을 수 있는 경우까지 허용한다. 정방향 예측이 상대 표지의 반대값이고 역방향 예측이 상대 표지 자체인 경우가 증명의 선택 규칙을 한 좌표로 줄인 것이다. 세 블록에 걸친 경우에는 각 교차 변에서 빠진 색의 소속 여부가 바뀐다는 별도의 조건을 사용하며 여기서는 두 블록만 다룬다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.recursiveCrossColour`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L826-L837) · [`ErdosProblems.MulticolourTriangleRamsey.recursiveCrossColour_changes_membership`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L861-L878) · [`ErdosProblems.MulticolourTriangleRamsey.recursiveCrossColour_same_left_coordinate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L880-L906) · [`ErdosProblems.MulticolourTriangleRamsey.recursiveCrossColour_same_right_coordinate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L908-L934) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.noMonochromaticTriangle`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1088-L1135) · [`ErdosProblems.MulticolourTriangleRamsey.no_three_pairwise_palette_disagreements`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L385-L394)

## 6. 두 색을 더 쓸 때 네 배와 다섯 배를 넘어서는 방법

방금 얻은 한 좌표의 규칙이 실제로 블록 수를 늘리는지 작은 예에서 확인하자. 두 자리 이진 단어 네 개를 꼭짓점으로 놓고 처음 다른 자리로 변을 칠한다. 각 색 그래프에서는 해당 자리의 비트가 올바른 두 표지를 제공한다. 이 색칠을 임의의 $1\le n\le4$개 점에 제한해도 같은 성질이 유지된다.

여기에 독립된 두 색을 더 쓰는 곱을 적용하면 이진 두 좌표로 $4n$점, 앞의 오각형 부호로 $5n$점을 얻는다.

이제 전체 네 색에서 두 색씩 뺀 집합을 모두 택하자. 그 수는 $\binom42=6$이다. 각각에 기존의 $n$점 색칠을 복사한다. 서로 다른 두 결손 집합 $P,Q$의 크기가 모두 $2$이므로
$$
|Q\setminus P|\ge1,\qquad |P\setminus Q|\ge1.
$$
첫 번째 차이에서 한 색을, 두 번째 차이에서 한 색을 택하면 앞 절의 $+1,-1$ 역할을 할 수 있다. 각 블록 쌍의 순서를 미리 고정하고 이진 표지 규칙을 적용하자. 교차 변의 색은 어느 한 블록에서만 빠져 있고 양쪽 표지 조건도 만족한다. 따라서 $6n$점의 네 색 허용 색칠이 생긴다. 각 색 그래프는 세 표지로 칠할 수 있다.

이 예는 일반 교차 색칠 규칙에 작은 매개변수를 직접 넣은 것이다. 뒤에서 모든 $H$에 대해 얻을 좌표 수의 일반 상한을 여기서 사용하지는 않았다.

목표 밑을 $b$라고 할 때 두 색을 더 쓴 단계의 배율이 $b^2$ 이상인 것과, 네 색 전체에서 점 수가 $b^4$보다 큰 것은 서로 다른 요구이다. $n=4$, $b=11/5$를 대입하자. 세 구성의 점 수는 $16,20,24$이고 두 기준은
$$
nb^2=\frac{484}{25},\qquad b^4=\frac{14641}{625}
$$
이다. 이진 곱은 두 기준에 모두 못 미친다. 오각형 곱은 단계 기준을 만족하지만 전체 기준에 못 미친다. 여섯 블록의 구성은 둘 다 만족한다.

반면 $n=1$, $b=2$에서 여섯 블록의 구성은 단계 기준 $4$를 넘고도 전체 기준 $16$에 못 미친다. 두 기준을 함께 검사한 $28$개 입력에서 세 방식의 통과 횟수는 각각 $3,4,7$이었다. 어느 방식도 모든 입력을 통과하지 않았다.

결국 여섯이라는 고정된 배율 자체로는 문제가 해결되지 않는다. 전체 색 수가 늘어날수록 결손 색 집합의 선택지가 얼마나 빠르게 늘어나는지, 그중 얼마를 함께 사용할 수 있는지를 알아야 한다.

**계산으로 비교하기 · 두 색을 추가할 때 독립된 좌표를 이어 붙이는 방법과 블록마다 사용하지 않는 두 색을 달리하는 방법은 어떤 성장률을 보장하는가?**

- 이진 두 좌표의 곱 · 3 / 28 · 추가한 두 색에 대해 목표 성장률을 유지해야 한다 위반 · n=1, b=11/5일 때 -21/25 \< 0
- 두 좌표의 5주기 부호와의 곱 · 4 / 28 · 추가한 두 색에 대해 목표 성장률을 유지해야 한다 위반 · n=1, b=9/4일 때 -1/16 \< 0
- 두 색씩 빼는 집합에 따른 재귀 치환 · 7 / 28 · 추가한 두 색에 대해 목표 성장률을 유지해야 한다 위반 · n=1, b=5/2일 때 -1/4 \< 0

사전 제안에서 선택한 Code는 미피복 그래프의 독립집합을 통해 큰 부호를 얻는 경로였다. Lean 증명을 읽고 추가한 가설은 색별 그래프의 올바른 꼭짓점 색칠을 유지하면서 블록 사이에서 기존 색을 재사용하는 것이다. n은 두 색으로 칠한 기존 꼭짓점 수이다. 이진 두 자리의 처음 다른 좌표로 칠한 네 점을 제한하면 각 색 그래프를 두 표지로 칠할 수 있다. 새 색 두 개를 따로 쓰는 곱에서는 이진 두 자리 또는 사전 제안의 5주기 부호를 사용한다. 재귀 구성에서는 전체 네 색 중 두 색을 빼는 여섯 집합을 블록으로 삼는다. 서로 다른 두 집합의 양방향 차이는 각각 한 색 이상이다. 두 기호와 한 좌표에서 정방향 예측을 상대 기호의 반대값으로, 역방향 예측을 상대 기호 자체로 두면 좌표 덮개 조건을 만족한다. 이는 증명의 일반적인 교차 색칠을 작은 매개변수에 적용한 가설이다. b는 목표 밑이며 단계별 배율과 네 색 전체의 크기를 구분한다. 이 모형은 임의의 밑에 필요한 구성족이나 사전 제안의 최대 차수 추정을 제공하지 않는다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.IsPaletteSeparated`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L413-L415) · [`ErdosProblems.MulticolourTriangleRamsey.IsCoordinateCovering`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L820-L824) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteCertificate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1469-L1560) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.noMonochromaticTriangle`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1088-L1135) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteBlockCertificate.colourGraph_colorable`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1148-L1178) · [`ErdosProblems.MulticolourTriangleRamsey.triangleFree_lt_triangleRamseyNumber`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L364-L373)

## 7. 교차 색칠을 두 개의 독립된 문제로 나누기

한 좌표에 두 기호를 쓰던 규칙을 일반화하자. 각 색 그래프에 필요한 표지 수가 $j$이고 $j\le H$라고 하자. 표지를 모두 $[H]$에 포함시켜 생각할 수 있다.

한 블록 쌍에서 $s$개 좌표를 사용하려면 각 방향으로 서로 다른 $s$개의 후보 색이 필요하다. 한 색을 여러 좌표에 중복해서 배정하면 같은 색을 선택했다는 사실만으로 어느 좌표에서 예측이 맞았는지 알 수 없게 된다. 서로 다른 좌표에서 얻은 두 일치는 같은 표지를 강제하지 않을 수 있다.

이 때문에 결손 색 집합들의 모임 $\mathcal P$에 다음과 같은 분리 조건을 요구한다.
$$
P,Q\in\mathcal P,\quad P\ne Q
\quad\Longrightarrow\quad
|P\setminus Q|\ge s.
$$
이를 $s$분리족이라 하자. 순서를 바꾸면 반대쪽 차이에 대해서도 같은 하한이 성립한다. 특히 모든 집합의 크기가 $t$일 때 두 차이의 크기는 같다.

서로 다른 두 블록을 $P,Q$ 순서로 놓고 단사인 두 목록을 고른다.
$$
\alpha\colon[s]\longrightarrow Q\setminus P,\qquad
\beta\colon[s]\longrightarrow P\setminus Q.
$$
$P$의 점 $u$와 $Q$의 점 $v$에 대해 표지 벡터 $x,y\in[H]^s$를
$$
x_d=\lambda_{P,\alpha(d)}(u),\qquad
y_d=\lambda_{Q,\beta(d)}(v)
$$
로 정의한다. 각 표지는 해당 블록에서 빠지지 않은 색에 대해 사용했으므로 잘 정의된다.

이제 $y$만 보고 $x$의 성분을 예측하는 함수 $f$와 $x$만 보고 $y$의 성분을 예측하는 함수 $g$를 구하고 싶다. 필요한 조건은 모든 $x,y\in[H]^s$에 대해
$$
\bigl(\exists d\in[s],\ x_d=f(y)_d\bigr)
\quad\lor\quad
\bigl(\exists d\in[s],\ y_d=g(x)_d\bigr)
$$
가 성립하는 것이다. 이러한 함수
$$
f,g\colon[H]^s\longrightarrow[H]^s
$$
의 쌍을 **좌표 덮개**라 부르자.

좌표 덮개가 있다면 먼저 $x_d=f(y)_d$인 좌표를 찾는다. 하나라도 있으면 그중 첫 좌표 $d$에서 $\alpha(d)$를 쓴다. 없으면 $y_d=g(x)_d$인 첫 좌표 $d$에서 $\beta(d)$를 쓴다. 덮개 조건 때문에 항상 색이 정해진다.

이 규칙은 두 차이 집합에서만 색을 고르므로 소속 여부 조건을 만족한다. 표지 일치 조건도 확인하자. 오른쪽의 한 점 $v$를 고정하고 왼쪽 두 점 $u,u'$에서 $v$로 가는 변이 모두 같은 색 $c\notin P$를 받았다고 하자. $\beta$의 값은 모두 $P$에 속하므로 두 변 모두 $\alpha$에서 색을 골랐을 것이다. $\alpha$가 단사이므로 두 변에서 선택한 좌표는 같은 $d$이다. 따라서
$$
\lambda_{P,c}(u)=f(y)_d=\lambda_{P,c}(u').
$$
왼쪽 점을 고정하고 오른쪽에서 활성인 색을 사용하는 경우에는 $\beta$의 단사성과 $g$를 이용해 같은 결론을 얻는다.

정방향 예측을 우선하는 규칙이므로 입력을 임의로 뒤집었을 때 같은 색이 나온다고 가정해서는 안 된다. 분리족의 원소들에 서로 다른 순위를 미리 주고, 항상 순위가 낮은 블록을 왼쪽으로 놓는다. 그러면 무방향 변의 어느 끝점을 먼저 읽더라도 실제 교차 규칙의 입력 순서는 같다. 표지 일치 조건은 이미 양방향으로 확인했다.

이로써 작업이 두 문제로 나뉜다. 주어진 $H$에서 좌표 덮개를 만드는 데 필요한 $s$를 구해야 한다. 동시에 그 $s$를 감당하면서도 많은 블록을 제공하는 분리족을 찾아야 한다.

[`ErdosProblems.MulticolourTriangleRamsey.IsPaletteSeparated`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L413-L415) · [`ErdosProblems.MulticolourTriangleRamsey.differenceColourEmbedding`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L396-L403) · [`ErdosProblems.MulticolourTriangleRamsey.differenceColourEmbedding_mem`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L405-L411) · [`ErdosProblems.MulticolourTriangleRamsey.IsCoordinateCovering`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L820-L824) · [`ErdosProblems.MulticolourTriangleRamsey.recursiveCrossColour_spec`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L839-L859) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBlockVector`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L936-L945) · [`ErdosProblems.MulticolourTriangleRamsey.paletteCrossColour`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L947-L962) · [`ErdosProblems.MulticolourTriangleRamsey.paletteCrossColour_changes_membership`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L964-L982) · [`ErdosProblems.MulticolourTriangleRamsey.paletteCrossColour_same_left_label`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L984-L1019) · [`ErdosProblems.MulticolourTriangleRamsey.paletteCrossColour_same_right_label`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1021-L1056) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteEdgeColour_symm`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1321-L1353)

## 8. 한 방향의 실패를 적은 수의 열에 모으기

좌표 덮개를 만들 때 두 예측 함수를 한꺼번에 정하기는 어렵다. 먼저 $g$를 정하고, 이 예측이 모든 좌표에서 실패한 경우를 $f$가 처리하도록 해 보자.

$1\le m\le s$인 정수 $m$을 두고 $x$의 처음 $m$개 성분만 읽는다. 이 짧은 단어를 $z\in[H]^m$라 하자. 행의 수가 $s$이고 열의 번호가 $[H]^m$인 행렬 $A$를 준비하여
$$
g(x)_i=A(i,z)
$$
로 정한다. 성분은 모두 $[H]$의 기호이다. 하나의 열이 그 열 번호로 시작하는 모든 $x$의 예측을 담당한다.

$y$를 고정하면 역방향 예측이 완전히 실패하는 열들의 집합은
$$
E_y=\{z\in[H]^m\mid
       \text{모든 }i\in[s]\text{에 대해 } A(i,z)\ne y_i\}
$$
이다. 이 집합이 작다면 $f(y)$의 처음 $m$개 좌표를 활용하여 실패를 보완할 수 있다. 예외 열 하나에 좌표 하나씩을 배정하는 방식에서는 $|E_y|\le m$이면 충분하다.

어떤 행렬이 모든 $y$에 대해 이 제한을 보장할까. 예외 열이 $m+1$개 있다고 가정해 보자. 그 열들에서 어느 한 행에 $H$가지 기호가 모두 나타난다면 그 행에서 $y_i$도 나타난다. 이는 그 열들이 모두 예외라는 가정과 모순이다.

따라서 다음 조건을 요구하면 된다. 임의의 $m+1$개 열의 집합 $T$에 대해 어떤 행 $i$가 존재하여
$$
\{A(i,z)\mid z\in T\}=[H]
$$
가 되도록 한다. 이러한 행렬을 **포화 행렬**이라 하자. 방금의 논증에 의해 포화 행렬에서는 모든 $y$에 대해 $|E_y|\le m$이다.

이 정의에서는 열 집합마다 다른 행을 사용해도 된다. 모든 열 집합에 행을 하나씩 배정하는 방법을 떠올릴 수 있지만 열이 $H^m$개이므로 비용이 너무 클 수 있다. 행 하나를 여러 열 집합이 공유하도록 만드는 계수 논증이 필요하다.

고정된 $T$에서 한 행에 지정된 기호 하나가 빠지는 경우를 세자. 전체 열 수를 $D=H^m$이라 하면 $T$ 안의 $m+1$개 성분은 각각 $H-1$가지 선택이 있고 나머지 성분에는 제약이 없다. 따라서 해당 행의 수는 정확히
$$
(H-1)^{m+1}H^{D-m-1}
$$
이다. 한 행의 전체 가능성은 $H^D$개이다. 빠진 기호에 대해 합하면 $T$에서 모든 기호를 나타내지 못하는 행의 비율은
$$
q=H\left(1-\frac1H\right)^{m+1}
$$
이하이다.

이 비율만 작게 만드는 것으로는 충분하지 않다. $s$개의 행이 한꺼번에 실패하는 열 집합이 하나라도 있으면 포화성이 깨진다. 고정된 $T$에서 실패 행 수가 $U_T$라면 모든 행이 실패하는 행렬의 수는 정확히 $U_T^s$이다. 따라서
$$
\sum_{\substack{T\subseteq[H]^m\\|T|=m+1}}
U_T^s < H^{Ds}
$$
를 보이면 실패 행렬들을 모두 합해도 전체 행렬을 덮지 못한다.

이제 행 수와 실패율 상한 사이의 관계를 작은 모형에서 확인하자. $m=7$로 고정한 실험에서는 $H=3$일 때 $D=2187$이고
$$
q=3\left(\frac23\right)^8=\frac{256}{2187}.
$$
열 집합을 정확히 세더라도 여덟 행으로 얻는 실패 비율의 합 상한은
$$
\binom{2187}{8}\left(\frac{256}{2187}\right)^8>1
$$
이다. 같은 계산에서 행을 $28$개로 늘리면 상한이 $1$보다 작아진다.

$H=4$에서는 열 집합 수를 정확히 세고 $28$행을 쓰는 방식과, 열 집합 수를 순서 있는 선택 수로 넉넉히 잡고 $56$행을 쓰는 방식이 모두 실패 합 조건을 충족하지 못한다. 여기서 실패율 상한을 곧바로 $1/H$로 바꾸고 $57$행을 쓰면 형식상 합이 작아진다. 하지만 포함배제로 실제 실패율을 구하면
$$
\frac{4\cdot3^8-6\cdot2^8+4}{4^8}
=\frac{3089}{8192}>\frac14.
$$
원래 실패율보다 작은 수를 상한으로 쓴 셈이다. 이 입력에서는 $7<2H\log H$이다. 또 좌표를 일곱 개만 쓸 수 있다면 네 후보 모두 행 수부터 초과한다.

일반 증명에서 폭의 로그 조건이 필요한 이유가 드러난다. $H\ge2$이고
$$
m\ge 2H\log H
$$
라고 하자. 여기서부터 $\log$는 자연로그이다. 기본 부등식 $1-u\le e^{-u}$에 의해
$$
\left(1-\frac1H\right)^{m+1}
\le e^{-(m+1)/H}
<e^{-2\log H}=H^{-2}.
$$
마지막의 엄격한 부등식에는 지수의 $m+1$이 쓰였다. 따라서 $q<1/H$이고 각 $U_T$는 $H^{D-1}$보다 작다.

열 집합 수를 $\binom D{m+1}\le D^{m+1}$로 추정하면 실패 행렬 수의 합은
$$
D^{m+1}(H^{D-1})^s
=H^{m(m+1)+(D-1)s}
$$
이하이다. 이에 따라
$$
m=\lceil2H\log H\rceil,\qquad
s=m(m+1)+1
$$
로 정하면 우변의 지수는 $Ds-1$이다. 전체 행렬 수 $H^{Ds}$보다 작으므로 포화 행렬이 존재한다.

행 하나를 더 쓰는 이 선택은 거친 계수만으로 엄격한 부등식을 얻기에 충분하다. 실험에서 실패 합의 상한이 $1$ 이상이었던 경우에도 더 적은 행으로 포화 행렬을 만드는 가능성은 남아 있다. 실제 증명에는 최소 행 수가 필요하지 않다.

**계산으로 비교하기 · 모든 여덟 열의 집합에서 모든 기호가 나타나는 행을 확보하려면 행의 실패율과 열 집합 수를 어느 정도까지 거칠게 추정할 수 있는가?**

- 열 집합을 정확히 세고 여덟 행을 쓰는 방법 · 6 / 28 · 실패하는 경우의 합에 대한 상한이 전체 비율보다 엄격히 작아야 한다 위반 · h=3일 때 108087151859126988737629047637996994560/239299329230617529590083 ≥ 1
- 열 집합을 정확히 세고 이차식의 절반만큼 행을 쓰는 방법 · 8 / 28 · 실패하는 경우의 합에 대한 상한이 전체 비율보다 엄격히 작아야 한다 위반 · h=4일 때 4708990128936696949717125388093146243572920726956413159288745365093916190150128511788953458909931576388170115211751255500241587575423/4925250774549309901534880012517951725634967408808180833493536675530715221437151326426783281860614455100828498788352 ≥ 1
- 열 집합을 순서 있는 선택으로 덮고 기호 누락률을 그대로 쓰는 방법 · 6 / 28 · 실패하는 경우의 합에 대한 상한이 전체 비율보다 엄격히 작아야 한다 위반 · h=4일 때 5627585661233880305572707561287430063459054799472586395383128274174710915554734373268088205227371800116891333862544857970897467434413361950834567038773170648871959401992667896037327677937323276980698406266059631361/19595533242629369747791401605606558418088927130487463844933662202465281465266200982457647235235528838735010358900495684567911298014908298340170885513171109743249504533143507682501017145381579984990109696 ≥ 1
- 한 행의 실패율을 기호 수의 역수로 지배하고 한 행을 더 쓰는 방법 · 4 / 28 · 한 행의 실패율 상한이 실제 실패 비율 이상이어야 한다 위반 · h=4일 때 1/4 \< 3089/8192

사전 제안에는 없던 포화 행렬의 존재 증명을 검사한다. 기호 수 h와 열을 나타내는 단어의 길이 m을 두고 여기서는 m을 7로 고정한다. 열은 h의 일곱제곱 개이며 어느 여덟 열을 고정해도 각 행의 해당 여덟 성분은 균등한 독립 선택으로 센다. exactBad는 빠진 기호에 관한 포함배제로 구한 실패 비율이다. h가 5 이하이므로 다섯 항까지면 충분하다. q는 한 행의 실패 비율 상한 후보이고 sets는 열 집합 수 상한 후보이며 mass는 각 열 집합에서 모든 행이 실패하는 비율의 합에 대한 추정이다. 증명은 m이 2h 곱하기 자연로그 h 이상일 때 한 행의 실패율을 1/h 미만으로 낮춘 뒤 행 수를 m과 m+1의 곱보다 하나 크게 잡는다. 격자에는 이 로그 가정을 별도로 요구하지 않고 실제 실패율과 비교하여 상한의 적용 가능성을 검사한다. cap은 분리 조건에 쓸 수 있는 좌표 수이다. 합이 1 미만이라는 조건은 존재의 충분조건이며 행렬 자체를 열거하지 않는다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.IsSaturated`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1562-L1566) · [`ErdosProblems.MulticolourTriangleRamsey.RowCovers`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1568-L1571) · [`ErdosProblems.MulticolourTriangleRamsey.card_missingSymbolRows`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1602-L1617) · [`ErdosProblems.MulticolourTriangleRamsey.card_badSaturationRows_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1619-L1644) · [`ErdosProblems.MulticolourTriangleRamsey.missing_symbol_power_bound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1646-L1687) · [`ErdosProblems.MulticolourTriangleRamsey.card_badSaturationRows_lt_pow`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1724-L1735) · [`ErdosProblems.MulticolourTriangleRamsey.card_badSaturationMatrices`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1742-L1747) · [`ErdosProblems.MulticolourTriangleRamsey.exists_saturated_of_bad_row_union_bound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1749-L1798) · [`ErdosProblems.MulticolourTriangleRamsey.exists_saturated_matrix`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1800-L1850) · [`ErdosProblems.MulticolourTriangleRamsey.saturatedMatrixWidth`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1852-L1853) · [`ErdosProblems.MulticolourTriangleRamsey.saturatedMatrixRows`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1855-L1856) · [`ErdosProblems.MulticolourTriangleRamsey.exists_saturated_matrix_ceil`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1858-L1867) · [`ErdosProblems.MulticolourTriangleRamsey.card_exceptionalColumns_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1883-L1895)

## 9. 예외 열마다 한 좌표를 맡긴다

포화 행렬을 확보했으므로 이제 정방향 예측 $f$를 완성하자. 먼저 예외 열 두 개를 처리하는 작은 상황을 생각해 보자.

기호가 $0,1,2$이고 예외 열이 $(p,q),(r,t)$ 두 개라고 하자. 정방향 예측의 처음 두 성분을 $(u,v)$로 정해야 한다. 필요한 조건은
$$
(p-u)(q-v)=0,\qquad (r-u)(t-v)=0
$$
이다. 각 곱이 $0$이라는 것은 해당 열과 적어도 한 좌표에서 일치한다는 뜻이다.

기본값 $(0,0)$을 쓰거나 첫 열 전체를 복사하거나 좌표별로 작은 기호를 택해 보자. 예외 열이 $(0,0),(2,1)$이면 세 방식 모두 $(0,0)$을 내놓는다. 둘째 열에 대한 곱은
$$
(2-0)(1-0)=2
$$
이므로 어느 좌표에서도 맞지 않는다.

두 열에 서로 다른 좌표를 배정하면 이 문제가 바로 풀린다. 첫 열에는 첫 좌표를, 둘째 열에는 둘째 좌표를 맡겨 $(u,v)=(p,t)$로 둔다. 그러면 첫 곱의 첫 인수와 둘째 곱의 둘째 인수가 $0$이다. $18$개 입력에서 기본값, 첫 열 복사, 좌표별 최솟값은 각각 $4,6,12$개를 통과했고 서로 다른 좌표를 배정하는 방식은 모두 통과했다.

이 예는 $m=2$, $H=3$에서 예외 열의 배정 원리만 보여 준다. 앞 절의 로그 조건으로 이 크기의 행렬을 얻었다고 가정하지 않는다.

일반적인 포화 행렬 $A$에서 $y$를 고정하자. $|E_y|\le m$이므로 단사함수
$$
\iota_y\colon E_y\longrightarrow[m]
$$
를 고를 수 있다. $m\le s$이므로 $[m]$의 좌표를 $[s]$의 처음 $m$개 좌표와 동일시한다. 각 예외 열 $z$에 대해
$$
f(y)_{\iota_y(z)}=z_{\iota_y(z)}
$$
로 정한다. 단사성 덕분에 서로 다른 열이 같은 성분에 다른 값을 요구할 일이 없다. 배정되지 않은 좌표에는 $0$을 넣는다.

임의의 $x,y\in[H]^s$를 고르자. 어떤 좌표에서 $y_i=g(x)_i$이면 이미 덮개 조건을 만족한다. 그런 좌표가 하나도 없다고 하자. $x$의 처음 $m$개 성분으로 만든 열 $z$에 대해
$$
A(i,z)=g(x)_i\ne y_i
$$
가 모든 $i$에서 성립하므로 $z\in E_y$이다. 따라서 $d=\iota_y(z)$에서
$$
x_d=z_d=f(y)_d.
$$
이로써 두 방향 중 적어도 하나에서 일치 좌표가 존재한다.

결론적으로 모든 정수 $H\ge2$에 대해
$$
m_H=\lceil2H\log H\rceil,\qquad
s_H=m_H(m_H+1)+1
$$
개의 좌표를 쓰면 $[H]^{s_H}$ 위의 좌표 덮개가 존재한다. 이 좌표 수는 앞으로 한 번의 재귀만이 아니라 최종 단계가 $H$인 전체 재귀에서 공통으로 사용할 수 있다.

**계산으로 비교하기 · 역방향 예측이 모든 좌표에서 빗나가는 열이 두 개일 때 정방향 예측을 어떻게 배정해야 두 열을 모두 처리할 수 있는가?**

- 모든 좌표에 기본 기호를 넣는 예측 · 4 / 18 · 첫 예외 열이 정방향 예측과 적어도 한 좌표에서 일치해야 한다 위반 · p=1, q=1일 때 1 ≠ 0
- 첫 예외 열 전체를 복사하는 예측 · 6 / 18 · 둘째 예외 열도 정방향 예측과 적어도 한 좌표에서 일치해야 한다 위반 · p=0, q=0, r=2, t=1일 때 2 ≠ 0
- 각 좌표에서 작은 기호를 고르는 예측 · 12 / 18 · 둘째 예외 열도 정방향 예측과 적어도 한 좌표에서 일치해야 한다 위반 · p=0, q=0, r=2, t=1일 때 2 ≠ 0
- 예외 열마다 서로 다른 좌표를 배정하는 예측 · 18 / 18 · 이 범위에서 반례 미발견

증명에서 역방향 예측은 왼쪽 단어의 처음 m개 기호를 열 번호로 사용한다. 오른쪽 단어 y를 고정하면 포화성에 의해 어느 행에서도 y와 일치하지 않는 열이 최대 m개이다. 여기서는 m이 2이고 기호가 0, 1, 2이며 예외 열이 정확히 두 개인 경우를 검사한다. 두 열은 각각 (p,q)와 (r,t)이고 첫 성분이 서로 다르도록 범위를 정했다. 이런 예외 집합은 각 세 열의 집합마다 한 행을 마련하여 예외가 아닌 열 하나에 0을, 나머지 두 열에 1과 2를 배정하고 y를 영벡터로 두어 실현할 수 있다. u와 v는 정방향 예측의 처음 두 성분이다. 예외 열과 적어도 한 성분이 일치하면 두 차이의 곱이 0이다. 서로 다른 예외 열에 서로 다른 좌표를 배정하는 가설은 증명의 단사함수에서 왔다. 나머지 행의 우연한 일치와 행 수의 최적화는 제외한다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.exceptionalColumns`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1869-L1873) · [`ErdosProblems.MulticolourTriangleRamsey.mem_exceptionalColumns`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1875-L1881) · [`ErdosProblems.MulticolourTriangleRamsey.card_exceptionalColumns_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1883-L1895) · [`ErdosProblems.MulticolourTriangleRamsey.exceptionalColumnIndex`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1897-L1902) · [`ErdosProblems.MulticolourTriangleRamsey.backwardGuess`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1904-L1907) · [`ErdosProblems.MulticolourTriangleRamsey.forwardGuess`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1909-L1920) · [`ErdosProblems.MulticolourTriangleRamsey.saturated_coordinate_covering`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1922-L1957) · [`ErdosProblems.MulticolourTriangleRamsey.exists_coordinate_covering`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1959-L1967)

## 10. 서로 충분히 다른 결손 색 집합은 몇 개나 있는가

좌표 수 $s$가 주어졌다. 이제 $N$색 중 $t$색씩 빼는 집합을 많이 고르되 서로 다른 두 집합의 차이에 적어도 $s$개의 색이 남아야 한다.

모든 $t$원소 부분집합을 블록으로 삼을 수 있다면 블록 수는 $\binom Nt$이다. 그러나 한 색만 바꾼 두 집합의 차이는 양쪽 모두 한 원소뿐이다. $s>1$이면 필요한 단사 목록을 만들 수 없다. 따라서 가까운 집합들을 일부 포기해야 한다. 얼마를 잃는지 계산해 보자.

크기가 같은 두 집합에 대해
$$
\delta(P,Q)=|P\setminus Q|=|Q\setminus P|
$$
라 쓰자. $s>0$일 때 모든 $t$원소 부분집합 중에서 서로 다른 두 원소의 거리가 $s$ 이상인 부분족 $\mathcal P$를 최대 크기로 택한다. $B=|\mathcal P|$라 하자.

어떤 후보 $P$가 모든 $Q\in\mathcal P$와 거리 $s$ 이상이라면 $\mathcal P$에 $P$를 추가해도 분리 조건이 유지된다. 이는 최대성에 모순이다. 따라서 모든 후보는 어떤 $Q\in\mathcal P$를 중심으로 하는 거리 $s$ 미만의 공에 들어간다.

중심 $Q$에서 거리가 $d$인 집합은 어떻게 세야 할까. 중심 밖에서 새로 넣는 색 $d$개만 고르면 된다고 생각하기 쉽다. 그러나 어떤 색을 중심에서 빼는지도 정해야 한다. 실제로 $P$에서
$$
(Q\setminus P,\ P\setminus Q)
$$
를 읽으면 두 집합 모두 크기 $d$이고 첫 집합은 $Q$ 안에, 둘째 집합은 $Q$ 밖에 있다. 이 두 집합을 $U,V$라고 하면
$$
P=(Q\setminus U)\cup V
$$
로 복원된다. 따라서 거리 $d$인 껍질의 크기는
$$
\binom td\binom{N-t}d
$$
이하이다. 이 경우에는 역으로 임의의 두 선택을 조립할 수도 있으므로 정확히 그 수이다. 증명에는 단사성으로 얻는 상한이면 충분하다.

이를 거리별로 더하고 모든 중심에 대해 합하면
$$
\binom Nt\le
B\sum_{d=0}^{s-1}\binom td\binom{N-t}d.
$$
여러 공이 겹쳐도 이 부등식의 방향에는 문제가 없다.

$t=6$, $s=3$, $N=6i$인 국소 모형에서 $i=2$로 두자. 새 색만 세는 방식은 공의 크기를
$$
1+6+\binom62=22
$$
로 추정한다. 하지만 실제 크기는
$$
1+\binom61\binom61+\binom62\binom62
=1+36+225=262.
$$
이보다 작은 $22$로 전체 후보 수를 나누면 정당한 블록 수 하한을 얻을 수 없다.

이제 여러 단계의 추정을 곱하기 좋게 바꾸자. 단계 번호를 $i\ge1$이라 하고 $N=it$로 둔다. 색들을 각각 $i$개씩 들어 있는 $t$개 묶음으로 나누고 각 묶음에서 하나씩 선택한다. 선택 방법은 $i^t$개이고 서로 다른 선택은 서로 다른 부분집합을 준다. 따라서
$$
i^t\le\binom{it}t.
$$

분모에도 간단한 상한이 필요하다. 이항계수는 가운데에 이를 때까지 증가한다. 이를 이용해 거리 $d<s$인 모든 껍질을 거리 $s$에 해당하는 계수로 지배하고 싶다. $t$가 작으면 이 방법은 실패한다. 예컨대 $t=3$, $s=3$이면 $\binom32=3>\binom33=1$이다.

그래서 $2s\le t$를 요구한다. 그러면 $2s\le t\le N$이고 $d<s$에서
$$
\binom td\le\binom ts,\qquad
\binom{N-t}d\le\binom Nd\le\binom Ns.
$$
그 결과
$$
\sum_{d=0}^{s-1}\binom td\binom{N-t}d
\le s\binom ts\binom Ns.
$$

정수 $a\ge2$를 도입하여 $t=as$로 놓자. 이 선택의 비용은 한 단계마다 $as$가지 변의 색을 추가해야 한다는 것이다. 대신 팩토리얼 하한
$$
s!\ge (s/e)^s
$$
을 이용하면 모든 양의 정수 $s$에 대해
$$
\binom Ms\le\frac{M^s}{s!}
\le\left(\frac{eM}s\right)^s
$$
를 쓸 수 있다. 프로젝트에서는 첫 부등식에 필요한 팩토리얼 하한을 스털링 하한에서 얻는다. 같은 약한 하한은 $(1+1/s)^s\le e$를 이용한 귀납으로도 확인할 수 있다.

따라서 $N=ias$인 단계에서 어떤 $s$분리족의 크기 $B_i$는
$$
\begin{aligned}
i^{as}
&\le B_i\,s\binom{as}s\binom{ias}s\\
&\le B_i\,s(ea)^s(eia)^s\\
&=B_i\,s(e^2a^2i)^s
\end{aligned}
$$
를 만족한다.

정확한 껍질 합을 사용하는 편이 작은 단계에서는 훨씬 유리하다. 앞의 $t=6$, $s=3$ 모형에서 블록 수 하한이 목표 $b^6$ 이상인지까지 함께 검사하자. 정확한 분자와 껍질 합을 쓴 방식은 $54$개 입력 중 $31$개를, 횡단 선택과 공통 상한을 쓴 방식은 $9$개를 통과했다. 새 색만 세는 방식은 세 조건을 함께 만족한 입력이 없었다. $i=1$, $b=5/4$에서는 두 정당한 방식의 하한이 각각 $1$과 $1/1200$이므로 둘 다 $15625/4096$에 못 미친다.

우리가 택한 거친 추정의 장점은 $i$에 관한 거듭제곱이 분리된다는 것이다. 각 단계에서 따로 목표 배율을 달성할 필요 없이 여러 단계의 곱에서 초기 손실을 만회할 수 있다. 이 실험만으로 최대 분리족의 크기나 세 좌표로 처리할 수 있는 표지 수를 결정할 수는 없다.

**계산으로 비교하기 · 블록마다 여섯 색을 빼고 양방향 차이에 세 색 이상을 남기려면 가까운 집합의 수를 어떻게 추정해야 하는가?**

- 새로 넣는 색만 세는 추정 · 0 / 54 · 공의 상한이 실제로 덮어야 하는 집합 수보다 작아서는 안 된다 위반 · j=2일 때 22 \< 262
- 거리별로 빼는 색과 넣는 색을 모두 세는 추정 · 31 / 54 · 덮개 부등식에서 얻는 블록 수 하한이 여섯 색의 성장 비용을 감당해야 한다 위반 · j=1, b=5/4일 때 1 \< 15625/4096
- 횡단 선택으로 분자를 낮추고 껍질마다 공통 상한을 쓰는 추정 · 9 / 54 · 덮개 부등식에서 얻는 블록 수 하한이 여섯 색의 성장 비용을 감당해야 한다 위반 · j=1, b=5/4일 때 1/1200 \< 15625/4096

증명을 읽고 도입한 분리 조건이다. j번째 단계의 전체 색 수를 6j로 두고 크기 6인 모든 부분집합에서 한쪽 차이의 크기가 3 이상인 극대 분리족을 고른다. 크기가 같으므로 반대쪽 차이도 같다. 극대성에 의해 모든 부분집합이 어떤 중심과 거리 0, 1, 2 중 하나에 있다. 중심에서 d개를 빼고 바깥에서 d개를 넣는 두 선택은 독립이며 그 결과에서 두 선택을 복원할 수 있다. 따라서 실제 공의 크기는 shell이다. numerator는 전체 부분집합 수의 하한이고 volume은 공의 크기에 대한 상한 후보이다. 증명의 단계별 이항계수 추정은 여섯 묶음에서 하나씩 고르는 방법으로 분자를 낮추고 각 껍질을 거리 3의 이항계수 곱으로 지배한다. b는 추가한 여섯 색에 요구하는 밑이다. 이 모형은 분리족의 최대 크기나 세 좌표로 임의의 j개 표지를 덮을 수 있는지를 판정하지 않는다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.paletteSeparated_insert`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L417-L440) · [`ErdosProblems.MulticolourTriangleRamsey.exists_maximal_separated_palette_cover`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L442-L478) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBall`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L480-L484) · [`ErdosProblems.MulticolourTriangleRamsey.paletteShellEmbedding`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L492-L531) · [`ErdosProblems.MulticolourTriangleRamsey.paletteShell_card_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L533-L551) · [`ErdosProblems.MulticolourTriangleRamsey.paletteBall_card_le_binomial_sum`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L572-L595) · [`ErdosProblems.MulticolourTriangleRamsey.palette_packing_card_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L553-L570) · [`ErdosProblems.MulticolourTriangleRamsey.exists_separated_palette_packing`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L597-L615) · [`ErdosProblems.MulticolourTriangleRamsey.transversalPaletteEmbedding`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L633-L667) · [`ErdosProblems.MulticolourTriangleRamsey.stage_palette_numerator_bound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L669-L680) · [`ErdosProblems.MulticolourTriangleRamsey.choose_le_choose_of_le_half`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L682-L690) · [`ErdosProblems.MulticolourTriangleRamsey.factorial_exp_lower`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L692-L707) · [`ErdosProblems.MulticolourTriangleRamsey.choose_le_exp_mul_div_pow`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L709-L723) · [`ErdosProblems.MulticolourTriangleRamsey.palette_binomial_sum_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L725-L744) · [`ErdosProblems.MulticolourTriangleRamsey.exists_stage_palette_packing_binomial`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L746-L759) · [`ErdosProblems.MulticolourTriangleRamsey.exists_stage_palette_packing_exp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L761-L818)

## 11. 한 단계의 확대를 끝까지 반복하기

지금까지 따로 만든 두 도구를 결합하자. $H\ge2$를 정하고 $s=s_H$로 둔다. $j\le H$이고 $n$점의 $(N-t)$색 허용 색칠에서 각 색 그래프가 $j$개 표지로 올바르게 칠해진다고 하자. 크기 $t$인 결손 색 집합들로 이루어진 $s$분리족 $\mathcal P$가 있고 그 크기가 $B$라고 하자.

각 $P\in\mathcal P$에 기존 색칠의 복사본을 놓고 내부 색의 이름을 바꾼다. 서로 다른 두 블록에는 고정된 순위를 적용하고 각 방향의 차이에서 $s$개 색을 단사적으로 고른다. 좌표 덮개가 존재하므로 모든 교차 변에 앞에서 증명한 규칙을 적용할 수 있다.

이렇게 얻는 꼭짓점 집합은 $\mathcal P\times[n]$이다. 내부 변과 교차 변에서 확인한 성질들을 결합하면 단색 삼각형이 없고 각 색 그래프를 $j+1$개 표지로 칠할 수 있다. 꼭짓점들을 다시 번호 매기면 $Bn$점의 $N$색 허용 색칠이다.

이 확대 정리에서 $j\le H$가 중요한 이유는 좌표 덮개의 기호 집합이 $[H]$이기 때문이다. 재귀를 무한히 계속하면서 같은 $H$를 쓰면 언젠가는 입력 표지가 이 범위를 넘을 수 있다. 최종 단계 $H$를 먼저 고정하고 그 단계까지의 유한한 재귀를 만드는 방식으로 이 제약을 해결한다.

정수 $a\ge2$도 고정한다. $0\le j\le H$인 각 단계에서 다음 성질을 함께 유지하자. 꼭짓점 수는 $n_j$이고 변에 사용할 수 있는 색 수는 $jas$이다. 색칠은 허용 색칠이며 각 색 그래프는 $j+1$개 표지로 칠할 수 있다.

초기 단계에서는 $n_0=1$로 둔다. 변이 없으므로 색이 하나도 필요하지 않다. 이제 $j$단계에서 $j+1$단계로 넘어가자. $i=j+1$이라 쓰면 전체 색 수는 $ias$이고 각 블록에서 $as$색씩 뺀다. 내부에 남는 색 수는
$$
ias-as=jas
$$
이므로 기존 색칠을 복사할 수 있다. 입력 표지는 $j+1=i\le H$개이다. 앞 절에서 얻은 분리족의 크기를 $B_i$라 하면 확대 정리에 의해
$$
n_i=B_i n_{i-1}
$$
이고 각 색 그래프에는 $i+1$개 표지면 충분하다.

특히 마지막 확대에 들어가는 표지 수는 $H$이고, 확대 후의 표지 수는 $H+1$이다. 마지막 결과를 다시 확대할 필요가 없으므로 이것으로 충분하다.

이제 크기 하한을 함께 추적하자. 각 단계에서 얻은
$$
i^{as}\le B_i\,s(e^2a^2i)^s
$$
를 $i=1,\ldots,j$에 대해 곱하면
$$
(j!)^{as}
\le n_j\,s^j(e^2a^2)^{sj}(j!)^s.
$$
실제로 왼쪽은 $\prod_{i=1}^j i^{as}$이고, 오른쪽에서 $\prod_{i=1}^j B_i=n_j$이다. 각 단계의 비용에서 $i^s$만 따로 모으면 $(j!)^s$가 된다. $j=0$에서는 빈 곱의 값이 $1$이므로 초기 조건과 일치한다.

이 부등식이 들려주는 정보는 분명하다. 가능한 결손 집합을 선택하면서 $(j!)^{as}$만큼의 이득을 얻었고, 가까운 집합을 제외하면서 그중 $(j!)^s$만큼을 돌려주었다. 나머지 비용은 $s^j(e^2a^2)^{sj}$이다. 이제 마지막 단계에서 이 비용까지 지불하고도 색 하나당 성장률이 계속 커지는지 계산하면 된다.

[`ErdosProblems.MulticolourTriangleRamsey.paletteFamilyForwardList`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1182-L1188) · [`ErdosProblems.MulticolourTriangleRamsey.paletteFamilyCrossColour`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1199-L1216) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteEdgeColour`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1297-L1319) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteEdgeColour_symm`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1321-L1353) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteColouring`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1355-L1370) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteColouring_internal_adj_iff`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1389-L1424) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteColouring_cross_adj_iff_of_lt`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1426-L1456) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteCertificate`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1469-L1560) · [`ErdosProblems.MulticolourTriangleRamsey.exists_recursivePaletteColouring_fin`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L1969-L1998) · [`ErdosProblems.MulticolourTriangleRamsey.singletonZeroColouring`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2000-L2007) · [`ErdosProblems.MulticolourTriangleRamsey.PaletteGrowthBound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2009-L2013) · [`ErdosProblems.MulticolourTriangleRamsey.paletteGrowthBound_succ`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2015-L2042) · [`ErdosProblems.MulticolourTriangleRamsey.exists_recursivePaletteStage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2044-L2085)

## 12. 팩토리얼 이득을 색 하나당 성장률로 환산하기

최종 단계 $j=H$에서 양변의 양수 $(H!)^s$를 소거하자. $n_H<R(Has)$이고 $H!\ge(H/e)^H$이므로
$$
R(Has)\ge
\frac{(H/e)^{H(a-1)s}}
{s^H(e^2a^2)^{sH}}.
$$
우변의 각 인자는 양수이다. 로그를 취하고 전체 색 수 $Has$로 나누면 색 하나당 확보한 로그 하한은
$$
\begin{aligned}
&\frac{a-1}{a}(\log H-1)
-\frac{\log s}{as}
-\frac{2+2\log a}{a}\\
&\qquad
=\log H-1-
\frac{\log H+1+2\log a+(\log s)/s}{a}.
\end{aligned}
$$

여기서 $a$의 역할이 드러난다. $a$를 작게 고정하면 $\log H$에 비례하는 손실이 남는다. 예컨대 $a=2$이면 $\log H$의 절반이 이 손실에 포함된다. 이 경우에도 성장 자체에 관한 정보는 남지만, 앞으로 사용할 $\log H$에서 일정한 상수만 뺀 형태의 하한은 이 계산으로 얻을 수 없다.

반대로 $a$를 크게 하면 손실은 줄일 수 있지만 한 단계마다 추가하는 색 수 $as$가 증가한다. 뒤에서 서로 이웃한 최종 단계들의 색 수를 비교하려면 $a$에 대한 적당한 상한도 필요하다.

두 요구를 살펴보기 위해 마련한 유한 모형에서는 $L=w-d$를 $\log H$의 대용값으로 사용했다. $w$는 올림값에 해당하고 $0\le d<1$이다. 실제 정수 $H$와 행 수 $s$의 종속성은 풀어 두었다. $\log a\le a-1$, $\log s\le s-1$을 대입한 손실 상한은
$$
1+\frac{L+1+2(a-1)+(s-1)/s}{a}.
$$
비교 조건은 이 값이 $4$ 이하이고 동시에 $as\le2Ls$인 것이다.

$(w,d,s)=(3,0,2)$에서 $a=2$로 두면 손실은 $17/4$이다. 따라서 로그 하한은
$$
3-\frac{17}{4}=-\frac54<-1=3-4.
$$
$a=\max(2,w/2)$도 이 입력에서 같은 값을 준다. 두 후보는 $210$개 입력에서 조건별 통과와 실패 양상이 완전히 같았다. 이 비교로 둘의 우열을 가릴 수 없다.

$a=2w$는 손실 조건을 모두 만족했지만 $(w,d,s)=(2,1/4,1)$에서는 폭의 비용이 $4$로 허용량 $7/2$를 초과한다. 두 조건을 모두 지킨 후보는 $a=\max(2,w)$였다.

이제 실제 정수 매개변수에 대해 필요한 부등식을 증명하자. $H\ge2$, $a\ge2$, $s>0$이고
$$
\log H\le a
$$
라고 가정한다. 위의 기본 로그 부등식을 적용하면
$$
\begin{aligned}
\log H+1+2\log a+\frac{\log s}{s}
&\le a+1+2(a-1)+\frac{s-1}{s}\\
&=3a-\frac1s\\
&\le3a.
\end{aligned}
$$
그러므로 색 하나당 로그 손실은 $1+3=4$ 이하이다. 같은 계산을 분모 없이 쓰면
$$
as(\log H-4)+\log s+s(2+2\log a)
\le(a-1)s(\log H-1).
$$
양변에 $H$를 곱하고 지수함수를 적용하면 앞의 팩토리얼 하한과 결합하여
$$
\boxed{\left(\frac H{e^4}\right)^{Has}\le R(Has)}
$$
를 얻는다. 여기에는 $s=s_H$를 사용한다.

앞으로 실제로 택할 값은
$$
a_H=\max(2,\lceil\log H\rceil).
$$
이는 필요한 하한을 만족하며 $H\ge3$이면 $\log H\ge1$이므로
$$
a_H\le2\log H.
$$
또한 $H\ge2$에서는 $\log H\le H-1$이므로 $a_H\le H$이다. 이 상한들이 다음 계산에 사용된다. 유한 모형에서 다른 폭이 실패했다는 사실은 더 정밀한 추정으로 그 폭을 활용할 가능성까지 배제하지 않는다.

**계산으로 비교하기 · 재귀 단계의 팩토리얼 이득에서 공의 크기와 행 수의 비용을 뺄 때 블록마다 빼는 색 수를 얼마나 늘려야 하는가?**

- 최소 폭을 모든 단계에 고정 · 41 / 210 · 색 하나당 로그 성장률의 하한이 자연로그 H에서 4를 뺀 값 이상이어야 한다 위반 · w=3, d=0, s=2일 때 -5/4 \< -1
- 로그 올림값의 절반을 기준으로 폭을 제한 · 41 / 210 · 색 하나당 로그 성장률의 하한이 자연로그 H에서 4를 뺀 값 이상이어야 한다 위반 · w=3, d=0, s=2일 때 -5/4 \< -1
- 로그 올림값과 최소 폭 중 큰 값을 사용 · 210 / 210 · 이 범위에서 반례 미발견
- 로그 올림값의 두 배로 폭을 확대 · 42 / 210 · 단계별 색 비용이 행 수와 자연로그 H의 곱의 두 배 이하여야 한다 위반 · w=2, d=1/4, s=1일 때 4 \> 7/2

증명을 읽고 얻은 재귀 추정에서 H는 최종 단계, s는 양의 행 수, a는 2 이상의 정수이고 한 단계에서 추가하는 색 수는 a와 s의 곱이다. 단계별 부등식을 곱하면 팩토리얼의 지수에서 s만큼을 소거하고, 남은 팩토리얼에 하한을 적용한다. 색 하나당 로그 하한은 자연로그 H에서 1+(자연로그 H+1+2자연로그 a+자연로그 s를 s로 나눈 값)/a를 뺀 값이다. 이 모형은 자연로그 H를 L=w-d로 나타내며 w는 올림값이고 d는 올림 오차이다. 자연로그 a와 자연로그 s에는 각각 a-1과 s-1이라는 증명의 상한을 적용한다. 실제 정수 H의 로그와 행 수 사이의 종속성은 풀어 두었다. 첫 조건은 지수 하한의 손실을 4 이내로 제한하고 둘째 조건은 다음 단계의 행 수 추정에 쓰이는 폭 상한을 검사한다. 고정 폭과 과도하게 큰 폭도 동일한 두 조건으로 비교한다. 같은 조건에서 통과와 실패 양상이 같은 후보들이 있습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.PaletteGrowthBound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2009-L2013) · [`ErdosProblems.MulticolourTriangleRamsey.exists_recursivePaletteStage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2044-L2085) · [`ErdosProblems.MulticolourTriangleRamsey.factorial_exp_lower`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L692-L707) · [`ErdosProblems.MulticolourTriangleRamsey.palette_exp_loss_bound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2087-L2157) · [`ErdosProblems.MulticolourTriangleRamsey.recursivePaletteRamsey_exponential_bound`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2159-L2239) · [`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2241-L2242) · [`ErdosProblems.MulticolourTriangleRamsey.log_le_paletteLogWidth`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2250-L2256) · [`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth_le_two_log`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2335-L2348) · [`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth_le_stage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2350-L2358)

## 13. 특별한 색 수 사이의 간격을 제어하기

지금까지 얻은 하한이 적용되는 색 수를 하나의 함수로 기록하자.
$$
\begin{aligned}
a_H&=\max(2,\lceil\log H\rceil),\\
m_H&=\lceil2H\log H\rceil,\\
s_H&=m_H(m_H+1)+1,\\
K(H)&=H a_H s_H.
\end{aligned}
$$
모든 $H\ge2$에 대해
$$
R(K(H))\ge\left(\frac H{e^4}\right)^{K(H)}
$$
가 성립한다.

이 사실만으로는 아직 모든 큰 $k$에서의 결론이 나오지 않는다. $K(H)\le k$이면 단조성으로 $R(k)\ge R(K(H))$이지만 $k$제곱근을 취하면
$$
R(k)^{1/k}\ge
\left(\frac H{e^4}\right)^{K(H)/k}
$$
이다. 두 특별한 색 수 사이에 너무 큰 간격이 있다면 지수 $K(H)/k$가 작아질 수 있다.

먼저 임의의 충분히 큰 $k$를 두 단계 사이에 놓자. $H\ge1$에서 $\log H$와 $H\log H$는 비감소하고 올림함수도 비감소한다. 따라서 $K(H)$는 비감소한다. 또 $a_H\ge2$, $s_H\ge1$이므로
$$
K(H)\ge2H.
$$
$k\ge K(2)$일 때 $k<K(M)$을 만족하는 최소 양의 정수 $M$을 잡으면 $M>2$이다. $H=M-1$로 두면
$$
K(H)\le k<K(H+1).
$$
특히 $k\ge K(3)$이면 $H\ge3$이다. 프로젝트에서 사용하는 $1<\log3<7/6$을 적용하면
$$
a_3=2,\qquad m_3=7,\qquad s_3=57,
\qquad K(3)=342.
$$

다음 목표는 인접한 색 수의 비율을 추정하는 것이다. $H\ge3$을 고정하고 이 절에서는 $a=a_H$, $m=m_H$, $s=s_H$라 쓰자. 기본 부등식
$$
\log(H+1)-\log H
=\log\left(1+\frac1H\right)\le\frac1H
$$
에서 $a_{H+1}\le a+1$을 얻는다. 행렬의 폭에 대해서는
$$
\begin{aligned}
2(H+1)\log(H+1)
&\le 2(H+1)\left(\log H+\frac1H\right)\\
&=2H\log H+2\log H+2+\frac2H\\
&\le m+2a+4.
\end{aligned}
$$
우변이 정수이므로 올림을 취해도
$$
m_{H+1}\le m+2a+4\le m+4a.
$$

행 수는 폭의 이차식이다. 따라서 폭의 증가량을 그대로 행 수의 증가량으로 사용할 수 없다. 여기서 앞 절의 $a\le2\log H$가 쓰인다. 이 부등식으로부터
$$
Ha\le 2H\log H\le m,\qquad 3a\le m
$$
을 얻는다. 이제 이차식을 직접 전개하면
$$
\begin{aligned}
Hs_{H+1}
&\le H\bigl((m+4a)(m+4a+1)+1\bigr)\\
&=Hs+Ha(8m+16a+4)\\
&\le Hs+m(14m+4)\\
&\le(H+14)s.
\end{aligned}
$$
세 번째 줄에서는 $Ha\le m$과 $16a\le6m$을 사용했다. 마지막 줄은 $s=m^2+m+1$에서 바로 확인된다.

이제 단계 번호와 폭의 변화까지 함께 반영하자. 필요한 다항식 부등식은
$$
(H+1)(a+1)(H+14)\le(a+34)H^2
$$
이다. 오른쪽에서 왼쪽을 빼면
$$
33H^2-(15H+14)a-15H-14
$$
를 얻는다. $a\le H$이므로 이는
$$
18H^2-29H-14
=(H-3)(18H+25)+61
$$
이상이다. $H\ge3$에서 양수이다.

따라서
$$
\begin{aligned}
H K(H+1)
&=H(H+1)a_{H+1}s_{H+1}\\
&\le(H+1)(a+1)(H+14)s\\
&\le(a+34)H^2s.
\end{aligned}
$$
양변을 $H$로 나누고 $a$를 곱하면
$$
\boxed{a_H K(H+1)\le(a_H+34)K(H)}.
$$
결국 $K(H)\le k<K(H+1)$이면
$$
a_H\bigl(k-K(H)\bigr)\le34K(H).
$$
인접 단계에서 추가로 사용될 수 있는 색 수를 이처럼 $a_H$로 가중하여 제어했다. 다음 절에서는 이 부등식이 로그 하한의 일정한 손실로 바뀐다.

[`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2241-L2242) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2244-L2245) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2360-L2380) · [`ErdosProblems.MulticolourTriangleRamsey.two_mul_stage_le_paletteColourCount`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2382-L2395) · [`ErdosProblems.MulticolourTriangleRamsey.exists_paletteStage_bracket`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2397-L2422) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_three`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2697-L2709) · [`ErdosProblems.MulticolourTriangleRamsey.stageWidths_succ_le`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2258-L2325) · [`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth_le_two_log`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2335-L2348) · [`ErdosProblems.MulticolourTriangleRamsey.paletteLogWidth_le_stage`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2350-L2358) · [`ErdosProblems.MulticolourTriangleRamsey.stage_mul_paletteWidth_le_matrixWidth_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2424-L2442) · [`ErdosProblems.MulticolourTriangleRamsey.saturatedMatrixRows_adjacent_scaled_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2444-L2481) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_adjacent_scaled_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2483-L2529)

## 14. 색 수가 늘어날 때 로그 하한을 얼마나 낮춰야 하는가

$H\ge3$이고 $K(H)\le k<K(H+1)$이라고 하자. $k_0=K(H)$, $L=\log H$, $a=a_H$라 쓰겠다. 우리가 이미 확보한 로그 부등식은
$$
\log R(k)\ge \log R(k_0)\ge k_0(L-4)
$$
이다. 이제 $k$색 전체에서 적용할 수 있는 색 하나당 하한을 찾는다.

우선 이전 단계의 $L-4$를 그대로 유지할 수 있는지 살펴보자. 이를 위해서는 확보한 로그 총량만으로
$$
k(L-4)\le k_0(L-4)
$$
를 보여야 한다. $L>4$이고 $k>k_0$이면 부등식의 방향이 반대이다.

이 문제를 비교한 유한 모형은 $L=a-d$와
$$
\rho=\frac{k}{k_0}=1+\frac{34r}{a}
$$
를 유리수로 놓는다. $r$은 앞 절의 증가량 상한 중 사용한 비율을 나타낸다. 실제 단계 사이의 간격보다 넓은 경우도 포함하는 모형이다.

$a=5$, $d=0$, $r=1/10$이면 $\rho=42/25$이고 확보한 색 하나당 로그 하한은 $1$이다. 이전 값을 유지하려면 $42/25\le1$이어야 하므로 실패한다. 실제 비율로 나눈 $25/42$는 정확히 주어진 총량을 사용한다. 최대 증가 비율로 양의 부분만 낮추는 방식은
$$
\frac1{1+34/5}=\frac5{39}
$$
를 준다. 두 값은 모두 이 입력에서 요구한 로그 목표 $0$을 넘는다.

한편 $L-38$이라는 일정 손실을 사용하면 이 입력에서는 $-33$이다. 확보한 총량을 넘지 않는다는 조건은 지키지만 목표 $0$에는 미달한다. $810$개 입력에서 실제 비율로 나누는 방식, 양의 부분만 최대 비율로 낮추는 방식, 일정 손실 방식은 총량 조건을 모두 지켰다. 목표 도달까지 함께 요구했을 때의 통과 횟수는 각각 $452,410,225$였다. 이전 값을 그대로 유지한 방식은 $102$개를 통과했다. 모든 입력에서 두 조건을 동시에 만족한 후보는 없었다.

그런데 극한 증명에서는 작은 $H$에서 높은 밑을 확보할 필요가 없다. $H$만 충분히 키우면 원하는 밑에 도달할 수 있는 간단한 식이면 충분하다. 일정 손실 방식의 유용성은 여기에 있다.

실제로 $k-k_0\ge0$, $L\le a$이고 앞 절의 증가량 추정이 있으므로
$$
(k-k_0)L\le(k-k_0)a\le34k_0.
$$
이 부등식을 사용하면
$$
\begin{aligned}
k(L-38)
&=k_0L+(k-k_0)L-38k\\
&\le k_0L+34k_0-38k\\
&\le k_0(L-4).
\end{aligned}
$$
이 계산은 $L-4$의 부호에 의존하지 않는다. 지수함수를 적용하면
$$
\left(\frac H{e^{38}}\right)^k
\le\left(\frac H{e^4}\right)^{k_0}
\le R(k_0)\le R(k).
$$

지금까지 증명한 내용을 하나의 명제로 모으면 다음과 같다. 모든 자연수 $k\ge342$에 대해 어떤 자연수 $H\ge3$이 존재하여
$$
K(H)\le k<K(H+1),\qquad
\boxed{\left(\frac H{e^{38}}\right)^k\le R(k)}
$$
가 성립한다. 상수 $38$은 재귀 자체의 로그 손실 $4$와 인접 단계의 증가 비용 $34$를 합한 값이다. 이 상수의 최적성은 필요하지도 않고 유한 비교에서 확인된 바도 없다.

**계산으로 비교하기 · 특정 단계의 색 수에서 얻은 지수 하한을 다음 단계 직전까지 옮길 때 색 수의 증가분을 어떻게 반영해야 하는가?**

- 이전 단계의 밑을 그대로 유지 · 102 / 810 · 옮긴 지수 하한이 이전 단계에서 확보한 로그 총량을 넘지 않아야 한다 위반 · a=5, d=0, r=1/10일 때 42/25 \> 1
- 실제 색 수의 비율로 로그 하한을 환산 · 452 / 810 · 환산한 제곱근 하한이 지정한 밑에 도달해야 한다 위반 · a=2, d=0, r=0, target=0일 때 -2 \< 0
- 최대 증가 비율로 양의 로그 하한만 할인 · 410 / 810 · 환산한 제곱근 하한이 지정한 밑에 도달해야 한다 위반 · a=2, d=0, target=0일 때 -2 \< 0
- 인접 단계의 증가 비용을 일정한 로그 손실로 흡수 · 225 / 810 · 환산한 제곱근 하한이 지정한 밑에 도달해야 한다 위반 · a=2, d=0, target=0일 때 -36 \< 0

사전 제안의 Code는 한 부호를 이어 붙이고 남는 색을 비워 전체 극한으로 넘어간다. 실제 증명은 단계별 색 수 K의 단조성과 인접 단계의 비율을 사용한다. H가 3 이상이고 a가 자연로그 H의 올림값과 2 중 큰 값일 때 a 곱하기 K(H+1)은 a+34 곱하기 K(H) 이하이다. 여기서는 L=a-d를 자연로그 H의 유리수 대용값으로 두고, k를 K(H)로 나눈 비율을 1+34r/a로 둔다. r은 인접 단계 상한에서 허용한 증가분의 사용 비율이다. 이 모형은 실제 단계 사이의 간격보다 넓을 수 있는 범위에서 로그 부등식을 검사한다. rate는 k제곱근 하한의 로그 후보이고 target은 요구하는 양의 밑의 로그이다. 증명에서는 임의의 실수 하한 B에 대해 3과 B 곱하기 지수함수 38의 값의 자연수 올림 중 큰 수를 최소 단계로 정하고, 그 단계의 색 수 이상인 모든 k를 다룬다. 유한 격자는 이 전칭 극한이나 단계 선택의 존재를 대신하지 않는다. 모든 조건을 매번 만족한 후보가 없습니다. 표본에서 모든 조건을 만족한 횟수와 첫 실패 예를 표시했다. 유한 검사는 일반 명제를 증명하지 않는다.

[`ErdosProblems.MulticolourTriangleRamsey.log_le_paletteLogWidth`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2250-L2256) · [`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L375-L383) · [`ErdosProblems.MulticolourTriangleRamsey.exists_paletteStage_bracket`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2397-L2422) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_adjacent_scaled_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2483-L2529) · [`ErdosProblems.MulticolourTriangleRamsey.palette_exponential_adjacent_transfer_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2531-L2554) · [`ErdosProblems.MulticolourTriangleRamsey.allColourPaletteRamsey_exponential_bound_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2556-L2592)

## 15. 모든 충분히 큰 색 수에 대한 결론

마지막으로 극한의 양화사를 확인하자. 증명해야 하는 것은 임의의 실수 $B$를 먼저 주었을 때 어떤 자연수 $k_*$를 정할 수 있고, 이후의 **모든** 자연수 $k\ge k_*$에서 $R(k)^{1/k}$가 $B$ 이상이 된다는 사실이다.

실수 $B$를 고정하고
$$
M=\max\bigl(3,\lceil Be^{38}\rceil_+\bigr),
\qquad k_*=K(M)
$$
으로 정한다. 여기서 $\lceil x\rceil_+$는 $x$ 이상인 최소 자연수이다. $B$가 음수여도 이 선택은 유효하다.

임의의 $k\ge k_*$를 택하자. $K$의 단조성에 의해
$$
k\ge K(M)\ge K(3)=342.
$$
따라서 앞 절의 명제를 적용하여
$$
H\ge3,\qquad K(H)\le k<K(H+1),\qquad
\left(\frac H{e^{38}}\right)^k\le R(k)
$$
를 만족하는 $H$를 얻는다.

이 $H$는 $k$에 따라 달라진다. 그러나 반드시 $H\ge M$이다. 만약 $H<M$이면 자연수이므로 $H+1\le M$이고, 다시 단조성을 적용하면
$$
k<K(H+1)\le K(M)\le k
$$
가 되어 모순이다.

그러므로
$$
B\le\frac{M}{e^{38}}\le\frac H{e^{38}}.
$$
또한 $k\ge342>0$이므로 양변의 실수 $k$제곱근을 취할 수 있다. 양의 밑에 대한 거듭제곱의 단조성에 따라
$$
B\le\frac H{e^{38}}\le R(k)^{1/k}.
$$
이는 선택한 $k_*$ 이상의 모든 $k$에 대해 성립한다. 엄격한 부등식 $R(k)^{1/k}>B$를 원하면 처음부터 $B+1$에 같은 논증을 적용하면 된다. 따라서
$$
\boxed{\displaystyle\lim_{k\to\infty}R(k)^{1/k}=+\infty}.
$$

증명의 중심에는 색을 재사용하는 데 필요한 두 가지 정보가 있었다. 어떤 블록에서 그 색이 빠져 있는지 알면 세 블록에 걸친 삼각형을 막을 수 있었다. 같은 외부 점과 연결된 내부 이웃의 표지를 일치시키면 두 블록에 걸친 삼각형도 막을 수 있었다. 포화 행렬은 두 번째 조건을 모든 교차 변에 동시에 구현할 수 있게 했고, 분리족의 계수는 이 제약을 지불한 뒤에도 팩토리얼 규모의 이득이 남음을 보여 주었다.

이 글에서는 유한 집합의 번호를 바꾸는 전단사와 그에 따른 그래프의 제한, 행과 행렬의 곱집합을 세는 세부 절차를 수학적 대응 관계로 요약했다. 팩토리얼에 사용한 스털링 하한 자체와 $\log3$의 수치 경계에 대한 해석학적 증명도 전개하지 않았다. 목표 극한으로 이어지는 구성과 추정은 위의 논증으로 완결된다. 별도로 얻을 수 있는 $R(k)$의 정량적 로그 상하한이나 사전 제안에서 남았던 미피복 그래프의 차수 추정은 이 결론에 필요하지 않다.

[`ErdosProblems.MulticolourTriangleRamsey.triangleRamseyNumber`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L321-L322) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2244-L2245) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_mono`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2360-L2380) · [`ErdosProblems.MulticolourTriangleRamsey.paletteColourCount_three`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2697-L2709) · [`ErdosProblems.MulticolourTriangleRamsey.allColourPaletteRamsey_exponential_bound_sharp`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2556-L2592) · [`ErdosProblems.MulticolourTriangleRamsey.divergentRamseyRoot`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L2999-L3033) · [`ErdosProblems.MulticolourTriangleRamsey.erdos_183`](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040)

---

교육을 위해 재구성한 발견 경로다. Lean 선언 링크는 근거 위치를 표시한다. 해설의 수학적 의미는 별도로 검토해야 한다.

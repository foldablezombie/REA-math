# REA-video에서 REA-math로 가져올 설계

[JuneYaooo/rea-video의 README](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/README.md#L215-L222)와 같은 커밋의 Python 구현을 [REA-math 7.0](../rea-math/references/discovery.md), [무주석 ISP 실험](../benchmarks/v7/README.md)과 대조했다. 비교 대상은 증거를 수집하고 판정하고 다시 검증하는 절차다. 영상 분류 정확도와 수학적 이해도를 수치로 환산하지 않았다.

**첫 권고는 독자가 한 발상을 적용하는 순간을 검증 단위로 삼는 것이다.** 현재도 해설 절과 Lean 선언을 연결할 수 있다. 다음으로 확인할 것은 그 절에서 독자가 딱 한 가지 가정을 놓쳤을 때 어떤 결론까지 틀리게 되는가이다.

## 한 문장으로 시험한 결과

7.0의 [극한 절](v7/isp/paper.html#s-limit)에서는 작은 공간을 큰 공간 안에 넣은 뒤 작용소를 비교한다. [초고 검토 q11](v7/isp/referee.json)에서 원문 대조는 불확실했고 독자 답은 정답이었다. 두 판정은 양립한다. 독자가 푼 문제는 매장 위에서 다항식 작용의 차이를 제한하는 것이었고, 글에 빠진 근거는 새 공간 **전체**의 노름을 제한하는 것이었다. [출판본에 추가한 설명](v7/isp/annotations.json)은 이 공백을 메웠다.

메모리에 읽은 초고 사본에서 이 절의 `use`만 “두 작용소의 작용이 매장 위에서 같으면 두 작용소의 노름도 무조건 서로 같다”로 바꿨다. [`seven.compose`](../rea-math/scripts/seven.js#L19-L29)는 이 사본을 받아들였다. [단순 관계식 대조](../rea-math/scripts/six.js#L103-L113)는 `claim`에만 적용되며 해당 절에서는 수축성만 대조했다. **이는 발행 전 구조 검사에서의 결과다.** 변조한 사본으로 모델 심사를 하거나 보존된 해시를 바꿔 감사를 실행하지 않았다. 저장된 원본은 `audit7`로 재검산했고 13개 경로가 연결되며 검토 2건이 남았다.

### 독자에게 제시할 짧은 실험

작은 공간은 $\mathbb C$, 큰 공간은 $\mathbb C^2$이고 $Jx=(x,0)$, $B=0$, $\tau=1/8$로 둔다. 둘째 기저벡터를 첫째 방향으로 보내는 멱영 작용소를 택한다.

$$
S_t=\begin{pmatrix}0&t\\0&0\end{pmatrix},\qquad S_t^2=0,\qquad S_tJ=JB=0.
$$

**첫 질문**　매장 위에서 오차가 0이다. $p(X)=X$일 때 $\|p(S_t)\|\leq\|p(B)\|+\tau$일까?

| $t$ | 매장 위 오차 | 전체 노름 | 상계 $1/8$ 만족 |
|---|---:|---:|---|
| $1/8$ | 0 | $1/8$ | 예 |
| $1/2$ | 0 | $1/2$ | 아니요 |

$S_t(x,y)=(ty,0)$이므로 노름의 상계는 $|t|$이고 $(0,1)$에서 등호가 된다. 두 경우 모두 하나의 멱영 블록이고 $\|S_t\|+\tau\leq1$도 만족한다. 두 사례의 기저벡터 작용과 부등식은 유리수로 검산했다. 이 반례가 겨냥하는 것은 두 조건 사이의 잘못된 추론이다. 원증명은 그 두 조건을 독립적으로 확보한다.

**다음 질문**　$J$가 보지 못하는 방향에서도 $S$와 무엇을 비교하면 될까?

작은 작용소 $B$를 대각으로 복제한 $D$를 기준으로 $\|S-D\|\leq\tau$를 확보한다. $S,D$가 수축이고 $p=\sum_j p_j X^j$, $\ell(p)=\sum_j j|p_j|$라 두면 거듭제곱의 차이를 전개해 다음을 얻는다.

$$
\|p(S)\|\leq\|p(D)\|+\ell(p)\tau
=\|p(B)\|+\ell(p)\tau.
$$

| 단계 | 실제 원문 |
|---|---|
| `Link`가 `inter`와 `aeval_le`를 별도 조건으로 요구 | [Construction.lean 77–85행](v7/isp/src/Minimal/Construction.lean#L77-L85) |
| 대각 복제와 비교해 후자를 확보 | [Construction.lean 136–143행](v7/isp/src/Minimal/Construction.lean#L136-L143)과 [Blocks.lean 252–254행](v7/isp/src/Minimal/Blocks.lean#L252-L254) |
| 두 조건을 단계열에 각각 전달 | [Construction.lean 207–208행](v7/isp/src/Minimal/Construction.lean#L207-L208) |
| 다항식 노름 상계를 후속 단계로 누적 | [Limit.lean 327–336행](v7/isp/src/Minimal/Limit.lean#L327-L336) |

이 다섯 구간은 총 32행, 1,622바이트다. 이번 실험에서 [첫 원문 검토](v7/isp/referee-run.json)와 [편집 후 재검토](v7/isp/edition-referee-run.json) 각각에 제공된 13개 Lean 파일은 180,283바이트였다. 이 수치는 파일 크기다. 실제 모델이 읽은 토큰이나 비용 절감률을 뜻하지 않는다. 다섯 구간은 사람이 선별한 출발점이며 수축성 등 추가 근거가 필요하면 의존 경로를 더 열어야 한다.

## 가져올 기능과 적용 순서

### 1. 증명 전환점 전후의 증거를 요구한다

REA-video는 마술의 변화 직전 장면, 관측 내용, 해석과 근거를 따로 저장한다. 직전 장면을 확인하지 않았거나 설명한 편집점과 측정값이 어긋나면 의심 사유를 붙인다. [moments.py의 점검](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/moments.py#L309-L328)과 [결과 반영](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/moments.py#L665-L692)

7.0의 각 절 안에 다음 다섯 항목을 연결한다. **직전까지 확보한 사실 → 아직 보장할 수 없는 결론 → 실패하는 작은 예 → 새로 추가한 조건 → 처음 사용하는 곳**. 핵심 주장이 바뀌었는데도 연결된 근거가 같다면 재검토 대상으로 올린다. 특히 한 벡터에서 모든 벡터로, 각 단계에서 균일한 하한으로, 부분공간에서 전체 공간으로 범위가 바뀌는 곳을 우선한다.

### 2. 비교 실험이 가설을 실제로 구별하는지 먼저 확인한다

REA-video는 불명확한 구간이나 여러 변화가 한꺼번에 감지된 구간을 좁혀 다시 살핀다. 코드로 만든 장면의 경우 직접 다시 그린 결과를 같은 척도로 비교하고 점수가 낮은 장면을 돌려준다. [survey.py](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/survey.py#L717-L748) · [code_remake.py](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/code_remake.py#L87-L155)

위 실험에서 매장 위 오차만 보면 두 후보가 완전히 같다. 구별하려면 관측 대상을 바꿔야 한다. 이를 일반화해 두 후보의 공통 가정을 유지한 채 결론이 갈리는 작은 사례를 찾는다. 미리 정한 범위에서 찾지 못했으면 동등하다고 결론 내리지 않고 탐색 범위와 함께 보류한다.

[7.0의 사전 단계](../rea-math/scripts/seven-run.js#L65-L74)는 문제만 보고 후보를 기록하지만 실제 수치 실험 생성 시점에는 증명 파일을 받는다. 이어지는 [도구 목록](../rea-math/scripts/seven-lab.js#L26-L31)은 대각행렬과 멱영 이동 비교를 직접 제시한다. 따라서 **증명과 도구 설명을 공개하기 전에** 후보를 구별할 관측량과 작은 모형, 기각 조건까지 고정하는 실행을 추가한다. 이 제안은 영상의 재측정 절차에서 얻은 수학용 설계다. REA-video 자체가 수학적 모형을 발견한다는 의미는 없다.

### 3. 사람용 해설과 별도로 기계가 필요한 근거만 찾게 한다

REA-video는 사람이 읽는 보고서와 모델이 읽는 계층형 자료를 구분한다. 측정과 추론을 구별해 표시하고, 개요에서 필요한 파일을 찾게 한다. [문서 구조](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/docs/videomd.md#L3-L30) · [작성 코드](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/videomd.py#L483-L547)

7.0의 여섯 읽기 깊이와 `evidence.json`은 유지한다. 추가할 `PROOF.md`에는 목표, 원문 버전, 검증 범위, 남은 쟁점, 발상별 파일 위치를 둔다. 각 발상에는 **Lean 선언·사용 경로 / 계산으로 검산한 범위 / 해설자가 재구성한 동기 / 남은 반론**을 나누어 쓴다. `q11`처럼 사용처만으로 근거가 부족하면 선언을 만든 단계까지 추적한다. 예를 들어 `Link.aeval_le`는 Lean 상수 추적에 있지만 이번 소스 색인에서는 독립 선언으로 잡히지 않았다. 구조체 필드를 소속 구조체의 해당 행으로 연결할 필요가 있다.

### 4. 원문 심사와 학습 평가를 분리한다

REA-video는 불확실한 판정과 경합하는 대안을 우선 검토시키며, 검토자에게 기존 시각 모델의 답을 숨긴다. 두 모델이 같은 장면에서 유사한 오류를 낼 수 있음도 반영한다. [review.py](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/review.py#L126-L198) · [pipeline.py](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/pipeline.py#L996-L1010)

7.0의 독자는 이미 문제만 받는다. 그러나 [첫 원문 검토](../rea-math/scripts/seven-review.js#L29-L41)는 독자 답도 함께 본다. 다음에는 원문과 해설만으로 선행조건 누락을 먼저 판정하고 그 결과를 고정한 뒤, 별도로 독자 답을 평가한다. 수학적 진위에는 영상 분류의 확률 가중치나 [사용자 판정 우선 규칙](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/pipeline.py#L1132-L1143)을 그대로 옮기지 않는다. 가정에 맞는 반례가 한 개라도 있으면 해당 일반화는 기각한다.

### 5. 교정 이력과 평가 데이터의 노출 여부를 함께 기록한다

REA-video는 같은 파일을 다시 분석할 때 교정을 연결하고 다른 영상에서 같은 실수가 반복되면 검토 힌트를 준다. 평가에서도 규칙 조정에 사용한 사례를 구별한다. [memory.py](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/memory.py#L200-L251) · [평가 기록](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/eval/RESULTS.md#L5-L24)

REA-math에서는 선언과 의존 근거가 동일할 때만 과거 교정을 연결한다. 다른 증명에서는 ‘노름 범위 확대’, ‘승수 부호’, ‘힌트 선노출’ 같은 **오류 유형만** 점검에 쓴다. 새 문제의 독립 실험에서는 과거 정답과 해당 문제 전용 모형을 가린다. [현재의 변경 추적](../rea-math/scripts/six-graph.js#L92-L103)을 재사용할 수 있다.

| 7.0 ISP에서 실제로 대조한 문항 | 첫 시험 | 편집 후 |
|---|---:|---:|
| 지문이 같은 8개 | 8/8 | 8/8 |
| 조건이 추가된 5개 | 2/5 | 5/5 |
| 전체 | 10/13 | 13/13 |

[초기 문항](v7/isp/questions.json)과 [편집 문항](v7/isp/edition-questions.json)을 ID별로 대조하고 [초기 판정](v7/isp/referee.json)과 [수정 후 판정](v7/isp/edition-referee.json)의 `recovered=yes`를 집계했다. 바뀐 문항은 q01·q03·q04·q05·q08이다. 점수가 오른 세 문항은 모두 조건이 늘어난 그룹이다. 이 비교로 인과관계를 정할 수 없다. 특히 q01의 편집 조건은 [웹판](../rea-math/scripts/seven-render.js#L42-L52)에서는 힌트를 열 때 보이지만 재시험 모델에는 처음부터 제공됐다.

## 다음 실험의 합격 기준

- **발견**　보지 않은 정리에서 문제만으로 만든 모형과 안내를 받은 모형을 따로 평가한다. 후보 사이에서 예측이 갈리는 사례를 실제로 제시했는지 센다.
- **충실성**　조건을 삭제한 오류 문장과 올바른 문장을 쌍으로 넣는다. 오류 검출률과 올바른 문장의 오경보율을 함께 보고한다. 위 노름 사례와 q03의 부호 사례는 개발용으로 남긴다.
- **재도출**　첫 답, 힌트 후 답, 새로운 조건으로 바꾼 과제의 답을 분리한다. 첫 질문과 힌트의 노출 순서를 웹과 모델에서 동일하게 맞춘다. 사람의 학습 효과는 별도 독자 시험에서 측정한다.

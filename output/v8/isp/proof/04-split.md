# 04　두 끝에 서로 다른 작용을 놓는 법

[전체 색인](../PROOF.md) · [해설](../paper.html#s-split)

## Lean에서 확인할 내용

[IspMinimal.split](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Split.lean#L316) · Minimal/Lemma2Split.lean 316행부터

    ∃ G ∈ I1 S, ‖G - sepOp d Ap Am‖ ≤ 24 * L * τ

IspMinimal.split → IspMinimal.lemma2

IspMinimal.lemma2 → IspMinimal.Level.exists_next → IspMinimal.levelSeq._proof_1 → IspMinimal.linkSeq → IspMinimal.tower → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　이상적 부호는 $-1,0,1$이고 실제 $Y$는 $Z$에 가깝다.

**시도할 수 있는 추론**　부호의 제곱만으로 원하는 끝을 고른다.

**남은 장애**　$(-1)^2=1^2$이므로 두 끝을 구별하지 못한다.

**더 필요한 조건**　혼합항 $SY$를 더하거나 빼고 계수 상계로 근사한 뒤 정규화한다.

**처음 얻는 결과**　서로 다른 두 축약을 한 다항식 축약으로 오차 $24L\tau$ 안에서 구현한다.

## 유한 계산

### sign_split
- 제곱항으로 양 끝에 평균 배치　5/25 · 판정 불가 0
- 전체 복사에 부호별 차이 추가　5/25 · 판정 불가 0
- 제곱항과 혼합항으로 양 끝 분리　25/25 · 판정 불가 0
* 제곱항으로 양 끝에 평균 배치 통과 / 전체 복사에 부호별 차이 추가 실패 · {"a":"-1","b":"-1"} · 내부 슬롯에 작용이 남지 않는다 · 0 == 0 / -1 == 0
* 제곱항과 혼합항으로 양 끝 분리 통과 / 제곱항으로 양 끝에 평균 배치 실패 · {"a":"-1","b":"-1/2"} · 첫 칸에서 요구한 작용을 구현한다 · -1 == -1 / -3/4 == -1
* 제곱항과 혼합항으로 양 끝 분리 통과 / 전체 복사에 부호별 차이 추가 실패 · {"a":"-1","b":"-1"} · 내부 슬롯에 작용이 남지 않는다 · 0 == 0 / -1 == 0

## 원문과 재대조

가환성 없이 제곱항과 혼합항의 오차는 각각 6τ와 3τ 이하이며 강화된 조건에서는 3τ와 2τ 이하이다. 따라서 9τ/2와 5τ/2가 맞다. 부호 격자의 통과 수 5, 5, 25는 이상적 계수만 검사한다. 실제 분할에는 Sᑫ=εY, ε≠0, 계수 상계와 정규화가 추가로 필요하다. q09의 거듭제곱 비교는 분할과 독립적으로 증명된다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 partial

최초 상계와 부호 분리 및 노름 조정은 정확하다. 전이에서 두 항의 상계는 구했으나 요구한 차이의 상계 5τ/2를 직접 제시하지 않았다.

## 미해결

응용 partial

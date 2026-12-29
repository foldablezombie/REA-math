# 08　유한 단계의 작용을 한 공간에 모으기

[전체 색인](../PROOF.md) · [해설](../paper.html#s-limit)

## Lean에서 확인할 내용

[IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L392) · Minimal/Limit.lean 392행부터

    ∃ T : H →L[ℂ] H, 𝔗.IsLimit J T

IspMinimal.Tower.exists_limit → IspMinimal.exists_no_invariant_subspace

IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　매장된 이전 벡터에서는 후속 작용의 차이가 작다.

**시도할 수 있는 추론**　한 단계에서 얻은 비교식을 전체 공간의 노름 평가로 사용한다.

**남은 장애**　고정된 유한차원 상의 직교여공간에서 작용을 통제하지 못한다.

**더 필요한 조건**　모든 후속 단계의 다항식 노름 증가를 합산하고 조밀한 합집합에서 공통 상계를 얻는다.

**처음 얻는 결과**　전체 공간의 다항식 노름과 매장 전후의 작용 차이를 동시에 제한한다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

축약 A,B와 유계 선형 J에 대해 j제곱 차이는 AJ−JB를 포함하는 j개 항의 합이다. 가중 계수합은 각각 6과 8이므로 6δ와 1/2가 맞다. 전체 노름 상계에는 호환되는 선형 등거리 매장, 완비성, 후속 단계의 다항식 노름 증가량 합산과 조밀성이 추가로 쓰인다. 첫 좌표축에서 영인 둘째 좌표 투영은 한 단계 비교만으로 전체 노름을 정할 수 없음을 보인다.

[IspMinimal.Tower.exists_limit](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L391) · supported

    ∃ T : H →L[ℂ] H, 𝔗.IsLimit J T

ℂ²에서 둘째 좌표로의 직교투영은 첫째 축에서 영이지만 노름은 1이다. p=X일 때 한 단계 매장 위의 작용 비교만으로 전체 노름 상계는 따르지 않는다.

호환되는 등거리 매장과 오차의 기하급수적 감소로 조밀한 합집합에서 코시성을 얻고 축약성과 완비성으로 극한을 만든다. 후속 단계의 다항식 노름 증가량을 합산하면 끝항이 극한 비교 오차와 상쇄된다. 공통 상계를 조밀성으로 전체에 확장한다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 partial

망원합과 극한의 전체 노름 비교를 설명했다. 전이에서 1/2을 구했으나 이미 정의된 δ를 불명확하다고 하여 다른 상계도 제시했다.

## 미해결

응용 partial

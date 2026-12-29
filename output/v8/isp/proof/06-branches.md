# 06　여러 갈래의 작용을 하나로 합치기

[전체 색인](../PROOF.md) · [해설](../paper.html#s-branches)

## Lean에서 확인할 내용

[IspMinimal.Tower.splitting](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Tower.lean#L376) · Minimal/Tower.lean 376행부터

    ∃ A' ∈ I1 (𝔗.T (b + k)), ‖A' - 𝔗.Cop b k A‖ ≤ 𝔗.rho b k

IspMinimal.Tower.splitting → IspMinimal.Tower.limit_step

IspMinimal.Tower.limit_step → IspMinimal.Tower.no_invariant_subspace → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　두 하위 가족의 근사 오차가 각각 $M$ 이하이다.

**시도할 수 있는 추론**　두 근사의 오차를 삼각부등식으로 직접 더한다.

**남은 장애**　매 단계마다 공통 상계가 두 배로 늘어날 수 있다.

**더 필요한 조건**　두 끝의 제곱합 부등식과 코시 슈바르츠 부등식을 함께 사용한다.

**처음 얻는 결과**　이전 오차를 유지한 채 새 단계의 분할 오차만 더한다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

두 수반항의 평균은 diag(a,b)이고 노름은 max(|a|,|b|)이다. 평균을 생략하고 a=b=1이면 2I이다. 일반 단계에서는 두 성분의 제곱노름 합이 입력 제곱노름의 두 배 이하라는 조건과 코시 슈바르츠 부등식으로 공통 상계를 보존한다. 첫 부호별 귀납과 q05의 한 단계 분할만 사용하며 q08의 좋은 갈래 선택을 전제하지 않는다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 yes

대각 작용의 노름과 귀납에서 공통 오차 상계가 보존되는 이유를 밝혔다. 평균 인자를 제거하면 노름은 2이다.

## 미해결

이 검사에서 추가 지적 없음

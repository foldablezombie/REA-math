# 09　사라지는 투영 오차와 양의 하한의 충돌

[전체 색인](../PROOF.md) · [해설](../paper.html#s-orth)

## Lean에서 확인할 내용

[IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L455) · Minimal/Limit.lean 455행부터

    𝔗.μ (b + 1) / 4 ≤ 2 * (‖ξ - proj (J (b + 1 + k)) ξ‖ + ‖ζ - proj (J (b + 1 + k)) ζ‖)

IspMinimal.Tower.limit_step → IspMinimal.Tower.no_invariant_subspace

IspMinimal.Tower.no_invariant_subspace → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　모든 다항식에 대한 직교와 두 투영 오차의 수렴을 알고 있다.

**시도할 수 있는 추론**　깊이를 늘릴 때마다 그 단계의 전달 하한을 사용한다.

**남은 장애**　서로 다른 단계의 양수들에는 공통 양의 하한이 주어지지 않았다.

**더 필요한 조건**　공통 기준 $b$를 먼저 고정하고 $\mu_{b+1}$에 대하여 이후 오차를 모두 합산한다.

**처음 얻는 결과**　고정된 양수가 영으로 수렴하는 수열의 하한이 되는 모순을 얻는다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

실수부를 취하면 μ/2≤2(a+b)+μ/4이므로 a+b≥μ/8이다. 제시한 μₖ=2⁻ᵏ의 예는 네 오차 조건과 합이 영인 등식을 모두 만족한다. 실제로는 두 단위벡터의 투영 오차가 각각 1/8 이하인 b를 고정하고 N=b+1+k로 둔다. 분할 오차와 극한 비교 오차의 합이 ρ(b+1,k+1)≤μ(b+1)/4이므로 k에 무관한 하한이 남는다. 모든 다항식에 대한 직교는 모순을 위한 가정이다.

[IspMinimal.Tower.limit_step](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Limit.lean#L451) · supported

    𝔗.μ (b + 1) / 4 ≤

수치 연습에서 μₖ=2⁻ᵏ, cₖ=μₖ/2, 첫째와 셋째 오차를 각각 −μₖ/4, 나머지를 영으로 두면 aₖ=μₖ/8, bₖ=0이 가능하다. 단계별 양성만으로는 모순이 없다.

두 단위벡터의 투영 오차가 각각 1/8 이하인 b를 고정한다. 모든 다항식에 대한 직교를 가정하면 분할과 극한 비교의 손실 합이 μᵦ₊₁/4 이하이므로 투영 오차합은 μᵦ₊₁/8 이상이다. k가 증가하면 이 합이 영으로 수렴해 모순이다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 partial

고정된 μ의 하한과 기준 단계 고정 논증은 정확하다. 전이에서는 aₖ와 bₖ만 정하고 원래 등식과 오차 조건을 만족하는 cₖ와 eⱼ,ₖ를 구성하지 않았다.

## 미해결

응용 partial

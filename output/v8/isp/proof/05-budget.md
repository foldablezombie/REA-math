# 05　다음 단계의 오차를 얼마나 작게 잡을까

[전체 색인](../PROOF.md) · [해설](../paper.html#s-budget)

## Lean에서 확인할 내용

[IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L107) · Minimal/Construction.lean 107행부터

    24 * Lconst a.T * τ' ≤ (1 / 2) ^ (n + 3) * a.μmin

IspMinimal.Level.exists_next → IspMinimal.levelSeq._f → IspMinimal.levelSeq

IspMinimal.levelSeq → IspMinimal.tower → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　현재 블록과 양의 노름 여유 및 계수 상계가 주어져 있다.

**시도할 수 있는 추론**　섭동의 크기만 절반씩 줄인다.

**남은 장애**　분할 오차에는 단계마다 달라지는 $24L_n$이 곱해진다.

**더 필요한 조건**　과거 최소 하한을 $24L_n$으로 나눈 기하급수적 상계도 적용한다.

**처음 얻는 결과**　아무 기준 단계에서 출발해도 이후 오차의 합을 그 기준 하한으로 평가한다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

두 제한만 적용하면 최대 τ₂는 각각 1/3072와 1/6144이고 γ₂는 1/64와 1/128이다. 실제 구성에서는 τ₀=μ₀=1, L₀≥1이므로 τ₁≤1/192이다. 문제의 τ₁=1/8은 명시한 가상 수치다. 과거 최솟값으로 새 허용량을 먼저 정하고 새 μ를 나중에 얻으므로 순환이 없으며 이후 오차합은 기준 하한의 1/4 이하이다.

[IspMinimal.Level.exists_next](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Construction.lean#L99) · supported

    24 * Lconst a.T * τ' ≤ (1 / 2) ^ (n + 3) * a.μmin

가상 수치에서 τ₂=1/16이면 γ₂=3으로 상한 1/64를 넘는다. 두 제한을 함께 쓰면 최대 τ₂는 1/3072이다. lemma2의 명시적 결론은 d≥2이며 d≥2qₙ은 확인되지 않는다.

Lₙ≥1과 과거 최솟값 mₙ&gt;0으로 두 양의 상계 중 작은 값을 먼저 택하고 새 μ를 얻는다. qₙ≥1이면 d≥2만으로 차원이 증가한다. mᵦ₊ⱼ≤μᵦ이므로 이후 오차합은 μᵦ/4 이하이다.

## 복원과 응용

첫 풀이 yes · 재구성 partial · 응용 partial

최초 수치와 허용량 선택은 정확하다. 과거 각 단계의 누적 오차 상계가 빠졌고 전이에서는 주어진 수치를 대입해 1/6144와 1/128을 구하지 않았다.

## 미해결

발상 복원 partial

응용 partial

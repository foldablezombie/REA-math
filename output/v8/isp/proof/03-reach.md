# 03　벡터마다 다른 전달을 공통 하한으로 바꾸기

[전체 색인](../PROOF.md) · [해설](../paper.html#s-reach)

## Lean에서 확인할 내용

[IspMinimal.reach_of_qual](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Reach.lean#L91) · Minimal/Lemma2Reach.lean 91행부터

    ∃ S ∈ I1 T, μ ≤ (⟪η, S ξ⟫_ℂ).re

IspMinimal.reach_of_qual → IspMinimal.lemma2

IspMinimal.lemma2 → IspMinimal.Level.exists_next → IspMinimal.levelSeq._proof_1 → IspMinimal.linkSeq → IspMinimal.tower → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　각 허용쌍마다 비영 내적을 주는 작용이 존재한다.

**시도할 수 있는 추론**　각 내적의 절댓값이 양수이므로 곧바로 공통 하한을 잡는다.

**남은 장애**　점별 양수는 양의 하한을 보장하지 않으며 복소 내적은 서로 상쇄될 수 있다.

**더 필요한 조건**　위상을 맞추고 노름을 제한한 뒤 증가하는 열린 덮개에 콤팩트성을 적용한다.

**처음 얻는 결과**　작용의 선택을 쌍마다 달리하면서 같은 양의 실수부 하한을 얻는다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

길이 5에서는 p=1−X로 X³−X⁵=X³을 얻는다. 길이 4에서는 X²p(X)X가 항상 X³의 배수여서 X²에 도달하지 못한다. 이는 k=2에서 길이 조건을 약화할 수 없음을 보이는 사례다. 일반 전달에는 v∉ran Sᵏ, z∈ker Sᵏ, Q≥2k+1이 필요하다. 공통 하한은 별도로 유한차원에서 두 노름이 2 이하이고 지정한 끝 성분의 사상값이 1/2 이상인 쌍에 위상 조정과 콤팩트성을 적용해 얻는다.

## 복원과 응용

첫 풀이 yes · 재구성 partial · 응용 yes

두 몫공간의 계산과 콤팩트성 논증은 정확하다. 재구성에서는 d≥2q와 양 끝 성분으로 비영 내적을 얻는 과정이 빠졌다.

## 미해결

발상 복원 partial

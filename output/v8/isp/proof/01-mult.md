# 01　작은 계수로 양 끝의 효과를 어떻게 맞출까

[전체 색인](../PROOF.md) · [해설](../paper.html#s-mult)

## Lean에서 확인할 내용

[IspMinimal.exists_multipliers](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma1.lean#L300) · Minimal/Lemma1.lean 300행부터

    (X : ℂ[X]) ^ q ∣ (∏ t, (1 - C (u t) * X)) - 1

IspMinimal.exists_multipliers → IspMinimal.lemma2

IspMinimal.lemma2 → IspMinimal.Level.exists_next → IspMinimal.levelSeq._proof_1 → IspMinimal.linkSeq → IspMinimal.tower → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　양 끝의 곱은 $1-X^2$로 정해져 있다.

**시도할 수 있는 추론**　역수의 절단다항식을 곧바로 인수분해한다.

**남은 장애**　낮은 차수의 소거만으로는 역근의 크기가 제한되지 않는다.

**더 필요한 조건**　분수 지수의 급수를 절단하고 충분히 큰 $\nu$제곱을 취한다.

**처음 얻는 결과**　합동식과 모든 내부 계수의 크기 조건을 동시에 만족시킨다.

## 유한 계산

이 전환에 직접 연결된 격자 검사가 없다.

## 원문과 재대조

q=3에서는 g^ν의 이차항 계수가 1이고 역근의 절댓값은 1/√ν이다. ν=4와 9에서 내부 인수는 각각 8개와 18개이며 d=9와 19이다. 후자의 최소성은 지정한 g에서 성립한다. 일반 증명의 엄격한 ν 상계는 충분조건이므로 경계값을 직접 쓰는 풀이도 타당하다. 합동식과 계수 제한은 서로 다른 조건이다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 yes

내부 인수 여덟 개가 조건을 만족한다. 역근 크기와 저차항 소거의 역할을 구분하고 최소 ν=9도 증명했다.

## 미해결

이 검사에서 추가 지적 없음

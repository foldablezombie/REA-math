# 02　복사본을 하나의 긴 사슬로 잇기

[전체 색인](../PROOF.md) · [해설](../paper.html#s-chain)

## Lean에서 확인할 내용

[IspMinimal.exists_S](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L430) · Minimal/Lemma2Setup.lean 430행부터

    (lift d T + ε • R) ^ q = ε • yOp T u η

IspMinimal.exists_S → IspMinimal.lemma2

IspMinimal.lemma2 → IspMinimal.Level.exists_next → IspMinimal.levelSeq._proof_1 → IspMinimal.linkSeq → IspMinimal.tower → IspMinimal.exists_no_invariant_subspace → Solution.not_ISP

## 재구성한 동기

**이미 확보한 사실**　$B^q=0$이고 $Y$는 $B$와 가환한다.

**시도할 수 있는 추론**　복사본 전체를 작은 순환 이동으로 연결한다.

**남은 장애**　끝에서 처음으로 돌아가면 거듭제곱이 영이 되지 않을 수 있다.

**더 필요한 조건**　$Y^D=0$을 증명하고 공동 기저에서 사슬의 끝에만 $R$을 적용한다.

**처음 얻는 결과**　$R$을 바꾸지 않고 섭동 크기를 줄이면서 $S^q=\varepsilon Y$를 유지한다.

## 유한 계산

### chain3
- 독립 복사　0/27 · 판정 불가 0
- 순환 되먹임　0/27 · 판정 불가 0
- 끝에서 멈추는 이동　27/27 · 판정 불가 0
* 독립 복사 / 순환 되먹임 · 전체 통과로 구별 안 됨
* 끝에서 멈추는 이동 통과 / 독립 복사 실패 · {"t":"1/8","a":"-1","b":"-1"} · 첫 표준기저벡터의 궤도가 세 차원을 생성한다 · 1/512 != 0 / 0 != 0
* 끝에서 멈추는 이동 통과 / 순환 되먹임 실패 · {"t":"1/8","a":"-1","b":"-1"} · 세제곱 연산자가 영이다 · 0 == 0 / 1/512 == 0
* 개별 조건 · 첫 표준기저벡터의 궤도가 세 차원을 생성한다 · {"t":"1/8","a":"-1","b":"-1"} · 0 != 0 / 1/512 != 0
* 개별 조건 · 세제곱 연산자가 영이다 · {"t":"1/8","a":"-1","b":"-1"} · 0 == 0 / 1/512 == 0
* 개별 조건 · 표본 벡터 사이의 이차 전달이 사라지지 않는다 · {"t":"1/8","a":"-1","b":"-1"} · 0 != 0 / 1/32 != 0

## 원문과 재대조

네 기저벡터에서 S²=εY이고 ε≠0이면 제시한 궤도의 처음 네 벡터가 기저이다. 되먹임을 더하면 S⁴=ε²I이다. 이 모형은 공동 기저에서의 연결만 검사한다. 일반적으로는 q02의 합동식과 Bᑫ=0으로 Yᴰ=0을 얻고 η≠0으로 공동 생성성을 확보한다. 그 뒤 하나의 R을 고정하여 모든 ε≠0에 적용하므로 순환이 없다.

[IspMinimal.exists_S](https://github.com/anthropics/formal-math/blob/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces/Minimal/Lemma2Setup.lean#L427) · supported

    ∃ R : Pw d K →L[ℂ] Pw d K, ∀ ε : ℂ, ε ≠ 0 →

q=D=2인 연습에서 마지막 벡터를 처음으로 되돌리면 S⁴=ε²I이다. ε≠0이면 멱영성이 깨진다.

곱 합동식과 Bᑫ=0으로 Yᴰ=0을 얻고 η≠0으로 공동 기저를 만든다. 사슬 끝만 다음 사슬에 잇는 R을 고정하면 모든 ε≠0에서 Sᑫ=εY이고 처음 qD개 궤도 벡터가 기저이다.

## 복원과 응용

첫 풀이 yes · 재구성 yes · 응용 yes

궤도와 일반 블록의 기저 구성을 정확히 설명했다. 전이의 네 차원은 명시되어 있으며 S⁴=ε²I가 맞다.

## 미해결

이 검사에서 추가 지적 없음

# Example.chain

원문 의존 경로와 국소 계산을 대조했습니다. Lean 커널 검증은 수행하지 않았습니다. 모델 검토에는 오류가 남을 수 있습니다.

## 복원한 동기

Nat.le_trans hab hbc를 사용하여 hac : a ≤ c를 구성하라.

Bridge.lean · 3–4

Example.chain → Example.bridge

근거 있음 · Example.bridge와 Example.chain가 끝점에 관한 논증을 뒷받침한다. bridge_span 기록에 따르면 변경하지 않은 각 비교식은 27개 점 중 9개 점에서 검사를 통과하고 18개 점에서 실패했다. 합성한 비교식은 27개 점 모두에서 통과하고 0개 점에서 실패했다. 어느 후보에도 정의되지 않은 점은 없었다. 별도의 gap_sum 실험에서는 다른 후보들을 검사한다. 두 유한 실험 중 어느 것도 보편적 주장이나 극한에 관한 주장을 입증하지 못한다.

## 어느 끝점들을 유지해야 하는가?

bridge의 발췌문에는 Nat.le_trans hab hbc가 제시되어 있다.

Bridge.lean · 3–4

Example.chain → Example.bridge

근거 있음 · Example.bridge는 Nat.le_trans hab hbc를 명시적으로 적용하여 두 가설을 모두 만족하는 임의의 자연수에 대해 a ≤ b와 b ≤ c을 합성해 a ≤ c을 얻는다. hab를 그대로 유지하여 의도한 합성을 하려면 b = c이어야 하고, hbc를 그대로 유지하여 의도한 결론을 얻으려면 a = b이어야 한다. 두 등식 중 어느 것도 보장되지 않는다. 수치 예는 보편적인 논증을 올바르게 보여 준다.

## 공통 끝점에서 부등식의 연쇄 완성하기

hac를 bridge a b c hab hbc에 바인딩하고 Nat.le_trans hac hcd를 적용한다.

Example.lean · 5–7

Example.chain

근거 있음 · Example.chain은 hac를 bridge a b c hab hbc에 바인딩하며, 이 식의 선언된 결과 타입은 a ≤ c이다. 이어서 Nat.le_trans hac hcd는 a ≤ c과 c ≤ d를 결합하여 정확히 a ≤ d를 도출한다. 반례 a = b = c = 1, d = 0은 처음 두 가설만으로는 충분하지 않음을 올바르게 보여 준다. 관련 발췌문 두 개 모두 잘린 부분이 없다.

## 검토할 항목

일부 후보는 성공과 실패의 양상이 동일하다.

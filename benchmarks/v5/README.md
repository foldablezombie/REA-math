# REA-lean4 5.0 검증 자료

[프로젝트 README](../../README.md) · [대화형 비교 보고서](../../output/v5/index.html) · [검산 결과](../../output/v5/verification.json)

[판정 기준](rubric.md)에 따라 불변부분공간 문제의 자유 선택, 목표 제시, 양방향 탐색 실험을 비교했습니다. [재현 절차](protocol.md)와 [전략별 한계 계산](obstructions.md)을 함께 참조하세요.

저장소 루트에서 다음 명령으로 고정한 자료와 계산을 검사합니다.

```sh
node benchmarks/v5/verify.js
```

`freeze.js`는 저장한 파일의 해시를 확인합니다. `verify.js`는 입력, 계산, 인용, Lean 검증 기록을 다시 대조합니다. `review.json`에는 검토자가 작성한 비교 평가가 들어 있습니다.

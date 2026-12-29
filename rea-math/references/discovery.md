# REA-math 7.0 사용법

같은 증명을 두 번 읽는다. 첫 번째는 문제와 정의에서 검사 기준과 후보를 찾는 읽기다. 두 번째는 완성된 증명에서 그 기준을 수정하고 실제 선택의 쓰임을 확인하는 읽기다. 추정한 발상을 저자의 발견 이력으로 제시하지 않는다.

## 실행

Node 22 이상, Python 3.9 이상이 필요하다. 자동 집필은 로그인된 Codex CLI, Claude Code, Gemini CLI 중 하나 또는 사용자가 지정한 실행기를 이용한다. 별도 실행기는 표준입력에서 `{stage,prompt,files}`를 받아 표준출력으로 해당 단계의 JSON만 쓴다. `--writer`는 전 단계에 적용된다. `--reviewer`로 두 검토 단계의 실행기를 별도로 고를 수 있다. 외부 실행기에는 입력할 권한이 있는 자료만 전달한다.

```sh
cli=rea-math/scripts/cli.js
node "$cli" decompile7 ./project Solution.lean Solution.main ./book
node "$cli" audit7 ./book
node "$cli" diff7 ./book ./second-book
```

신뢰하는 Lean 프로젝트에서 커널 추적까지 원할 때는 아래 순서를 쓴다. 사본이 준비되면 먼저 `problem.txt`에서 증명 단서가 섞였는지 확인한다. `verify-lean`은 프로젝트 코드를 실행한다. 사용하지 않으면 근거 경로는 이름 기반으로 표시된다.

```sh
node "$cli" prepare7 ./project Solution.lean Solution.main ./book
node "$cli" resume7 ./book --until scout
node "$cli" verify-lean ./project ./book
node "$cli" resume7 ./book --until questions
node "$cli" resume7 ./book
node "$cli" audit7 ./book
```

- `decompile`은 `decompile7`과 같다. 이전 입력은 `decompile6`이나 `resume6`으로 처리한다. `--base`에 변경되지 않는 소스 URL을 지정할 수 있다.
- 중지 지점은 `scout`, `hypotheses`, `design`, `exposition`, `questions`, `reader`, `referee`다. 직접 쓰려면 폴더 안의 각 `*-prompt.txt` 규격으로 같은 이름의 JSON을 준비한다. 모델 호출 영수증이 없는 응답은 `supplied`로 표시된다. 사람이 한 사전 예측은 독립된 모델 호출로 보고하지 않는다.
- `publish7`은 이미 쓴 여섯 응답으로 결과만 발행한다. `audit7`은 새로 집필하지 않고 재계산 및 재렌더링한 결과와 비교한다. 기존 결과를 고치려면 새 폴더에서 다시 시작한다. `diff7`은 첫 전략이나 과제가 바뀐 경우 다시 읽어야 할 단위를 표시한다.
- `node rea-math/scripts/print.js ./book ./book/paper.pdf`는 Playwright와 Chromium이 있을 때 인쇄한다. PDF에는 응용 문제까지 싣고 답은 웹 연습판 또는 Markdown에 둔다.

## 증명에서 질문으로

1. `scout`에는 `problem.txt`만 보낸다. 목표 명제와 읽을 수 있는 지역 정의만 추출한다. 예측과 보류를 `prior-lock.json`에 기록한다. 증명 파일을 읽는 단계가 사전 해답을 바꿀 수 없다. 이 기록은 실행 순서와 입력의 대조용이다. 모델의 사전 지식이나 위조 가능성까지 배제하는 공증 수단은 아니다.
2. `hypotheses`에서는 주석 없는 원문과 사전 제안으로 공통 기준을 정하고 대안을 시험한다. 산술은 자바스크립트의 정수 분수와 Python Fraction으로 재실행한다. 검산할 모형이 없으면 `{"skip":"이유"}`를 기록한다. 표본 성공은 정리의 증명이 아니다.
3. `design`에서 사전 제안을 대조하고 실제 선택, 공통 기준, 대안별 장애, 한계, 다음 조건과 근거 선언을 복원한다. `basis`는 불변부분공간 문제를 위해 사람이 설계한 선택형 모형이다. 대각과 멱영 이동을 비교하도록 안내하므로 해당 대조의 자율 발견을 평가할 수 없다. 좌표집합 열거와 전체 불변부분공간 분류를 구분한다. 다른 문제에는 `grid` 또는 `none`을 쓴다.
4. `exposition`은 동기에서 Lean 원문까지 여섯 층을 유지한다. 각 절에 독립적인 문제, 장애를 드러내는 힌트, 계산을 유도하는 힌트, 풀이, 조건을 바꾼 응용 문제와 그 풀이를 넣는다. 힌트가 그대로 정답을 알려 주거나 문제가 나중의 정의를 전제하는지 사람이 확인한다.
5. `reader`에는 중립적인 번호와 문항만 보낸다. `referee`는 원문, 본문, 해설과 독자 답을 함께 대조한다. `source`는 원문과 설명의 부합 여부, `recovered`는 본문을 보기 전 문항에서의 추론, `gap`은 글 자체에서 남은 문제다. 읽은 뒤 답한 6.0의 복원율과 합산하지 않는다. 같은 계열 모델을 여러 번 실행한 결과로 사람의 학습 효과를 추정하지 않는다.
6. `workshop.html`에서 연습하고 `paper.html`에서 해당 절과 원문을 확인한다. 입력한 글은 브라우저 로컬 저장소에만 저장한다. 차단된 경우 창을 닫기 전에 내보낸다. 힌트 사용과 응용 결과는 자가 평가다. 검토가 필요한 부분은 `open.json`과 `evidence.json`에서 추적한다. 새 비교 실험은 원고를 고정한 뒤 수행한다.

원문, 검산 예, 교육용 가설, 검토 의견을 분리해 전달한다. `source-lexical` 경로와 Lean 상수 추적을 구분한다. 식의 방향 검사와 원문 인용 검사는 제한적이다. 문장 의미, 모형과 원증명의 대응, 설명의 자연스러움을 별도로 검토한다.

## 검토 지적을 반영한 두 번째 판

첫 발행 전에 `resume7 ./book --until referee`로 멈춘 뒤 `annotations.json`을 둘 수 있다. `teaching`과 `referee`에는 해당 JSON 원본 파일의 SHA-256을, `items`에는 문항별 보충 목록을 적는다. 항목마다 `id`, `reason`과 `context` 또는 `clarification`이 필요하다. 문항에는 `context`만, 풀이에는 `clarification`을 덧붙인다. `addendum`은 해당 절의 추가 설명이다. 유한 실험 설명에서 한 번만 등장하는 문장은 `correction.before`와 `correction.after`로 정정한다. 정정은 실험의 수식이나 판정 자체를 변경하지 않는다.

`retest`를 true로 두고 `resume7 ./book --until edition`을 실행하면 편집한 원고와 문항으로 독자와 검토자를 다시 호출한다. 초고와 각 영수증을 유지하고 `edition-`으로 시작하는 파일에 두 번째 시험을 기록한다. `publish7 ./book`을 실행하면 첫 기록은 `initial-review.json`, 현재 검토 항목은 `open.json`에서 볼 수 있다. 첫 문제를 풀 때 제공한 단서가 늘어났다면 두 응답의 차이를 독자의 학습 효과로 해석하지 않는다.

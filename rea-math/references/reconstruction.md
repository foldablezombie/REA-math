# REA-math v0.2 실행과 검산 (분석 엔진 8.0)

독자가 쓸 수 있는 설명은 “왜 이 조건인가”와 “그 조건을 빼면 무엇이 실패하는가”를 같은 자리에서 대조할 수 있어야 한다. 일곱 기능은 REA-video의 관찰, 재측정, 재현, 심사 및 교정 방식을 수학 해설에 맞추어 구현한 것이다.

| 단계 | 실행 내용 | 저장되는 자료 |
|---|---|---|
| 1. 문제에서 실험을 설계한다 | 문제와 정의만으로 경쟁 후보, 관측량, 기각 기준을 정하고 유리수 계산 뒤에 선택하거나 보류한다. | `scout.json`, `observations.json`, `decide.json`, `prior-lock.json` |
| 2. 발상이 바뀌는 순간을 복원한다 | 이미 아는 사실, 쉽게 할 추론, 장애, 추가 조건, 첫 결과를 사용처와 연결한다. | `pivots.json`, `proof/timeline.md` |
| 3. 후보가 서로 구별되는지 시험한다 | 전체 통과 여부가 갈리는 점을 찾는다. 갈리지 않으면 개별 조건을 검사한다. 범위 안에서 구별할 수 없으면 보류한다. | `contrasts.json`, `separation.json` |
| 4. 필요한 근거를 확대한다 | 적용 범위, 부호, 수량사, 극한, 풀이 노출, 근거 충돌과 과거 교정을 반영해 검토 순서를 정한다. 의심이 남으면 한 단계 더 넓은 선언 집합을 제시한다. | `priorities.json`, `focus.json`, `zoom.json`, 선택적 `edition-zoom.json` |
| 5. 증거를 계층화한다 | 원문 인용, Lean 사용 경로, 구조체 필드 후보, 계산, 해설 동기와 반론을 발상별로 구분한다. | `PROOF.md`, `proof/`, `fields.json`, `evidence.json`, `open.json` |
| 6. 복원과 검증을 분리한다 | 원문 판정을 먼저 고정한다. 처음 푼 답, 글에서 복원한 이유, 조건을 바꾼 답을 따로 채점한다. 별도 명령으로 식을 가리고 표본 예측과 실측을 대조할 수 있다. | `source.json`, `reader.json`, `rebuild.json`, `grade.json`, `replay8` |
| 7. 교정과 평가 이력을 남긴다 | 원고 지문과 근거가 일치하는 교정만 다시 연결한다. 편집본은 모든 검토를 따로 실행한다. 고정 문항 평가와 무자료 대조를 지원한다. | `memory.json`, `edits.json`, `revision-*`, `test8` |

## 언어 선택

새 분석에는 `--lang ko`, `--lang en`, `--lang ja`, `--lang zh` 중 하나를 쓴다. 해설과 명령줄 안내의 기본 언어는 영어다. `REA_LANG`은 생성 언어, `REA_UI_LANG`은 도움말과 진행 메시지의 기본값이다. 명령행 인자가 우선한다. `--ui-lang`과 `--lang`을 서로 다르게 지정할 수 있다. 예를 들어 다음 명령은 한국어로 진행을 알리고 일본어 해설을 만든다.

```sh
node rea-math/scripts/cli.js decompile ./project Solution.lean Solution.main ./ja-book --lang ja --ui-lang ko
```

언어는 `input.json`에 기록한다. 재개나 감사에서 언어를 바꾸지 않는다. 새 HTML 화면에서 언어를 전환해도 원고와 검토 기록은 원래 언어로 남는다. 기존 폴더는 당시 출력 방식으로 검산한다. `test8`의 고정 평가 방식, 기술 오류 메시지 일부와 이전 버전 도구는 한국어를 유지한다.

## 시작하기

Node 22 이상, Python 3.9 이상을 사용한다. 자동 집필에는 [Codex, Claude Code, Gemini CLI](providers.md)를 지원한다. `--provider claude --reviewer gemini`를 쓰면 Claude가 집필하고 Gemini가 검토한다. `--writer`와 `--reviewer`에 외부 실행 파일도 지정할 수 있다. 표준입력 JSON은 `{stage,prompt,files}`이고 표준출력에는 요청한 JSON만 쓴다. 리뷰어는 source, zoom, reader, rebuild, grade에 쓰인다. 공개할 수 있는 자료와 신뢰하는 실행기를 선택한다. 별도 실행은 입력 파일을 나눈다. 동일 모델의 사전지식이나 실행기 자체의 외부 접근을 배제한다는 의미는 없다.

```sh
cli=rea-math/scripts/cli.js
node "$cli" decompile ./project Solution.lean Solution.main ./book
node "$cli" audit8 ./book
node "$cli" replay8 ./book ./predictions.json
node "$cli" audit-replay8 ./book ./predictions.json
```

`decompile8`은 `decompile`과 같다. 결과를 새 폴더에 만든다. 중단한 실행은 `resume8`로 이어간다. `publish8`은 기존 입력과 모델 응답으로 출판 파일을 만든다. `audit8`은 새 파일을 쓰거나 모델을 호출하지 않고 기록을 재계산한다. 최신 출력의 `record`를 별도로 보존하면 이후 완전 교체 여부를 확인할 수 있다. `diff8 이전분석 새분석`은 바뀐 전환과 영향을 받는 후속 절을 표시한다.

신뢰하는 프로젝트에서 Lean 검사를 원하면 다음처럼 분리한다. `verify-lean`은 로컬 프로젝트의 빌드 설정과 코드를 실행한다. 추적이 없는 분석은 선언명에 의한 추정으로 표시한다. 문제에 답이 들어 있는지 `problem.txt`를 먼저 확인한다.

```sh
node "$cli" prepare8 ./project Solution.lean Solution.main ./review
node "$cli" resume8 ./review --until decide
node "$cli" verify-lean ./project ./review
node "$cli" resume8 ./review --until seal
node "$cli" resume8 ./review --until grade
node "$cli" resume8 ./review
node "$cli" audit8 ./review
```

중간 지점은 `scout → decide → hypotheses → design → exposition → seal → source → zoom → reader → rebuild → grade → revision`이다. `seal`까지는 비교 자료와 독자 답을 제공하지 않는다. 선언명은 단서를 줄 수 있다. 사용자가 직접 공급한 파일은 `supplied`로 표기되며 독립 실행으로 집계하지 않는다. 유한 모형으로 시험하기 부적절하면 이유를 붙여 `skip`할 수 있다. 주어진 기각 조건을 일반 명제까지 확장하지 않는다.

## 교정과 판정의 한계

출판 전에 `--until grade`로 멈춘다. 편집할 때는 분석 폴더에 `edits.json`을 추가한다. `manuscript`와 `source`에는 각각 `manuscript.json` 및 `source.json` 파일 전체의 SHA-256을 쓴다. `items`에는 `unit, field, reason, value`를 가진 객체를 넣는다. 값은 그 필드 전체를 대체한다. 본문은 `why`에서 `use`까지와 `pivot.*` 및 `exercise.*`를, `entry`는 `criterion, decision, limit, prior, bridge, prompt, hint1, hint2`를 지원한다. 입력 그래프와 원문 인용은 바꿀 수 없다. `resume8`을 실행하면 초고를 남기고 편집본을 재심사한다. 출판 후 수정할 때는 새 작업 폴더를 사용한다.

```sh
node "$cli" remember8 ./book entry scope "전체 공간의 상계인지 확인" ./memory.json
node "$cli" resume8 ./next --memory ./memory.json
```

교정 유형은 `scope, sign, quantifier, limit, representation, definition, direct, clue`이다. 이전 목록은 새 파일명 뒤에 붙인다. 검토 전에 목록을 제공한다. 선언 그래프와 전환 지문 해시가 일치하면 마지막 메모를 검토에 포함한다. 다른 그래프 두 개 이상에서 반복된 유형은 경고에만 쓰인다. 교정은 참으로 확정된 정리로 승격되지 않는다.

`test8 규약.json 원고.txt 결과.json`은 고정 문항을 사용한다. 원고 경로를 `-`로 주면 응용 문제만 푼다. `audit-test8`은 같은 인자를 받아 입력과 점수를 대조한다. 규약에는 `questions` 문자열 배열, `variations`의 `id, prompt`와 별도 `expected` 유리수 문자열 배열의 배열을 쓴다. 독자에게 정답을 전달하지 않는다. 응용의 수치 정답은 기계로 대조하고 근거의 충분성은 모델 판정으로 표시한다. `replay8`은 모델 설명, 후보별 매개변수, 검사 이름과 유효 격자점 중 처음·가운데·마지막 점을 제공한다. 누락된 식의 각 조건 참·거짓을 계산 결과와 비교하고 모르면 미판정으로 둔다.

독자에게 먼저 `workshop.html`을 열 수 있게 한다. 본문은 `paper.html`의 읽기 깊이와 인용, `paper.md`를 제공한다. 원문상의 연결, 계산, 학습 평가와 남은 반론을 구분해 보고한다. 웹의 힌트는 연습용이고 비밀 시험 수단이 아니다. `REVIEW_REQUIRED`는 미결 사유가 있다는 뜻이다. 재검산 통과가 자연어 해설의 형식 검증이나 교육 효과를 뜻하지 않는다.

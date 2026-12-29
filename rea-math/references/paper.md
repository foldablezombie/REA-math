# Lean 해설 실행 절차

Node.js 22 이상과 표준 라이브러리를 제공하는 Python 3.9 이상이 필요하다. 아래에서 CLI는 스킬 폴더에 있는 scripts/cli.js다. 프로젝트는 모듈 경로가 시작되는 디렉터리다. 진입 파일과 같은 폴더가 항상 루트인 것은 아니다.

## 한 번에 실행

```sh
CLI="$HOME/.codex/skills/rea-math/scripts/cli.js"
node "$CLI" paper ./project Solution.lean Solution.main ./reading
node "$CLI" audit-paper ./reading
```

`paper`는 `prepare`와 `resume`을 차례로 실행한다. `resume`은 로그인된 Codex CLI, Claude Code, Gemini CLI 중 하나를 임시 작업 공간에서 최대 다섯 단계에 걸쳐 호출한다. 사용자의 모델 사용량이 발생한다. 먼저 문제만으로 전략을 제안하고 계산 기록을 읽은 뒤 연구 방향을 고정한다. 이후 단계에는 로컬 import로 연결된 무주석 Lean 소스와 색인, 고정된 전략을 제공한다. 국소 실험 후에는 가설과 계산 기록을 더하고 마지막에는 계획도 제공한다. 웹 검색과 메모리를 끄고 참조 논문은 복사하지 않는다. 개인정보나 비공개 자료를 다른 모델로 전달해도 되는지 확인하고 기본적으로 현재 세션을 이용한다.

모델의 응답 형식이 잘못되면 단계별로 최대 두 번 더 시도하고 거절된 응답을 보존한다. `resume 폴더`로 중단된 작업을 이어 갈 수 있다. 로컬 모델 프로그램을 지정하려면 `--writer /절대/실행파일`을 붙인다. 표준입력의 단일 JSON 객체는 stage(directions, decision, hypotheses, plan, paper 또는 별도 심사 시 contest), prompt, files(상대 경로에서 UTF-8 원문으로의 매핑)다. 표준출력에는 각 단계의 JSON 또는 Markdown 본문만 쓴다. 신뢰하는 프로그램만 지정한다.

[전략 실험 규격](strategy.md)을 확인한다. `select 분석폴더`로 연구 방향까지만 자동 선택할 수 있다. `resume`은 이어서 증명 해설을 생성한다. `prepare`와 `paper`에 `--open-question`을 추가하면 단일 명제 이름 P 또는 그 부정 ¬ P를 같은 질문으로 제시한다. `--legacy-v4`는 연구 전략 단계를 생략하는 4.0 호환 모드다.

## 현재 세션에서 작성

```sh
node "$CLI" prepare ./project Solution.lean Solution.main ./reading
# problem.txt와 directions-prompt.txt만 읽고 directions.json을 작성한다.
node "$CLI" score ./reading
# directions.json과 scores.json을 검토해 decision.json을 작성한다.
node "$CLI" seal ./reading
node "$CLI" audit-strategy ./reading
node "$CLI" pathways ./reading ./routes.html
# 이제 src와 index.txt를 읽는다.
# hypotheses-prompt.txt에 따라 hypotheses.json을 작성한다.
node "$CLI" probe ./reading
# 계산 결과를 보고 plan.json과 draft.md를 작성한다.
node "$CLI" publish ./reading
node "$CLI" audit-paper ./reading
```

`prepare` 및 `paper`에는 선택적으로 `--base https://github.com/OWNER/REPO/blob/COMMIT/PATH`를 추가할 수 있다. 생략하면 인용은 복사한 소스에 연결한다. 원문 파일을 실행하지 않는다. 해설 작성자는 모델이고, 분석·렌더링·재검사는 독립적으로 작동한다.

- `index.txt`에는 목표에서 역방향으로 탐색한 후보 경로와 선언 색인이 있다. `graph.json`은 파일, 줄 범위, 이름 기반 직접 참조 후보와 짧은 경로를 보존한다. `src/`는 원본의 줄 위치를 보존한 무주석 사본이다. input.json에 파일별 원본과 사본의 SHA-256, 줄 주석 수 및 블록 주석 수를 기록한다. 원본을 수정하지 않는다. 이 전처리기는 Lean 전체 문법을 구현하지 않으므로 사용자 정의 문법과 복잡한 문자열 보간이 있으면 별도 검토한다. 보통의 명명된 선언을 다루는 정적 분석이므로 표기법, 타입클래스, 구조체 필드, 전술이 만든 암묵적 참조, 매크로, 지역 이름, 다른 소스 루트의 import에서 누락이나 오탐이 생길 수 있다. 중복된 선언명은 거절한다. `?`는 불필요하다는 뜻이 아니다.
- `hypotheses.json`은 [실험 규격](experiments.md)에 맞춘다. `probe`가 계산 결과를 새 results.json에 쓰며 이후 같은 명령은 재계산 후 기존 파일과 대조한다.
- `plan.json`은 배열이다. 사전 전략의 comparison은 [전략 규격](strategy.md)에 따라 한 항목에 쓴다. 각 실험은 관련 항목의 trials 배열에 ID로 연결하고 해당 실험의 refs 중 한 개 이상을 그 항목에서 인용한다. 각 항목에 need, attempt, obstacle, move 문자열과 refs(색인에 있는 전체 이름 배열)를 넣는다. 단순한 증명에는 억지로 틀린 경로를 만들지 않는다. 수학적 해설의 개요만 기록한다.
- `draft.md`는 # 제목, 초록 문단, 번호 없는 ## 각 절을 순서대로 담는다. 첫 네 절 중 한 곳에서 @trial과 @lean 바로 앞에 @strategy 행을 한 번 넣는다. 각 절의 마지막에 `@lean Solution.main Helpers.bound`와 같은 행 하나를 둔다. 실험을 설명한 절의 @lean 직전에 `@trial 실험ID` 행을 붙인다. 실험마다 정확히 한 번 표시하고 해당 절에서 그 실험의 근거 하나 이상을 인용한다. 목표 정리와 각 계획의 인용 하나 이상이 본문에 있어야 한다. 수식은 $...$와 $$...$$를 쓴다. 문단은 빈 줄로 나눈다. HTML 대신 일반 본문, ### 소제목, 굵은 글씨, 인라인 코드, 인용문을 사용한다.
- `paper.html`은 수식과 글꼴을 내장한 오프라인 해설이다. `paper.md`는 편집 가능한 해설이다. `evidence.json`은 절별 인용과 입력 및 산출물 해시를 보관한다. `audit-paper`는 복사본에서 다시 추출하고 두 계산기로 모든 표본을 재검사한 뒤 다시 렌더링해 일치를 확인한다. 이 검사는 원저자의 서명, Lean 커널의 판정, 수학적 함의의 확인을 제공하지 않는다. 원문과 대조할 때 선언에 가정이 추가되거나 양화사 순서가 바뀌지 않았는지 확인한다.
- `src`에 원문이 포함되므로 외부 공유 시 라이선스와 프라이버시를 검토한다. KaTeX 0.16.22의 배포 파일과 라이선스는 assets/katex에 포함된다.

## 신뢰하는 프로젝트에서 Lean을 직접 실행할 때

```sh
node "$CLI" verify-lean ./project ./reading
```

이 명령은 로컬 Lake 프로젝트의 빌드 코드, 매크로와 전술을 실행한다. 신뢰할 수 있는 프로젝트에서만 사용한다. 맞는 Lean 도구 체인과 의존성을 준비한다. 4.34.1에서 시험했다. 기록된 원본 또는 무주석 사본인지 확인한 후 진입 모듈을 빌드하고 Lean 환경에서 목표의 공리와 타입 및 증명 본문이 참조하는 로컬 상수들을 따라간다. 결과는 lean-check.json에 별도로 저장한다. 이는 소스 색인의 추정치를 보완하며 본문 해설을 형식화하지 않는다. 숨겨진 선언, 모듈 경계나 불투명한 증명은 추적 범위를 제한할 수 있다. 추가 공리가 있으면 종료코드 2로 알린다. 표준 공리는 propext, Classical.choice, Quot.sound 세 가지로 분류한다. 교육용 대안이나 보조 사실은 목표의 의존 경로에 없을 수 있다. 이 경우 해당 인용을 개별 검토한다.

## 표본 탐색기

`node "$CLI" explore ./reading ./experiments.html`로 판정별 양변과 표본을 담은 오프라인 페이지를 만든다. 계산 이후 언제든 가능하다. 실험을 고르고 입력값을 바꾸거나 후보의 첫 실패 예로 이동한다. 페이지에서는 검산한 표본 사이만 이동한다. 정적 해설 표에는 실패한 조건에 실제 사용한 입력 변수만 표시하며 전체 입력은 results.json에 보존한다.

## 선택 사항인 PDF 출력

Playwright와 Chromium이 설치된 환경에서는 `node scripts/print.js 분석폴더 새파일.pdf`로 HTML을 인쇄한다. 인쇄 후 넓은 수식, 한글 폰트와 페이지 나눔을 확인한다. HTML과 Markdown 발행에는 이 의존성이 필요 없다.

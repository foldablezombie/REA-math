# 수학적 디컴파일러 6.0

6.0은 이미 주어진 Lean 증명에서 핵심 선택과 사용처를 복원한다. 교육적 동기를 실제 저자의 생각으로 단정하지 않는다. 가설 생성과 한국어 집필은 언어 모델이 맡고, Node와 Python이 근거 위치, 사용 경로, 표본, 검토 입력과 산출물을 대조한다.

## 사용법

Node 22 이상과 Python 3.9 이상이 필요하다. 자동 작성은 로그인한 Codex CLI, Claude Code, Gemini CLI 중 하나 또는 사용자가 지정한 실행기를 사용한다. 공개하거나 전달해도 되는 원문만 사용한다. 새 폴더를 사용하고 이전 결과는 덮어쓰지 않는다.

```sh
cli=rea-math/scripts/cli.js
node "$cli" decompile6 ./project Solution.lean Solution.main ./reading
node "$cli" audit6 ./reading
```

아래는 검증 환경을 갖춘 신뢰하는 프로젝트에서 쓰는 절차다. 줄 위치를 그대로 두고 주석 문자만 공백으로 치환한다. 검증 대상은 준비해 둔 원본 또는 무주석 사본이다. Lean 추적이 필요하면 최종 출판 전 실행한다.

```sh
node "$cli" prepare6 ./project Solution.lean Solution.main ./reading
node "$cli" verify-lean ./project ./reading
node "$cli" resume6 ./reading
node "$cli" audit6 ./reading
node "$cli" diff6 ./reading ./next-reading
```

- `--base https://github.com/OWNER/REPO/blob/COMMIT/PATH`로 고정된 소스 주소를 지정할 수 있다. 생략하면 로컬 원문을 가리킨다.
- `decompile6`과 `resume6`에서 `--until hypotheses|mapping|exposition|reader`로 중간에 멈추고 `resume6`으로 계속한다. 단계별 응답 검사가 실패하면 최대 두 번 더 시도한다. 거절된 초안은 별도 파일로 남는다.
- `--writer`와 `--reviewer`는 신뢰하는 실행 파일 경로다. 입력은 표준 입력 한 건 `{stage,prompt,files}`이며 출력은 JSON이다. 검토 실행기를 생략하면 같은 제공자를 별도 호출한다. 검토 입력 제한과 모델 독립성은 별개다. 기본 실행기는 임시 폴더에서 읽기 전용, 메모리·웹·하위 에이전트 비활성으로 동작한다. 실행기 자체에 대한 완전 격리를 보장하지 않는다.
- `verify-lean`은 실제로 빌드 코드를 실행한다. 별도 Lean 기록이 없으면 소스 이름으로 추정한 경로를 명시한다. 확인된 Lean 상수 참조에도 타입과 보조 상수가 포함된다. 정적 인덱스에 없는 선언은 자동으로 핵심 선택에 배정할 수 없다.

## 단계별 파일

1. `prepare6`이 `src/`, `graph.json`, 각 단계의 지시문과 입력 해시를 만든다. `hypotheses.json`은 [실험 규격](experiments.md)의 배열 또는 구체적인 생략 이유다. 직접 썼다면 `probe`로 두 계산기를 실행하고 `preview6`으로 사용처 색인을 만든다.
2. `mapping.json`은 설명 순서대로 작성하는 배열이다. `id, title, anchor, quote, consumer, refs, trials, key`를 지정한다. 핵심 선언은 한 번씩 쓰며 마지막은 목표다. 인용은 연속된 원문이어야 한다. `routes.json`의 직접 사용처를 고른다. 목표만 자기 자신을 지정한다. 모든 실험은 관련 선언이 나오는 한 단위에만 배정한다. `key`는 독자가 복원해야 할 구체적 연결이다.
3. `exposition.json`은 `title, abstract, units`를 담는다. 한 단위마다 `id, anchor, quote`를 유지하고 `why, strategy, concept, given, claim, derivation, use`를 쓴다. `alternative`는 null 또는 `{kind,text}`다. 추정 손실, 수정된 명제의 반례, 표본, 미해결 조건은 각각 `loss, counterexample, sample, open`으로 구분한다. 실험을 연결했으면 `sample`이 필요하다. 통과 횟수와 첫 실패는 검산된 기록에서 직접 삽입한다. `preview6`으로 독자용 `reading.md`를 고정한다.
4. 독자는 `reading.md`만 받아 핵심 선택, 이유, 사용처, 근거 문구, 공백을 `reader.json`에 남긴다. 원문 검토자는 별도로 숨긴 기준과 원증명을 열고 `referee.json`에 근거 판정과 동기 복원 여부를 기록한다. 직접 제공한 응답은 `supplied`로 표시한다. 수동 검토를 독립 실험으로 부르지 않는다.
5. `publish6`은 입력과 검토가 모두 있을 때 `paper.html`, `paper.md`, `evidence.json`, `open.json`을 만든다. 미해결이 있어도 검토용 원고를 제공하며 `REVIEW_REQUIRED`로 표시한다. `audit6`의 정상 종료는 기록 일치만 의미한다. `diff6`은 같은 목표의 두 발행본에서 변경된 단위와 의존하는 단위를 찾아 재검토 목록을 만든다.

## 읽기와 검증 범위

L5 동기, L4 전략, L3 개념과 대안, L2 보조정리의 역할, L1 추론, L0 원문을 누적해서 펼친다. 가정과 결론은 항상 보인다. 증명 의존 관계와 서술 순서를 분리하고, 순서를 지키면서 그룹 사이의 참조 수와 길이를 고려해 목차를 나눈다. 여러 곳에 쓰인 선언은 공통 식별자를 유지한다.

원문·본문 인용은 공백을 정규화하여 대조한다. 부등호 검사는 인용 구간이나 Lean 서명에서 분리한 단순한 관계식과 본문 수식에서 같은 두 항이 나오는 경우에 한정되며 좌우를 바꾼 동치식은 허용한다. 복합 수식, 부호·양화사·가정의 의미, 원문에 대한 충실성은 별도 검토 대상이다. 모델의 판정은 증명서가 아니다. 작성 전후에 근거, 인용, 수학적 조건을 직접 확인한다. 재검산은 로컬 파일 간 일치를 검사하며 외부 서명이나 생성 시각 인증을 제공하지 않는다.

[5.0의 문제 출발 전략 실험](paper.md)은 별도로 유지한다. 두 방식의 목표를 섞어 평가하지 않는다.

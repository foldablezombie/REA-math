# 프로그램 연동

Node.js 22 이상에서 실행한다. 별도 npm 설치나 네트워크는 필요 없다. 이 문서의 경로는 스킬 폴더를 기준으로 한다. 셸에서 도구 경로와 작업 폴더 경로를 구분한다. 출력은 사용자의 현재 작업 공간에 둔다.

## 최소 입력 예시

```json
{
  "title":"곱의 차",
  "goal":"중간에 왜 a*y를 더하고 빼는지 설명한다.",
  "sources":[{"key":"S1","origin":"사용자가 제시한 식","text":"a*b-x*y"}],
  "steps":[
    {"key":"C1","kind":"quote","claim":"a*b-x*y","refs":["S1:1"]},
    {"key":"C2","kind":"identity","claim":"a*b-x*y=a*(b-y)+y*(a-x)","refs":["S1:1"],"deps":["C1"],"why":"두 차이를 따로 드러내야 한다.","attempt":"두 인수를 동시에 바꾸면 공통인수가 보이지 않는다.","move":"한 번에 한 인수만 바꾸면 중간 곱 a*y가 나온다."}
  ]
}
```

- key는 영문자로 시작한다. refs는 S1:1 또는 S1:2-4처럼 1부터 세며 양 끝을 포함한다. deps에는 반드시 먼저 확인할 단계 키만 적는다. 순환은 거부한다. why, attempt, move, next는 장애물, 대안, 가능한 재구성, 다음 조사다.
- quote는 지정된 한 구간의 문자열 포함만 검사한다. 원문 출처와 실제로 기록한 내용의 관계를 밝힌다. 재서술을 원저자의 직접 인용으로 올리지 않는다.
- compare는 두 구간 전체와 claim이 모두 정확히 같은지 검사한다. 같은 원문이나 같은 출처명을 재사용하면 UNKNOWN이다. 서로 달라도 독립적 작성 사실은 자동으로 입증되지 않는다.
- identity는 정수 계수의 가환 다항식 등식 하나다. 변수명은 영문자로 시작하며 곱셈은 *로 쓴다. 정수, +, -, *, 괄호, ^0부터 ^12까지만 허용한다. /, 행렬, 부등식, 가정이 붙은 명제는 지원하지 않는다. 복소수 노름이나 연산자를 실수 다항식에 그대로 넣지 않는다.
- question은 동기나 자연어 명제다. 근거 메모를 붙여도 자동 PASS가 되지 않는다. 새 증거가 생기면 독립적으로 검토 가능한 세부 주장을 추가한다. 원래 질문을 다른 주장으로 바꿔 해결로 표시하지 않는다.

## 실행과 재검증

```sh
node scripts/cli.js init paper.txt draft.json
node scripts/cli.js run input.json first.json
node scripts/cli.js audit first.json
node scripts/cli.js issues first.json
node scripts/cli.js export first.json input2.json
node scripts/cli.js run input2.json second.json first.json "원문 위치 보완"
node scripts/cli.js compare first.json second.json
node scripts/cli.js report second.json result.md
```

입력 JSON을 직접 작성하면 init은 생략한다. 저장된 묶음을 수정하지 말고 export한 입력을 편집한다. run, demo, audit의 종료 코드는 0 통과, 2 불일치 있음, 3 미확인 있음, 1 실행 오류다. 2와 3도 정상 산출물이다. head의 rev_ 값을 별도로 보관하면 audit 파일명 rev_ID로 기대한 기록과 대조할 수 있다. JSON은 서명된 원본이 아니다.

결과를 인용할 때는 단계 키와 ev_ 접두 ID, 대상 범위, 반례나 미해결 이유를 함께 제공한다. PASS는 그 단계의 기계적 검사 범위에만 적용한다. 증거의 출처와 조건, 직관적 연결과 증명된 논리를 독자에게 별도로 설명한다.

## 독립 실행판

REA-lean4.html을 브라우저에서 열면 설치와 서버 없이 쓸 수 있다. 원문 텍스트나 MD 파일을 불러오면 한 줄 등식 후보를 최대 30개 제안한다. 조건이 붙은 등식을 항등식으로 분류하지 않도록 직접 확인한다. PDF·URL·LaTeX 논문 전체의 해석과 초안 작성은 Codex에서 처리한다. 자료는 메모리에서 처리하므로 창을 닫기 전에 JSON으로 저장한다. 공유 전 원문과 메모가 포함된다는 점을 확인한다.

검증기는 브라우저에서는 Web Worker, CLI에서는 별도 Node 프로세스에서 실행된다. 다항식에서 좌변과 우변을 전개해 계수를 대조하고 변수별 차수 상한을 d라 할 때 0부터 d까지의 정수 격자를 전부 대입해 한 번 더 검사한다. 차수 d 이하의 일변수 다항식이 d+1개 점에서 0이면 영다항식이다. 변수마다 이를 적용하면 격자 검사가 성립한다. 두 방법은 같은 수식 해석기를 사용한다. 계산 한도 초과와 방법 간 불일치는 UNKNOWN이다. 원문 위치를 첨부해도 식과 원문의 의미가 동일하다는 판정은 하지 않는다.

기록은 정규 JSON과 SHA-256으로 연결한다. src는 내용, obs는 출처 포함 관찰, cl은 검사 종류·주장·키·의존 목록, ev는 해당 검사 근거와 결과, rev는 이전 회차를 포함한 전체 기록을 가리킨다. 재검사 시 같은 주장에 새 근거가 들어와 통과하면 RESOLVED, 문제가 재발하면 REOPENED다. 문구나 선행 목록을 교체하면 이전 주장은 ARCHIVED다. OPEN 및 REOPENED는 후속 조사가 필요하다. 회차가 교체되거나 원본이 지워져도 이전 회차에 포함된 원문은 기록에 남는다. 이 형식은 독자적인 로컬 형식이며 REA 번들과 호환되지 않는다.

Node에서 node tests/check.js로 기능을 시험하고, 소스 변경 후 node app/build.js로 독립 HTML을 갱신할 수 있다.

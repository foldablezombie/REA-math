# REA-math 0.2.2 · 명제와 발상 복원

기본 `decompile`은 입력을 실행하지 않는다. 원문만 있으면 `source-lexical`로 표시한다. 정리 이름과 인용은 소스 색인을 쓰고, `--proof-map`을 제공하면 설계의 사용처, 본문 경로, 추가 탐색은 불러온 참조로 계산한다. 별도로 제공된 기록의 진위와 자연어의 수학적 동치는 검산 범위 밖이다.

## 참조를 추가하는 두 방법

- 신뢰하는 프로젝트에서 별도로 실행한 `verify-lean PROJECT BOOK`의 **0.2.2 형식** `lean-check.json`을 다음 실행의 `--proof-map`으로 쓸 수 있다. 이 명령은 Lake 빌드를 실행하므로 출처를 신뢰할 때만 사용한다. `trace-roles.lean`은 로컬 모듈만 읽는다. 이전 `trace.lean`은 보관된 기록을 재현하기 위해 유지한다.
- 공개 증명항을 이미 참조 그래프로 변환했다면 `node scripts/import-map.js BOOK GRAPH.ndjson.gz files.tsv MAP.json [Lean-version] [commit]`을 사용한다. `BOOK`은 같은 소스에서 준비한 분석 폴더다. 한 줄은 `[id,kind,names,typeIDs,valueIDs]`다. 정수 ID의 참조는 모두 존재해야 한다. `files.tsv`에는 머리글 다음으로 파일 경로, 원본 SHA-256, 주석 제거본 SHA-256 순서로 탭으로 구분한 열이 필요하다. Lean의 원시 export를 직접 입력하는 명령은 아니다.

`rea-proof-map-1`은 목표 정리와 소스 그래프 해시, 원본 목록과 파일별 해시, 공리 목록, 상수별 `dependencies`, 각 참조의 `roles`를 저장한다. `T`는 타입, `V`는 값 또는 증명 본문, `TV`는 양쪽, `combined`는 구분할 수 없는 참조다. 지도와 소스가 다르면 생성을 중지한다. 원본 파일의 해시 일치만으로 컴파일 설정까지 인증할 수 없다.

귀납 선언을 묶은 자료는 대표 이름에 묶음의 참조를 귀속한다. 프로젝트의 정확한 이름과 일치하는 경우만 경로를 잇는다. 외부 라이브러리나 보조 상수를 건너뛰는 직접 참조를 만들지 않는다. `proof.closure.records`는 공개 자료의 해당 목표에서 도달한 레코드 수, `matched`는 이름이 일치한 선언 수, `reachable`은 로컬 선언만으로 이어진 도달 수다. 세 수의 차이는 증명의 완성도 지표가 아니다.

## Lean에서 확인한 타입과 부등식 표기

0.2.8부터 다음 절차로 신뢰하는 프로젝트의 타입 정보를 새 분석에 제공할 수 있다. 두 번째 명령은 Lake로 프로젝트를 빌드한다. 신뢰할 수 없는 입력이라면 이 절차를 생략하고 일반 `decompile`을 쓴다.

```sh
node scripts/cli.js decompile PROJECT Main.lean Main.goal SEED --until question
node scripts/cli.js verify-lean PROJECT SEED
node scripts/cli.js decompile PROJECT Main.lean Main.goal BOOK --proof-map SEED/lean-check.json
```

`lean-check.json`의 `types`에는 선언별로 Lean이 출력한 정리 타입과 표기 쌍이 있다. 변수끼리 비교하는 단순한 순서 관계에 한해 Lean이 뒤집은 표기를 구성하고 `isDefEq`로 대조한다. 가령 `a ≤ b`와 `b ≥ a`가 한 쌍이다. 복잡한 표현의 일반적인 동치 판정이나 자연어의 재형식화는 수행하지 않는다. 지도에 타입이 없거나 검토 입력 한도를 넘긴 선언은 원문으로 검토한다. 과거 지도도 사용할 수 있다.

## 초기 실험을 통제한 재작성

```sh
node scripts/cli.js rebuild-reverse OLD NEW --provider codex --proof-map MAP.json --plan PLAN.json
node scripts/cli.js audit-reverse NEW
```

`OLD`는 검산 가능한 0.2.1 역공학 보고서여야 한다. 초기 연구 방향, 모형·선택·가설 기록과 입력을 재사용하고 표본 계산을 다시 실행한다. 옛 원고와 검토 판정은 복사하지 않는다. 원본 분석 언어로 발행하며 필요하면 `localize`로 다국어판을 만든다. 선택 사항인 `--plan`은 검토자가 편집한 `design.json` 형식이며 해시를 저장하고 `supplied`로 표시한다. 사용처·인용·실험 배정은 자동 계획과 같은 검사를 거친다. 제공하지 않으면 계획을 새로 생성한다.

## 산출물과 검토 범위

| 파일 | 읽는 법 |
|---|---|
| `units.json` | 발상 ID별 선언, 원문 위치, 직접 참조와 사용처 색인. 목표에서 특정 단계를 반드시 통과하는 보조 선언은 가장 가까운 그 단계에 할당한다. 여러 곳에서 인용되는 선언은 `usedBy`도 참조한다. |
| `spine.json` · `clause-map.json` | 원고 작성 전에 고정한 진술·사용처 및 조건별 인용. 인용은 해당 선언 또는 주변 구문과 공백을 정규화해 대조한다. 표시 범위는 인용을 담는 원문 블록이다. |
| `forks.json` | 부분 성공, 실패, 수정, 비용, 재방문, 다음 사용처. 대안이 없는 일상적 추론에는 분기를 생략한다. |
| `review-log.json` | 최초 원문 대조, 수정과 결정 근거, 재대조, 원고만 받은 별도 검토. 동일한 제공자를 사용할 수 있다. 독립된 사람의 검토 결과로 해석할 수 없다. |
| `open.json` | 원문, 독해, 표본, 경로와 검토의 한계. `supported`도 개별 사안의 판정이다. |

`--until spine`에서 멈춘 원고는 `discovery/spine-lock.json`에서 먼저 확인한다. 선언별 `variable`, `include`와 `omit`은 주변 원문을 보는 힌트다. 추론된 모든 타입과 인수가 자동으로 복원되었다는 뜻은 아니다. `discovery/units.json`의 `research.*`, `model.*`, `opening.*`은 다른 선택 공간이다. 약어가 같아도 같은 대안으로 취급하지 않는다.

기존 실행은 기존 형식으로 검산한다. 0.2.2 검산은 잠금 해시와 모델 입출력, 원문과 참조, 계산과 파생 산출물을 대조한다. 별도 보관한 `record`와 함께 비교해야 전체 기록의 교체를 알아낼 수 있다.

## 검토가 끝난 뒤 보충하기

`node scripts/cli.js annotate-reverse BOOK NEW NOTES.json`은 기존 판을 검산한 뒤 보충 자료를 담은 새 원어판을 만든다. 이미 번역한 판을 입력했어도 추가 내용은 원고 언어로 작성한다. 필요하면 NEW를 다시 번역한다. 모델을 다시 호출하지 않으며 검토 결과도 바꾸지 않는다. 추가 원고가 이미 있는 경우 새 배열이 이전 보충 자료 전체를 대체한다. 이전 판의 기록 해시는 `editorial.parent`에 남는다.

`NOTES.json`은 `id`, `title`, `body`, `sources`를 가진 항목의 배열이다. `id`는 원고의 단원 ID다. `sources`의 각 원소에는 `file`, `start`, `end`, `quote`를 넣는다. `file`은 `src/` 아래 상대 경로이며 행 번호는 1부터 양끝을 포함한다. 주석 제거본에서 공백을 정규화한 인용 일치를 확인한다. 원고의 수학적 의미에는 자동 판정을 부여하지 않는다.

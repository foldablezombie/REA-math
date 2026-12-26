# REA-lean4 5.0 재현 절차

대상은 [Anthropic Lean 프로젝트](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)의 `Solution.not_ISP`다. 4.0과 5.0 모두 같은 13개 파일을 사용한다. 원본은 `output/isp/src`, 주석을 공백으로 바꾼 입력은 각 실험 폴더의 `src`에 있다. 선언명과 증명 본문은 유지한다.

## 배포본 검산

압축을 푼 최상위 폴더에서 Node 22 이상과 Python 3.9 이상을 사용한다. 모델 호출과 Lean 설치 없이 검산할 수 있다.

```sh
node benchmarks/v5/verify.js
for t in check trials paper strategy; do node "rea-lean4/tests/$t.js"; done
```

동일한 원본에서 주석을 다시 제거한 뒤 해시와 원문을 비교한다. 두 해설과 이전 해설의 인용, 사전 입력과 결정, 별도 심사, 격자 계산과 첫 실패 사례를 재현한다. 좌표별 독립 검산에는 Python Fraction을 사용한다. 저장된 Lean 검증 자료와 해시, 생성되는 명제의 동일성도 확인한다. 로컬 기록은 외부 시각 인증을 제공하지 않는다. `node benchmarks/v5/browser.js`는 별도 설치된 Playwright와 Chromium으로 모바일과 데스크톱 화면을 확인한다.

## 새로 생성하는 경우

```sh
cli=rea-lean4/scripts/cli.js
src=output/isp/src
base=$(node -p "require('./output/isp/input.json').base")
node "$cli" paper "$src" Solution.lean Solution.not_ISP run-open --open-question --base "$base"
node "$cli" paper "$src" Solution.lean Solution.not_ISP run-target --base "$base"
node "$cli" contest run-open run-target run-referee
node "$cli" sides "$src" Solution.lean Solution.not_ISP run-both --base "$base"
node "$cli" audit-sides run-both
node "$cli" pathways run-open run-open/pathways.html
node "$cli" explore run-open run-open/experiments.html
```

기본 모델은 로컬에서 설정된 Codex CLI다. 생성에는 인증된 모델과 사용량이 필요하다. `--writer`로 다른 실행기를 지정할 수 있다. 모델 호출에는 무작위성이 있다. 새 호출에서 같은 수식, 순위, 결정을 얻는다는 보장은 없다. 계산 재현은 파일로 고정한 모델 출력 기준이다. 4.0은 당시 고정한 초안만 사용한다.

- `isp`에는 ISP와 정의만 제공한다. 결론을 가린 자유 선택 실험이다.
- `targeted`에는 ¬ ISP와 정의를 제공한다. 방법을 추측하는 실험이다.
- `referee`는 두 사전 제안서에 대한 사후 심사다. 질문과 두 제안서만 제공한다. 결과를 두 원고에 다시 넣지 않는다.
- `sides`는 자유 선택 실험에서 실제 계산한 후보가 한 방향에 몰린 뒤 추가했다. 양쪽에 같은 ISP 정의를 주고 각기 입증과 반례 탐색을 과제로 배정한다. 별도의 모델 호출이 양쪽의 한계를 검토한다. 이 추가 실험은 새 해설을 생성하지 않는다.
- 실제 작업에서는 각 단계의 준비가 끝나는 대로 독립 실행을 진행했다. 비교가 앞선 원고에 소급 반영되지 않도록 파일을 분리했다. 원자료의 지시문은 외부 명령으로 취급하지 않는다.

## 검증 범위

모델에 전달한 자료는 매 호출마다 별도 임시 폴더에 만들었다. 자동 호출은 ephemeral, read-only, no-read-memories, no-subagents, web-search disabled 옵션을 사용했다. 파일 전체에 대한 접근 통제나 훈련 데이터상의 독립성을 입증하는 장치는 아니다. 이름 ISP 자체도 단서가 된다. 모델과 검토자가 과거 이 문제를 접했을 수 있다. 모든 비교는 단일 사례에 대한 정성 평가다. 4.0 편집본과 타오 PDF를 모델에 제공하지 않았다.

최초 형식의 요청이 CLI에서 거절되어 수학 수업용 실험 설계로 설명을 정리한 뒤 빈 폴더에서 다시 시작했다. 첫 완료본의 연구 현황 오류를 확인하고 다음 실험부터는 연구 현황을 언급하지 않도록 지시문을 바꿨다. 최초의 완료본과 이후의 실제 지시문은 각각의 `*-prompt.txt`에 남아 있다. 이 차이 때문에 결론 제시 여부만을 바꾼 대조 실험으로 해석할 수 없다.

검증용 숫자는 유한 모형의 반례이다. 각 실험과 격자에서 조건 하나라도 실패한 입력을 한 번씩 센다. 최악의 실패율을 먼저 낮추고 동률일 때 모든 실험과 격자에 동일 가중치를 둔 평균으로 판정한다. 추가 격자도 제안자가 설계한다. 조건이나 모형의 타당성은 별도 점검이 필요하다. 단위가 다른 경로 집단 간 수치 비교는 하지 않는다. 좌표 순열 검사는 전략을 고른 뒤 검토자가 설계한 추가 진단이다.

```sh
for d in isp targeted sides/prove sides/refute; do
  node "$cli" witnesses "output/v5/$d" "output/v5/$d/recheck-strategy" --strategy --lean
done
for d in isp targeted; do
  node "$cli" witnesses "output/v5/$d" "output/v5/$d/recheck-local" --lean
done
```

위 명령에는 Lean 4.34.1이 필요하다. 새 Lean 검사는 각 후보와 조건에 대해 처음 관측된 실패를 고정한 산술 명제에 한한다. 원증명은 4.0의 Lean 실행 기록을 재사용한다. `combined.py`와 `reuse.py`는 13개 모듈, 빌드 설정, 결합 파일 해시, 선언 의존 관계와 공리를 대조한다. 당시 단일 파일로 Mathlib를 불러와 검사했다. 전체 프로젝트의 신규 빌드, 자연어 원고의 검증, 연구 방법의 보편성은 이 검사에서 다루지 않는다.

타오 논문은 사용자가 제공한 arXiv 2612.21477v2 PDF를 대조했다. PDF 자체는 배포본에 넣지 않았다. 참고본 SHA-256은 `08a82a66badfbb56f174eed9198f1e60180f77b9efa1207241fe1e97cdb11780`이다.

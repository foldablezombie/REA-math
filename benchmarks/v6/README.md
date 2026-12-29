# REA-math 6.0 재현 절차

[비교 보고서](../../output/v6/index.html) · [원고 읽기](../../output/v6/isp/paper.html) · [검토 후 보충](../../output/v6/notes.html) · [수치](../../output/v6/verification.json)

## 자료와 순서

[엔트로픽의 불변부분공간 프로젝트](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)의 고정된 커밋에서 13개 원본을 다시 받아 5.0이 기록한 원본 SHA-256과 대조한 뒤 공백으로 주석을 치환했다. 원본은 `output/isp/src`, 6.0 사본은 `output/v6/isp/src`에 있다. 목표는 `Solution.not_ISP`다. 모델이 받은 입력 목록은 각 `*-run.json`에 있다. 실험 설계, 사용처 선택, 본문, 본문 전용 독자, 원문 대조의 다섯 호출은 같은 Codex CLI를 별도 세션으로 실행했다. 훈련 자료와 모델 계열의 공통 편향을 통제하지 못한다.

[질문 10개](rubric.md)는 6.0 계획 뒤에 작성했다. [본문과 입력 해시](../../output/v6/manuscript.sha256)를 고정한 뒤 이전 원고와 타오의 [35쪽 해설 v2](https://arxiv.org/abs/2612.21477v2)를 대조했다. 사용자가 제공한 PDF의 SHA-256은 `08a82a66badfbb56f174eed9198f1e60180f77b9efa1207241fe1e97cdb11780`이다. 원문 PDF는 재배포하지 않는다. [질문별 비교](comparison.json)는 편집자의 정성 평가다. 전자 서명, 독립적인 사람 평가, 실험적 우열의 근거로 쓰지 않는다.

## 오프라인 대조

Node 22 이상, Python 3.9 이상으로 저장소 루트에서 실행한다. 모델이나 Lean을 호출하지 않는다.

```sh
node benchmarks/v6/verify.js
node benchmarks/v6/mutations.js
node benchmarks/v6/replay.js
node rea-math/scripts/cli.js audit6 output/v6/isp
for t in check trials paper strategy six; do node "rea-math/tests/$t.js" || exit 1; done
```

- `verify.js`는 주석 제거, 입력 동일성, 5.0 두 원고와 6.0의 재렌더링, 기록된 모델별 입력, 계산, Lean 로그, 증인 명제, 수동으로 고정한 질문과 생성 원고의 해시를 확인한다. `audit6` 정상 종료는 동일한 기록을 재현한 결과다. `open.json`의 미결 항목을 별도로 본다.
- `replay.py`는 모형의 수식 문자열을 읽지 않고 유리수 행렬과 다항식으로 다시 구성한다. 후보 순서는 이 실행에 고정된다. 운영 코드의 유리수 계산기 두 개와 별개다. 모든 판정의 참·거짓을 비교한다. 표본 모형의 적합성은 검토 대상이다.
- `mutations.js`는 메모리 안에서 각 형식에 대한 유사한 오류를 주입한다. 6.0의 첫 부등식 검사는 실험 중 실패해 보완했다. 현 검산은 수정 후 결과다. 검토 뒤 편집 탐지와 발행 전 의미 대조를 구별한다. 원고를 고정한 뒤 수식 검사와 표본 규격 탐색을 추가했으며, 검토자가 읽은 문장에는 손대지 않았다.
- 보고서를 다시 만들려면 `python3 benchmarks/v6/report.py`를 실행한다. 화면 검사는 Playwright와 Chromium으로 `node benchmarks/v6/browser.js --report`를 사용한다.

## 새 모델 실행

```sh
cli=rea-math/scripts/cli.js
node "$cli" prepare6 output/isp/src Solution.lean Solution.not_ISP new-reading
node "$cli" resume6 new-reading --until exposition
node "$cli" resume6 new-reading
node "$cli" audit6 new-reading
```

원증명 검사를 함께 하려면 검증 환경을 갖춘 신뢰하는 프로젝트에서 발행 전 `verify-lean`을 사용한다. 모델을 다시 부르면 실험 설계와 해설이 달라질 수 있다.

## 이 실험의 Lean 재실행

이 실험에서는 8GB 환경의 여러 동시 컴파일 작업을 중단한 뒤 한 파일 방식으로 다시 실행했다. `combined.py`는 13개 무주석 선언 본문을 의존 순으로 합치고 로컬 import를 제거하며 각 모듈을 section으로 감싼다. Lean 4.34.1과 고정된 Mathlib 환경에서 결과를 실행했다. 5.0이 재사용한 추적과 새 로그가 일치했다. 이 방식은 본래 모듈별 빌드를 대체 검증하는 절차로 한정한다.

```sh
python3 benchmarks/v6/trace.py --check
# 새로 컴파일하는 경우 해당 환경의 lean, lake, 고정 의존성이 필요하다.
(cd output/v6/isp/src && lake exe cache get)
python3 benchmarks/v6/trace.py
node rea-math/scripts/cli.js witnesses output/v6/isp new-witnesses --lean
```

경로에 맞는 Lean을 사용한다. 추가 빌드 산출물은 배포하지 않는다. 출력 로그와 선언 순서, 도구 버전 문자열은 플랫폼에 따라 차이가 날 수 있다.

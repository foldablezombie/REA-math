# 8.0 무주석 불변부분공간 실험

[비교와 직접 계산](../../output/v8/index.html) · [해설 PDF](../../output/v8/isp/paper.pdf) · [근거 색인](../../output/v8/isp/PROOF.md) · [검산 기록](../../output/v8/verification.json)

## 무엇을 비교했는가

- [Anthropic의 고정 커밋](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)에서 보관한 [원본](../../output/isp/src/) 13개를 새로 처리했다. 진입 파일은 `Solution.lean`, 목표는 `Solution.not_ISP`다. 전체 3,713행에서 줄 주석 96개, 블록 주석 200개를 제거했다. 7.0의 원본·변환 해시와 선언 그래프가 같다.
- 기존 [7.0 편집본](../../output/v7/isp/edition-reading.md), [8.0 초고](../../output/v8/isp/reading.md), [타오 v2](https://arxiv.org/abs/2612.21477v2)를 독립 입력으로 사용했다. 타오 PDF는 사용자가 제공한 35쪽 파일을 `pdftotext -layout`으로 읽었다. 본문은 재배포하지 않는다. PDF에서 폰트 형식 경고가 나므로 입력 행 번호는 해당 변환본 기준이다.
- [프로토콜](protocol.json)과 [채점기 해시](../../output/v8/protocol.sha256)를 새 원고 전에 고정했다. [초고 묶음](../../output/v8/isp/manuscript.json)을 저장한 다음에 비교를 실행했다. 해시는 입력 일치 확인 수단이며 독립된 시각 인증은 제공하지 않는다. 이미 개발에 사용한 문제이고 모델의 사전지식은 통제하지 못한다.
- 모델은 자료별 한 번씩 질문에 대한 근거가 충분한지 판정했다. 여덟 항목 중 7.0 편집본 8, 8.0 초고 6, 타오 8이었다. [편집 내역](edits.js)에서 타오 10–12쪽과 평가 지적을 참고한 문장을 명시했다. [편집본](../../output/v8/isp/revision-reading.md)의 8/8은 같은 질문에 다시 평가한 결과다. 공통 수치 응용 여섯 문항은 무자료 조건을 포함해 전부 6/6이었다. 평가 단위는 수치 답 전체다.

## 독립 검산과 두 번째 시험

1. `combined.py`로 모듈 가져오기를 정리하고 파일별 구역으로 묶어 Lean 4.34.1에서 다시 검사했다. 원래 패키지의 모듈별 빌드와 구분한다. [로그](../../output/v8/isp/lean-trace.log)에 도달 상수 459개, 원문 선언 258개, 표준 공리 3개가 있다. [별도 Lean 검사](../../output/v8/isp/witnesses/)는 후속 모형의 구체적 유리수 실패 사례 9개를 대상으로 했다.
2. `replay.py`는 3차원 행렬, 가우스 소거, 부호별 작용, 네 갈래 오차를 독립적으로 구현했다. 54 + 324 + 300 + 225개 판정이 일치했다. `replay8`은 수식과 측정값을 제외하고 설명, 매개변수, 조건 이름을 준 별도 모델의 예측으로 117/117이었다. 이 숫자는 유한 모형에만 적용된다.
3. `mutations.js`는 매장 범위, 승수 부호, 증인의 수량사에 대해 맞는 문장과 틀린 문장을 섞어 동일한 확대 판정기에 입력한다. 개발용 3쌍에서 3건 검출, 오경보 0건이었다.
4. 발상 11개마다 원문을 먼저 검토하고 문제만 본 답, 해설에서 복원한 이유, 변형 문제를 따로 채점했다. 초고는 9·10·9개, 편집본은 11·8·7개가 완전 충족이었다. q02, q03, q06의 지문이 달라졌다. 편집본 채점에 초고 답안을 연결한 첫 실행은 무효 처리했다. 편집본 세 파일의 입력 경로를 고쳐 재채점했고 검산기와 회귀 테스트가 파일명을 검사한다.
5. 보존한 두 실행의 입력 형식 2에서는 응용에 필요한 첫 문제의 수치가 일부 빠졌다. `context.js`로 현행 형식 3과 같이 편집본의 원문항을 응용과 함께 제공하자 복원 9/11, 응용 11/11이었다. [추가 평가](../../output/v8/context-grade.json)의 q01과 q04는 부분 복원이다. 세 좌표 계산에서 일반 블록으로 넘어가는 과정과 각 벡터 쌍의 전달 가능성을 확립하는 과정이 남았다. 이 개별 평가들은 같은 시험의 사전·사후 점수가 아니다.

## 저장된 실행 대조

프로젝트 이름 변경 전의 기록과 해시를 유지한다. 검산기는 같은 평가 스크립트를 새 경로에서 읽고, `compare.js`의 두 모듈 경로가 정확히 새 이름과 일치하는지 확인한 뒤 그 두 경로만 원래대로 환산해 고정된 해시와 비교한다.

저장소 루트에서 Node 22 이상과 Python 3.9 이상으로 실행한다. 처음 두 명령은 모델이나 Lean을 부르지 않는다. 브라우저 검사는 Playwright와 Chromium을 쓴다.

```sh
node benchmarks/v8/verify.js
node benchmarks/v8/report.js --check
node benchmarks/v8/browser.js --report
TAO_PDF=/path/to/2612.21477v2.pdf node benchmarks/v8/verify.js
```

원 PDF 경로를 지정하면 그 파일과 변환된 입력까지 대조한다. 경로가 없으면 저장된 타오 평가 파일의 해시만 확인한다. Lean을 새로 실행하려면 신뢰하는 프로젝트의 도구와 잠금 파일에 맞는 Mathlib 의존성을 `output/v8/isp/src`에 준비한 후 `python3 benchmarks/v8/trace.py`를 실행한다. 기록의 바이트 단위 재현에는 같은 도구 체인과 환경이 필요하다.

## 새로 시작하기

```sh
cli=rea-math/scripts/cli.js
node "$cli" prepare8 output/isp/src Solution.lean Solution.not_ISP ./fresh
node "$cli" resume8 ./fresh --until decide
node "$cli" resume8 ./fresh --until seal
node "$cli" test8 benchmarks/v8/protocol.json ./fresh/reading.md ./fresh-test.json
node "$cli" test8 benchmarks/v8/protocol.json - ./fresh-control.json
node "$cli" replay8 ./fresh ./fresh-replay.json
node "$cli" resume8 ./fresh
node "$cli" audit8 ./fresh
```

새 집필은 모델을 호출한다. 비교 자료를 읽기 전까지 원고를 고정한다. Lean 경로가 필요한 새 분석은 신뢰하는 프로젝트에 대해 출판 전에 [실행 지침](../../rea-math/references/reconstruction.md)의 `verify-lean` 절차를 추가한다. 편집 이력을 다른 원고에 그대로 적용하지 않는다. [원본 이용 조건](../../output/v8/isp/LICENSE)과 [고지](../../output/v8/isp/NOTICE)를 함께 보존한다.

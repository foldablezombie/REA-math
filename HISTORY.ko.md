# REA-math 이전 버전과 실험 기록

[현재 사용법](README.md) · [다국어 지원](docs/languages.md)

Lean 4 증명을 읽고 **왜 이런 증명 전략과 정의가 필요했는지** 설명하는 한국어 해설 논문을 만듭니다. Codex 스킬과 명령줄 도구로 사용할 수 있습니다.

[첫 공개 릴리스 v0.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.1) · [기존 v0.1 스킬 다운로드](https://github.com/foldablezombie/REA-math/releases/download/v0.1/REA-lean4-v0.1-skill.zip) · [기존 v0.1 예제 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.1/REA-lean4-v0.1.zip)

프로젝트 이름이 REA-lean4에서 REA-math로 바뀌었습니다. 새 스킬은 `$rea-math`로 호출합니다. 예전 릴리스 파일과 검산 대상인 해설에는 발행 당시 이름이 남아 있습니다.

## 테렌스 타오의 아이디어 — 이 증명을 어떻게 떠올릴 수 있었을까?

테렌스 타오는 [불변부분공간 문제의 해설을 소개한 블로그 글](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)에서 AI가 쓴 5쪽짜리 증명을 읽고 35쪽의 해설을 쓰게 된 과정을 설명합니다. 타오는 여러 선택이 가능한 지점마다 멈춰, 다른 길을 택하면 어디까지 갈 수 있고 무엇이 막히는지 보여 줍니다.

가령 무한차원 반례를 유한차원 행렬의 극한으로 만들려면 **왜 대각행렬보다 멱영 조르당 블록에서 시작하는 편이 유리할까요?** 3차원에서 고유값이 모두 다른 대각행렬의 불변부분공간은 영공간과 전체 공간을 포함해 8개입니다. 같은 차원의 멱영 조르당 블록 하나에는 4개뿐입니다. 타오는 불변부분공간이 적고 작은 섭동에 민감하다는 점에서 이 블록이 반례를 찾기에 유리하다고 설명합니다.

## Lean 4와 REA가 만나는 지점

[Lean 4](https://lean-lang.org/doc/reference/latest/)에서는 정의와 가정, 보조정리를 조합해 증명을 구성하고 커널이 그 증명을 검사합니다. [REA(Reverse Engineer Anything)](https://github.com/morluto/rea)는 완성된 소프트웨어에서 구성 요소와 그 관계를 추적해 작동 원리를 복원합니다. REA-math는 이 역설계 방법을 수학에 적용해 **같은 증명의 의존 관계를 양방향으로 읽습니다.**

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4를 통한 구성과 검증}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{REA를 통한 규칙 복원}}
$$

여기서 $G$는 가정과 보조정리를 결합하는 규칙이고, $X$는 그렇게 완성한 형식 증명입니다. $\hat{G}$는 증명에서 거꾸로 추론한 규칙입니다. 같은 증명에 이르는 발상은 여럿일 수 있습니다. 그래서 복원한 규칙을 **다른 문제에서도 시험해 볼 수 있는 가설**로 다룹니다.

예를 들어 Lean 코드에서 어떤 보조정리가 쓰였는지 확인한 다음, 그 가정을 약화하면 어느 추정이 처음 깨지는지 계산해 볼 수 있습니다. 그 실패 사례는 원래 가정이 어떤 역할을 하는지 설명하는 근거가 됩니다.

## 8.0 발상을 재구성하고 검증하기

[직접 실험하고 7.0 및 타오와 비교하기](output/v8/index.html) · [21쪽 해설 PDF](output/v8/isp/paper.pdf) · [먼저 풀어 보기](output/v8/isp/workshop.html) · [여섯 단계 해설](output/v8/isp/paper.html) · [PROOF.md](output/v8/isp/PROOF.md)

**사슬의 끝을 처음에 이으면 전달이 더 잘되지 않을까요?** 문제만 본 8.0은 3차원에서 작용소와 그 수반에 대한 벡터의 궤도를 시험했습니다. 순환 연결이 9점 중 8점에서 통과했지만 검사 기준을 모두 만족한 후보는 없었습니다. 증명을 읽고 세제곱과 두 번 이동한 내적을 검사하자 되먹임 하나가 멱영성을 깨고 전달을 상쇄하는 예가 나왔습니다.

[REA-video에서 얻은 아이디어](output/rea-video-review.md)를 일곱 기능으로 구현했습니다. 문제만으로 실험 설계, 전환점 복원, 후보 구별, 의심 구간 확대, 발상별 근거 색인, 독립 복원과 검산, 교정 및 평가 이력 관리입니다. [실행 지침](rea-math/references/reconstruction.md)에 명령과 파일 구조가 있습니다.

```sh
node rea-math/scripts/cli.js decompile ./project Solution.lean Solution.main ./book
node rea-math/scripts/cli.js audit8 ./book
node rea-math/scripts/cli.js replay8 ./book ./predictions.json
node benchmarks/v8/verify.js
```

[무주석 실험](benchmarks/v8/README.md)에서 새로 계산한 조건 903개가 별도 구현과 일치했고 11개 전환 모두에서 Lean 사용 경로를 확인했습니다. 공통 질문 8개에서 7.0 편집본과 타오의 글은 8개, 8.0 초고는 6개에 충분한 근거가 있다는 모델 판정을 받았습니다. 타오의 비교를 참고해 대각행렬과 작은 섭동의 역할을 보충한 편집본은 8개였습니다. 글 없이도 공통 응용 문제 6개가 모두 풀렸습니다. [미해결 기록](output/v8/isp/open.json)과 학습 효과의 한계를 함께 읽어 주세요.

## 7.0 증명을 읽기 전에 직접 발상해 보기

[먼저 풀어 보기](output/v7/isp/workshop.html) · [해설 논문](output/v7/isp/paper.html) · [PDF](output/v7/isp/paper.pdf) · [6.0 및 타오와 비교](output/v7/index.html) · [실행 규격](rea-math/references/discovery.md)

가령 한 방향 이동이 마지막 좌표에서 막힌다면, 끝을 처음으로 다시 이어 보면 어떨까요? 모든 기저벡터 쌍이 연결되는데도 불변직선이 생깁니다. 작은 연결의 크기가 0으로 갈 때 어떤 추정이 무너지는지 계산하면 다음 단계에서 무엇을 보존해야 할지 보입니다.

7.0은 목표와 정의만 읽고 세운 후보를 먼저 기록합니다. 이어서 주석을 제거한 증명에서 첫 선택을 복원하고 대안들이 실패하는 이유를 비교합니다. 첫 예상과 다른 선택을 한 경우도 보존합니다. 힌트를 열기 전의 답과 조건을 바꾼 응용 문제의 답을 따로 기록할 수 있습니다. 브라우저에서 연습할 때는 ZIP을 풀고 `workshop.html`을 여세요.

```sh
node rea-math/scripts/cli.js decompile7 ./project Solution.lean Solution.main ./book
node rea-math/scripts/cli.js audit7 ./book
node benchmarks/v7/verify.js
```

이 사례의 대각행렬과 이동 비교는 사람이 제공한 선택형 실험입니다. [사전 제안](output/v7/isp/scout.json)에는 한 방향 및 양방향 이동이 등장하며 선택은 보류했습니다. [실험 조건](benchmarks/v7/README.md)과 [검토할 항목](output/v7/isp/open.json)을 함께 확인하세요.

## 6.0 수학적 디컴파일러

[6단계 해설](output/v6/isp/paper.html) · [5.0 및 타오와 비교](output/v6/index.html) · [명령과 파일 규격](rea-math/references/decompiler.md)

핵심 선택을 도입한 원문과 그 선택을 이용한 다음 선언을 연결합니다. 읽기 깊이는 **동기 → 전략 → 개념 → 보조정리 → 추론 → Lean 원문** 순으로 조절합니다. 가정과 결론은 어느 깊이에서나 보입니다. 독자는 해설만 읽고 이유와 사용처를 재구성합니다. 원문 검토자는 숨겨 둔 핵심점, 독자의 답, Lean 증명을 대조합니다.

```sh
# 새 해설 생성에는 로그인된 Codex CLI 또는 별도 실행기가 필요합니다.
node rea-math/scripts/cli.js decompile6 ./project Solution.lean Solution.main ./reading
node rea-math/scripts/cli.js audit6 ./reading

# 동봉한 기록은 모델 호출 없이 검산할 수 있습니다.
node benchmarks/v6/verify.js
```

수학적 해석을 모델이 작성하고 검토합니다. 정확한 유리수 계산, 인용 구간과 경로, 결과의 재현성은 코드로 검사합니다. Lean이 한국어 설명을 인증하는 것은 아닙니다. [미해결 기록](output/v6/isp/open.json)을 함께 확인하세요.

5.0의 전략 실험에서는 먼저 모델에 문제만 보여 주고 여러 전략을 비교한 뒤 선택 근거를 저장합니다. 그다음 실제 증명을 공개해 처음 예상과 달라진 지점을 해설합니다. 이렇게 하면 증명을 읽기 전에 떠올린 발상과 읽은 뒤에 이해한 발상을 구분할 수 있습니다.

[비교 보고서 PDF](output/v5/comparison.pdf) · [대화형 보고서](output/v5/index.html) · [해설 논문 PDF](output/v5/targeted/paper.pdf) · [전략 실험실](output/v5/isp/pathways.html)

## 5.0 연구 전략 실험 살펴보기

저장소를 내려받거나 전체 배포본의 압축을 푼 뒤 `output/v5/index.html`을 브라우저에서 여세요. 전략 실험실에서 표본을 바꾸고, 한 실험을 제외했을 때 순위가 달라지는지 확인할 수 있습니다. 저장된 해설과 실험을 보는 데는 모델 계정이나 Lean 설치가 필요 없습니다.

예제는 [Anthropic의 불변부분공간 문제 Lean 증명](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)에서 주석을 제거해 사용했습니다. 생성한 원고를 고정한 뒤 [테렌스 타오의 해설 논문](https://arxiv.org/abs/2612.21477v2) 및 [4.0 원고](output/v4/isp/paper.html)와 비교했습니다.

| 5.0 실험 | 증명 공개 전에 제공한 정보 | 결과 |
|---|---|---|
| [자유 선택](output/v5/isp/reading.html) | 문제의 정의와 참·거짓 질문 | 불변부분공간의 존재를 보이려 했습니다. 실제 결론과 반대였습니다. |
| [목표 제시](output/v5/targeted/reading.html) | 정의와 증명할 명제 `¬ ISP` | 궤도 사슬과 다항식 근사를 골랐습니다. 실제 증명과 일부 구조가 겹쳤습니다. |
| [양방향 탐색](output/v5/sides/referee/verdict.json) | 같은 질문을 주고 입증과 반례 탐색을 각각 배정 | 반례 탐색을 우선했지만 실제 증명과 가장 가까운 멱영 블록 전략은 세 후보 중 마지막이었습니다. |

이 사례에서는 유한 모형의 평가 기준이 선택에 큰 영향을 미쳤습니다. 목표 제시 실험에서 검사 벡터를 고정하고 세 행렬의 좌표 순서를 바꾸자 여섯 배열 중 세 번은 궤도 사슬이, 세 번은 대각 전략이 1위였습니다. [계산 기록](output/v5/coordinate-sensitivity.json)과 [수학적 한계](benchmarks/v5/obstructions.md)를 함께 볼 수 있습니다.

## 실행 환경

| 작업 | 필요한 도구 |
|---|---|
| 저장된 기록 재검산, 입력 준비 | Node.js 22 이상, Python 3.9 이상 |
| 새 전략과 해설 자동 생성 | 위 도구와 로그인된 Codex CLI 또는 `--writer`로 지정한 실행기 |
| 실패 사례의 Lean 검증 | `lean` 명령을 실행할 수 있는 Lean 4 환경 |
| 원증명의 빌드 및 의존 관계 확인 | 대상 Lean 프로젝트에 맞는 툴체인, Lake와 프로젝트 의존성 |
| PDF 출력 | Playwright와 Chromium |

핵심 검산에는 별도의 npm 또는 pip 패키지를 설치할 필요가 없습니다. 아래 명령은 모두 저장소 루트에서 실행합니다.

## 1. 저장된 결과 검산하기

```sh
node benchmarks/v5/verify.js
```

이 명령은 모델을 호출하지 않습니다. 주석 제거 결과, 사전 전략과 선택 기록, 유리수 계산, 인용 위치, 저장된 Lean 검증 기록을 대조합니다. [검산 결과](output/v5/verification.json)와 [재현 절차](benchmarks/v5/protocol.md)에 세부 내역이 있습니다.

## 2. 5.0으로 연구 전략을 먼저 탐색하기

먼저 동봉된 예제로 입력만 준비해 볼 수 있습니다. 이 단계에는 모델 호출이 없습니다.

```sh
CLI=rea-math/scripts/cli.js
node "$CLI" prepare output/isp/src Solution.lean Solution.not_ISP my-reading --open-question
cat my-reading/problem.txt
```

다른 프로젝트에서는 `output/isp/src`를 로컬 모듈의 루트 경로로, `Solution.lean`을 루트 기준 진입 파일로, `Solution.not_ISP`를 네임스페이스까지 포함한 정리 이름으로 바꿉니다. 출력에는 새 폴더 이름을 사용하세요.

`--open-question`은 목표가 단일 명제 이름 `P` 또는 `¬ P`일 때 양쪽을 같은 질문으로 제시합니다. 일반적인 정리나 증명할 결론을 그대로 제공할 때는 이 옵션을 빼세요. 정적 추출 과정에서 암시적 문맥이 빠질 수 있으므로 `problem.txt`에 필요한 정의가 담겼는지 확인하세요.

다음 명령부터 모델 사용량이 발생합니다. 기본 실행기는 단계별로 문제와 계산 기록을 전달하고, 전략을 확정한 뒤 주석을 제거한 Lean 소스를 전달합니다.

```sh
node "$CLI" select my-reading
node "$CLI" audit-strategy my-reading
node "$CLI" resume my-reading
node "$CLI" audit-paper my-reading
```

처음부터 끝까지 한 번에 실행하려면 별도 폴더에 `paper`를 사용합니다.

```sh
node rea-math/scripts/cli.js paper output/isp/src Solution.lean Solution.not_ISP my-paper
```

| 결과 파일 | 확인할 내용 |
|---|---|
| `problem.txt` | 모델이 처음 받은 문제 |
| `directions.json`, `scores.json` | 경쟁 전략, 공통 실험, 실패율과 순위 변화 |
| `decision.json`, `strategy-lock.json` | 선택 또는 보류 근거, 후속 과제와 파일 해시 |
| `hypotheses.json`, `results.json` | 증명을 읽은 뒤 비교한 국소 가설과 계산 결과 |
| `paper.html`, `paper.md` | 수식과 Lean 근거가 포함된 한국어 해설 |
| `evidence.json` | 절별 인용 선언과 원문 위치 |

## 3. 입증과 반례 탐색을 따로 비교하기

`sides`는 같은 문제에서 양쪽 연구 계획을 따로 세우고, 별도 모델 호출로 두 제안의 한계를 심사합니다. 이 명령은 연구 계획과 판정까지 생성합니다.

```sh
CLI=rea-math/scripts/cli.js
node "$CLI" sides output/isp/src Solution.lean Solution.not_ISP my-sides
node "$CLI" audit-sides my-sides
cat my-sides/referee/verdict.json
```

각 방향의 결과는 `prove/`와 `refute/`에 저장됩니다. 한쪽을 해설로 이어 가려면 해당 폴더에 `resume`을 실행하세요. 수치 모형을 만들기 어려운 문제에서는 실험을 생략하거나 선택을 보류할 수 있습니다.

## Codex 스킬로 사용하기

이 프로젝트의 표시 이름은 **REA-math**, 스킬 호출명은 `$rea-math`입니다. 아직 설치하지 않았다면 `rea-math` 폴더를 `~/.codex/skills/` 아래에 복사하세요. 설치 후 Codex에서 다음과 같이 요청할 수 있습니다.

> $rea-math 이 프로젝트의 Solution.not_ISP를 8.0으로 해설해 줘. 해설을 읽기 전에 풀 수 있는 문제도 만들어 줘. 핵심 선택이 필요한 이유와 실제 사용처를 확인하고 여섯 단계로 읽을 수 있게 만들어 줘.

[스킬 지침](rea-math/SKILL.md) · [명령별 실행 절차](rea-math/references/paper.md) · [전략 실험 규격](rea-math/references/strategy.md) · [국소 실험 규격](rea-math/references/experiments.md)

## 검증 범위

- 실패율은 선택한 유한 모형과 표본에서 조건을 위반한 비율입니다. 정리의 참일 확률이나 연구 전략의 성공 확률로 해석할 수 없습니다.
- 동봉된 사례에서 전략 실험의 조건 12,105건을 별도 행렬 계산과 대조하고, 전략 및 국소 실험의 실패 사례 176건을 Lean 4.34.1로 확인했습니다.
- 5.0 원증명은 4.0과 입력 13개 파일이 같아 기존 Lean 실행 기록을 재사용했습니다. `audit-paper`는 기록과 인용을 검사합니다. 한국어 해설의 모든 수학적 주장은 별도의 검토가 필요합니다.
- 모델을 다시 호출하면 전략과 원고가 달라질 수 있습니다. 사전 입력을 제한해도 모델이 학습 중 해당 문제를 접했을 가능성은 남습니다.

## 개발 및 출처

```sh
node rea-math/scripts/cli.js --help
for t in check trials paper strategy six seven eight; do
  node "rea-math/tests/$t.js" || exit 1
done
```

GitHub 첫 공개 버전은 `v0.1`입니다. 실험 기록과 해설에서 4.0과 5.0은 각 실험에 사용한 분석 방식의 버전을 가리킵니다. 기존 검증 기록과 배포 당시 PDF에는 이전 프로젝트 이름인 `rea-tao-proof`가 남아 있습니다. 동봉한 Anthropic 소스의 이용 조건과 출처는 [LICENSE](output/isp/LICENSE)와 [NOTICE](output/isp/NOTICE)를 참조하세요.

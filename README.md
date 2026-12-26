# REA-lean4

Lean 4 증명을 읽고 **왜 이런 증명 전략과 정의가 필요했는지** 설명하는 한국어 해설 논문을 만듭니다. Codex 스킬과 명령줄 도구로 사용할 수 있습니다.

[첫 공개 릴리스 v0.1](https://github.com/foldablezombie/REA-lean4/releases/tag/v0.1) · [Codex 스킬 다운로드](https://github.com/foldablezombie/REA-lean4/releases/download/v0.1/REA-lean4-v0.1-skill.zip) · [전체 예제 포함 ZIP](https://github.com/foldablezombie/REA-lean4/releases/download/v0.1/REA-lean4-v0.1.zip)

## 테렌스 타오의 아이디어 — 이 증명을 어떻게 떠올릴 수 있었을까?

테렌스 타오는 [불변부분공간 문제의 해설을 소개한 블로그 글](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)에서 AI가 쓴 5쪽짜리 증명을 읽고 35쪽의 해설을 쓰게 된 과정을 설명합니다. 타오는 여러 선택이 가능한 지점마다 멈춰, 다른 길을 택하면 어디까지 갈 수 있고 무엇이 막히는지 보여 줍니다.

가령 무한차원 반례를 유한차원 행렬의 극한으로 만들려면 **왜 대각행렬보다 멱영 조르당 블록에서 시작하는 편이 유리할까요?** 3차원에서 고유값이 모두 다른 대각행렬의 불변부분공간은 영공간과 전체 공간을 포함해 8개입니다. 같은 차원의 멱영 조르당 블록 하나에는 4개뿐입니다. 타오는 불변부분공간이 적고 작은 섭동에 민감하다는 점에서 이 블록이 반례를 찾기에 유리하다고 설명합니다.

## Lean 4와 REA가 만나는 지점

[Lean 4](https://lean-lang.org/doc/reference/latest/)에서는 정의와 가정, 보조정리를 조합해 증명을 구성하고 커널이 그 증명을 검사합니다. [REA(Reverse Engineer Anything)](https://github.com/morluto/rea)는 완성된 소프트웨어에서 구성 요소와 그 관계를 추적해 작동 원리를 복원합니다. REA-lean4는 이 역설계 방법을 수학에 적용해 **같은 증명의 의존 관계를 양방향으로 읽습니다.**

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4를 통한 구성과 검증}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{REA를 통한 규칙 복원}}
$$

여기서 $G$는 가정과 보조정리를 결합하는 규칙이고, $X$는 그렇게 완성한 형식 증명입니다. $\hat{G}$는 증명에서 거꾸로 추론한 규칙입니다. 같은 증명에 이르는 발상은 여럿일 수 있습니다. 그래서 복원한 규칙을 **다른 문제에서도 시험해 볼 수 있는 가설**로 다룹니다.

예를 들어 Lean 코드에서 어떤 보조정리가 쓰였는지 확인한 다음, 그 가정을 약화하면 어느 추정이 처음 깨지는지 계산해 볼 수 있습니다. 그 실패 사례는 원래 가정이 어떤 역할을 하는지 설명하는 근거가 됩니다.

REA-lean4는 먼저 모델에 문제만 보여 주고 여러 전략을 비교한 뒤 선택 근거를 저장합니다. 그다음 실제 증명을 공개해 처음 예상과 달라진 지점을 해설합니다. 이렇게 하면 증명을 읽기 전에 떠올린 발상과 읽은 뒤에 이해한 발상을 구분할 수 있습니다.

[비교 보고서 PDF](output/v5/comparison.pdf) · [대화형 보고서](output/v5/index.html) · [해설 논문 PDF](output/v5/targeted/paper.pdf) · [전략 실험실](output/v5/isp/pathways.html)

## 먼저 예제 살펴보기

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

## 2. 자신의 Lean 증명으로 해설 만들기

먼저 동봉된 예제로 입력만 준비해 볼 수 있습니다. 이 단계에는 모델 호출이 없습니다.

```sh
CLI=rea-lean4/scripts/cli.js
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
node rea-lean4/scripts/cli.js paper output/isp/src Solution.lean Solution.not_ISP my-paper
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
CLI=rea-lean4/scripts/cli.js
node "$CLI" sides output/isp/src Solution.lean Solution.not_ISP my-sides
node "$CLI" audit-sides my-sides
cat my-sides/referee/verdict.json
```

각 방향의 결과는 `prove/`와 `refute/`에 저장됩니다. 한쪽을 해설로 이어 가려면 해당 폴더에 `resume`을 실행하세요. 수치 모형을 만들기 어려운 문제에서는 실험을 생략하거나 선택을 보류할 수 있습니다.

## Codex 스킬로 사용하기

이 프로젝트의 표시 이름은 **REA-lean4**, 스킬 호출명은 `$rea-lean4`입니다. 아직 설치하지 않았다면 `rea-lean4` 폴더를 `~/.codex/skills/` 아래에 복사하세요. 설치 후 Codex에서 다음과 같이 요청할 수 있습니다.

> $rea-lean4 이 프로젝트의 Solution.not_ISP를 분석해 줘. 결론을 가리고 연구 전략을 먼저 비교한 다음 실제 Lean 증명과 달라진 지점을 한국어 해설로 써 줘.

[스킬 지침](rea-lean4/SKILL.md) · [명령별 실행 절차](rea-lean4/references/paper.md) · [전략 실험 규격](rea-lean4/references/strategy.md) · [국소 실험 규격](rea-lean4/references/experiments.md)

## 검증 범위

- 실패율은 선택한 유한 모형과 표본에서 조건을 위반한 비율입니다. 정리의 참일 확률이나 연구 전략의 성공 확률로 해석할 수 없습니다.
- 동봉된 사례에서 전략 실험의 조건 12,105건을 별도 행렬 계산과 대조하고, 전략 및 국소 실험의 실패 사례 176건을 Lean 4.34.1로 확인했습니다.
- 원증명은 4.0과 입력 13개 파일이 같아 기존 Lean 실행 기록을 재사용했습니다. `audit-paper`는 기록과 인용을 검사합니다. 한국어 해설의 모든 수학적 주장은 별도의 검토가 필요합니다.
- 모델을 다시 호출하면 전략과 원고가 달라질 수 있습니다. 사전 입력을 제한해도 모델이 학습 중 해당 문제를 접했을 가능성은 남습니다.

## 개발 및 출처

```sh
node rea-lean4/scripts/cli.js --help
for t in check trials paper strategy; do
  node "rea-lean4/tests/$t.js" || exit 1
done
```

GitHub 첫 공개 버전은 `v0.1`입니다. 실험 기록과 해설에서 4.0과 5.0은 각 실험에 사용한 분석 방식의 버전을 가리킵니다. 기존 검증 기록과 배포 당시 PDF에는 이전 프로젝트 이름인 `rea-tao-proof`가 남아 있습니다. 동봉한 Anthropic 소스의 이용 조건과 출처는 [LICENSE](output/isp/LICENSE)와 [NOTICE](output/isp/NOTICE)를 참조하세요.

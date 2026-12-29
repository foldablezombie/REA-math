<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**Lean 4 증명을 읽는 수학적 디컴파일러**　<sub>v0.2.1</sub>

Codex　·　Claude Code　·　Gemini CLI

Lean 증명에서 수학적 발상이 탄생하는 과정을 역공학합니다.

[English](../README.md)　·　**한국어**　·　[日本語](README_ja.md)　·　[简体中文](README_zh.md)

[작업 화면 열기](../rea-math/REA-math.html) · [빠른 시작](#빠른-시작) · [사례](#사례) · [해설 논문 예시](../output/i18n-test/palette-fixed/paper.ko.md) · [PROOF.md](../output/i18n-test/palette-fixed/PROOF.ko.md) · [벤치마크](#벤치마크)

[**v0.2.1**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1)　[전체판 다운로드](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)　·　[에이전트 플러그인](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-plugin.zip)　·　[스킬](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-skill.zip)　·　[체크섬](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/SHA256SUMS.txt)

</div>

| Lean 4 원문 | 왜 이 한 줄이 필요할까? |
|---|---|
| [`set τ' : ℝ := min …`](../output/v8/isp/src/Minimal/Construction.lean#L104) | 단계의 크기를 절반으로 줄여도 오차는 **48배**로 증폭될 수 있습니다. 이 예제에서 두 값 중 작은 쪽을 택해야 앞서 확보한 하한을 지킬 수 있습니다. |

**증명 전략과 원문 의존 관계, 미해결 항목을 추적합니다.**

## Lean 증명 역공학

REA-math는 증명의 전체 전략, 중간 제약과 단순한 대안이 실패하는 이유를 역공학합니다. 각 단계에서 근거가 되는 Lean 선언, 계산 결과와 남은 불확실성을 확인할 수 있습니다.

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex
node rea-math/scripts/cli.js audit-reverse ./analysis
```

`report.html`에서 역공학 결과를 바로 확인하세요. `paper.html`은 해설 논문이고 `PROOF.md`는 원문 색인입니다. `audit-reverse`는 저장한 근거를 오프라인에서 대조합니다. 커널 검증은 별도로 진행합니다.

## 하나의 증명, 네 가지 언어

REA-math는 Lean 증명을 영어로 한 번 역공학합니다. 보고서와 해설 논문은 영어로 열리며 한국어·일본어·중국어 간체 번역본을 포함합니다. 상단 메뉴에서 오프라인으로 언어를 바꿀 수 있고, 두 페이지를 오갈 때도 선택이 유지됩니다.

| Lean 4 | HTML | Markdown |
|---|---|---|
| 자연수 부등식의 추이성 | [보고서](../output/i18n-test/chain-fixed/report.html) | [해설 논문](../output/i18n-test/chain-fixed/paper.ko.md) |
| 삼각형의 간선 색칠 | [보고서](../output/i18n-test/palette-fixed/report.html) | [해설 논문](../output/i18n-test/palette-fixed/paper.ko.md) |

번역에는 집필 서비스 호출이 추가됩니다. 영어만 필요하면 `--lang en`, 영어와 한국어만 필요하면 `--lang ko`를 사용하세요. 기존 역공학 결과를 보존하면서 새 폴더에 번역본을 만들려면 다음 명령을 실행하세요.

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex
```

Lean 증명 두 건에서 266개 구절을 대조했습니다. 영어 원문 해시와 보호한 수식·식별자, Lean 인용을 확인하고 390px와 1280px 화면에서 언어 전환과 페이지 이동을 검사했습니다. 소유격을 변수로 잘못 인식한 6개 구절을 수정했습니다. 번역의 자연스러움과 수학적 타당성은 별도 검토가 필요합니다. [검증 기록](../output/i18n-test/verification.json)

## 빠른 시작

Node.js 22 이상과 Python 3.9 이상을 준비하고 저장소 루트에서 실행하세요. 터미널에 표시되는 로컬 주소를 브라우저에서 엽니다. 서버는 Ctrl+C로 종료합니다.

```sh
node rea-math/scripts/studio.js
```

**내 증명 불러오기**　**새 분석**에서 Lean 파일이나 프로젝트 폴더를 선택하고 추천 정리의 명제를 확인합니다. **로컬에서 탐색**을 누르면 이름 기반 의존 관계, 선언 위치, 원문 행 대조를 계정 없이 사용할 수 있습니다. [Example.lean](../examples/order/Example.lean)이나 `output/v8/isp/src` 폴더의 `Solution.not_ISP`로 시작하세요.

**해설 생성하기**　로그인한 집필·검토 도구와 해설 언어를 선택하고 전송에 동의한 뒤 **해설 생성**을 누릅니다. 선택한 Lean 파일은 로컬 서버에, 분석 단계에 필요한 자료는 선택한 서비스에 전송됩니다. 비용이 발생할 수 있습니다. 결과는 `rea-books/run-…/book`에 저장되고 생성 직후 `audit-reverse`이 실행됩니다.

**오프라인 사용**　프로젝트를 내려받은 뒤 [REA-math.html](../rea-math/REA-math.html)을 열면 모형 5개와 로컬 분석, 저장된 보고서를 볼 수 있습니다. GitHub에서는 소스가 표시됩니다. **기록 열기**로 `evidence.json`을 읽거나 **보고서 폴더 열기**로 논증 구조와 유한 실험 기록까지 불러오세요. 폴더를 열면 저장한 번역본도 함께 불러옵니다. 불러온 기록은 따로 대조해야 합니다.

**검증 → 보고서 파일 대조**　제공된 SHA-256 목록과 파일을 대조합니다. 폴더 안에서 기록이 일치하는지만 확인합니다.

### 에이전트에서 바로 요청하기

```text
이 저장소에서 증명을 역공학하고 핵심 추론마다 원문 근거를 제시해 줘. Solution.not_ISP · output/v8/isp/src/Solution.lean
```

### 집필과 검토에 사용할 서비스 선택

로그인한 CLI를 하나 고르세요. 한 서비스만 쓸 때는 `--reviewer`를 생략합니다. `--provider claude --reviewer gemini`를 쓰면 Claude가 집필하고 Gemini가 검토합니다. 각 서비스에 해당 단계에 필요한 자료가 전송되며 비용이 발생할 수 있습니다.

| 도구 | 저장소 최상위에서 스킬 설치 | 새 세션에서 호출 |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | `rea-math` 스킬로 해설해 달라고 요청 |

[스킬과 플러그인 설치 안내](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

<details>
<summary>명령줄에서 예제를 준비하거나 새 해설 만들기</summary>

최초 전략 비교에는 문제문만 사용합니다. 대안을 기록한 뒤에 증명 분석을 진행합니다.

```sh
node rea-math/scripts/cli.js decompile output/v8/isp/src Solution.lean Solution.not_ISP ./preview --provider gemini --lang ko --ui-lang ko --until directions
node rea-math/scripts/cli.js resume-reverse ./preview
node rea-math/scripts/cli.js audit-reverse ./preview
node rea-math/scripts/studio.js ./preview
```

</details>

## 오차를 매번 절반으로 줄이면 충분할까?

[Anthropic의 불변부분공간 문제 증명](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)은 유한차원 단계를 하나씩 쌓아 연산자를 만듭니다. 다음 단계에서 변화의 크기를 정할 때 두 조건을 동시에 요구합니다.

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**작은 변화도 큰 오차를 낼 수 있습니다.** 첫 조건은 허용량을 절반으로 줄입니다. 그런데 [오차 추정식](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)에는 단계마다 커질 수 있는 $24L$이 곱해집니다. 둘째 조건은 증폭된 오차를 제한해 앞서 얻은 양의 하한을 지킵니다.

![절반인 1/16을 택하면 48배 한 값이 3으로 상한을 넘습니다. 1/3072를 택하면 정확히 1/64입니다.](../docs/error-budget.svg)

$1/16$로 줄여도 오차 추정값은 **허용 한도의 192배**입니다. 두 조건이 각각 허용하는 최댓값 중 작은 쪽을 고르면 $1/3072$입니다. 이 선택이 [Lean 원문의 `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108)에 나타납니다.

<details>
<summary>무한히 반복해도 앞에서 얻은 하한은 어떻게 지킬까요?</summary>

양의 하한 $\mu_b$를 얻은 단계 $b$를 고정합니다. 이후 각 단계에서 그때까지 얻은 하한의 최솟값은 $\mu_b$ 이하입니다. 따라서 바로 다음 오차는 이 하한의 $1/8$ 이하이고, 그다음은 $1/16$, 이어서 $1/32$ 이하입니다.

$$
\sum_{j=0}^{k-1}\gamma_{b+1+j}
\le \mu_b \sum_{j=0}^{k-1} 2^{-(j+3)}
\le \frac{\mu_b}{4}.
$$

[Lean 보조정리 `sum_gam_le`](../output/v8/isp/src/Minimal/Tower.lean#L152-L165)는 임의의 유한 부분합을 제한합니다. 몇 단계를 더 진행하더라도 이 오차들의 합은 기준 하한의 4분의 1을 넘지 않습니다.

</details>

## 사례

| 수학적 질문 | 살펴볼 발상 | 원문과 결과 |
|---|---|---|
| 연산자 하나로 자명하지 않은 닫힌 불변부분공간을 모두 배제하려면? | **함수해석학 · 8.0** — 유한 블록에서 얻은 하한을 극한에서도 지키는 방법을 따라갑니다. | [Lean](../output/v8/isp/src/Solution.lean) · [첫 전략](../output/v8/isp/proof/00-entry.md) · [극한](../output/v8/isp/proof/08-limit.md) |
| 사슬의 마지막을 왜 열어 둘까? | **선형대수학 · 8.0** — 같은 증명에서 가져온 세 가지 유한 모형을 비교합니다. 고리를 닫으면 멱영성이 사라집니다. | [실험](../rea-math/REA-math.html#entry/read) · [계산](../output/v8/isp/proof/02-chain.md) |
| 특정 색 수에서 얻은 하한을 충분히 큰 모든 색 수로 어떻게 확장할까? | **조합론 · 5.0 기록** — 에르되시 183번 문제의 재귀적 채색과 인접 단계 사이의 빈틈을 메우는 논증을 읽습니다. | [OpenAI Lean 원문](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) · [해설](../output/ramsey/rea/paper.md) |
| 중간항은 어떻게 사라질까? | `Example.chain` → `Example.bridge` | [Example.lean](../examples/order/Example.lean) · [Bridge.lean](../examples/order/Bridge.lean) |

보관된 해설과 검토 기록은 한국어이며 검산값을 보존하기 위해 당시 프로젝트 이름을 유지합니다. 첫 두 사례는 하나의 증명을 다룹니다. 세 번째는 이전 버전의 사례로 8.0 평가에서 제외했습니다.

## 작동 원리

[테렌스 타오의 블로그](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)와 [해설 논문](https://arxiv.org/abs/2612.21477v2)은 독자가 어떻게 이 구성을 스스로 떠올릴 수 있을지 묻습니다. REA-math는 이 질문에 완성된 결과물에서 구성 규칙을 복원하는 [REA](https://github.com/morluto/rea)의 방법을 적용합니다.

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4를 통한 구성과 검증}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{REA를 통한 규칙 복원}}
$$

$G$는 정의와 보조정리를 엮어 증명 $X$를 만드는 규칙입니다. 같은 증명을 설명하는 전략 $\hat{G}$는 여럿일 수 있습니다. 복원한 동기는 각 단계가 왜 필요한지 설명하기 위한 해석 가설입니다. 실제 저자가 어떤 생각을 했는지는 알 수 없습니다.

1. **명제에서 시작합니다.** 증명을 보기 전에 여러 전략을 세우고 각 전략을 기각할 조건을 기록합니다.
2. **근거를 추적합니다.** 각 선택이 쓰이는 위치를 찾고, 적절한 경우 유한 모형으로 대안을 비교합니다. 판별이 어려우면 미결로 남깁니다.
3. 별도 검토 단계에서 복원한 논증을 Lean 원문과 수치 기록에 대조합니다. 근거가 부족하면 더 넓은 원문과 계산 기록으로 다시 검토합니다.

### 한 가지 선택을 읽는 여섯 단계

| 깊이 | 앞에서 본 오차 예시 |
|---|---|
| L5 · 동기 | 무한히 많은 단계가 지나도 무엇이 남아야 할까? 양의 하한입니다. |
| L4 · 전략 | 앞으로 쌓일 모든 오차에 하한의 일부만 배정합니다. |
| L3 · 개념 | 작은 변화도 증폭되면 큰 오차를 낼 수 있습니다. |
| L2 · 보조정리 | `Level.exists_next`가 두 조건을 만족하는 다음 단계를 제공합니다. |
| L1 · 추론 | 허용 오차를 $24L$로 나누고 이전 허용량의 절반과 비교합니다. |
| L0 · 원문 | [`Link.τ_half`와 `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

### 결과물

| 목적 | 저장된 예제 |
|---|---|
| 증명 구조 복원 | `report.html` · `paper.html` |
| 발상 하나와 연결된 Lean 선언, 실패한 대안 찾기 | [PROOF.md](../output/v8/isp/PROOF.md) → [발상 순서](../output/v8/isp/proof/timeline.md) → [개별 선택](../output/v8/isp/proof/05-budget.md) |
| 근거와 미해결 문제 살펴보기 | [evidence.json](../output/v8/isp/evidence.json) · [open.json](../output/v8/isp/open.json) |

`PROOF.md`는 필요한 발상만 골라 읽을 수 있는 프로젝트 내부 색인입니다. 에이전트는 해당 항목에서 인용한 선언까지 추적할 수 있습니다. 탐색기에서는 **기록 열기**를 눌러 `evidence.json`을 불러옵니다.

## 벤치마크

8.0 실험에서는 [증명 한 건](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)의 13개 파일, 3,713행에서 주석을 제거했습니다. 각 검사는 서로 다른 대상을 측정합니다.

| 검사 | 저장된 결과 |
|---|---|
| 발상에서 목표 정리까지 이어지는 경로 | 11/11 추적 |
| 독립 구현으로 유한 계산 대조 | 903/903 일치 |
| Lean으로 확인한 구체적 수치 실패 사례 | 9개 |

[평가 방법과 한계](../benchmarks/v8/README.md) · [저장된 비교](../output/v8/index.html) · [검산 기록](../output/v8/verification.json)

아래 명령으로 저장된 검사를 오프라인에서 재실행합니다. 기본 실행에서는 타오의 논문을 다시 채점하지 않고 PDF에 대해 저장된 대조 기록을 확인합니다.

```sh
node benchmarks/v8/verify.js
```

## 자주 묻는 질문

<details>
<summary>모델에 파일이 전송되나요? Lean 설치가 필요한가요?</summary>

브라우저의 선언 미리보기는 로컬에서 처리합니다. 해설 생성 명령은 설정한 제공자에게 자료를 전송합니다. 예제와 저장 기록 검산은 Lean 없이 실행할 수 있습니다. Lean 추적이 없을 때는 선언 이름에서 의존 관계를 추정하고 그 사실을 표시합니다.

</details>

<details>
<summary>언어는 어떻게 바꾸나요?</summary>

보고서와 해설 논문은 영어로 열립니다. 상단 메뉴에서 한국어·일본어·중국어 간체로 본문을 바꿀 수 있습니다. 기본 설정인 `--lang all`은 하나의 영어 분석을 세 언어로 번역하며 선택한 집필 서비스에 추가 요청을 보냅니다. 영어만 필요하면 `--lang en`, 영어와 한국어만 필요하면 `--lang ko`를 사용합니다. `--ui-lang`으로 명령줄 안내 언어를 정합니다. [언어 안내](../docs/languages.md)

</details>

<details>
<summary>분석할 증명을 제안하거나 오류를 알리려면 무엇이 필요한가요?</summary>

새 사례에는 공개 저장소, 커밋, Lean 파일, 정리 이름과 이해하고 싶은 단계를 적어 주세요. 오류를 알릴 때는 관련 `proof/*.md` 항목과 원문 행을 적고 가능하면 반례도 첨부해 주세요. 공유 전에 비공개 정보를 제거하세요.

</details>

## 프로젝트 소식

**v0.2.1**　기본 실행은 Lean에서 증명 구조를 직접 복원합니다. 기존 분석 기록도 열 수 있습니다.

[REA-video](https://github.com/JuneYaooo/rea-video)에서 사례 비교 방식과 독자용·에이전트용 결과물 구분, 단계별 검토 방식을 참고했습니다. [설계 기록](../output/rea-video-review.md) · [개발자 안내](../docs/languages.md) · [증명 라이선스](../output/v8/isp/LICENSE) · [고지](../output/v8/isp/NOTICE)

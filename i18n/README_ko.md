<div align="center">

[English](../README.md) · **한국어** · [日本語](README_ja.md) · [简体中文](README_zh.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../docs/wordmark-dark.svg">
  <img src="../docs/wordmark-light.svg" width="240" alt="REA-math">
</picture>

**Lean이 증명합니다.<br>REA-math가 이유를 설명합니다.**

수학적 발상을 복원하고, 대안을 실험하고, 근거를 추적합니다.

</div>

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4를 통한 구성과 검증}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{REA를 통한 규칙 복원}}
$$

<div align="center">

**이 Lean 증명에서 더 간단한 두 방법은 왜 실패할까요?**<br>에르되시–세케레시 정리

<a href="../docs/erdos-szekeres/README.md">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/erdos-szekeres/ko.svg">
    <img src="../docs/erdos-szekeres/ko.gif" width="680" alt="4, 2, 6에서 앞의 작은 수 개수에 1을 더하면 길이가 3으로, 1, 5, 3에서 연속된 수만 고르면 1로 나옵니다. 중간 수를 건너뛰면 두 경우 모두 최장 증가 부분수열의 길이는 2입니다.">
  </picture>
</a>

REA-math가 **수열 27개에 세 가지 규칙**을 적용했습니다. 한 방법은 길이를 부풀리고, 다른 방법은 건너뛸 수 있는 경우를 놓칩니다.

[**내 증명 분석하기 →**](https://foldablezombie.github.io/REA-math/ko/guide/#setup) · [실험 기록 (EN)](../docs/erdos-szekeres/README.md) · [Lean 원문](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Archive/Wiedijk100Theorems/AscendingDescendingSequences.lean#L39-L60)

[`v0.2.8`](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · 소스 **v0.2.10-dev** · `Lean 4` · `Codex` · `Claude Code` · `Gemini CLI`

</div>

## 빠른 시작

### 에이전트에서 바로 요청하기

```text
https://github.com/foldablezombie/REA-math 저장소에서 REA-math를 설치하고 ./Solution.lean의 Solution.main을 역공학해줘. 더 단순한 전략이 실패하는 이유와 각 추론의 Lean 근거를 보여줘.
```

경로와 정리 이름은 분석할 대상에 맞게 바꾸세요.

### [Studio 다운로드](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

Node.js 22 이상과 Python 3.9 이상을 준비하고 저장소 루트에서 실행하세요. 터미널에 표시되는 로컬 주소를 브라우저에서 엽니다. 서버는 Ctrl+C로 종료합니다.

```sh
node rea-math/scripts/studio.js
```

**내 증명 불러오기**　**새 분석**에서 Lean 파일이나 프로젝트 폴더를 선택하고 추천 정리의 명제를 확인합니다. **로컬에서 탐색**을 누르면 이름 기반 의존 관계, 선언 위치, 원문 행 대조를 계정 없이 사용할 수 있습니다. [Example.lean](../examples/order/Example.lean)이나 `output/v8/isp/src` 폴더의 `Solution.not_ISP`로 시작하세요.

**해설 생성하기**　로그인한 집필·검토 도구와 해설 언어를 선택하고 전송에 동의한 뒤 **해설 생성**을 누릅니다. 선택한 Lean 파일은 로컬 서버에, 분석 단계에 필요한 자료는 선택한 서비스에 전송됩니다. 비용이 발생할 수 있습니다. 결과는 `rea-books/run-…/book`에 저장되고 생성 직후 `audit-reverse`이 실행됩니다.

**[모델 없이 탐색하기](https://foldablezombie.github.io/REA-math/studio.html?lang=ko#new)** · Lean 파일이나 폴더를 선택하면 브라우저가 의존 관계를 추정합니다. 저장한 보고서 폴더를 열면 복원된 논증도 볼 수 있습니다. 웹 작업 공간에서 로컬 탐색을 할 수 있습니다. 새 분석을 생성하려면 컴퓨터에서 Studio를 실행하고 로그인한 서비스를 선택하세요.

<details>
<summary>작업 공간에서 Lean 파일을 열고 저장한 분석의 근거를 확인하는 과정</summary>

![작업 공간에서 Lean 파일을 열고 저장한 분석의 근거를 확인하는 과정](../docs/rea-math-workspace.gif)

**오프라인 사용**　프로젝트를 내려받은 뒤 [REA-math.html](../rea-math/REA-math.html)을 열면 모형 5개와 로컬 분석, 저장된 보고서를 볼 수 있습니다. GitHub에서는 소스가 표시됩니다. **기록 열기**로 `evidence.json`을 읽거나 **보고서 폴더 열기**로 논증 구조와 유한 실험 기록까지 불러오세요. 폴더를 열면 저장한 번역본도 함께 불러옵니다. 불러온 기록은 따로 대조해야 합니다.

**검증 → 보고서 파일 대조**　제공된 SHA-256 목록과 파일을 대조합니다. 폴더 안에서 기록이 일치하는지만 확인합니다.

</details>

<details>
<summary>스킬 설치와 CLI 사용법</summary>

[**v0.2.8**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8)　[전체판 다운로드](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)　·　[에이전트 플러그인](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-plugin.zip)　·　[스킬](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-skill.zip)　·　[체크섬](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/SHA256SUMS.txt)

| 도구 | 저장소 최상위에서 스킬 설치 | 새 세션에서 호출 |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | `rea-math` 스킬로 해설해 달라고 요청 |

[스킬과 플러그인 설치 안내](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

저장소나 전체판 ZIP의 최상위 폴더에서 실행합니다. 예제 생성은 선택한 서비스를 호출합니다. 감사는 저장된 기록을 오프라인으로 대조합니다.

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex
node rea-math/scripts/cli.js audit-reverse ./analysis
```

로그인한 CLI를 하나 고르세요. 한 서비스만 쓸 때는 `--reviewer`를 생략합니다. `--provider claude --reviewer gemini`를 쓰면 Claude가 집필하고 Gemini가 검토합니다. 각 서비스에 해당 단계에 필요한 자료가 전송되며 비용이 발생할 수 있습니다.

</details>

## 일반 AI에 설명을 요청하면 어디까지 알 수 있을까요?

같은 모델에 같은 정리를 두 번에 나눠 물었습니다. 일반 AI도 증명 전략을 맞히고 반례를 찾았습니다. REA-math는 여기에 더해 세 규칙을 같은 다섯 가지 조건으로 검사하고, 각각 어떤 조건에서 실패했는지 기록했습니다.

Lean 증명은 각 위치에서 끝나는 최장 증가 부분수열과 최장 감소 부분수열의 길이를 한 쌍으로 묶습니다. 애니메이션은 증가하는 쪽을 보여 줍니다. 기록한 길이만큼 실제로 수를 고를 수 있어야 하고, 뒤에 더 큰 수가 나오면 이어 붙일 수 있어야 합니다.

| 각 위치에서 길이를 구하는 규칙 | 실패 | 실험으로 확인한 점 |
| :--- | :---: | :--- |
| 앞에 있는 작은 수의 개수에 1 더하기 | 8/27 | `4, 2, 6`에서 4와 2는 모두 6보다 작지만, 4 다음에 2가 오므로 둘 다 쓸 수 없습니다. |
| 연속된 수만 고르기 | 8/27 | `1, 5, 3`에서는 5 다음에 값이 작아집니다. 5를 건너뛰면 `1 → 3`으로 이어집니다. |
| 그 위치에서 끝나는 가장 긴 증가 부분수열 찾기 | 0/27 | 그 길이의 부분수열을 실제로 만들 수 있고, 뒤에 더 큰 수가 오면 이어 붙일 수 있습니다. |

감소하는 경우도 함께 검사했습니다. 유한한 사례만으로 정리 전체가 증명되지는 않습니다. 이번 실험에서 REA-math는 모델을 14회, 비교 대상은 2회 호출했습니다.

[두 예측과 프롬프트, 비용 비교 (EN)](../docs/erdos-szekeres/README.md#same-model-two-workflows)

## 수학적 발상을 복원하는 과정

**이 단계에서 무엇을 해결해야 했을까요? 어떤 단서로 이 방법을 떠올릴 수 있을까요? 더 쉬운 방법으로는 어디까지 풀릴까요?**

1. **예측**　명제와 정의만 보고 풀이를 기록합니다.
2. **발상 복원**　증명을 읽고 각 선택의 단서를 찾습니다.
3. **대안 실험**　더 단순한 규칙과 비교할 필요가 있으면 같은 입력으로 검사하고 반례를 기록합니다.
4. **근거 연결**　해설을 Lean 원문의 해당 줄과 연결합니다.
5. **검토**　논리와 발상의 동기를 따로 평가합니다.

[발상 복원과 검토](../rea-math/references/motivated.md) · [리만 가설 관련 영문 해설](../output/rh-0.2.3-auto/paper.md)

## 6174 • 숨겨진 규칙을 거꾸로 찾기

<div align="center">

**Lean 증명 하나에서 찾은 규칙이 384개 입력을 설명합니다.**

**Lean 4 증명**　`kaprekar 10 6174 = 6174 := by decide`

6174의 숫자를 큰 순서로 놓고 거꾸로 쓴 수를 뺍니다. **7641 − 1467 = 6174**

<a href="https://foldablezombie.github.io/REA-math/ko/#kaprekar">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/kaprekar-384-ko.svg">
    <img src="../docs/kaprekar-384-ko.gif" width="580" alt="6174 = 999x + 90y에서 거꾸로 찾은 조건은 양 끝 차이 6, 가운데 차이 2입니다. 0000부터 9999까지 별도로 검사해 384개 입력을 확인했습니다.">
  </picture>
</a>

REA-math는 **6174**에서 거꾸로 출발합니다. 숫자를 큰 순서로 놓았을 때 양 끝의 차이는 **6**, 가운데 차이는 **2**여야 합니다.

결과가 6174가 되려면 양 끝의 차이 x와 가운데 차이 y가 999x + 90y = 6174를 만족해야 합니다. 양변을 9로 나누면 111x + 10y = 686이 됩니다.

0000부터 9999까지 별도로 검사해 보니 384개가 이 조건을 만족했습니다. 그중 27개는 0으로 시작합니다.

[384개 입력 모두 보기](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) · [**다른 수로 확인하기 →**](https://foldablezombie.github.io/REA-math/ko/#k-try)

</div>

[6174 · 7641 − 1467을 예상한 기록 보기 (EN) ↗](https://foldablezombie.github.io/REA-math/kaprekar/report.html#discovery-path) · [해설 6편의 해당 대목 비교 (EN)](../docs/preview/6174-comparison.md)

[**내 증명 분석하는 법 →**](https://foldablezombie.github.io/REA-math/ko/guide/#setup) · [자동 해설 읽기 (EN)](https://foldablezombie.github.io/REA-math/kaprekar/paper.html) · [Lean 근거 보기 (EN)](https://foldablezombie.github.io/REA-math/kaprekar/report.html)

## 증명 갤러리

| 증명과 원문 | 역공학으로 밝히는 내용 | 결과 |
|---|---|---|
| [불변부분공간 문제](../output/v8/isp/src/Solution.lean) | 타오와 비교하면 초고에서 무엇이 빠졌을까? | [4개 언어 요약](https://foldablezombie.github.io/REA-math/ko/invariant-subspace-problem/) · [보관본 · 한국어](../output/v8/isp/PROOF.md) |
| [삼각형의 간선 색칠](../output/i18n-test/palette-fixed/src/Example.lean) | 비트 하나가 어떻게 단색 삼각형을 막을까? | [보고서](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ko) · [해설 논문](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ko) · [근거](../output/i18n-test/palette-fixed/PROOF.ko.md) |
| [자연수의 순서](../output/i18n-test/chain-fixed/src/Example.lean) | 중간 부등식의 오른쪽 끝은 왜 c여야 할까? | [보고서](https://foldablezombie.github.io/REA-math/chain/report.html?lang=ko) · [해설 논문](https://foldablezombie.github.io/REA-math/chain/paper.html?lang=ko) · [근거](../output/i18n-test/chain-fixed/PROOF.ko.md) |
| [에르되시 문제 183번](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | 일부 색 개수에서 얻은 하한을 어떻게 전체로 확장할까? | [4개 언어 요약](https://foldablezombie.github.io/REA-math/ko/#ramsey) · [보관본 · 한국어](../output/ramsey/rea/paper.md) |

### [왜 비교할 비트를 바꿀까?](https://foldablezombie.github.io/REA-math/ko/)

세 규칙을 비교하세요. 가운데는 별도로 추가한 실험입니다. Lean 파일의 스위치는 첫째와 셋째 규칙에 해당합니다.

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

| 왜 비교할 비트를 바꿀까? | / 220 | 판단 |
|---|---:|---|
| 비교 없음 · (0, 1, 4) | 40 | 세 변의 색이 모두 1입니다. 주황색 점 하나가 반례 하나를 나타냅니다. |
| 하위 비트 · (0, 2, 8) | 12 | 0과 2는 모두 짝수입니다. 최하위 비트로 구분할 수 없어 세 변의 색이 모두 2가 됩니다. |
| 블록별 선택 · (0, 2, 8) | 0 | 블록 2를 상대할 때는 두 번째 비트를 씁니다. 0과 2가 구분되면서 변 2–8의 색이 0으로 바뀝니다. |

[Lean 원문](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [복원된 논증](../output/i18n-test/palette-fixed/paper.ko.md) → [미해결 항목](../output/i18n-test/palette-fixed/open.json)

**리만가설 사례**에서 여섯 독해 과제의 점수는 0.2.2 자동판 6/12점, 편집판 8/12점, 수동 편집 없이 생성한 0.2.3 자동판 **9/12점**이었습니다. 미해결 검토 항목은 세 건입니다. 언어와 분량이 다른 글을 모델이 평가한 결과이며, 이번 실행에서 Lean 증명을 독립 검증하지 않았습니다.

[**보고서 보기**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [**영문 해설 논문**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [**세 판 비교 보기**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

[보고서 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-en.zip) · [세 판 비교 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-comparison.zip) · [평가 방법](../benchmarks/v023/README.md)

## 작은 예로 보는 증명 역공학

꼭짓점 12개를 네 개씩 세 묶음으로 나누고 모든 꼭짓점 쌍을 선으로 잇습니다. 목표는 세 가지 색으로 선을 칠해 세 변의 색이 같은 삼각형이 하나도 생기지 않게 하는 것입니다. Lean은 주어진 색칠 규칙으로 삼각형 220개를 모두 검사합니다.

**그런데 왜 선의 반대쪽 꼭짓점이 어느 묶음에 속하는지에 따라 비교할 비트를 바꿨을까요?** 규칙을 하나씩 단순화해 보면 어떤 삼각형에서 문제가 생기는지 드러납니다.

[![비트 비교를 켜고 Lean 근거를 펼친 뒤 해설 논문에서 언어를 바꾸는 실제 화면](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/ko/#colour)

삼각형 220개 중 단색 삼각형이 **40 → 12 → 0개**로 줄어듭니다. 최하위 비트만 비교하면 (0, 2, 8)이 남습니다. 상대 블록에 따라 비트를 선택하면 나머지 12개까지 사라집니다.

| 사람을 위한 해설 | 에이전트용 색인 |
|---|---|
| [보고서 열기](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ko) · [해설 논문 읽기](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ko) | [PROOF.ko.md](../output/i18n-test/palette-fixed/PROOF.ko.md) · [색인 형식](../docs/proof-index.md) |

## REA-math의 출발점이 된 질문

테렌스 타오는 불변부분공간 문제를 다룬 [블로그](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)와 [해설 논문](https://arxiv.org/abs/2612.21477v2)에서 한 가지 질문을 던집니다. **완성된 증명을 보기 전이라면 어떻게 이런 구성을 떠올릴 수 있었을까요?**

REA-math는 Lean 증명에 같은 질문을 던집니다. 완성된 결과물에서 그 안에 담긴 규칙을 거꾸로 추적하는 [REA](https://github.com/morluto/rea)의 방법을 씁니다.

$G$는 정의와 보조정리를 엮어 증명 $X$를 만드는 규칙입니다. REA-math는 $X$에서 출발해 각 단계가 왜 필요한지 설명하는 전략 $\hat{G}$를 복원합니다. 같은 증명을 설명하는 전략은 여럿일 수 있습니다. 복원한 전략은 하나의 가설이며, 저자가 실제로 어떤 생각을 했는지는 알 수 없습니다.

## 같은 증명을 읽는 네 가지 방식

이제 타오가 다룬 불변부분공간 문제로 돌아가 보겠습니다. **왜 대각행렬 대신 이동 연산자에서 출발했을까요?** 주석을 제거한 Anthropic의 Lean 증명과 REA 8 초고, 타오의 해설을 비교했습니다. 초고는 타오의 해설을 참고해 수정하기 전의 원고입니다.

| 불변부분공간 문제 | 판단 |
|---|---|
| [Lean 원문](../output/v8/isp/src/Minimal/Blocks.lean#L42-L44) | `IsBlock t d` · `∀ f : ℂ[X], aeval t f x0 = 0 ↔ X ^ d ∣ f` |
| 직역 | 한 벡터에 다항식을 작용시켜 블록 전체를 생성한다. 이 벡터를 소멸시키는 다항식은 Xᵈ의 배수다. |
| [REA 초고](../output/v8/isp/reading.md#L47-L55) | 세 좌표 모형에서 순환 되먹임을 배제한다. 한 방향 사슬은 멱영성을 유지하면서 신호를 전달한다. |
| [타오의 해설](https://arxiv.org/pdf/2612.21477v2#page=10) · §8 | 고윳값이 서로 다른 대각행렬은 두 벡터의 지지가 겹쳐야 한다. 오른쪽 이동은 더 뒤의 좌표에 도달할 수 있다. d차원에서 두 예의 불변부분공간은 각각 2ᵈ개와 d+1개다. |

**부분 복원 · 사슬을 검사했지만 두 후보를 비교하는 이유가 빠졌다.** [타오와 비교 →](https://foldablezombie.github.io/REA-math/ko/invariant-subspace-problem/)

## Lean 원문에서 증명의 동기까지 여섯 단계

```mermaid
flowchart LR
    A["L0 · 원문"] --> B["L1 · 계산"] --> C["L2 · 보조정리"] --> D["L3 · 핵심 발상"] --> E["L4 · 전략"] --> F["L5 · 동기"]
```

1. **명제에서 시작합니다.** 증명을 보기 전에 여러 전략을 세우고 각 전략을 기각할 조건을 기록합니다.
2. **근거를 추적합니다.** 각 선택이 쓰이는 위치를 찾고, 적절한 경우 유한 모형으로 대안을 비교합니다. 판별이 어려우면 미결로 남깁니다.
3. 별도 검토 단계에서 복원한 논증을 Lean 원문과 수치 기록에 대조합니다. 근거가 부족하면 더 넓은 원문과 계산 기록으로 다시 검토합니다.

<details>
<summary>오차를 매번 절반으로 줄이면 충분할까?</summary>

[Anthropic의 불변부분공간 문제 증명](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)은 유한차원 단계를 하나씩 쌓아 연산자를 만듭니다. 다음 단계에서 변화의 크기를 정할 때 두 조건을 동시에 요구합니다.

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**작은 변화도 큰 오차를 낼 수 있습니다.** 첫 조건은 허용량을 절반으로 줄입니다. 그런데 [오차 추정식](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)에는 단계마다 커질 수 있는 $24L$이 곱해집니다. 둘째 조건은 증폭된 오차를 제한해 앞서 얻은 양의 하한을 지킵니다.

![절반인 1/16을 택하면 48배 한 값이 3으로 상한을 넘습니다. 1/3072를 택하면 정확히 1/64입니다.](../docs/error-budget.svg)

$1/16$로 줄여도 오차 추정값은 **허용 한도의 192배**입니다. 두 조건이 각각 허용하는 최댓값 중 작은 쪽을 고르면 $1/3072$입니다. 이 선택이 [Lean 원문의 `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108)에 나타납니다.

### 한 가지 선택을 읽는 여섯 단계

| 깊이 | 앞에서 본 오차 예시 |
|---|---|
| L5 · 동기 | 무한히 많은 단계가 지나도 무엇이 남아야 할까? 양의 하한입니다. |
| L4 · 전략 | 앞으로 쌓일 모든 오차에 하한의 일부만 배정합니다. |
| L3 · 개념 | 작은 변화도 증폭되면 큰 오차를 낼 수 있습니다. |
| L2 · 보조정리 | `Level.exists_next`가 두 조건을 만족하는 다음 단계를 제공합니다. |
| L1 · 추론 | 허용 오차를 $24L$로 나누고 이전 허용량의 절반과 비교합니다. |
| L0 · 원문 | [`Link.τ_half`와 `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

</details>

## [REA-math Bench](https://foldablezombie.github.io/REA-math/ko/benchmarks/)

증명 한 건에 대한 질문 8개를 모델이 판정한 기존 기록입니다. 초고는 2번과 3번에서 부분 충족이었습니다. 편집본은 타오를 참고했습니다. 이 수치로 일반적인 정확도를 추정할 수 없습니다.

| 해설 근거 평가 | 충족한 질문 | 남은 한계 |
|---|---|---|
| [초고](../output/v8/test-v8.json) | 6 / 8 | Q2 · Q3 |
| [타오 v2](../output/v8/test-tao.json) | 8 / 8 | — |
| [타오 참고 편집본](../output/v8/test-edited.json) | 8 / 8 | — |

**v0.2.1 · 근거와 한계**　당시 두 분석에는 미해결 항목이 있습니다. 색인 수치는 PROOF.md에 등장하는 선언 이름의 수입니다. 삼각형 검사는 유한한 세 규칙을 두 방식으로 구현해 660건을 대조합니다. **커널 재실행 없음**

| 증명 | 원문 경로 | 색인 선언 | 미해결 |
|---|---|---|---|
| [`SmallPalette.no_monochromatic`](../output/i18n-test/palette-fixed/PROOF.ko.md) | 5 / 5 | 5 / 5 | [2](../output/i18n-test/palette-fixed/open.json) |
| [`Example.chain`](../output/i18n-test/chain-fixed/PROOF.ko.md) | 3 / 3 | 2 / 2 | [1](../output/i18n-test/chain-fixed/open.json) |

Node.js 22 이상과 Python 3.9 이상으로 검사를 재현합니다. 원본도 확인하려면 pdftotext를 PATH에 추가하고 TAO_PDF에 v2 PDF 경로를 지정하세요. 기본값은 저장된 대조 기록을 사용합니다.

```sh
python3 benchmarks/recovery/check.py
python3 benchmarks/recovery/providers.py
```

[평가 방법](../benchmarks/recovery/README.md) · [결과](../benchmarks/recovery/results.json) · [서비스 비교](../benchmarks/recovery/providers.md)

저장된 Codex 분석에는 생성 시간, 토큰과 요금 기록이 없습니다. Claude와 Gemini에서 같은 조건으로 실행한 기록도 없습니다. 비교 도구는 동일한 입력과 사용량 기록을 지원합니다.

<details>
<summary>검증한 범위 · i18n</summary>

**v0.2.1 · 증명 두 건.** 언어 옵션 없이 실행해 영어로 열리는지, 세 번역본이 각 증명에서 같은 영어 원문 해시를 참조하는지 확인했습니다. 266개 구절을 대조하고 390px와 1280px 화면에서 검사했습니다. 영어 소유격 처리 오류가 있었던 6개 구절을 수정한 후 네 언어판을 다시 확인했습니다. 이 검사는 발행 과정의 일관성을 확인합니다. 수학적 동치와 번역의 자연스러움은 별도 검토가 필요합니다. [검증 기록](../output/i18n-test/verification.json)

</details>

<details>
<summary>이전 벤치마크 · 불변부분공간 문제</summary>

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

</details>

## 결과물 활용법

| 파일 | 용도 |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ko) | 경쟁 전략, 수치 반례, 원문 의존 경로와 미해결 항목을 확인합니다. |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ko) | 수학적 논증을 전개 순서대로 읽습니다. |
| [`PROOF.ko.md`](../output/i18n-test/palette-fixed/PROOF.ko.md) | AI 에이전트가 추론과 Lean 원문 위치, 검토 의견을 찾아볼 수 있는 색인입니다. |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | 분석의 출처와 검토가 끝나지 않은 주장을 확인합니다. |

[PROOF.ko.md](../output/i18n-test/palette-fixed/PROOF.ko.md) → [`SmallPalette.edge`](../output/i18n-test/palette-fixed/src/Example.lean#L10-L15) → [`open.json`](../output/i18n-test/palette-fixed/open.json) · [색인 형식](../docs/proof-index.md)

## 자주 묻는 질문

<details>
<summary>유한 계산으로 해설을 검증할 수 있나요?</summary>

검사한 경우에만 결론을 내릴 수 있습니다. 이름으로 추정한 의존 관계, 모델 판정, 커널이 검증한 명제는 근거의 성격이 다릅니다. 현재 두 예제 모두 검토할 항목이 남았습니다.

</details>

<details>
<summary>모델에 파일이 전송되나요? Lean 설치가 필요한가요?</summary>

브라우저의 선언 미리보기는 로컬에서 처리합니다. 해설 생성 명령은 설정한 제공자에게 자료를 전송합니다. 예제와 저장 기록 검산은 Lean 없이 실행할 수 있습니다. Lean 추적이 없을 때는 선언 이름에서 의존 관계를 추정하고 그 사실을 표시합니다.

</details>

<details>
<summary>언어는 어떻게 바꾸나요?</summary>

REA-math 0.2.8은 영어 원본만 기본으로 생성합니다. 요청한 경우에만 `--lang ko`, `--lang ja`, `--lang zh` 중 하나로 해당 번역을 추가하거나 `--lang all`로 세 번역을 모두 만듭니다. 번역에는 집필 서비스 호출이 추가됩니다. 화면 언어는 `--ui-lang`으로 설정합니다. [언어 안내](../docs/languages.md)

</details>

<details>
<summary>저장한 분석을 번역하려면 어떻게 하나요?</summary>

새 폴더를 대상으로 지정하세요. 원본을 먼저 대조한 뒤 기존 분석을 재사용하고 집필 서비스에 번역을 요청합니다.

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex --lang ko
```

</details>

<details>
<summary>해설에 의문이 들면 어떻게 확인하나요?</summary>

근거 색인에서 해당 단계를 찾아 Lean 원문과 미해결 항목을 대조하세요. 감사에 성공해도 `REVIEW_REQUIRED`가 남을 수 있습니다. 감사는 저장된 자료의 일관성을 확인합니다. Lean 커널 검증은 별도 과정입니다.

</details>

## 0.2.8의 변화

증명에 나온 `a ≤ b`를 해설에서는 `b ≥ a`로 쓸 수 있습니다. 이제 `verify-lean`으로 만든 참조 지도에 정리의 타입과 Lean이 정의적 동치를 확인한 단순 부등식 표현이 담깁니다. 이 명령은 신뢰하는 프로젝트에서만 실행하세요. 참조 지도 없이도 원문으로 분석할 수 있습니다.

원문 검토자는 각 주장의 근거가 되는 해설 구절을 인용합니다. 독립된 Challenger는 특정 선택이 꼭 필요했는지, 다른 방법이 실제로 실패했는지, 답을 미리 가정하지 않았는지 검토합니다. `agent-review.json`에서 근거를, `open.json`에서 남은 쟁점을 확인하세요.

0.2.7-dev와 비교해 초고에서 모델 호출 두 번, 변경된 수정안마다 한 번을 줄였습니다. 기존 보고서는 생성 당시 절차로 검산합니다. Lean이 확인한 범위는 해당 수식까지이며 해설의 타당성은 별도로 검토해야 합니다.

**기본 결과물은 영어판 하나입니다.** 번역이 필요할 때만 `--lang ko`, `--lang ja`, `--lang zh`를 지정하세요. 기본 실행에서는 번역 모델을 호출하지 않습니다.

## 릴리스와 기여

[개발 구조와 테스트](../docs/development.md) · [에이전트용 저장소 안내](../AGENTS.md)

- [v0.2.8](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · Lean 타입 근거 활용과 주요 선택에 대한 독립 반론 검토 [변경 이력](../CHANGELOG.md)
- [v0.2.6](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.6) · 핵심 선택의 이유 설명과 논리·동기 통합 검토 [변경 이력](../CHANGELOG.md)
- [v0.2.5](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.5) · 명제만 보고 한 예측과 Lean 증명의 대조 [변경 이력](../CHANGELOG.md)
- [v0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3) · 수학적 발상 복원, 문단별 근거 추적, 자동 재집필, 요청 시 번역을 지원합니다.
- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · Lean 증명 역공학, 영어 기본 오프라인 보고서, 페이지 간 언어 유지 기능을 제공합니다.
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · Studio와 여러 AI 서비스 연동을 도입했습니다.

공개 증명을 제안하거나 정리 이름, Lean 원문 행, 의심되는 주장을 함께 알려주세요. 비공개 정보는 먼저 삭제해 주세요.

[증명 제안](https://github.com/foldablezombie/REA-math/issues/new?template=proof.md) · [오류 신고](https://github.com/foldablezombie/REA-math/issues/new?template=mismatch.md) · [사용 흐름](../docs/workflow.md) · [갤러리 빌드 방법](../docs/preview/README.md)

[REA-video](https://github.com/JuneYaooo/rea-video)에서 사례 비교 방식과 독자용·에이전트용 결과물 구분, 단계별 검토 방식을 참고했습니다. [설계 기록](../output/rea-video-review.md) · [개발자 안내](../docs/languages.md) · [증명 라이선스](../output/v8/isp/LICENSE) · [고지](../output/v8/isp/NOTICE)

[삼각형 색칠 문제](https://foldablezombie.github.io/REA-math/ko/#colour) · [**타오와 비교**](https://foldablezombie.github.io/REA-math/ko/invariant-subspace-problem/) · [사용법과 자주 묻는 질문](https://foldablezombie.github.io/REA-math/ko/guide/) · [REA-math Bench](https://foldablezombie.github.io/REA-math/ko/benchmarks/) · [Studio 다운로드](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

[![MIT License](https://img.shields.io/badge/license-MIT-00695f.svg)](../LICENSE) · [llms.txt](https://foldablezombie.github.io/REA-math/llms.txt) · [CITATION.cff](../CITATION.cff)

## 라이선스

REA-math가 자체 개발한 소프트웨어와 관련 문서에는 [MIT 라이선스](../LICENSE)를 적용합니다. 외부 코드, 증명, 인용문에는 각각 원래의 조건이 적용됩니다. [외부 자료 출처와 라이선스](../THIRD-PARTY-NOTICES.md)를 참고하세요.

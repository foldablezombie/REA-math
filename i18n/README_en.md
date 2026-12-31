<div align="center">

[English](../README.md) · [한국어](README_ko.md) · [日本語](README_ja.md) · [简体中文](README_zh.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../docs/wordmark-dark.svg">
  <img src="../docs/wordmark-light.svg" width="240" alt="REA-math">
</picture>

**Lean proves it. REA-math explains why.**

Recover the strategy. Test the alternatives. Trace the evidence.

</div>

$$
\underbrace{G \longrightarrow X}_{\text{Build and check in Lean 4}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{Recover a strategy with REA}}
$$

<div align="center">

**Why do two shortcuts fail on the same Lean proof?**<br>Erdős–Szekeres theorem

<a href="../docs/erdos-szekeres/README.md">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/erdos-szekeres/en.svg">
    <img src="../docs/erdos-szekeres/en.gif" width="680" alt="In 4, 2, 6, counting smaller terms and adding one gives 3 instead of 2. In 1, 5, 3, requiring adjacent terms gives 1 instead of 2. Skipping the middle term works in both.">
  </picture>
</a>

REA-math tested **3 rules on 27 triples**. One shortcut overcounts. The other misses a valid step.

[**Analyze a proof →**](https://foldablezombie.github.io/REA-math/guide/#setup) · [Inspect the tests](../docs/erdos-szekeres/README.md) · [Trace to Lean](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Archive/Wiedijk100Theorems/AscendingDescendingSequences.lean#L39-L60)

[`v0.2.8`](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · Source **v0.2.10-dev** · `Lean 4` · `Codex` · `Claude Code` · `Gemini CLI`

</div>

## Quick start

### Try this request in your agent

```text
Install https://github.com/foldablezombie/REA-math and reverse-engineer Solution.main in ./Solution.lean. Show why simpler strategies fail and link each deduction to Lean.
```

Replace the path and theorem with your own.

### [Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

From the repository root, run the command below with Node.js 22+ and Python 3.9+ installed. The terminal prints a local URL. Open it in your browser. Stop the server with Ctrl+C.

```sh
node rea-math/scripts/studio.js
```

**Bring a proof.** In **New analysis**, choose a Lean file or its project folder. Check the suggested theorem. **Explore locally** shows a name-based dependency map, declaration locations and source-line checks. No account is required. Try [Example.lean](../examples/order/Example.lean) or select `output/v8/isp/src` and choose `Solution.not_ISP`.

**Generate an exposition.** Select a signed-in writer, reviewer and report language. Confirm the transfer and click **Generate exposition**. The app sends selected Lean files to the local server and relevant stage inputs to the providers. Charges may apply. Reports go to `rea-books/run-…/book`. The app runs `audit-reverse` after generation.

**[Explore without a model](https://foldablezombie.github.io/REA-math/studio.html#new)** · Choose a Lean file or folder and inspect inferred dependencies in your browser. Open a saved report folder to see its reconstruction. The hosted workspace handles local exploration. Run Studio locally with a signed-in provider to generate a new analysis.

<details>
<summary>Watch the workspace open a Lean file and inspect a saved analysis</summary>

![Watch the workspace open a Lean file and inspect a saved analysis](../docs/rea-math-workspace.gif)

**Offline option.** After downloading the project, open [REA-math.html](../rea-math/REA-math.html) directly for the five models, local outlines and saved reports. GitHub displays the source. **Open evidence** loads a single `evidence.json`. **Open report folder** also reads the analysis and available finite trials. Open the folder to include saved translations. Audit imported records separately.

**Verify → Compare report files**　Compare files with the supplied SHA-256 manifest. This only checks consistency within the folder.

</details>

<details>
<summary>Install a skill or use the CLI</summary>

[**v0.2.8**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8)　[Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)　·　[Agent plugin](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-plugin.zip)　·　[Skill](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-skill.zip)　·　[Checksums](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/SHA256SUMS.txt)

| Host | Install the skill from the repository root | Start a new session |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | Ask Gemini to use `rea-math` |

[Skill and plugin setup](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

Run these commands from the repository or full ZIP. The example invokes the selected writer. The audit replays saved records offline.

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex
node rea-math/scripts/cli.js audit-reverse ./analysis
```

Choose a signed-in CLI. For a single service, omit `--reviewer`. You can also mix providers, for example `--provider claude --reviewer gemini`. Both services receive the material needed for their stages. Usage charges may apply.

</details>

## What does REA-math add to an AI explanation?

We gave the same model the same theorem. With two prompts, it predicted the proof’s strategy and found a counterexample. REA-math also ran the alternatives through the same five checks and recorded which requirement each one broke.

The Lean proof pairs the longest increasing and decreasing lengths ending at each position. The animation shows the increasing half. Each length must describe a real subsequence that we can extend when the next suitable number appears.

| Rule for the length at a position | Failures | What the test reveals |
| :--- | :---: | :--- |
| Count smaller predecessors and add one | 8/27 | In `4, 2, 6`, both 4 and 2 are smaller than 6, but 4 comes before 2. They cannot both belong to an increasing subsequence. |
| Require adjacent terms | 8/27 | In `1, 5, 3`, the rising run ends at 5. Skip it and `1 → 3` still works. |
| Longest increasing subsequence ending here | 0/27 | The length is attainable, and a later, larger value can extend it. |

The tests also cover decreasing sequences. Passing this finite sample does not prove the theorem. In this run REA-math used 14 model calls versus 2 for the comparison.

[See the predictions, prompts and costs](../docs/erdos-szekeres/README.md#same-model-two-workflows)

## How a reconstruction is built

REA-math is a Lean 4 proof explainer and mathematical decompiler. It asks three questions about a key step.

**What problem did this step solve? What suggested the move? How far would a simpler approach get?**

1. **Predict**　Use only the statement and definitions.
2. **Reconstruct**　Find the clues behind each proof step.
3. **Test alternatives**　When useful, check simpler rules on the same inputs and keep the counterexamples.
4. **Trace**　Link the explanation to Lean source lines.
5. **Review**　Judge logic and motivation separately.

[Motivated reconstruction](../rea-math/references/motivated.md) · [Riemann hypothesis paper](../output/rh-0.2.3-auto/paper.md)

## 6174 • Recovering a hidden rule

<div align="center">

**One Lean proof. A rule that explains 384 inputs.**

**Lean 4 proof**　`kaprekar 10 6174 = 6174 := by decide`

Sort the digits of 6174 in descending order and subtract the reverse. **7641 − 1467 = 6174**

<a href="https://foldablezombie.github.io/REA-math/#kaprekar">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/kaprekar-384-en.svg">
    <img src="../docs/kaprekar-384-en.gif" width="580" alt="Working backwards from 6174 = 999x + 90y gives an outer gap of 6 and an inner gap of 2. A separate check found 384 matching inputs from 0000 to 9999.">
  </picture>
</a>

REA-math works backwards from **6174**. The outer digits must differ by **6** and the inner digits by **2** after sorting.

To get 6174, the outer gap x and inner gap y must satisfy 999x + 90y = 6174. Divide by 9 to get 111x + 10y = 686.

A separate check of 0000–9999 found 384 matches, including 27 with a leading zero.

[See all 384 inputs](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) · [**Try another number →**](https://foldablezombie.github.io/REA-math/#k-try)

</div>

[6174 · See the prediction of 7641 − 1467 ↗](https://foldablezombie.github.io/REA-math/kaprekar/report.html#discovery-path) · [Compare six excerpts](../docs/preview/6174-comparison.md)

[**How to analyze your own proof →**](https://foldablezombie.github.io/REA-math/guide/#setup) · [Read the explanation](https://foldablezombie.github.io/REA-math/kaprekar/paper.html) · [Trace it to Lean](https://foldablezombie.github.io/REA-math/kaprekar/report.html)

## Proof gallery

| Proof and input | What the analysis recovers | Open |
|---|---|---|
| [Invariant subspaces](../output/v8/isp/src/Solution.lean) | Where does the draft fall short of Tao? | [Four-language summary](https://foldablezombie.github.io/REA-math/invariant-subspace-problem/) · [Archive · 한국어](../output/v8/isp/PROOF.md) |
| [Triangle colouring](../output/i18n-test/palette-fixed/src/Example.lean) | How can one bit prevent a monochromatic triangle? | [Report](https://foldablezombie.github.io/REA-math/palette/report.html) · [Article](https://foldablezombie.github.io/REA-math/palette/paper.html) · [Evidence](../output/i18n-test/palette-fixed/PROOF.md) |
| [Order on natural numbers](../output/i18n-test/chain-fixed/src/Example.lean) | Why must the intermediate comparison end at c? | [Report](https://foldablezombie.github.io/REA-math/chain/report.html) · [Article](https://foldablezombie.github.io/REA-math/chain/paper.html) · [Evidence](../output/i18n-test/chain-fixed/PROOF.md) |
| [Erdős problem 183](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | How do sparse bounds cover all colour counts? | [Four-language summary](https://foldablezombie.github.io/REA-math/#ramsey) · [Archive · 한국어](../output/ramsey/rea/paper.md) |

### [Why change the bit?](https://foldablezombie.github.io/REA-math/)

Compare three rules. The middle one is our experiment. Only the first and last are switches in the Lean file.

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

| Why change the bit? | / 220 | Inference |
|---|---:|---|
| No test · (0, 1, 4) | 40 | All three edges have colour 1. Each orange dot marks one failure. |
| Low bit · (0, 2, 8) | 12 | 0 and 2 are both even. The low bit cannot separate them, so all three edges have colour 2. |
| By block · (0, 2, 8) | 0 | Against block 2, compare the next bit. It separates 0 from 2 and changes edge 2–8 to colour 0. |

[Lean source](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [Recovered argument](../output/i18n-test/palette-fixed/paper.md) → [Open review items](../output/i18n-test/palette-fixed/open.json)

**Riemann hypothesis case study.** On six reading tasks, the automatic 0.2.3 article scored **9/12**, compared with 6/12 for the automatic 0.2.2 article and 8/12 for the edited one. The new article received no manual edits. Three review items remain open. These are model judgments on texts of different lengths and languages. This run did not independently verify the Lean proof.

[**Read the report**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [**English paper**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [**Compare three editions**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

[Report ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-en.zip) · [Three editions ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-comparison.zip) · [Evaluation](../benchmarks/v023/README.md)

## How does this work on a small proof?

Divide 12 vertices into three blocks of four. Can we colour every edge with one of three colours so that no triangle has all three edges the same colour? Lean checks all 220 triangles. **Why does the proof choose a different bit to compare depending on the opposite block?** We simplify the rule and see which triangles turn a single colour.

[![Switch the bit comparison on, inspect the Lean evidence, then open the article and change languages](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/#colour)

**40 → 12 → 0** monochromatic triangles out of 220. Comparing the low bit fixes some failures but leaves (0, 2, 8). Choosing the bit by the opposite block eliminates the remaining twelve.

| For readers | For agents |
|---|---|
| [Open the report](https://foldablezombie.github.io/REA-math/palette/report.html) · [Read the article](https://foldablezombie.github.io/REA-math/palette/paper.html) | [PROOF.md](../output/i18n-test/palette-fixed/PROOF.md) · [Index format](../docs/proof-index.md) |

## The question behind REA-math

In his [blog](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/) and [expository paper](https://arxiv.org/abs/2612.21477v2) on the invariant subspace problem, Terence Tao asks how someone might have found the construction in the first place. REA-math applies that question to Lean proofs. It uses [REA](https://github.com/morluto/rea) to work backwards from a finished proof to the choices that make it work.

A strategy $G$ combines definitions and lemmas into a proof $X$. Starting from $X$, REA-math reconstructs a possible strategy $\hat{G}$ that explains why each step matters. Several strategies can explain the same proof. The author’s actual thought process remains unknown.

## One proof, four readings

Returning to the invariant subspace problem, **why start with a shift instead of a diagonal matrix?** The table compares Anthropic’s comment-stripped Lean proof with the REA 8 draft and Tao’s exposition. The draft predates the revision that drew on Tao.

| Invariant subspaces | Inference |
|---|---|
| [Lean source](../output/v8/isp/src/Minimal/Blocks.lean#L42-L44) | `IsBlock t d` · `∀ f : ℂ[X], aeval t f x0 = 0 ↔ X ^ d ∣ f` |
| Literal reading | One vector generates the block under polynomials. Its annihilator is generated by Xᵈ. |
| [REA draft](../output/v8/isp/reading.md#L47-L55) | The three-coordinate model rejects cyclic feedback. A one-way chain preserves nilpotence and transmits a signal. |
| [Tao’s explanation](https://arxiv.org/pdf/2612.21477v2#page=10) · §8 | A diagonal matrix with distinct entries needs overlapping supports. A right shift can reach a later coordinate. In dimension d the examples have 2ᵈ versus d+1 invariant subspaces. |

**Partial · The draft tests the chain but misses this comparison.** [Compare with Tao →](https://foldablezombie.github.io/REA-math/invariant-subspace-problem/)

## Tracing a choice through six levels

```mermaid
flowchart LR
    A["L0 · Source"] --> B["L1 · Calculation"] --> C["L2 · Lemma"] --> D["L3 · Idea"] --> E["L4 · Strategy"] --> F["L5 · Motivation"]
```

1. **Start with the statement.** Compare candidate strategies and record what would rule each one out before reading the proof.
2. **Follow the evidence.** Find where each choice is used, check competing ideas on finite examples when appropriate and keep inconclusive cases open.
3. An independent pass compares the reconstructed steps against Lean excerpts and numerical records. Disputed claims trigger a second pass with more evidence.

<details>
<summary>Why isn't halving the error enough?</summary>

[Anthropic’s proof of the invariant subspace problem](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces) builds an operator one finite stage at a time. Here are two conditions on the size of the next change.

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**A small change can still produce a large error.** The first condition halves the allowed step size. The [error estimate](../output/v8/isp/src/Minimal/Construction.lean#L91-L94) multiplies that size by $24L$, where $L$ can grow. The second condition limits the amplified error to protect an earlier lower bound.

![Halving gives 1/16. Multiplying by 48 gives 3, over the limit. A step of 1/3072 gives exactly 1/64.](../docs/error-budget.svg)

Halving gives $1/16$. Its error estimate is **192 times the limit**. Taking the smaller of the two allowed step sizes gives $1/3072$. You can see Lean [make that choice with `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108).

### One choice at six levels

| Depth | The error example |
|---|---|
| L5 · Motivation | What has to survive infinitely many steps? A positive lower bound. |
| L4 · Strategy | Reserve part of that bound for all future errors. |
| L3 · Concept | A small step can produce a large error after amplification. |
| L2 · Lemma | `Level.exists_next` supplies a new stage meeting both conditions. |
| L1 · Derivation | Divide the permitted error by $24L$, then compare with half the previous allowance. |
| L0 · Source | [`Link.τ_half` and `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

</details>

## [REA-math Bench](https://foldablezombie.github.io/REA-math/benchmarks/)

Saved model judgments on eight questions about one proof. Questions 2 and 3 were partial in the draft. The revision used Tao. These scores cannot estimate general accuracy.

| Reading coverage | Questions supported | Remaining gap |
|---|---|---|
| [Draft](../output/v8/test-v8.json) | 6 / 8 | Q2 · Q3 |
| [Tao v2](../output/v8/test-tao.json) | 8 / 8 | — |
| [Edited with Tao](../output/v8/test-edited.json) | 8 / 8 | — |

**v0.2.1 · Evidence and limits**　The two archived books still have open issues. Anchor counts measure names in PROOF.md. The 660 triangle checks compare two implementations of three finite rules. **No new kernel run**

| Proof | Source paths | Index anchors | Open items |
|---|---|---|---|
| [`SmallPalette.no_monochromatic`](../output/i18n-test/palette-fixed/PROOF.md) | 5 / 5 | 5 / 5 | [2](../output/i18n-test/palette-fixed/open.json) |
| [`Example.chain`](../output/i18n-test/chain-fixed/PROOF.md) | 3 / 3 | 2 / 2 | [1](../output/i18n-test/chain-fixed/open.json) |

Replay the checks locally with Node.js 22+ and Python 3.9+. Set TAO_PDF to the v2 PDF with pdftotext on PATH to check the original. Otherwise the replay uses the archived receipt.

```sh
python3 benchmarks/recovery/check.py
python3 benchmarks/recovery/providers.py
```

[Read the protocol](../benchmarks/recovery/README.md) · [Results](../benchmarks/recovery/results.json) · [Compare providers](../benchmarks/recovery/providers.md)

Generation time, tokens and charges were not logged in these Codex books. No comparable Claude or Gemini runs are available. The runner supports matched inputs and optional usage records.

<details>
<summary>What was measured · i18n</summary>

**v0.2.1 · Two proofs.** Both fresh runs opened in English without a language flag. The three translations shared the same source digest for each proof. We tested 266 passages at 390 and 1280 pixels, corrected six passages affected by English possessives and rechecked all four editions. These tests measure publication integrity. They do not establish mathematical equivalence or translation fluency. [Test records](../output/i18n-test/verification.json)

</details>

<details>
<summary>Earlier benchmark · invariant subspaces</summary>

For [one comment-stripped proof](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces), the 8.0 run processed 13 files and 3,713 lines. The checks below measure different things.

| Check | Saved result |
|---|---|
| Paths from mathematical choices to the target | 11/11 traced |
| Independent implementation of finite calculations | 903/903 agreed |
| Concrete numerical failures checked in Lean | 9 |

[Protocol and limitations · 한국어](../benchmarks/v8/README.md) · [Saved comparison](../output/v8/index.html) · [Verification record](../output/v8/verification.json)

Replay the saved checks offline. The default run checks the saved receipt for Tao’s PDF. It does not regrade the paper.

```sh
node benchmarks/v8/verify.js
```

</details>

## What the files are for

| File | Use |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html) | Inspect alternatives, numerical witnesses, source paths and unresolved claims. |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html) | Read the argument in mathematical order. |
| [`PROOF.md`](../output/i18n-test/palette-fixed/PROOF.md) | Give an agent a compact index of deductions, Lean locations and review notes. |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | Check the provenance of the analysis and inspect outstanding objections. |

[PROOF.md](../output/i18n-test/palette-fixed/PROOF.md) → [`SmallPalette.edge`](../output/i18n-test/palette-fixed/src/Example.lean#L10-L15) → [`open.json`](../output/i18n-test/palette-fixed/open.json) · [Index format](../docs/proof-index.md)

## FAQ

<details>
<summary>Can a finite calculation verify the explanation?</summary>

It settles only the tested cases. A dependency inferred from names, a model judgment and a kernel-checked statement carry different evidence. Both current examples require review.

</details>

<details>
<summary>Does the model see my files? Do I need Lean installed?</summary>

Local exploration stays in the browser. The generation button sends the selected Lean files to the local server after confirmation. The generation command sends material to the configured provider. The examples and saved audit run without Lean. Without a Lean trace, the tool infers dependencies from names and labels them accordingly.

</details>

<details>
<summary>How do I change the language?</summary>

REA-math 0.2.8 publishes only the English original by default. Explicitly select `--lang ko`, `--lang ja` or `--lang zh` for one additional translation, or `--lang all` for all three. Translation requests call the selected writer. `--ui-lang` affects the interface only. [Language guide](../docs/languages.md)

</details>

<details>
<summary>How do I translate a saved analysis?</summary>

Use a new destination folder. The source is audited first. This command reuses the analysis and asks the writer for translations.

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex --lang all
```

</details>

<details>
<summary>How do I check a disputed explanation?</summary>

Find the step in the evidence index, follow its Lean location and review the open claims. A successful replay can still return `REVIEW_REQUIRED`. It checks consistency with stored material. A Lean kernel check is separate.

</details>

## What’s new in 0.2.8

When a proof uses `a ≤ b`, the explanation may say `b ≥ a`. A proof map from `verify-lean` now supplies theorem types and simple order expressions that Lean has checked for definitional equality. Run this command only on trusted projects. Without a map, REA-math still works from source.

The source reviewer now quotes the passage for each claim. An independent Challenger tests whether a choice was necessary, whether an alternative really failed and whether the explanation assumes the answer. See `agent-review.json` for the evidence and `open.json` for unresolved questions.

The source review replaces two extra extraction calls from 0.2.7-dev on the first draft and one on each revision. Earlier reports retain their original review procedure. Lean checks the supplied mathematical expressions. The prose still needs review.

**English only by default.** Add `--lang ko`, `--lang ja` or `--lang zh` to request one translation. A run without a language flag makes no translation calls.

## Releases and contributions

[Development and tests](../docs/development.md) · [Repository guide for agents](../AGENTS.md)

- [v0.2.8](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · Use Lean type evidence and challenge claims about key choices. [Changelog](../CHANGELOG.md)
- [v0.2.6](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.6) · Explain key choices and review reasoning and motivation together. [Changelog](../CHANGELOG.md)
- [v0.2.5](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.5) · Compare predictions with Lean evidence. [Changelog](../CHANGELOG.md)
- [v0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3) · Motivated explanations, paragraph-level evidence, automatic revision and optional translations.
- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · Direct reverse engineering, English-first offline reports and a language switch that follows links.
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · Studio and multi-provider support.

Suggest a public proof or report a mismatch with the theorem, Lean lines and the claim in question. Remove private data first.

[Submit a proof](https://github.com/foldablezombie/REA-math/issues/new?template=proof.md) · [Report a mismatch](https://github.com/foldablezombie/REA-math/issues/new?template=mismatch.md) · [Workflow](../docs/workflow.md) · [Build the gallery](../docs/preview/README.md)

[REA-video](https://github.com/JuneYaooo/rea-video) inspired the side-by-side examples, separate reader and agent outputs, and staged review. [Design notes](../output/rea-video-review.md) · [Developer guide](../docs/languages.md) · [Proof license](../output/v8/isp/LICENSE) · [Notice](../output/v8/isp/NOTICE)

[Triangle puzzle](https://foldablezombie.github.io/REA-math/#colour) · [**Compare with Tao**](https://foldablezombie.github.io/REA-math/invariant-subspace-problem/) · [Guide & FAQ](https://foldablezombie.github.io/REA-math/guide/) · [REA-math Bench](https://foldablezombie.github.io/REA-math/benchmarks/) · [Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

[![MIT License](https://img.shields.io/badge/license-MIT-00695f.svg)](../LICENSE) · [llms.txt](https://foldablezombie.github.io/REA-math/llms.txt) · [CITATION.cff](../CITATION.cff)

## License

REA-math’s original software and accompanying documentation are available under the [MIT License](../LICENSE). Third-party code, proofs and excerpts retain their own terms. See [third-party notices](../THIRD-PARTY-NOTICES.md).

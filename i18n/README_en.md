<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**A mathematical decompiler for Lean 4**　<sub>v0.2.1</sub>

Codex　·　Claude Code　·　Gemini CLI

What does the proof do, and why does this construction work?

[**Try the live demo**](https://foldablezombie.github.io/REA-math/) · [Open the report](https://foldablezombie.github.io/REA-math/palette/report.html) · [Read the article](https://foldablezombie.github.io/REA-math/palette/paper.html) · [Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)

[English](../README.md)　·　[한국어](README_ko.md)　·　[日本語](README_ja.md)　·　[简体中文](README_zh.md)

[![Switch the bit comparison on, inspect the Lean evidence, then open the article and change languages](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/)

</div>

**One bit rules out 40 triangles.** Without the bit comparison, 40 of the 220 triangles have a single colour. With it, none do. The demo recomputes both counts in your browser.

## From a kernel decision to a mathematical idea

REA-math reconstructs the global strategy, intermediate constraints and failure of simpler alternatives. Each step points to the Lean declaration, the calculation and the remaining uncertainty.

Lean settles the following claim by evaluating a closed expression. The interesting question is why the edge rule makes the list empty.

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

Look at vertices **0, 1 and 4**. The edge from 0 to 1 has colour 1. If both edges to 4 simply take the colour of its block, all three edges match. But 0 and 1 have different low bits. Only one can match the bit chosen at 4, so the edge from 1 to 4 changes colour. The article explains why this reasoning extends to every pair of blocks.

[Lean source](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [Recovered argument](../output/i18n-test/palette-fixed/paper.md) → [Open review items](../output/i18n-test/palette-fixed/open.json)

## Quick start

### Try this request in your agent

> Install https://github.com/foldablezombie/REA-math and reverse-engineer Solution.main in ./Solution.lean. Show why simpler strategies fail and link each deduction to Lean.

Replace the path and theorem with your own.

### [Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)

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

[**v0.2.1**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1)　[Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)　·　[Agent plugin](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-plugin.zip)　·　[Skill](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-skill.zip)　·　[Checksums](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/SHA256SUMS.txt)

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

## Choose a proof by the question it answers

| Proof and input | What the analysis recovers | Open |
|---|---|---|
| [Triangle colouring](../output/i18n-test/palette-fixed/src/Example.lean) | How can one bit prevent a monochromatic triangle? | [Report](https://foldablezombie.github.io/REA-math/palette/report.html) · [Article](https://foldablezombie.github.io/REA-math/palette/paper.html) · [Evidence](../output/i18n-test/palette-fixed/PROOF.md) |
| [Order on natural numbers](../output/i18n-test/chain-fixed/src/Example.lean) | Why must the intermediate comparison end at c? | [Report](https://foldablezombie.github.io/REA-math/chain/report.html) · [Article](https://foldablezombie.github.io/REA-math/chain/paper.html) · [Evidence](../output/i18n-test/chain-fixed/PROOF.md) |
| [Invariant subspaces](../output/v8/isp/src/Solution.lean) | Why does halving an error still overshoot the budget by a factor of 192? | [Archive · 한국어](../output/v8/isp/PROOF.md) |
| [Erdős problem 183](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | How does a recursive colouring extend a bound to other colour counts? | [Archive · 한국어](../output/ramsey/rea/paper.md) |

## How a reconstruction is built

[Terence Tao’s blog](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/) and [expository paper](https://arxiv.org/abs/2612.21477v2) ask how a reader could have arrived at the construction. REA-math pairs that question with [REA](https://github.com/morluto/rea), which works backwards from a finished artifact.

$$
\underbrace{G \longrightarrow X}_{\text{Build and check in Lean 4}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{Recover a strategy with REA}}
$$

$G$ organizes definitions and lemmas into a proof $X$. Several strategies $\hat{G}$ can explain the same proof. A reconstruction explains why the steps fit together. The author’s actual thought process remains unknown.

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

## What the files are for

| File | Use |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html) | Inspect alternatives, numerical witnesses, source paths and unresolved claims. |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html) | Read the argument in mathematical order. |
| [`PROOF.md`](../output/i18n-test/palette-fixed/PROOF.md) | Give an agent a compact index of deductions, Lean locations and review notes. |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | Check the provenance of the analysis and inspect outstanding objections. |

## What was measured

**v0.2.1 · Two proofs.** Both fresh runs opened in English without a language flag. The three translations shared the same source digest for each proof. We tested 266 passages at 390 and 1280 pixels, corrected six passages affected by English possessives and rechecked all four editions. These tests measure publication integrity. They do not establish mathematical equivalence or translation fluency. [Test records](../output/i18n-test/verification.json)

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

## FAQ

<details>
<summary>Does the model see my files? Do I need Lean installed?</summary>

Local exploration stays in the browser. The generation button sends the selected Lean files to the local server after confirmation. The generation command sends material to the configured provider. The examples and saved audit run without Lean. Without a Lean trace, the tool infers dependencies from names and labels them accordingly.

</details>

<details>
<summary>How do I change the language?</summary>

New reports and papers open in English. Use the menu to switch the full text to Korean, Japanese or Simplified Chinese. The default `--lang all` creates translations from the same English analysis and makes additional calls to the selected writer. Choose `--lang en` for English alone or `--lang ja` for English and Japanese. `--ui-lang` sets CLI messages. [Language guide](../docs/languages.md)

</details>

<details>
<summary>How do I translate a saved analysis?</summary>

Use a new destination folder. The source is audited first. This command reuses the analysis and asks the writer for translations.

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex
```

</details>

<details>
<summary>How do I check a disputed explanation?</summary>

Find the step in the evidence index, follow its Lean location and review the open claims. A successful replay can still return `REVIEW_REQUIRED`. It checks consistency with stored material. A Lean kernel check is separate.

</details>

## Releases and contributions

- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · Direct reverse engineering, English-first offline reports and a language switch that follows links.
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · Studio and multi-provider support.

Suggest a public proof or report a mismatch with the theorem, Lean lines and the claim in question. Remove private data first. [Open an issue](https://github.com/foldablezombie/REA-math/issues/new) · [Build the gallery](../docs/preview/README.md)

[REA-video](https://github.com/JuneYaooo/rea-video) inspired the side-by-side examples, separate reader and agent outputs, and staged review. [Design notes](../output/rea-video-review.md) · [Developer guide](../docs/languages.md) · [Proof license](../output/v8/isp/LICENSE) · [Notice](../output/v8/isp/NOTICE)

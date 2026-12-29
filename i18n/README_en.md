<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**A mathematical decompiler for Lean 4**　<sub>v0.2</sub>

Codex　·　Claude Code　·　Gemini CLI

Reverse-engineer the mathematics behind a Lean proof.

[English](../README.md)　·　[한국어](README_ko.md)　·　[日本語](README_ja.md)　·　[简体中文](README_zh.md)

[Open the workspace](../rea-math/REA-math.html) · [Quick start](#quick-start) · [Examples](#examples) · [Paper (KO)](../output/v8/isp/paper.pdf) · [PROOF.md](../output/v8/isp/PROOF.md) · [Benchmarks](#benchmarks)

[Download Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2.zip)　·　[Agent plugin](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-plugin.zip)　·　[Skill](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-skill.zip)

</div>

| Lean 4 source | What would make you choose this line? |
|---|---|
| [`set τ' : ℝ := min …`](../output/v8/isp/src/Minimal/Construction.lean#L104) | Halving the step controls its size. In this example the error estimate multiplies it by **48**. The smaller bound protects what earlier steps have already achieved. |

[![Try the calculation · Explore, rediscover, inspect the Lean source and audit one idea without losing your place.](../docs/explorer-en.png)](../rea-math/REA-math.html)

**Explore, rediscover, inspect the Lean source and audit one idea without losing your place.**

## Quick start

From the repository root, run the command below with Node.js 22+ and Python 3.9+ installed. The terminal prints a local URL. Open it in your browser. Stop the server with Ctrl+C.

```sh
node rea-math/scripts/studio.js
```

**Start with the example.** Select **Apply both bounds** and watch the maximum step fall from `1/16` to `1/3072`. Change the limit to `1/128`, then try **Rediscover**. Write your first answer before revealing a hint. Compare the variation and export your notes before closing the tab.

**Bring a proof.** In **New analysis**, choose a Lean file or its project folder. Check the suggested theorem. **Explore locally** shows a name-based dependency map, a reconstruction exercise and source-line checks. No account is required. Try [Example.lean](../examples/order/Example.lean) or select `output/v8/isp/src` and choose `Solution.not_ISP`.

**Generate an exposition.** Select a signed-in writer, reviewer and report language. Confirm the transfer and click **Generate exposition**. The app sends selected Lean files to the local server and relevant stage inputs to the providers. Charges may apply. Reports go to `rea-books/run-…/book`. The app runs `audit8` after generation.

**Review an existing report.** Run the command below to open the saved Korean analysis and recompute its checks without a model. **Verify** shows 11 recorded paths and 8 open items. Follow one to its Lean evidence. `REVIEW_REQUIRED` means further review is needed. These checks do not certify the prose.

```sh
node rea-math/scripts/studio.js output/v8/isp
```

**Offline option.** After downloading the project, open [REA-math.html](../rea-math/REA-math.html) directly for the five models, local outlines and saved reports. GitHub displays the source. **Open evidence** loads a single `evidence.json`. **Open report folder** also reads exercises and available finite trials. Imported records retain their original language and are unverified until audited.

**Verify → Compare report files**　Compare files with the supplied SHA-256 manifest. This only checks consistency within the folder.

### Try this request in your agent

```text
Use REA-math in this checkout to explain Solution.not_ISP in output/v8/isp/src/Solution.lean in English. Compare strategies from the statement first. Give me one failed alternative, the Lean line that repairs it, a variation to solve and the audit result.
```

### Choose a writing and review service

Choose a signed-in CLI. For a single service, omit `--reviewer`. You can also mix providers, for example `--provider claude --reviewer gemini`. Both services receive the material needed for their stages. Usage charges may apply.

| Host | Install the skill from the repository root | Start a new session |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | Ask Gemini to use `rea-math` |

[Skill and plugin setup](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

<details>
<summary>Command line · preview the sample or generate a report</summary>

Inspect the statement offline. To proceed with Gemini CLI, run the last three lines after checking `preview/problem.txt`. Use a fresh folder each time.

```sh
node rea-math/scripts/cli.js prepare8 output/v8/isp/src Solution.lean Solution.not_ISP ./preview --provider gemini --lang en --ui-lang en
node rea-math/scripts/cli.js resume8 ./preview
node rea-math/scripts/cli.js audit8 ./preview
node rea-math/scripts/studio.js ./preview
```

</details>

## Why isn't halving the error enough?

[Anthropic’s proof of the invariant subspace problem](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces) builds an operator one finite stage at a time. Here are two conditions on the size of the next change.

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**A small change can still produce a large error.** The first condition halves the allowed step size. The [error estimate](../output/v8/isp/src/Minimal/Construction.lean#L91-L94) multiplies that size by $24L$, where $L$ can grow. The second condition limits the amplified error to protect an earlier lower bound.

Suppose the current allowance is $1/8$ and the multiplier is $48$. How small must the next step be to keep the amplified error at or below $1/64$?

![Halving gives 1/16. Multiplying by 48 gives 3, over the limit. A step of 1/3072 gives exactly 1/64.](../docs/error-budget.svg)

Halving gives $1/16$. Its error estimate is **192 times the limit**. Taking the smaller of the two allowed step sizes gives $1/3072$. You can see Lean [make that choice with `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108).

<details>
<summary><strong>Try it yourself</strong> · What if the earlier lower bound is cut in half?</summary>

Keep $n=1$, $L=2$ and $\tau_1=1/8$. In the second condition, change the smallest previous lower bound $m$ from $1/4$ to $1/8$. How large can $\tau_2$ be?

<details>
<summary>Reveal the calculation</summary>

The new limit is $2^{-4}/8=1/128$. The first condition still allows $1/16$, but the second requires $48\tau_2\le 1/128$. The largest step is $1/6144$. These numbers isolate two inequalities for practice. They are hypothetical values, separate from the actual sequence in the proof.

[Lean fields](../output/v8/isp/src/Minimal/Construction.lean#L77-L85) · [Exercise and review notes · 한국어](../output/v8/isp/proof/05-budget.md)

</details>
</details>

<details>
<summary>Why does the lower bound survive infinitely many steps?</summary>

Fix a stage $b$ with lower bound $\mu_b$. Every later minimum is at most $\mu_b$. So the next error can use at most $1/8$ of that bound, the following one $1/16$, then $1/32$, and so on.

$$
\sum_{j=0}^{k-1}\gamma_{b+1+j}
\le \mu_b \sum_{j=0}^{k-1} 2^{-(j+3)}
\le \frac{\mu_b}{4}.
$$

The [Lean lemma `sum_gam_le`](../output/v8/isp/src/Minimal/Tower.lean#L152-L165) bounds every finite sum. However far we continue, these errors together consume at most a quarter of the original lower bound.

</details>

## Examples

| Question | What to look for | Source and result |
|---|---|---|
| How do you build an operator with no nontrivial closed invariant subspace? | **Functional analysis · 8.0** — Follow the construction from a finite block to a bound that survives the limit. | [Lean](../output/v8/isp/src/Solution.lean) · [First strategy](../output/v8/isp/proof/00-entry.md) · [Limit](../output/v8/isp/proof/08-limit.md) |
| Why leave the last link open? | **Linear algebra · 8.0** — Compare three constructions in a finite model of the same proof. Closing the loop destroys nilpotence. | [Experiment](../rea-math/REA-math.html#entry/read) · [Calculations](../output/v8/isp/proof/02-chain.md) |
| How do bounds at special color counts extend to all large counts? | **Combinatorics · 5.0 archive** — Trace the recursive coloring in Erdős problem #183 and the step that fills the gaps. | [OpenAI Lean source](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) · [Exposition](../output/ramsey/rea/paper.md) |
| How does the middle term disappear? | **Order · Local outline** — Select `examples/order` and follow `Example.chain` back to the helper lemma. Hide the proof and reconstruct it. | [Example.lean](../examples/order/Example.lean) · [Bridge.lean](../examples/order/Bridge.lean) |

The archived articles and reviews are in Korean. They retain the original project name so their checksums stay valid. The first two rows share one proof. The third is an earlier case study, outside the 8.0 benchmark.

## How it works

[Terence Tao’s blog](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/) and [expository paper](https://arxiv.org/abs/2612.21477v2) ask how a reader could have arrived at the construction. REA-math pairs that question with [REA](https://github.com/morluto/rea), which works backwards from a finished artifact.

$$
\underbrace{G \longrightarrow X}_{\text{Build and check in Lean 4}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{Recover a strategy with REA}}
$$

$G$ organizes definitions and lemmas into a proof $X$. Several strategies $\hat{G}$ can explain the same proof. A reconstruction explains why the steps fit together. The author’s actual thought process remains unknown.

1. **Start with the statement.** Compare candidate strategies and record what would rule each one out before reading the proof.
2. **Follow the evidence.** Find where each choice is used, check competing ideas on finite examples when appropriate and keep inconclusive cases open.
3. **Test the explanation.** Review the source separately. Ask a reader to recover the reason for a step and apply it to a changed problem. Preserve the draft and revisions.

### One choice at six levels

| Depth | The error example |
|---|---|
| L5 · Motivation | What has to survive infinitely many steps? A positive lower bound. |
| L4 · Strategy | Reserve part of that bound for all future errors. |
| L3 · Concept | A small step can produce a large error after amplification. |
| L2 · Lemma | `Level.exists_next` supplies a new stage meeting both conditions. |
| L1 · Derivation | Divide the permitted error by $24L$, then compare with half the previous allowance. |
| L0 · Source | [`Link.τ_half` and `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

### For readers and agents

| Goal | Open the saved example |
|---|---|
| Read at six depths or try a problem before revealing hints | [Article](../output/v8/isp/paper.html) · [Workshop](../output/v8/isp/workshop.html) |
| Find one idea, its Lean dependencies and a failed alternative | [PROOF.md](../output/v8/isp/PROOF.md) → [Timeline](../output/v8/isp/proof/timeline.md) → [One choice](../output/v8/isp/proof/05-budget.md) |
| Inspect evidence and unresolved questions | [evidence.json](../output/v8/isp/evidence.json) · [open.json](../output/v8/isp/open.json) |

`PROOF.md` is the project’s index for selective reading. An agent can follow a single entry and check the cited declaration. In the explorer, choose **Open evidence** to load `evidence.json`.

## Benchmarks

For [one comment-stripped proof](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces), the 8.0 run processed 13 files and 3,713 lines. The checks below measure different things.

| Check | Saved result |
|---|---|
| Paths from mathematical choices to the target | 11/11 traced |
| Independent implementation of finite calculations | 903/903 agreed |
| Concrete numerical failures checked in Lean | 9 |
| Model judgment of support for eight reading questions | 7.0 edited **8/8** · 8.0 draft **6/8** · 8.0 edited **8/8** · Tao **8/8** |

The 8.0 revision drew on Tao’s exposition. The model also solved all six numerical tasks without any reading material. These scores cannot establish a learning benefit or parity with Tao. **The prose has not been formally verified.**

[Protocol and limitations · 한국어](../benchmarks/v8/README.md) · [Saved comparison](../output/v8/index.html) · [Verification record](../output/v8/verification.json)

Replay the saved checks offline. The default run checks the saved receipt for Tao’s PDF. It does not regrade the paper.

```sh
node benchmarks/v8/verify.js
```

## FAQ

<details>
<summary>Does the model see my files? Do I need Lean installed?</summary>

Local exploration stays in the browser. The generation button sends the selected Lean files to the local server after confirmation. The generation command sends material to the configured provider. The examples and saved audit run without Lean. Without a Lean trace, the tool infers dependencies from names and labels them accordingly.

</details>

<details>
<summary>How do I change the language?</summary>

English is the default. Choose `en`, `ko`, `ja` or `zh` with `--lang` for a new report and `--ui-lang` for CLI messages. `REA_LANG` and `REA_UI_LANG` set defaults. Switching the menu changes the controls. For a manuscript in another language, generate a new folder. Some diagnostics and the [2.0 checker](../rea-math/ledger.html) remain in Korean. [Language guide](../docs/languages.md)

</details>

<details>
<summary>How can I suggest a proof or report a problem?</summary>

For a new example, share a public repository, commit, Lean file, theorem and the step you want to understand. For a correction, include the affected `proof/*.md` entry, the source line and a counterexample if available. Remove private material before sharing.

</details>

## Project notes

**v0.2** brings the proof explorer, rediscovery exercises and report checks together in one workspace. Numbers such as 8.0 below identify the analysis engine and saved reports.

**8.0** adds reviewable evidence for each choice and tracks revisions. **7.0** asks readers to rediscover the first strategy. **6.0** introduced six reading depths. [Earlier versions · 한국어](../HISTORY.ko.md)

[REA-video](https://github.com/JuneYaooo/rea-video) inspired the side-by-side examples, separate reader and agent outputs, and staged review. [Design notes](../output/rea-video-review.md) · [Developer guide](../docs/languages.md) · [Proof license](../output/v8/isp/LICENSE) · [Notice](../output/v8/isp/NOTICE)

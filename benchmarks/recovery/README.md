# REA-math Bench · evidence replay

[Interactive comparison](https://foldablezombie.github.io/REA-math/#tao) · [Results](results.json) · [Matched provider runs](providers.md)

Run from a clean repository checkout with Node.js 22+ and Python 3.9+. No account or Lean installation is required.

```sh
python3 benchmarks/recovery/check.py
```

The command exits unsuccessfully on any mismatch. Use `--write` only when reviewing an intentional fixture update. The replay has three distinct parts.

## 1. Which choices did the exposition explain?

The original [protocol](../v8/protocol.json) evaluated a comment-stripped version of [Anthropic's Lean proof](../../output/v8/isp/src/Solution.lean). The [draft](../../output/v8/isp/reading.md) is from the historical REA 8 experiment. It is separate from the v0.2.1 examples below.

| Saved reading | Fully supported | Partial |
|---|---:|---|
| [Draft](../../output/v8/test-v8.json) | 6/8 | Q2, Q3 |
| [Tao v2](../../output/v8/test-tao.json) | 8/8 | — |
| [Revision](../../output/v8/test-edited.json) | 8/8 | — |

These are archived model judgments about evidence for eight questions, on a development example. The revision [used Tao](../v8/edits.js). It cannot serve as an independent comparison. The numerical application questions also scored 6/6 [without a reading](../../output/v8/test-control.json), so those answers do not distinguish the texts. No overall accuracy or model ranking follows.

### Q2 · Why build a shift?

[IsBlock](../../output/v8/isp/src/Minimal/Blocks.lean#L42-L44) describes a cyclic vector and the polynomials annihilating it. The [draft](../../output/v8/isp/reading.md#L47-L55) rules out feedback in three coordinates. [Tao §8, pp. 10–11](https://arxiv.org/pdf/2612.21477v2#page=10) compares two starting points. Polynomials in a diagonal matrix preserve coordinate supports. Powers of a right shift can move a nonzero coordinate forward. This gives a reason to look for blocks before seeing the finished construction.

### Q3 · Why perturb copies of a block?

[exists_S](../../output/v8/isp/src/Minimal/Lemma2Setup.lean#L427-L430) links copies at every nonzero scale. The draft explains how to preserve positive bounds. [Tao, Lemma 7.1 and the following example, pp. 9–10](https://arxiv.org/pdf/2612.21477v2#page=9) show the other direction too. Reach measures how strongly a norm-bounded polynomial in the operator connects a pair of vectors. With the identity, no polynomial takes the first coordinate toward the second. Adding an arbitrarily small off-diagonal entry lets a rescaled polynomial make the connection with norm one.

### Q5 · How does one number control many pairs?

[reach_of_qual](../../output/v8/isp/src/Minimal/Lemma2Reach.lean#L86-L96) places the positive bound before the pair and the witness after it. The [draft](../../output/v8/isp/reading.md#L113-L125) uses an open cover. [Tao, Corollary 8.4, p. 12](https://arxiv.org/pdf/2612.21477v2#page=12) uses continuity of reach on a compact set. The shared step is compactness. The two witness classes and hypotheses need separate checks. The gallery paraphrases these sources and supplies an editorial literal reading.

To repeat the PDF check, install Poppler and supply the original [35-page v2 PDF](https://arxiv.org/abs/2612.21477v2). The verifier checks its SHA-256 digest and the layout text against the archived assessment inputs. Without this option it relies on the archived receipt. No model regrades the paper.

```sh
TAO_PDF=/path/to/2612.21477v2.pdf python3 benchmarks/recovery/check.py
```

The [v8 replay](../v8/README.md) also checks the stored records for 903 finite conditions and nine Lean witnesses. These checks do not launch the Lean kernel.

## 2. Can a reader trace the argument?

On the two fixed English-first books, replay `audit-reverse`, compare outstanding issues with `open.json` and inspect the Markdown paths. A path counts when the saved analysis links a pivot to the target. An anchor counts when a manually selected name appears in an indexed path. We chose the target and bridge for order, and the target, violations, triples, edge and bit for colouring. Neither measure establishes that all dependencies are present. Both books still require review.

## 3. Does the proposed simplification work?

[JavaScript](../../docs/preview/colour.js) evaluates the colouring on every increasing triple. [Python](check.py) independently uses bit masks and a table. The test compares vertex order, all three edge colours and the failure flag on 660 rows. The first and last modes correspond to the two flags in [Lean](../../output/i18n-test/palette-fixed/src/Example.lean#L7-L31). The middle mode is an added experiment using parity for both endpoints of every cross-block edge.

| Mode | Violations / 220 | First failure |
|---|---:|---|
| No comparison | 40 | (0, 1, 4) |
| Parity only | 12 | (0, 2, 8) |
| Opposite block selects the bit | 0 | — |

Agreement between implementations applies to this finite example. It does not certify a translation or an infinite argument.

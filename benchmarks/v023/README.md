# REA-math 0.2.3 · Automatic reconstruction and matched readings

[**Read the report**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [**English paper**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [**Compare three editions**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

[Paper source](../../output/rh-0.2.3-auto/paper.md) · [Open items](../../output/rh-0.2.3-auto/open.json) · [Report ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-en.zip) · [Three editions ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-comparison.zip)

For offline reproduction, **extract the three-edition ZIP** and run the commands from its root. The archive includes the original books, saved readings, export data and scripts. Open `output/rh-0.2.3-comparison/comparison.html` in a browser. The source repository contains the scripts and a smaller [results file](../../output/rh-0.2.3-comparison/comparison.json).

| Reading task | 0.2.2 automatic | 0.2.2 edited | 0.2.3 automatic |
|---|---:|---:|---:|
| Weighted sums and pole removal | 1 | 1 | 2 |
| One-sided Landau criterion | 1 | 1 | 2 |
| Weighted multiplicities | 1 | 2 | 1 |
| A common family for both volumes | 1 | 1 | 1 |
| Change of scale and exponent comparison | 1 | 1 | 1 |
| Change of level and choice of prime class | 1 | 2 | 2 |
| **Total** | **6/12** | **8/12** | **9/12** |

Each score is the median of three readings. A score of 2 means the answer recovered the key premises and connection, 1 means partial recovery and 0 means missing or incorrect. The new article met the full recovery target on three of six tasks. The edited article did better on weighted multiplicities. The new English text grew from 2,307 to 8,102 whitespace-delimited words compared with the earlier automatic edition.

## Scope

The same theorem, original source revision and 0.2.2 export-based map are used throughout. The new run starts from the original files, with no outline input, inherited experiments, translation, amendment, human-edited text or editorial supplement. The importer reads source files and existing exported references without executing the project. The checked-out library is used for statement retrieval only. A compilation record, a source review, a reading assessment and a Lean kernel replay give different kinds of evidence. This experiment did not replay the kernel.

The automatic and edited 0.2.2 books are historical English and Korean outputs. The English source of the multilingual automatic edition is used, with no new translation calls. For the Korean edition the eight additions are included in the reading material. Its own recorded reviews precede those additions.

## Inputs for a fresh run

Use original [grh-compact/src](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src) as ROOT, and the corresponding lake-manifest.json as LOCK. MATHLIB is a local checkout at revision 56a005855ea17e0b0958f73ec801ae140b0a1679. The grouped reference archive is derived from [public export data](https://math.mit.edu/~drew/shortgrh/). Generation sends evidence to the selected provider. It can vary across runs. The following command uses the same English default and does not ask for a translation.

```sh
CLI="$PWD/rea-math/scripts/cli.js"
BASE=https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src
node "$CLI" decompile "$ROOT" Main.lean riemannHypothesis ./fresh \
  --base "$BASE" --provider codex \
  --proof-map "$PWD/output/rh-0.2.2-auto/proof-map.json" \
  --archive "$PWD/output/rh-armstrong/data/rh-graph.ndjson.gz" \
  --manifest "$LOCK" --library "$MATHLIB"
node "$CLI" audit-reverse ./fresh
```

For the included run the equivalent native checkpoints were used. The initial run stopped at `--until design`. The next `resume-reverse` supplied the archive, manifest and library at `--until spine`. The remaining stages used `resume-reverse` with `--until study`, `--until draft`, then through publication. All steps used the Codex provider. Stop points do not change the requested output. A new run will produce different prose and may find different gaps.

## Offline reproduction

From the root of the extracted comparison archive, with Node 22+, Python 3.9+ and Git available, run

```sh
node rea-math/scripts/cli.js audit-reverse output/rh-0.2.3-auto | cmp - output/rh-0.2.3-auto/audit.json
node benchmarks/v023/compare.js --check
node benchmarks/v023/render.js --check
node rea-math/tests/motivated.js
node rea-math/tests/resource-index.js
```

The comparison checks all three audit receipts, shared graph and map, a fixed 44-declaration sample and the task records. The optional browser check needs Playwright with Chromium.

```sh
node benchmarks/v023/check-pages.js
```

## Matched task evaluation

`read.js` receives final articles only after each corresponding publication. Reader sessions get numbered title, abstract, body, limits, any editorial prose and six neutral tasks. The tasks are rotated through three orders. Readers are asked to answer in English with up to 110 words per task. A response may omit details present in the paper under this constraint. Readers do not get the evaluation criteria, edition labels, source panels or publication verdicts. One separate model invocation per book evaluates the three recoveries against the article and the same six criteria. The graded unit is the reader's answer supported by the prose. The mediator is a model and the original languages differ. Reviewers may miss content or infer missing premises. Differences in task scores cannot isolate the effects of the software version, source selection, editorial intervention or language.

The criteria and six prompts are packaged with the comparison. Their source is the 0.2.2 diagnosis. This is a targeted regression evaluation. It is not a general estimate of performance. The controls in `controls.js` are separate short statements. In one intended positive example, “nonzero function” can mean not identically zero, which does not ensure nonvanishing at a particular point. This ambiguity is retained alongside the verdict. No control statement enters a generated paper.

`read.js --run BOOK_NAME` and `controls.js --run` use Codex for missing evaluation records only. Offline comparison preserves the original results. The reading script records model outputs and input digests. The audit checks the generation pipeline separately. Do not treat these model-based assessments as evidence of a proof of the Riemann hypothesis.

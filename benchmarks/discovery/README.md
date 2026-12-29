# Blind reading study · invariant subspaces

This study asks what a reader can reconstruct about a proof after reading one account. The [protocol](protocol.json) fixes six questions, the grading criteria and source hashes. The [worksheet](form.html) runs locally in a browser. It does not contact a server. Keep the study directory private.

The archived [recovery comparison](../recovery/README.md) remains a separate experiment. Its edited text drew on the reference paper, and its numerical problems were solvable without a reading. Neither its judgments nor its revision enter this study.

## What is compared

| Arm | Reading |
|---|---|
| A | Thirteen comment-stripped [Lean source files](../../output/v8/isp/src) in graph traversal order |
| B | A single ordinary English summary from those same Lean files |
| C | Fresh automatic REA-math 0.2.3 exposition |
| D | Fresh automatic REA-math 0.2.5 exposition |
| E | [Terence Tao, v2](https://arxiv.org/abs/2612.21477v2), introduction through the last section before references |
| F | The problem and questions alone |

The two automatic runs use the same entry, target, graph and provider as the summary. They receive no questionnaire or reference article. Their original release policies, independent internal reviews and repair loops apply. Only the reviewed abstract, visible paragraphs and limitations enter the study. The coordinator verifies the final article digest, version, provider, absence of editorial additions and full offline audit before accepting a book. The internal review scores never enter the external grades.

Each arm gets a full and a length-matched condition with separate participants. The latter uses the leading 12,000 Unicode code points or the shortest nonempty reading, whichever is smaller. The control stays empty. This tests a fixed opening budget. Code, PDF text and prose differ in density, and a prefix may end mid-argument. Equal length cannot ensure equal mathematical coverage. The shortest arm can be identical across conditions.

All readers first see at most 1,200 code points and one new transfer problem about maintaining several positive margins under future losses. Freeze those answers before opening the five retrospective questions. The forecast measures whether a reader can propose a workable next move under changed constraints. It does not ask them to guess a literal sentence. Both length conditions have the same preview for a given arm. The subsequent questions address the need for a definition, partial progress, a precise obstruction, deriving a repair and reproducing the choice of a parameter. A valid alternative proof can earn full credit.

## Coordinator workflow

Use Node.js 22 or later from the repository root. Keep a copy of the receipts outside the study directory. The directory must be new. The PDF must be a local copy of the pinned v2 file. Sealing verifies both its file hash and Poppler's numbered layout against the historical input. Install `pdftotext` for that step. No Lean build is involved.

```sh
study=benchmarks/discovery/cli.js
run=.work/isp-study
mkdir -p .work
node "$study" init "$run"
node "$study" generate "$run" codex
node "$study" seal "$run" "$TAO_PDF"
```

Only `generate` calls a provider. Choose `codex`, `claude`, `gemini` or an absolute external writer path. It sends Lean and intermediate analysis to the selected service, can incur charges and may take many calls. Resume an interrupted generation with the same command. Record the actual model, software version and settings separately. A provider receipt identifies a transport, not the precise model or a trustworthy external executable.

For a no-provider pilot, use a different new directory. It includes only A, E and F in both length conditions. It cannot establish the effect of either automatic pipeline.

```sh
run=.work/isp-pilot
node "$study" init "$run"
node "$study" pilot "$run" "$TAO_PDF"
```

1. Preserve the preview receipt. Recruit 12 different readers for a full study or six for a pilot. Assign random packet filenames to readers without consulting the key. Give each reader the unmodified [form.html](form.html) and **one** file from `preview/packets/`. Keep a private code-to-reader roster. Do not share the study folder, rubric, prior questions or receipts.
2. Readers open the worksheet locally, choose their assigned packet, enter an anonymous code and answer independently in English. They can mark literal passages with **Add selected excerpt**. Save a draft before closing. A saved draft can be loaded after reopening the same packet. Collect completed response files in a new empty folder, retaining the original packet filenames. Keep downloads separate from incoming packets to avoid browser suffixes.
3. Run `read`. All participants must have submitted before it releases the longer texts. Return each file in `reading/packets/` to the reader with the matching filename. Reuse the same code and collect the second responses separately.
4. Run `review`. Give one independent mathematics expert `review/packets/one.json` and the other `two.json`, along with the same worksheet. They see independently shuffled case IDs, the evidence, reader answers and common rubric. Each works alone and declares their expertise. Use distinct codes for all experts and readers. Check independence and qualifications outside the software.
5. Run `score` only after both completed assessments arrive. Inspect `result/results.md` and `result/results.json`. Preserve the final receipt for offline verification.

```sh
node "$study" read "$run" /path/to/preview-replies
node "$study" review "$run" /path/to/reading-replies
node "$study" score "$run" /path/to/expert-replies
node "$study" audit "$run" "$SAVED_RECEIPT"
```

Each phase checks packet digests, question order, response completeness, exact ordered excerpts, participant codes and allowed scores before creating a new directory. A failed validation publishes no partial phase. The audit reconstructs each packet, verifies the saved books and recomputes scores without a provider, PDF or Poppler. Without an external receipt, `audit` checks the latest available phase and cannot detect replacement of an entire study or deletion of a final phase. Hashes do not prove when a plan was registered.

## Interpretation and privacy

- Both experts independently mark mathematical reasoning and textual support on a 0–2 scale. A correct deduction can lack textual support. The no-reading control has no support score. A positive support score requires a literal excerpt. Full support for motivating a definition requires two ordered excerpts. Experts decide whether the passages establish the claims.
- Each cell retains both grades. A star flags disagreement. The two deltas subtract each assessor's own control grade for the same question and length condition. These are descriptive ordinal contrasts, without an overall ranking or confidence claims. One reader per cell cannot separate individual differences from a reading effect. Replicate with fresh assignments.
- Packet IDs and order hide labels. Lean syntax, writing style, self-references and prior knowledge may still reveal the source. This is a known development problem. Neither source blindness nor independence can be guaranteed by software. A practical check is to record participants’ source guesses after their answers are sealed.
- The coordinator directory contains the answer key, unpublished texts, PDF extraction, responses and assessor notes. Store it outside version control. Use only materials you have permission to share and respect the [Lean license](../../output/v8/isp/LICENSE) and [notice](../../output/v8/isp/NOTICE). The repository does not distribute the reference article.

## Regression checks

```sh
node benchmarks/discovery/test.js
node benchmarks/discovery/browser.js
TAO_PDF=/path/to/2612.21477v2.pdf node benchmarks/discovery/test.js
```

The tests run both generation policies with a local mock writer on the actual ISP graph. By default the PDF and human replies are synthetic. The optional PDF command also checks the actual layout and anonymised body. Browser tests use Playwright and Chromium. Test marks are discarded and provide no measurement of exposition quality.

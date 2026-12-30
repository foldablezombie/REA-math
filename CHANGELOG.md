# REA-math changelog

[Release guide](docs/releases.md) · [Published packages](https://github.com/foldablezombie/REA-math/releases) · [Research and earlier experiments](HISTORY.ko.md)

## Unreleased

- Add a Semantic Auditor that compares separate readings of Lean excerpts and article paragraphs. Flag changes in witness scope, inequalities and logical structure.
- Add a Challenger that tests claims about necessity, failed attempts and discovery against the problem and the public explanation. Direct steps can stand on their own.
- Review changed drafts before accepting them. Save objections, decisions and the selected article's evidence for offline replay. Earlier books retain their original review policies and receipts.

## [0.2.6](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.6) — 2026-12-29

- Explain the constraints behind key choices and require evidence for worked failures. Check whether a purported discovery already assumes the answer, including in headings.
- Collect separate logic and motivation verdicts in one article-only call per review round. Keep the source check, final reading and replay of previous books.
- Distinguish source and stable versions across the CLI, plugins, documentation and citation metadata.
- Check installed skills with `--check` and keep a backup on explicit `--update`.
- Validate release metadata in CI and build packages, checksums and the site from stable tags.

## [0.2.5](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.5) — 2026-12-29

- Inspect the statement and available definitions with `--until question` before any model call. A pinned library checkout can supply missing definitions.
- On fresh runs, compare a prediction made from the statement alone with the proof. Follow the evidence from a Lean declaration to the article in `discovery-path.json`.
- Preserve the 0.2.4 revision safeguards. A revision that loses clause evidence or weakens a mathematical judgment is rejected.
- Existing analyses keep their original review rules. The published Riemann hypothesis examples and scores remain attached to [0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3).

## 0.2.4 — Development only

Added clause-level revision checks and allowed direct explanations where no alternative strategy was needed.

## [0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3)

Study mathematical choices before writing, link paragraphs to evidence and review revisions. Translations are opt-in.

## 0.2.2 — Development only

Combined article generation with a separate study of the proof.

## [0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1)

Added direct proof reconstruction and multilingual offline reports.

## [0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2)

Added Studio and support for multiple model providers.

## [0.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.1)

Initial REA-lean4 release.

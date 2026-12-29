# Working on REA-math

This repository contains both the source for a Lean 4 proof explainer and archived analyses. For development, start with this file and the [maintainer guide](docs/development.md). For a request to explain a particular proof, use the [runtime workflow](rea-math/SKILL.md). Opening the repository and running tests require no provider credentials.

## First steps

- Check `git status --short --untracked-files=no` and inspect untracked files in the directories you will touch. The workspace can contain large private runs and other contributors' edits.
- Use Node.js 22+, Python 3.9+ and Git. Run `node rea-math/tests/run.js quick` from the repository root for a small offline check. Run `node rea-math/tests/run.js` for the full core suite. Both work without npm.
- For development dependencies use `npm ci --ignore-scripts`. Run `npm run typecheck` for checked JS. With Chromium installed via `npx playwright install chromium`, run `npm run test:all` for the complete suite.
- Use local mock providers from `rea-math/tests/` for development. Live generation and translation send material to a provider and may incur charges. Never build an untrusted Lean project to inspect it.

## Where to work

All paths below are relative to `rea-math/`.

| Change | Start here | Focused test |
| --- | --- | --- |
| CLI and checkpoints | `scripts/discovery-cli.js`, `scripts/discovery.js`, `scripts/pipeline/` | `tests/pipeline.js` |
| Statement extraction and references | `scripts/question.js`, `scripts/statement-context.js`, `scripts/lean-parser.js`, `scripts/proof-index.js` | `tests/forecast.js`, `tests/paper.js`, `tests/proof-map.js` |
| Reconstruction, review and prompts | `scripts/motivated.js`, `scripts/pipeline/review.js`, `scripts/prompts/` | `tests/motivated.js`, `tests/discovery.js` |
| Publishing, translations, provider transport | `scripts/reverse-publish.js`, `scripts/report-language.js`, `scripts/providers.js` | `tests/discovery.js`, `tests/providers.js` |
| Studio and offline UI | `app/`, `scripts/studio.js` | `tests/browser.js`, `tests/studio.js` |

## Working agreements

- Keep the discovery story plausible. Distinguish hypotheses about motivation, source citations, finite examples, model judgments and kernel verification. Preserve the boundary between the statement-only stages and the proof. Blind readers get the article alone.
- Treat Lean inputs, saved model responses and imported reports as data. Keep offline audits read-only. Prompt whitespace, JSON key order and rendered bytes can affect old receipts. Test old books with `node rea-math/tests/archives.js` before changing these contracts.
- Keep runtime dependencies inside `rea-math/` so copying the skill still works. Edit `app/` sources, then run `node rea-math/app/build.js` to update the two offline HTML files. Avoid hand-editing generated files or refreshing archive receipts to silence failures.
- For parallel work, state which paths you are changing and agree on shared JSON fields before editing producers and consumers. Use a fresh temporary folder per run. At handoff list changed paths, contract changes, checks run and remaining uncertainty. Keep unrelated outputs, archives and edits intact.

# Language and interface guide

The [English](../README.md), [Korean](../i18n/README_ko.md), [Japanese](../i18n/README_ja.md) and [Simplified Chinese](../i18n/README_zh.md) guides cover the same workflow. Download the repository or unpack the distribution before opening HTML. GitHub's file viewer shows the HTML source.

## What changes when I switch languages?

| Surface | How to choose | What stays unchanged |
|---|---|---|
| [Proof explorer](../rea-math/REA-math.html) | English opens by default. Use the top menu or open the local file with `?lang=ja`. A menu selection is remembered where local storage is available. | The selected example, experimental settings, imported evidence, mathematical symbols and Lean identifiers |
| New analysis | Choose the report language independently of the interface. Check the project and file paths before running the generated command in a POSIX shell. | The browser indexes individual Lean files or whole project folders locally. Select the writer and reviewer separately. Only the CLI resolves imports and calls the selected services. See the [provider guide](../rea-math/references/providers.md). |
| CLI | `--ui-lang en` or `REA_UI_LANG=en` for help and stage messages. `--lang ja` or `REA_LANG=ja` for `prepare8`, `decompile8` and `decompile`. Flags take precedence. Both default to English. | JSON fields, command names and status codes |
| Article and exercises | The output language is selected at creation. The reader menu switches interactive controls and keeps the selection for the current browser session if available. | The manuscript, evidence, text quoted from Lean, mathematical notation, saved answers and grades |
| Audit and resume | A folder's `input.json` records the report language and prompt hashes. Reuse the folder with `resume8` and `audit8`. | The audit consumes no generation model. A different language requires a new output folder. |

Regional forms such as `ko-KR`, `en_US`, `ja-JP` and `zh-CN` map to the supported base languages. The Chinese output is Simplified Chinese. Language choice is an instruction to the model, not a guarantee of translation quality. The bundled ISP reports, 2.0 ledger, fixed `test8` protocol, legacy commands and some technical diagnostics remain in Korean. A new model run in another language may reconstruct different strategies.

## Running the interface

Open `rea-math/REA-math.html` in a recent browser. Five interactive examples cover the error budget, shift, low-order cancellation, averaging, and the order of limits. They are teaching examples sourced from the 8.0 analysis. The original theorem references are embedded in [sample.json](../rea-math/app/sample.json). “Open evidence” displays an existing 8.0 `evidence.json`, including its own prose. To check integrity, run `audit8` on the full analysis folder. The separate [legacy checker](../rea-math/ledger.html) still opens 2.0 records.

The new analysis page shares its declaration parser and comment stripper with the CLI. It previews named theorems and lemmas. Review the proposed target for unusual Lean syntax. The browser cannot infer an absolute path from a selected file. It never runs uploaded source. The generation CLI sends project excerpts to the configured model. Only run `verify-lean` on a trusted project because it can execute build steps.

## Local server and reports

Run `node rea-math/scripts/studio.js` and open the loopback URL printed by Node. Supply a report folder as the last argument to run `audit8` and open that book. The server accepts one active job at a time. To recover a saved book, reopen its folder with the same command. Click Resume after a failed generation in the same session or run `node rea-math/scripts/cli.js resume8 <book>` after a restart. Generated books and copies of uploaded Lean sources stay under `rea-books/` in the working directory. Keep this folder private.

The offline page reads up to 500 non-hidden Lean files totaling 16 MiB. Name matching can miss external modules and ambiguous declarations. The folder picker for reports reads selected JSON artifacts only and prefers the revised text when available. Under Verify, Compare report files checks the supplied SHA-256 manifest locally, up to 2,500 entries and 64 MiB. This tests internal agreement only. Run the local app with the original report folder to recompute the audit. Saved manuscripts keep their language. Reader notes stay in memory until exported. Source checks, numerical trials and the automated review of an explanation answer different questions.

## Developer checks

New workspace labels are in [workspace.json](../rea-math/app/workspace.json). The original catalogs live under [rea-math/i18n](../rea-math/i18n). After editing a catalog or an app source file, rebuild both offline HTML files. The builder uses Node.js only.

```sh
node rea-math/app/build.js
node rea-math/app/build.js --check
node rea-math/tests/locales.js
node benchmarks/v8/verify.js
```

For browser coverage, install Playwright with Chromium in the development environment. Keep fixtures and browser tests in the same shell.

```sh
export REA_TEST_OUT="$(mktemp -d)"
node rea-math/tests/locales.js
node rea-math/tests/browser.js
node rea-math/tests/studio.js
```

The tests use a deterministic writer fixture. They check prompt language, output, localized numerical failure messages, isolation of saved projects, switching controls, exercise exports and 375/1200-pixel screens. The fixture is not a benchmark for mathematical reasoning. The old renderers remain available to verify published 6.0–8.0 analyses against their original hashes.

The design draws on [REA-video's README](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/README.md), [language handling](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/i18n.py) and [report implementation](https://github.com/JuneYaooo/rea-video/blob/fc2879f92e7392311aa312bbba2fe5c1a7c30362/rea_video/report.py). The Lean interface and examples are implemented here.

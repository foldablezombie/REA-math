# Language and interface guide

The [English](../README.md), [Korean](../i18n/README_ko.md), [Japanese](../i18n/README_ja.md) and [Simplified Chinese](../i18n/README_zh.md) guides cover the same workflow. Download the repository or unpack the distribution before opening HTML. GitHub's file viewer shows the HTML source.

## English first

New reverse analyses are written once in English. Both `report.html` and `paper.html` open in English, even if the browser uses another language. English-only publications omit the selector. For explicitly requested translations the selector changes the text, headings, evidence notes and navigation. Links between the two pages preserve the language. Translations are embedded in each file and work offline. For a direct link, use `report.html?lang=ja`. English remains readable with scripting disabled.

| Choice | Published editions |
|---|---|
| `--lang all` | English with Korean, Japanese and Simplified Chinese |
| `--lang en` (default) | English only |
| `--lang ko`, `--lang ja` or `--lang zh` | English plus the selected translation |

The selected writer receives additional requests for translation. This can increase generation time and cost. Starting in 0.2.3 only an explicit language flag requests translations. The default publication ignores `REA_LANG`. Use `--ui-lang` or `REA_UI_LANG` for CLI messages. Command flags take precedence. The Studio interface remembers its language when storage is available. Open the complete book folder to import its translations. A single evidence file contains only the original analysis. Historical commands such as `decompile8` retain their original language behavior.

### Translate an existing reverse analysis

```sh
node rea-math/scripts/cli.js localize ./book ./translated --provider codex --lang all
node rea-math/scripts/cli.js audit-reverse ./translated
```

The first command audits the source and publishes a separate copy. It reuses the original analysis, finite calculations and review. When the archive was written in another language, that edition is retained and the writer translates it to English first. Other new translations use this English edition. The new record includes the parent record digest. Resume interrupted translation with `resume-reverse ./translated`. The offline audit checks the publication against the stored passages, protected expressions and output files. It cannot certify the mathematical equivalence of translations.

## Running the interface

Open `rea-math/REA-math.html` to inspect a Lean project or saved analysis. The five sample models isolate choices in the source. Use `audit-reverse` for 0.2.1–0.2.3 or `audit8` for historical archives.

The new analysis page shares its declaration parser and comment stripper with the CLI. It previews named theorems and lemmas. Review the proposed target for unusual Lean syntax. The browser cannot infer an absolute path from a selected file. It never runs uploaded source. The generation CLI sends project excerpts to the configured model. Only run `verify-lean` on a trusted project because it can execute build steps.

## Local server and reports

Run `node rea-math/scripts/studio.js` and open the loopback URL printed by Node. Supply a report folder as the last argument to run `audit-reverse` and open that book. The server accepts one active job at a time. To recover a saved book, reopen its folder with the same command. Click Resume after a failed generation in the same session or run `node rea-math/scripts/cli.js resume-reverse <book>` after a restart. Generated books and copies of uploaded Lean sources stay under `rea-books/` in the working directory. Keep this folder private.

The offline page reads up to 1,200 non-hidden Lean files totaling 16 MiB. Name matching can miss external modules and ambiguous declarations. The folder picker for reports reads selected JSON artifacts only and prefers the revised text when available. Under Verify, Compare report files checks the supplied SHA-256 manifest locally, up to 2,500 entries and 64 MiB. This tests internal agreement only. Run the local app with the original report folder to recompute the audit. Source checks, numerical trials and the automated review of an explanation answer different questions.

## Short reports

New analyses produce `report.html`, `paper.html`, `paper.md` and `PROOF.md`. The unsuffixed Markdown files are English. Each translation has matching files such as `paper.ko.md` and `PROOF.ko.md`. Studio can save a portable summary with the available translations.

The new writing prompt asks for a short conclusion, strategy and up to four steps linked to the analysis. The reviewer receives this text with the manuscript. Older reports fall back to existing prose. The bundled example includes an editorial `overview.json` tied to its graph and theorem. That introduction and the resulting HTML are outside the archived checksums. A local source preview shows the statement and inferred paths only.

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
node rea-math/tests/discovery.js
node rea-math/tests/report-languages.js output/i18n-test/palette-fixed
```

The tests use a deterministic writer fixture. They check prompt language, output, localized numerical failure messages, isolation of saved projects, switching controls, multilingual exports and 375/1200-pixel screens. The fixture is not a benchmark for mathematical reasoning. The old renderers remain available to verify published 6.0–8.0 analyses against their original hashes.

### Check a new English publication

Run both checks on a fresh four-language analysis made with no `--lang` flag and no `REA_LANG` override. The checks run offline.

```sh
node rea-math/tests/english-publication.js ./book
node rea-math/tests/report-languages.js ./book
```

The first checks that all three translations refer to the same English source and that each protected expression occurs exactly once per token. It also compares the Markdown editions with the stored text. The second opens both pages in a Korean browser locale at 390 and 1280 pixels, switches languages and follows links. Neither check measures translation fluency or proves mathematical equivalence.

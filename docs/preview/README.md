# REA-math proof gallery

[Open the gallery](https://foldablezombie.github.io/REA-math/) · [Project README](../../README.md)

The public site serves two complete saved analyses and two multilingual case summaries. The [Tao comparison](https://foldablezombie.github.io/REA-math/#tao) extracts short Lean passages from the archived ISP source at build time. The [benchmark](../../benchmarks/recovery/README.md) supplies the scores. The triangle diagram evaluates the colouring rule in [Example.lean](../../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) in JavaScript for all 220 triples. A third strategy compares parity alone to test a proposed simplification. The browser does not run Lean or generate an exposition. The workspace can inspect local inputs and open a saved book. Use local Studio for new generations.

The default is English. Append `?lang=ko`, `?lang=ja` or `?lang=zh` to link to a translated edition.

## Build and inspect

From the repository root with Node.js 22+ and Python 3.9+, choose an empty destination.

```sh
python3 benchmarks/recovery/check.py
node docs/preview/build.js .work/pages
python3 -m http.server 8080 --bind 127.0.0.1 --directory .work/pages
```

Visit [localhost](http://127.0.0.1:8080/). The builder runs `audit-reverse` on the two public examples under `output/i18n-test` and checks the HTML digests. It copies the gallery, the offline viewer and the audited report and article for each proof. The checks cover stored records and file integrity. Review any outstanding mathematical claims separately.

## Test and record

Only the tests and GIF recorder require Playwright and Chromium. The recorder also uses Sharp. Install these tools in an isolated directory.

```sh
npm install --prefix .work/preview-tools playwright@1.62.1 sharp@0.35.6
.work/preview-tools/node_modules/.bin/playwright install chromium
export NODE_PATH="$PWD/.work/preview-tools/node_modules"
node docs/preview/test.js http://127.0.0.1:8080/
node docs/preview/record.js .work/pages docs/rea-math-demo.gif
node docs/preview/record.js .work/pages docs/rea-math-workspace.gif --workspace
```

The recorder drives the built pages in Chromium at 1060 × 640 and captures frames at each interaction. The first recording follows the calculation into the report, the Lean source and the translated article. The second loads a Lean file, explores dependencies and opens an existing analysis folder. Neither recording calls a model.

## Publish

GitHub Pages serves the root of the `gh-pages` branch. Publication is manual. Copy only the built site, including `.nojekyll`, to that branch. Keep the development checkout and local input folders out of the deployment. After the Pages build finishes, run the public check from the source checkout.

```sh
node docs/preview/test.js
```

This checks English defaults, language selection and navigation across both proofs, the three counts, all three Tao comparisons, the benchmark, page widths at 320, 390 and 1280 pixels, and byte equality with the saved report and article files.

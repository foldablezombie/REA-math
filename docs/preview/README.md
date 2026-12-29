# REA-math proof gallery

[Open the gallery](https://foldablezombie.github.io/REA-math/) · [Project README](../../README.md)

[6174 one-step demo](https://foldablezombie.github.io/REA-math/#kaprekar) · [English explanation](kaprekar/paper.html) · [Evidence report](kaprekar/report.html) · [Proof index](kaprekar/PROOF.md) · [Audit](kaprekar/audit.json)

The homepage illustrates one subtraction on four decimal digits. The REA-math 0.2.5 article derives the two gaps from the [fixed-point theorem and its definitions](https://github.com/galyavin/kaprekar-cycles-lean/blob/da1c63f6fe2a221f102261a7407690255cbe143a/Solution.lean#L34-L58). The lead quote comes from the article abstract and is translated for the other three languages. The examples and [list of 384 inputs](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) are editorial applications. The site build independently subtracts both arrangements of each input from 0000 through 9999 and compares the result with the two-gap rule. The 384 matches include 27 with a leading zero. Changing 8532 to 8531 increases the outer gap by one, adding 999 to the result. The interactive calculation runs locally. The build checks the two HTML digests against the saved audit. This record does not certify the English explanation or run the Lean kernel.

[Interactive Riemann hypothesis demo](https://foldablezombie.github.io/REA-math/riemann-hypothesis/demo/) · [Riemann hypothesis report](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [English paper](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [Comparison of three editions](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

The interactive demo illustrates the sign hypothesis in `IsPolar.landau` with six exponential examples. All four languages have their own demo. The build renders each graph and its exact test results in HTML. Radio buttons select the examples even without JavaScript.

The four gallery languages point to the same English 0.2.3 report. The comparison links to the historical automatic and edited 0.2.2 publications and the underlying reading records. All three editions keep their original HTML digests. Only the comparison's relative links change for the web.

The public site also serves two smaller saved analyses and two multilingual case summaries. The [Tao comparison](https://foldablezombie.github.io/REA-math/#tao) extracts short Lean passages from the archived ISP source at build time. The [benchmark](../../benchmarks/recovery/README.md) supplies the scores. The triangle diagram evaluates the colouring rule in [Example.lean](../../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) in JavaScript for all 220 triples. A third strategy compares parity alone to test a proposed simplification. The browser does not run Lean or generate an exposition. The workspace can inspect local inputs and open a saved book. Use local Studio for new generations.

English lives at the project root. Use `ko/`, `ja/` and `zh/` for translations. Older `?lang=ko`, `?lang=ja` and `?lang=zh` links still work with JavaScript. Each edition includes a guide, the complete invariant subspace comparison and the benchmark. The build renders the text, canonical links, language alternatives, social metadata and JSON-LD into HTML. It also writes sitemap.xml, llms.txt, llms-full.txt and the public Google verification file. The canonical URLs and verification file belong to foldablezombie.github.io/REA-math/. Change the URLs and remove the verification file before deploying a fork.

The project is served under a subdirectory. Only the host root can set robots.txt. Preserve any site verification files when updating gh-pages. The gallery and the Landau demo have separate social previews. To refresh them after changing either example, run `node docs/preview/social.js` with Playwright before building.

## Build and inspect

Use Node.js 22+ and Python 3.9+ from the repository root. For a fresh checkout, fetch the public comparison archive once. The builder verifies its release SHA-256, the saved evaluation, and each article and report hash. It copies only the files listed in `rh.py`. The site works without the archive once built.

```sh
gh release download v0.2.3 --pattern REA-math-RH-0.2.3-comparison.zip --dir output --skip-existing
```

Choose an empty destination.

```sh
python3 benchmarks/recovery/check.py
node docs/preview/build.js .work/pages
python3 -m http.server 8080 --bind 127.0.0.1 --directory .work/pages
```

Visit [localhost](http://127.0.0.1:8080/). The builder runs `audit-reverse` on the two public examples under `output/i18n-test` and checks the HTML digests. It copies the gallery, the offline viewer and the audited report and article for each proof. The checks cover stored records and file integrity. Review any outstanding mathematical claims separately.

## Animate the 6174 proof

The original explanation bounds the gaps. The animation solves the same equation by dividing by 9 and comparing units digits, then shows examples and the separate finite count. The homepage plays a 7.8-second illustration of the archived explanation once, when at least 70% of the canvas is visible. The last frame stays on screen. Reduced motion starts at that frame. Without scripting, the static diagram remains visible. The four GitHub READMEs use localized looping GIFs and request the static SVG when reduced motion is enabled.

To regenerate the four GIFs from the same drawing code, install `gifenc@1.0.3` alongside the development tools below and run `node docs/preview/kaprekar-record.js`. The recorder uses Chromium and a 40 ms sampling interval, combining identical frames. The deployed player has no codec dependency. Keep the numeric diagram and alt text in sync with the fixed-point proof.

## Test and record

Only the tests and GIF recorder require Playwright and Chromium. The recorder also uses Sharp. Install these tools in an isolated directory.

```sh
npm install --prefix .work/preview-tools playwright@1.62.1 sharp@0.35.6 gifenc@1.0.3
.work/preview-tools/node_modules/.bin/playwright install chromium
export NODE_PATH="$PWD/.work/preview-tools/node_modules"
node docs/preview/test.js http://127.0.0.1:8080/
node docs/preview/check-search.js http://127.0.0.1:8080/
node docs/preview/check-rh.js http://127.0.0.1:8080/
node docs/preview/record.js .work/pages docs/rea-math-demo.gif
node docs/preview/record.js .work/pages docs/rea-math-workspace.gif --workspace
```

The recorder drives the built pages in Chromium at 1060 × 640 and captures frames at each interaction. The first recording follows the calculation into the report, the Lean source and the translated article. The second loads a Lean file, explores dependencies and opens an existing analysis folder. Neither recording calls a model.

## Publish

GitHub Pages serves the root of the `gh-pages` branch. The [release workflow](../../.github/workflows/release.yml) publishes the tested build for stable tags. For a manual recovery, start from the corresponding release tag. Copy only the built site, including `.nojekyll`, to that branch. Keep the development checkout and local input folders out of the deployment. After the Pages build finishes, run the public check from the source checkout.

```sh
node docs/preview/test.js
node docs/preview/check-search.js
node docs/preview/check-rh.js
```

This checks English defaults, language selection and navigation across both proofs, the three counts, all three Tao comparisons, the benchmark, page widths at 320, 390 and 1280 pixels, and byte equality with the saved report and article files.

Regenerate the four localized README diagrams with `node docs/preview/kaprekar-art.js`. Use `--check` to detect stale SVGs. Refresh the social image with `node docs/preview/social.js` after changing the English diagram.

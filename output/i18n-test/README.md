# English-first publication tests

Both source analyses ran with Codex, with language flags omitted and no environment override. The report and article open in English. Use the top menu to switch the entire text to Korean, Japanese or Simplified Chinese.

| Proof | Corrected report | Corrected article | Original run |
|---|---|---|---|
| Transitivity on natural numbers | [Report](chain-fixed/report.html) | [Paper](chain-fixed/paper.html) | [Record](chain/discovery/record.json) |
| A three-colouring on 12 vertices | [Report](palette-fixed/report.html) | [Paper](palette-fixed/paper.html) | [Record](palette/discovery/record.json) |

The original translation step mistook the final letter of English possessives for a variable. The corrected editions preserve the English analysis and use revised translations of six passages. The replay adapter appears as `external` in their translation records. It reused the original Codex responses for unchanged passages. [Verification results](verification.json) include source digests, counts, UI checks and the records of both editions.

To replay the checks from the unpacked project, use Node.js 22+ and Python 3.9+. The last command also needs Playwright and Chromium.

```sh
node rea-math/tests/english-publication.js output/i18n-test/chain output/i18n-test/palette
node rea-math/scripts/cli.js audit-reverse output/i18n-test/chain-fixed
node rea-math/scripts/cli.js audit-reverse output/i18n-test/palette-fixed
node rea-math/tests/report-languages.js output/i18n-test/palette-fixed
```

The language checks passed. Both mathematical analyses retain open review items. The tests make no claim of Lean kernel verification or formal equivalence of the translations.

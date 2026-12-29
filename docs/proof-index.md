# PROOF.md · REA-math v0.2.1

[English index](../output/i18n-test/palette-fixed/PROOF.md) · [한국어](../output/i18n-test/palette-fixed/PROOF.ko.md) · [日本語](../output/i18n-test/palette-fixed/PROOF.ja.md) · [简体中文](../output/i18n-test/palette-fixed/PROOF.zh.md)

A book's Markdown index lets an agent retrieve one deduction without loading an entire article. This document describes the current project format. The historical v8 archive has its own directory layout.

1. Read the title for the qualified Lean target and the introductory text for the scope of verification.
2. Look for a second-level heading describing the choice. Read the reconstruction, the file and inclusive one-based line range, then the path from the target to the declaration. A path can consist of the target alone.
3. Resolve the file under the book's `src/`. Inspect the actual declaration. In the colour example, [lines 10–15](../output/i18n-test/palette-fixed/src/Example.lean#L10-L15) define the rule. A path to it explains where to look, without proving the proposed motivation.
4. Read the local review, the ending review section and [open.json](../output/i18n-test/palette-fixed/open.json). Preserve objections when quoting a result. Read [evidence.json](../output/i18n-test/palette-fixed/evidence.json) for the machine record.

Extract recognized locations using Python 3.9+ with no package installation.

```sh
python3 docs/proof-index.py output/i18n-test/palette-fixed/PROOF.md
python3 docs/proof-index.py output/i18n-test/chain-fixed/PROOF.ko.md
```

The extractor checks the root name, path containment and line ranges. Sections without recognized locations are skipped. It neither evaluates Lean nor authenticates the index. To replay stored evidence, run the [full offline audit](workflow.md).

# From Lean source to an audited book

[Demo](https://foldablezombie.github.io/REA-math/) · [Provider installation](../rea-math/references/providers.md) · [Language options](languages.md) · [Benchmark](../benchmarks/recovery/README.md)

## Explore

Open the [hosted workspace](https://foldablezombie.github.io/REA-math/studio.html#new) and select the file or project. Check which theorem is selected. The browser can infer dependencies from names and load an existing book. To see imports, supply the folder containing the supporting files.

## Generate

From the repository root with Node.js 22+ and Python 3.9+, run local Studio.

```sh
node rea-math/scripts/studio.js
```

Select a signed-in writer and reviewer. Generation transfers relevant material to the configured services. Check permissions and billing before confirming. The equivalent CLI example below uses the public order example and a new output directory. English alone avoids translation calls.

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex --lang en
```

## Inspect

Read the report for candidate strategies and discriminating examples. Open the article for the argument in mathematical order. Follow a disputed step through [PROOF.md](proof-index.md) to the actual declaration, the calculation and the unresolved objections.

## Replay

```sh
node rea-math/scripts/cli.js audit-reverse ./analysis
```

Save the record digest separately. A passing replay with REVIEW_REQUIRED means that the records agree while objections remain. A Lean check is a separate operation. The public demo never runs a model or the Lean kernel.

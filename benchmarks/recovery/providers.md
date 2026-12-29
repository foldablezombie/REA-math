# Compare provider runs

The published examples used Codex as writer and reviewer. Their records lack elapsed generation time, token totals, model IDs and billing data. Missing values appear as `null`. There is no measured Claude or Gemini result in the repository.

From the root, print the saved rows offline.

```sh
python3 benchmarks/recovery/providers.py
```

## Optional matched generation

Each of the following commands sends the same two public, stripped Lean examples to the named signed-in CLI and may incur charges. Run only the services you intend to use. Each output directory must be new.

```sh
python3 benchmarks/recovery/providers.py --generate codex .work/bench/codex
python3 benchmarks/recovery/providers.py --generate claude .work/bench/claude
python3 benchmarks/recovery/providers.py --generate gemini .work/bench/gemini
```

The runner requests English only and measures elapsed generation time in seconds for each book. Use the same hardware, provider settings, model versions and language configuration across repeats where possible. Compare fresh runs separately from the historical four-language books.

Optionally copy actual total usage from the provider's records into `chain-usage.json` and `palette-usage.json` beside the two book directories. Keys are `model`, `inputTokens`, `outputTokens` and `usd`. Omit unavailable fields. Include all generation and review calls. These values are operator-supplied. The runner does not read credentials or infer prices.

```sh
python3 benchmarks/recovery/providers.py .work/bench/codex .work/bench/claude .work/bench/gemini
```

The offline comparison rejects mismatched targets and stripped sources, replays each audit, then reports paths, declaration coverage, finite samples and open issues beside usage. Keep failed attempts in the experiment log. More samples or fewer recorded objections alone do not indicate better mathematics. For semantic evaluation, blind the provider labels and have a reviewer check the proposed strategy, a failed alternative, and every cited source separately.

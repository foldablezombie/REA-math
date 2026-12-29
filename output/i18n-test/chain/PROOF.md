# Example.chain

Textual dependencies and local checks only. No kernel verification. Model review can miss errors.

## Reconstructed motivation

Construct hac : a ≤ c using Nat.le_trans hab hbc.

Bridge.lean · 3–4

Example.chain → Example.bridge

Supported · Example.bridge and Example.chain establish the endpoint argument. The bridge_span records confirm that each unchanged comparison passed 9 of 27 points and failed 18. Composition passed all 27 and failed 0. No candidate had undefined points. The separate gap_sum trial tests different candidates. Neither finite trial establishes a universal or limiting claim.

## Which endpoints must survive?

The excerpt for bridge gives Nat.le_trans hab hbc.

Bridge.lean · 3–4

Example.chain → Example.bridge

Supported · Example.bridge explicitly applies Nat.le_trans hab hbc, composing a ≤ b and b ≤ c into a ≤ c for arbitrary natural numbers satisfying both hypotheses. Directly retaining hab requires b = c for the intended composition, while retaining hbc requires a = b for the intended conclusion. Neither equality is guaranteed. The numerical example illustrates the universal argument correctly.

## Close the chain at the shared endpoint

Bind hac to bridge a b c hab hbc and apply Nat.le_trans hac hcd.

Example.lean · 5–7

Example.chain

Supported · Example.chain binds hac to bridge a b c hab hbc, whose declared result is a ≤ c. Nat.le_trans hac hcd then combines a ≤ c with c ≤ d to yield exactly a ≤ d. The counterexample a = b = c = 1, d = 0 correctly demonstrates that the first two hypotheses alone are insufficient. Both relevant excerpts are unclipped.

## Open review items

Some candidates have the same pattern of successes and failures.

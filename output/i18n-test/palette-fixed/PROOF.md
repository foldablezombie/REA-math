# SmallPalette.no_monochromatic

Textual dependencies and local checks only. No kernel verification. Model review can miss errors.

## Reconstructed motivation

Choose the comparison bit separately for each opposite block.

Example.lean · 7–8

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.edge → SmallPalette.bit

Supported · Each block contains two vertices of each parity, forcing both internal colours in every internal triangle. Three distinct blocks have no common available colour. In a two-block triangle, the internal edge cannot have its own block colour, leaving only the outside block colour. Both proposed alternative rules fail on the stated examples.

## Make the two colouring rules fit together

Select the low bit for the next cyclic block and the high bit for the other.

Example.lean · 10–15

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.edge

Supported · For x = 4i+2h+ℓ, the extracted bits are ℓ and h. Distinct equal-parity offsets differ in h. Thus every internal edge of colour j separates bⱼ. With matching enabled and increasing endpoints, colour j requires agreement when i < j and disagreement when i > j. Either fixes bⱼ(x) uniformly for fixed w, excluding simultaneous receipt by both endpoints.

## Visit every triangle exactly once

The nested ranges enforce u < v and v < w.

Example.lean · 17–19

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.triples

Supported · The three ranges contain each natural number below 12 once. The successive filters impose u < v < w, and flatMap and map preserve each admissible choice exactly once. Unique increasing ordering gives 12 × 11 × 10 ÷ 6 = 220 triangles. Division by four preserves weak order, hence distinct blocks occur in increasing order. The count alone would not establish coverage.

## Recognize a monochromatic triangle

Require both comparisons, sharing the colour of edge uw.

Example.lean · 21–22

SmallPalette.no_monochromatic → SmallPalette.violations

Supported · Natural-number Boolean equality and conjunction implement a = b ∧ b = c, equivalent to all three colours agreeing for either switch setting. The enabled example gives (1,1,0), while the disabled example gives (2,1,1). They independently refute retaining only the first or only the second comparison. Filtering therefore characterizes monochromaticity on the enumerated triples.

## Close the full finite check

The theorem excerpt invokes decide +kernel on violations true = [].

Example.lean · 30–30

SmallPalette.no_monochromatic

Supported · The complete theorem excerpt invokes decide +kernel directly on violations true = []. Empty filtering means every enumerated triple fails the conjunction. Coverage and detection therefore yield universal exclusion for increasing triples. The disabled count of 40 concerns a different colouring. Neither count theorem appears in the quoted proof. The sampled grids are unnecessary for this implication.

## Open review items

The Lean excerpts provide no independent execution record or probe results. Treat the reported sample counts and grid coverage as separate empirical claims, not consequences of the quoted theorem.

The displayed dependency chain is genuine. no_monochromatic invokes violations true, violations calls edge, and edge calls bit. However, violations also directly uses triples, whose definition is missing. Four path entries are displayed despite the reported five nodes. The excerpts cannot establish enumeration coverage, ordering or the reported violation counts independently. Supply the triples definition and reconcile the node count. Verify that every increasing triple below 12 occurs exactly once. Keep the structural reconstruction separate from the displayed kernel decision.

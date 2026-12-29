# A three-colouring of twelve vertices with no monochromatic triangle

The conclusion is violations true = []. The Lean excerpt uses direct kernel decision on a finite list equality. A block-dependent choice of bits defines the colouring, increasing triples enumerate the triangles, and two simultaneous colour comparisons detect violations. A separate mathematical argument explains why the construction works.

## Reconstructed motivation

The twelve vertices form blocks Bᵢ = {4i, 4i+1, 4i+2, 4i+3} for i ∈ {0,1,2}.

Within one block, each parity occurs twice, so any three vertices contain both an equal-parity pair and a different-parity pair. Across three blocks, {0,1} ∩ {0,2} ∩ {1,2} = ∅. For distinct blocks i,j, a triangle with two vertices in Bᵢ and one in Bⱼ can therefore be monochromatic exactly when both cross edges and the internal edge have colour j.

This reduces the construction to excluding dangerous internal pairs.

## Make the two colouring rules fit together

Every internal edge of colour j in Bᵢ must separate the bits selected for j.

Write x = 4i+2h+ℓ with h,ℓ ∈ {0,1}. Define bⱼ(x) = bit x j. Different ℓ give colour (i+1) mod 3. Equal ℓ at distinct offsets force different h and give colour (i+2) mod 3. Thus colour j implies unequal bⱼ. Fix w ∈ Bⱼ. For x ∈ Bᵢ, cross colour j requires bⱼ(x) = bᵢ(w) if i < j, and bⱼ(x) = 1−bᵢ(w) if i > j. Either fixes one value, excluding both endpoints.

Neither orientation of a cross edge permits a monochromatic two-block triangle.

## Visit every triangle exactly once

The colouring must be tested on every unordered set of three distinct vertices.

Each range contains every integer from 0 through 11 exactly once. For fixed u, the second range retains precisely v > u. For fixed u,v, the third retains precisely w > v. Every three-element subset has a unique increasing ordering u < v < w, hence contributes exactly once. The resulting count is 12 × 11 × 10 ÷ 6 = 220. Increasing endpoints also imply increasing block indices whenever the blocks differ.

The filter receives every triangle once, with each edge evaluated in increasing endpoint order.

## Recognize a monochromatic triangle

Each increasing triple supplies three edge colours for either Boolean setting.

For a fixed switch s and triple u < v < w, let a = edge s u v, b = edge s u w and c = edge s v w. Boolean equality on natural numbers detects ordinary equality. The conjunction succeeds exactly when a = b ∧ b = c. Transitivity then gives a = c. Conversely, three equal colours satisfy both comparisons. Every mixed triple consequently fails at least one comparison.

Membership in the filtered list is equivalent to monochromaticity for every enumerated triple.

## Close the full finite check

The enabled filter represents all monochromatic triangles among the 220 increasing triples.

Let T denote the list triples and P(t) the enabled conjunction for a triple t. Then violations true = filter P T. A filtered list is empty exactly when every entry of its input fails the predicate. Thus violations true = [] implies ∀ t ∈ T, P(t) = false. Coverage and the comparison equivalence translate this into the claimed universal exclusion. The quoted theorem body decides the closed equality directly, without invoking either separate count theorem.

The stated equality excludes every monochromatic triangle for the specified enabled colouring.

Review finding · The Lean excerpts provide no independent execution record or probe results. Treat the reported sample counts and grid coverage as separate empirical claims, not consequences of the quoted theorem.

## Scope and remaining dependencies

The literal excerpts show the definitions and the theorem bodies using decide +kernel. They do not supply an independent kernel execution record or certify the whole Lean file. The block argument, enumeration justification and filter equivalence are mathematical reconstructions, not explicit intermediate Lean lemmas in the excerpts. The alternative rules illustrate obstructions without establishing how the construction was discovered. The reported internal, cross and filter probes passed 4/4, 8/8 and 24/24 points respectively for the selected rules. These finite probes do not establish the theorem. The conclusion concerns increasing triples on vertices 0 through 11 with matching enabled. It makes no claim about arbitrary endpoint order, larger vertex sets or optimality.

Textual dependencies and local checks only. No kernel verification. Model review can miss errors.

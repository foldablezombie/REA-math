# Transitivity along a chain of natural numbers

For all natural numbers a, b, c, d satisfying a ≤ b, b ≤ c and c ≤ d, the conclusion is a ≤ d. The excerpts establish the intermediate comparison a ≤ c by transitivity and then apply transitivity again at c.

## Reconstructed motivation

Let a, b, c, d ∈ ℕ with hab : a ≤ b, hbc : b ≤ c and hcd : c ≤ d.

Transitivity takes u ≤ v and v ≤ w to u ≤ w. Fixing the second premise c ≤ d and conclusion a ≤ d requires u = a, v = c and w = d. The grid checks L ≤ R, L = a, R = c and (R − L) + (d − c) = d − a. The last equality is an additional numerical check, not a Lean premise.

Nat.le_trans hac hcd proves a ≤ d. The composed comparison passes all 27 grid points.

## Which endpoints must survive?

Let hab establish a ≤ b and hbc establish b ≤ c.

For every a, b, c ∈ ℕ satisfying the two hypotheses, the right endpoint of a ≤ b equals the left endpoint of b ≤ c. Transitivity therefore yields (a ≤ b ∧ b ≤ c) ⇒ a ≤ c. For example, 0 ≤ 1 and 1 ≤ 2 yield 0 ≤ 2. The universal implication follows from transitivity independently of this example or the finite grid.

The lemma supplies a proof of a ≤ c to chain.

## Close the chain at the shared endpoint

The theorem has all three hypotheses and the lemma bridge.

The declared conclusion of bridge determines the type of hac as a ≤ c. The hypothesis hcd establishes c ≤ d. Instantiating transitivity with the ordered triple (a, c, d) gives (a ≤ c ∧ c ≤ d) ⇒ a ≤ d. The shared endpoint c disappears, leaving the required outer endpoints a and d. The final exact expression supplies this proof directly.

The resulting comparison is precisely the stated conclusion a ≤ d.

## Scope and remaining dependencies

The reconstruction relies on the literal excerpts for Example.bridge and Example.chain. It does not certify compilation or the surrounding Lean development. The excerpts use Nat.le_trans without deriving transitivity itself. They leave the type of hac implicit, recoverable from the declaration of bridge. All comparisons are non-strict, so equality is allowed throughout. The proposed motivation involving successive gaps and cancellation is conjectural and absent from the proof excerpts. The finite grid reports 27 of 27 passes for composition and 9 of 27 for each unchanged comparison. These observations concern the tested conditions only and cannot establish the universal implication or determine the actual proof route.

Textual dependencies and local checks only. No kernel verification. Model review can miss errors.

# PalomarKaprekar.kaprekar_ten_6174

Textual dependencies and local checks only. No kernel verification. Model review can miss errors.

## From a prediction to the proof

Plausible reconstruction. The author’s intentions are unknown.

Selected before seeing the proof · Direct evaluation

ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse

The two decimal folds yield 7641 and 1467.

### Direct match

A positive natural difference of 6174 requires the first value to exceed the second by exactly 6174. Both values must use the same four digits in opposite orders.

The preferred prediction survives exactly. The descending list [7,6,4,1] and its reverse [1,4,6,7] evaluate to 7641 and 1467.

Sort once conceptually and reverse that ordered list for the second evaluation. The positional folds then give 7641 and 1467, whose ordered difference equals the required input. This computation suffices for the closed decision. The prior preference for direct evaluation matches the defining operation used by the theorem. The intermediate calculation reconstructs its mathematical content without asserting a historical discovery sequence.

Set B = 10 and x = 6174. The sorted digits are [7,6,4,1], so the fixed-point equation becomes 999(7 − 1) + 90(6 − 4) = 6174.

entry.4 · PalomarKaprekar.kaprekar · ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse

PalomarKaprekar.kaprekar · ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse

The literal starting equality and prior route A already specify direct evaluation and predict both operands. Frozen clause entry.4 matches the quoted definition and requires reversal of the same sorted list. The positive target rules out truncation to zero. The predicted operands satisfy the downstream equality, so no obstruction survives. The root uses decide and supplies no evidence of a particular discovery sequence or evaluation-sharing strategy.

## What must a fixed point reproduce?

For every x ∈ ℕ with x < 10000, let [a,b,c,d] be its four decimal digits sorted so that a ≥ b ≥ c ≥ d. Then kaprekar 10 x = x if and only if 999(a − d) + 90(b − c) = x.

Set B = 10 and x = 6174. The sorted digits are [7,6,4,1], so the fixed-point equation becomes 999(7 − 1) + 90(6 − 4) = 6174.

PalomarKaprekar.kaprekar_ten_6174 → PalomarKaprekar.kaprekar

- B and x are natural numbers, specialized to B = 10.　`PalomarKaprekar.kaprekar` · Solution.lean L54–55　`(B x : Nat)`

- For x < 10⁴ the four extracted positions contain the entire decimal expansion, allowing leading zeros.　`PalomarKaprekar.digits4` · Solution.lean L34–35　`[x / B / B / B % B, x / B / B % B, x / B % B, x % B]`

- Insertion puts a before b when b ≤ a, giving descending order.　`PalomarKaprekar.insertDesc` · Solution.lean L43–45　`if b ≤ a then a :: b :: l else b :: insertDesc a l`

- Subtract the value of the reverse of the same sorted list.　`PalomarKaprekar.kaprekar` · Solution.lean L54–55　`ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse`

Supported · The positive target motivates reversing the same sorted list, matching the frozen prediction and actual computation. The closed interval [686/121,686/111] contains only integer 6, forcing v = 2. Both redundant bounds are correct. The gap calculation is separately justified without claiming a historical discovery sequence.

Reader · ¶¶1–4 define K for x < 10000 and reduce a positive target to D = A + 6174. Using the gap identity proved in subtract ¶3, 0 ≤ v ≤ u ≤ 9 gives 686/121 ≤ u ≤ 686/111. The sole integer is u = 6, forcing v = 2.

Discovery review · Positive truncated subtraction requires D = A + 6174. The gap equation and 0 ≤ v ≤ u yield 686/121 ≤ u ≤ 686/111. Relaxing integrality simplifies the bounds but permits fractional gaps. Restoring integrality forces u = 6 and v = 2. Direct evaluation remains sufficient for the concrete claim.

Final reading · Paragraphs 1–4 motivate digit gaps through reversal of positional weights. The target equation and 0 ≤ v ≤ u ≤ 9 give 686/121 ≤ u ≤ 686/111. Only integer u = 6 qualifies, forcing v = 2. The predicted arrangement realizes both gaps. The positional identity is explicitly deferred and subsequently proved.

## Recover four positions by division and remainder

For every B,x ∈ ℕ with B ≥ 2 and x < B⁴, digits4 B x = [⌊x/B³⌋ mod B,⌊x/B²⌋ mod B,⌊x/B⌋ mod B,x mod B]. Each digit lies in [0,B − 1], including any leading zeros.

With B = 10 and x = 6174, the thousands, hundreds, tens and units digits give [6,1,7,4] as the input to sortDesc.

PalomarKaprekar.kaprekar_ten_6174 → PalomarKaprekar.kaprekar → PalomarKaprekar.digits4

- The base and input are natural numbers.　`PalomarKaprekar.digits4` · Solution.lean L34–35　`(B x : Nat)`

- For a positional base B ≥ 2, the four remainders give all positions when x < B⁴.　`PalomarKaprekar.digits4` · Solution.lean L34–35　`[x / B / B / B % B, x / B / B % B, x / B % B, x % B]`

Supported · Euclidean division proves qₖ = ⌊x/Bᵏ⌋ with the correct exponent increment and remainder bounds. For B ≥ 2 and x < B⁴, q₄ = 0 ensures complete recovery, including leading zeros. The decimal divisions yield [6,1,7,4].

Reader · ¶¶2–4 establish qₖ = ⌊x/Bᵏ⌋ by Euclidean division. For B ≥ 2 and x < B⁴, q₄ = 0 and each remainder lies in [0,B − 1]. With B = 10 and x = 6174, reversing the successive remainders 4,7,1,6 gives [6,1,7,4].

Discovery review · Repeated Euclidean division establishes qₖ = ⌊x/Bᵏ⌋ and isolates each digit by its remainder. Since x < B⁴, q₄ = 0, ensuring complete reconstruction with leading zeros preserved. For 6174, reversing the successive remainders 4, 7, 1, 6 gives [6,1,7,4].

Final reading · Paragraphs 1–4 use repeated Euclidean division to retain four positions. Induction establishes qₖ = ⌊x/Bᵏ⌋, and x < B⁴ ensures q₄ = 0. Expanding the division identities reconstructs x, including leading zeros. For 6174, reversing the successive remainders gives [6,1,7,4].

## Insert each digit into a descending tail

For every list ds of natural numbers, sortDesc ds is nonincreasing and contains every element with its original multiplicity. Recursively sort the tail and insert the head once.

Apply sortDesc to ds = digits4 10 6174 = [6,1,7,4]. Successive insertions of 4, 7, 1 and 6 give [7,6,4,1], whose reverse is [1,4,6,7].

PalomarKaprekar.kaprekar_ten_6174 → PalomarKaprekar.kaprekar → PalomarKaprekar.sortDesc

- The empty list remains empty.　`PalomarKaprekar.sortDesc` · Solution.lean L48–50　`| [] => []`

- For head a and tail l, insert a into the recursively sorted l.　`PalomarKaprekar.sortDesc` · Solution.lean L48–50　`| a :: l => insertDesc a (sortDesc l)`

- Insertion into an empty list adds exactly one copy of a.　`PalomarKaprekar.insertDesc` · Solution.lean L43–45　`| [] => [a]`

- Insert before b if b ≤ a. Otherwise retain b and continue into l.　`PalomarKaprekar.insertDesc` · Solution.lean L43–45　`if b ≤ a then a :: b :: l else b :: insertDesc a l`

Supported · The two inductions establish descending order and exact multiplicities. Insertion retains larger entries, inserts before equal entries and adds one copy on exhaustion. The four insertion stages give [7,6,4,1], whose reverse is [1,4,6,7].

Reader · ¶¶2–4 prove by induction that insertion preserves nonincreasing order and adds exactly one occurrence of the inserted digit. Sorting proceeds [] → [4] → [7,4] → [7,4,1] → [7,6,4,1]. Reversal gives [1,4,6,7], and the gaps are 6 and 2.

Discovery review · Insertion preserves descending order and adds exactly one occurrence, including when digits coincide. Induction extends this property to sorting. Inserting 4, 7, 1, then 6 gives [7,6,4,1]. Reversal gives [1,4,6,7], and the gaps are 6 and 2.

Final reading · Paragraphs 1–4 establish by induction that insertion preserves nonincreasing order and adds exactly one occurrence, including ties. A second induction establishes sorting with unchanged multiplicities. The displayed insertion stages yield [7,6,4,1], whose reverse is [1,4,6,7]. The resulting gaps are 6 and 2.

## Build both numbers one position at a time

For all B,a,b,c,d ∈ ℕ, ofDigits B [a,b,c,d] = aB³ + bB² + cB + d and ofDigits B [d,c,b,a] = dB³ + cB² + bB + a. Both evaluations start at zero and proceed left to right.

Set B = 10. With ds = [7,6,4,1], the accumulators are 0,7,76,764,7641. With ds = [1,4,6,7], they are 0,1,14,146,1467.

PalomarKaprekar.kaprekar_ten_6174 → PalomarKaprekar.kaprekar → PalomarKaprekar.ofDigits

- The base is natural and the input is a list of natural numbers.　`PalomarKaprekar.ofDigits` · Solution.lean L39–40　`(B : Nat) (ds : List Nat)`

- Each step multiplies the accumulator by B and adds the next digit, starting at zero.　`PalomarKaprekar.ofDigits` · Solution.lean L39–40　`ds.foldl (fun acc d => acc * B + d) 0`

- Both evaluations use the same base and mutually reversed lists.　`PalomarKaprekar.kaprekar` · Solution.lean L54–55　`ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse`

Supported · Both zero-initialized left folds use acc × B + e. The expansions correctly assign powers 3,2,1,0 to each list in its reading order for arbitrary natural bases and entries. The decimal accumulator sequences yield 7641 and 1467.

Reader · ¶¶2–4 expand four accumulator updates into aB³ + bB² + cB + d. The verified decimal digits permit positional interpretation. With B = 10, the descending list gives 0 → 7 → 76 → 764 → 7641, and its reverse gives 0 → 1 → 14 → 146 → 1467.

Discovery review · Each update multiplies the prefix by B and adds the next digit. Four updates expand to aB³ + bB² + cB + d. Applying the same rule to both decimal arrangements gives 7641 and 1467.

Final reading · Paragraphs 1–4 motivate multiplication by B as a positional shift. Four accumulator updates expand to aB³ + bB² + cB + d. Reversal exchanges the corresponding coefficients. The polynomial identities hold for arbitrary natural entries, while decimal digit bounds justify their positional interpretation. The evaluations give 7641 and 1467.

## Pair opposite positions and justify subtraction

For all a,b,c,d ∈ ℕ with 9 ≥ a ≥ b ≥ c ≥ d, let D = 1000a + 100b + 10c + d and A = 1000d + 100c + 10b + a. Then D ≥ A and D − A = 999(a − d) + 90(b − c), since both terms are nonnegative.

For B = 10 and x = 6174, take (a,b,c,d) = (7,6,4,1). Then 7641 ≥ 1467, so natural subtraction gives 7641 − 1467 = 5994 + 180 = 6174.

PalomarKaprekar.kaprekar_ten_6174 → PalomarKaprekar.kaprekar

- At B = 10, each extracted remainder is between 0 and 9.　`PalomarKaprekar.digits4` · Solution.lean L34–35　`[x / B / B / B % B, x / B / B % B, x / B % B, x % B]`

- Descending order ensures a ≥ d and b ≥ c.　`PalomarKaprekar.insertDesc` · Solution.lean L43–45　`if b ≤ a then a :: b :: l else b :: insertDesc a l`

- The positional coefficients follow from repeated multiplication by B.　`PalomarKaprekar.ofDigits` · Solution.lean L39–40　`acc * B + d`

- The descending value is the minuend and its reversed value is the subtrahend.　`PalomarKaprekar.kaprekar` · Solution.lean L54–55　`ofDigits B (sortDesc (digits4 B x)) - ofDigits B (sortDesc (digits4 B x)).reverse`

Supported · The established decimal bounds and ordering justify both gap substitutions. Expanding gives D = A + 999u + 90v, hence D ≥ A even when both gaps vanish. Natural subtraction therefore preserves the proposed simplification. The concrete contributions are 5994 and 180.

Reader · ¶¶2–4 use a ≥ d and b ≥ c to substitute a = d + u and b = c + v. The expansions give D = A + 999u + 90v, ensuring D ≥ A and permitting natural subtraction. For the verified gaps, 999 × 6 + 90 × 2 = 6174.

Discovery review · Substituting a = d + u and b = c + v gives D = A + 999u + 90v. Nonnegative gaps establish D ≥ A before cancellation, avoiding truncation. The verified gaps yield 999 × 6 + 90 × 2 = 5994 + 180 = 6174.

Final reading · Paragraphs 1–4 address truncated subtraction by substituting a = d + u and b = c + v into both expansions. Collecting terms gives D = A + 999u + 90v, establishing D ≥ A and permitting natural cancellation. The resulting fixed-point criterion applies throughout the stated domain and yields 5994 + 180 = 6174.

## Verify that one decimal step returns 6174

kaprekar 10 6174 = 6174.

This is the final fixed-point claim. With B = 10 and x = 6174, sorting [6,1,7,4] gives [7,6,4,1], and reversing gives [1,4,6,7]. Their values satisfy 7641 − 1467 = 6174.

PalomarKaprekar.kaprekar_ten_6174

- One base-10 step returns the original input 6174.　`PalomarKaprekar.kaprekar_ten_6174` · Solution.lean L58–58　`kaprekar 10 6174 = 6174`

Supported · The prescribed base-10 computation gives 7641 − 1467 = 6174, matching the closed theorem. The abstract and overview accurately summarize the computation and explanatory gap criterion. Neither uniqueness nor convergence is claimed. No experimental trials are needed or reported.

Reader · ¶¶1–4 apply the defined step to the verified arrangements of 6174. Since 1467 + 6174 = 7641, natural subtraction gives K(6174) = 7641 − 1467 = 6174. This establishes the stated fixed point without implying uniqueness or convergence.

Discovery review · The verified arrangements give K(6174) = 7641 − 1467 = 6174, confirmed by 1467 + 6174 = 7641. This directly establishes the fixed point without requiring the general gap criterion, uniqueness or convergence.

Final reading · Paragraphs 1–4 combine the verified extraction, sorting, reversal and evaluation in the definition of K. Since 1467 + 6174 = 7641, natural subtraction gives K(6174) = 6174. The gap identity confirms this calculation. The conclusion concerns one fixed point without asserting uniqueness or convergence.

## Declarations and uses

- `PalomarKaprekar.kaprekar`　Solution.lean L54–55 → entry, subtract, fixed

- `PalomarKaprekar.kaprekar_ten_6174`　Solution.lean L58–58 → fixed

- `PalomarKaprekar.ofDigits`　Solution.lean L39–40 → entry, digits, sort, values, subtract, fixed

- `PalomarKaprekar.sortDesc`　Solution.lean L48–50 → entry, digits, sort, values, subtract, fixed

- `PalomarKaprekar.digits4`　Solution.lean L34–35 → entry, digits, sort, values, subtract, fixed

- `PalomarKaprekar.insertDesc`　Solution.lean L43–45 → entry, sort, values, subtract

## Open review items

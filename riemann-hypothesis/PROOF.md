# riemannHypothesis

Checked references in imported compilation records. No independent kernel replay or formal verification of prose.

## Find a residue class satisfying both divisibility tests

For every positive integer q, set M = 18480q and a = 9240q − 1 modulo M. Then a is a unit, and every prime d ≡ a mod M satisfies d ≡ 7 mod 8, gcd(M,d) = 1, M ∣ 2(d + 1) and M ∤ d + 1.

Since a² ≡ 1 and d + 1 ≡ M/2 mod M, the same class supplies the criterion with M and a and constructs Parameters with N₀ = M and prime d.

riemannHypothesis → New.grh

- q is a positive modulus.　`DirichletLNonvanishingRightOfHalf` · Statements.lean L6–8　`∀ (N : ℕ) [NeZero N]`

- The chosen class is its own inverse modulo 18480q.　`New.grh` · New/Main.lean L174–190　`.of_mul_eq_one (9240 * q - 1) (by grind [natCast_self (18480 * q)])`

- The same prime d supplies both divisibility conditions.　`Parameters` · New/Data/Different.lean L23–28　`N₀ ∣ 2 * (d + 1) ∧ ¬N₀ ∣ d + 1`

- For these parameters d is seven modulo eight and coprime to N₀.　`New.grh` · New/Main.lean L174–190　`P.instHeegD.2, (P.coprime_N₁_d 0).coprime_mul_right`

Supported · For q > 0, the two divisibility tests force h = M/2. Since 16 divides M, a = h − 1 is 7 modulo 8 and a² ≡ 1 modulo M. Every class prime supplies both tests and coprimality. The finite residue trials agree.

Reader · ¶¶5–6. The divisibility tests require 0 < h < M and M ∣ 2h, forcing h = M/2. Since 16 ∣ M, a = h − 1 is 7 modulo 8 and a² ≡ 1 modulo M. Every class prime therefore satisfies both tests and is coprime to M.

Discovery review · The class −1 supplies coprimality and the desired congruence but gives excessive divisibility. The quarter shift loses the doubled divisibility. Solving 2h ≡ 0 with h ≠ 0 forces the half shift. The modulus accommodates its congruence and inverse requirements.

Final reading · ¶¶1–6, 8–9. Writing d + 1 ≡ h modulo M converts the divisibility tests into 2h ≡ 0 and h ≠ 0. Thus h = M/2. Since 16 ∣ M, a = M/2 − 1 is 7 modulo 8 and a² ≡ 1 modulo M. This single unit class supplies both arithmetic and analytic conditions.

## Turn a one-sided prime estimate into a zero exclusion

Let M > 0, β > 1/2 and a be a unit modulo M. Suppose every prime d ≡ a mod M satisfies d ≡ 7 mod 8, gcd(M,d) = 1 and, for all sufficiently large real x depending on d, primeError(d,M,x) ≤ x^(β − 1). Then for every complex ρ with Re(ρ) > β and every character χ modulo M, entireL(χ,ρ) ≠ 0.

Select d with y = |Im(ρ)|. Apply Landau with E(v) = primeError(d,M,exp(v)), the polar residue r and the same β,ρ. Twisted orders vanish, giving nonnegative real residues above β up to 1 and zero beyond. For Re(ρ) < 1, r(ρ) = 0 forces every untwisted order to vanish. Re(ρ) ≥ 1 is already zero-free. New.grh uses M = 18480q and β = 1/2 + 8ε.

riemannHypothesis → New.grh → entireL_ne_zero_of_primeError_le

- M is nonzero, β > 1/2 and a is a unit.　`entireL_ne_zero_of_primeError_le` · New/Endgame/OneSidedCriterion.lean L28–36　`{M} [NeZero M] {a : ZMod M} {β} (hβ : 1 / 2 < β) (ha : IsUnit a)`

- Each prime in the class has the arithmetic properties and its own eventual upper bound.　`entireL_ne_zero_of_primeError_le` · New/Endgame/OneSidedCriterion.lean L28–36　`∀ d : Primes, d = a → (d.1 % 8 = 7 ∧ M.Coprime d) ∧ ∀ᶠ x in atTop, primeError d M x ≤ x ^ (β - 1)`

- The selected prime covers the required imaginary height.　`entireL_ne_zero_of_primeError_le` · New/Endgame/OneSidedCriterion.lean L28–36　`exists_entireL_quadTwist_ne_zero |ρ.im| hβ ha`

- Landau requires nonnegative real residues and the exponential upper bound.　`IsPolar.landau` · Lib/Analytic/Landau/PolarLandau.lean L88–136　`(hr : ∀ x, β < x → 0 ≤ (r x).re) (hw : ∀ᶠ v in atTop, E v ≤ ((β - 1) * v).exp)`

- The conclusion requires the strict real-part inequality.　`entireL_ne_zero_of_primeError_le` · New/Endgame/OneSidedCriterion.lean L28–36　`(hρ : β < ρ.re) (χ : DirichletCharacter ℂ M) : entireL χ ρ ≠ 0`

Supported · The weighted transform and residue signs agree with the declarations. After fixing ρ, one prime clears the required height. Its individual eventual bound becomes Landau’s exponential bound. Vanishing residues force zero untwisted orders below 1, while existing nonvanishing covers Re(ρ) ≥ 1.

Reader · ¶¶6–9. Integrating the cutoff gives denominator s(s − 1). Subtracting the logarithmic and constant terms yields the stated polar transform. A common zero-free twist makes real residues nonnegative above β. Landau’s implication annihilates the residue at ρ, forcing every untwisted order there to vanish when β < Re(ρ) < 1. Initial nonvanishing covers Re(ρ) ≥ 1.

Discovery review · An upper bound controls only the positive part of the transform. Character orthogonality supplies the order difference, endpoint subtraction supplies the transform denominators, and regularization removes the poles at 1. Landau positivity then requires real residue signs and a common twist.

Final reading · ¶¶2–6, 8–9. Orthogonality and the endpoint subtraction give the transform denominator s(s − 1). Removing the logarithmic and constant terms leaves residues proportional to untwisted minus twisted zero orders. A common zero-free twist makes real residues nonnegative. Landau’s implication annihilates residues above β, forcing all untwisted orders there to vanish.

## Clear every twisted order with one prime

For every positive modulus N, real β > 1/2, real y and unit a modulo N such that every prime d ≡ a mod N satisfies d ≡ 7 mod 8 and gcd(N,d) = 1, there exists one prime d ≡ a mod N such that for every character ξ modulo N and every complex s with Re(s) ≥ β and |Im(s)| ≤ y, entireL(quadTwist(ξ,d),s) ≠ 0.

Take N = M, y = |Im(ρ)| and the criterion’s β and a. The selected d excludes twisted zeros at ρ and at every real point above β for all ξ simultaneously.

riemannHypothesis → New.grh → entireL_ne_zero_of_primeError_le → exists_entireL_quadTwist_ne_zero

- N is positive.　`exists_entireL_quadTwist_ne_zero` · Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L16–16　`variable {N : ℕ} [NeZero N]`

- β > 1/2 and a is a unit.　`exists_entireL_quadTwist_ne_zero` · Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L193–206　`(hβ : 1 / 2 < β) (ha : IsUnit a)`

- Every prime in the class meets both arithmetic conditions.　`exists_entireL_quadTwist_ne_zero` · Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L193–206　`∀ d : Primes, d = a → d.1 % 8 = 7 ∧ N.Coprime d`

- One d works throughout the closed region for every character.　`exists_entireL_quadTwist_ne_zero` · Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L193–206　`∃ d : Primes, d = a ∧ ∀ ξ s, β ≤ re s → |im s| ≤ y`

Supported · The choice 0 < 9η < min(1, β − 1/2) gives region containment and the correct density exponent. The finite union precedes prime selection. Absolute convergence at 1 − η/4 permits logarithmic weighting at 1, contradicting progression divergence. One prime covers every character and both closed boundaries.

Reader · ¶¶5–9. Choose 0 < 9η < min(1,β − 1/2). The density region contains the required region, and the finite union of exceptional sets remains O(x^(1−η/2)). Covering every class prime would imply absolute convergence at 1 − η/4 and convergence of Σ log(p)/p at 1, contradicting progression divergence. One prime therefore clears all characters at the fixed height.

Discovery review · Separate good primes leave other twisted orders capable of cancellation. Summing the individual exceptional counts preserves a sublinear exponent. Choosing 0 < 9η < min(1,β − 1/2) ensures containment and convergence slack. The resulting prime depends on the fixed height.

Final reading · ¶¶2–9. Separate twists permit cancellation by other characters. Choose 0 < 9η < min(1,β − 1/2). The density theorem bounds the finite union of exceptional sets by O(x^(1−η/2)). Covering the entire progression would imply convergence of Σ log(p)/p there, contradicting progression divergence. One prime therefore clears every character at the required finite height.

## Isolate the desired error by canceling the main contribution

For every P and D : Data P, put T = #D.thick, A = #D.tops = towerDeg(D.s) and E_M(z) = primeError(P.d,M,z). Then D.remainder = D.a[T(E_N₀(D.x) − E_N₀(D.x₁)) + A E₁(D.x₁)], where N₀ = P.N₀.

The weighted prime sum and A times mainAsk contain the same term D.a[T(log D.x − log D.x₁)/φ(N₀) + A(log D.x₁ − 1 − chowlaSelbergConst(P.d))]. Subtraction cancels it. For modified D′, divide by D′.a T to recover E_N₀(x) with auxiliary terms +E_N₀(exp(u)) − (A/T)E₁(exp(u)).

riemannHypothesis → New.grh → eventually_primeError_le_rpow → Data.remainder_eq

- The remainder subtracts mainAsk once per top.　`Data.remainder` · New/Endgame/ShortAndEnough.lean L42–42　`∑ τ ∈ D.tops, (D.primeSum D.a τ - D.mainAsk)`

- The thick-place count weights the modulus N₀ contribution.　`Data.remainder_eq` · New/Endgame/ShortAndEnough.lean L86–112　`#D.thick * (lambdaClass P.d P.N₀ ν * b)`

- The top-place count is the tower degree.　`Parameters.card_placeClass_eq` · New/Data/Different.lean L174–176　`#{v | @placeClass P s P.N₀ d v = 1} = towerDeg s`

- The identical logarithmic and constant contribution is removed.　`Data.remainder_eq` · New/Endgame/ShortAndEnough.lean L86–112　`#D.tops * D.mainAsk = D.a * (#D.thick * ((D.logX - D.logX₁) / P.N₀.totient) + #D.tops * (D.logX₁ - 1 - chowlaSelbergConst P.d))`

- The auxiliary modulus N₀ error is subtracted and the modulus 1 error added.　`Data.remainder_eq` · New/Endgame/ShortAndEnough.lean L86–112　`primeError P.d P.N₀ D.x - primeError P.d P.N₀ D.x₁) + #D.tops * primeError P.d 1 D.x₁`

Supported · Translation gives tνλ₁(ν) = Tλ_N₀(ν), including nonunits. The positive-part cutoff vanishes at equality. With A = towerDeg and f = Aφ(N₀), subtracting Q once per top cancels the logarithmic and constant terms, leaving the stated difference and positive modulus-one contribution.

Reader · ¶¶1,5–6,9. Translating the tops gives exactly T thick intersections when ν ≡ 1 modulo N₀ and zero otherwise. Nonunits introduce no exception because N₁ adds no prime divisors. Expanding the cutoff sums and using κ₁ = −1 − c_d and f = Aφ(N₀) cancels AQ, leaving R = C[T(e_N₀(x) − e_N₀(x₁)) + A e₁(x₁)].

Discovery review · The common cutoff reproduces the desired weight but misses the residue class. Translating the thick subset by −ν selects precisely the required congruence while preserving the common baseline. Cancellation produces the target error at the price of two auxiliary errors sharing one endpoint and multiplier A/T.

Final reading · ¶¶2–6, 9. Translating the tops selects exactly T thick places when ν ≡ 1 modulo N₀ and none otherwise. The two cutoffs therefore produce the modulus-N₀ difference and the level-one baseline. Using κ₁ = −1 − c_d and f = Aφ(N₀), the logarithmic terms cancel against AQ, giving R = C[T(e_N₀(x) − e_N₀(x₁)) + Ae₁(x₁)].

## Control the weighted correction at a common point

For all real-valued E,E′ on ℝ and complex-valued r,r′ on ℂ with IsPolar(E,r) and IsPolar(E′,r′), there exists a threshold t₀ such that for every real t ≥ t₀ and every real X with 0 ≤ X ≤ exp(t), there exists u ∈ [t,t²] satisfying E(u) − X E′(u) ≤ exp(−t).

Set E(v) = primeError(P.d,P.N₀,exp(v)), E′(v) = primeError(P.d,1,exp(v)), t = 10⁶ log x and X = towerDeg(D.s)/#D.thick. Use the resulting u for both errors and for D′.logX₁.

riemannHypothesis → New.grh → eventually_primeError_le_rpow → IsPolar.exists_window_sub_mul_le

- Both functions satisfy their respective polar hypotheses.　`IsPolar.exists_window_sub_mul_le` · New/Endgame/OneSidedCriterion.lean L73–99　`(h : IsPolar E r) (h' : IsPolar E' r')`

- The threshold precedes the choice of X.　`IsPolar.exists_window_sub_mul_le` · New/Endgame/OneSidedCriterion.lean L73–99　`∀ᶠ t in atTop, ∀ X ∈ Icc 0 t.exp`

- One u depending on t and X controls both terms.　`IsPolar.exists_window_sub_mul_le` · New/Endgame/OneSidedCriterion.lean L73–99　`∃ u ∈ Icc t (t ^ 2), E u - X * E' u ≤ (-t).exp`

Supported · Both polar hypotheses yield a common radius above 3 and a threshold independent of X. The three normalized bounds decay uniformly for X ≤ exp(t), giving one shared u. The two-point arithmetic matches the trial, whose assumed good second point is explicitly distinguished from analytic existence.

Reader · ¶¶5–9. Removability at 1 and compactness give a common Taylor radius 3 < R₀ < 4 and uniform moment bounds. With k = ⌈t²/9⌉, failure throughout [t,t²] forces three normalized error terms whose sum is at least 1. All tend uniformly to zero for X ≤ exp(t), since log(R₀/3) > 0 and log(3)/9 < 1.

Discovery review · The two-point example isolates dependence on X without claiming existence. A positive moment tests both errors together. Analytic continuation gives R₀ > 3, beating the growth estimate. Choosing k near ct² with 0 < c < min(3,1/log 3) balances concentration and tail losses uniformly for X ≤ exp(t).

Final reading · ¶¶3–9. Analyticity beyond the radius-three disk gives a common R₀ > 3 and factorial moment bounds. Testing E − XE′ with vᵏ exp(−3v), k = ⌈t²/9⌉, controls both exterior tails. Assuming the correction exceeds exp(−t) throughout the window yields three normalized bounds tending uniformly to zero for X ≤ exp(t), contradicting the required mass.

## Build data with room for the entire auxiliary window

For every fixed Parameters P and real ε with 0 < ε/6 and ε < 1/100, every sufficiently large real x admits D : Data P with D.x = x, log D.x₁ = x^(ε/6) ≥ (10⁶ log x)², log(log D.b) = ε log x and #D.thick ≥ towerDeg(D.s)/log D.b. Writing L = log x, B = log D.b and U = log D.x₁, the same D satisfies 10¹²P.c ≤ log B, 100 log B ≤ L, 10⁶L ≤ U, 10⁶U ≤ B and 6 log U ≤ log B.

Apply exists_data with P and ε at each sufficiently large x. The initial U covers the whole window [10⁶L,(10⁶L)²], so U can be replaced by the chosen u while preserving the scale and thickness.

riemannHypothesis → New.grh → eventually_primeError_le_rpow → exists_data

- P is fixed and ε lies in the required range.　`exists_data` · New/Data/DataExist.lean L49–108　`P {ε : ℝ} (e0 : 0 < ε / 6) (e1 : ε < 1 / 100)`

- Every sufficiently large x has a single witness with the specified scales.　`exists_data` · New/Data/DataExist.lean L49–108　`∀ᶠ x in atTop, ∃ D : Data P, D.x = x ∧ log D.x₁ = x ^ (ε / 6) ∧ (1e6 * log x) ^ 2 ≤ log D.x₁`

- The same witness meets the logarithmic equality and thickness bound.　`exists_data` · New/Data/DataExist.lean L49–108　`log (log D.b) = ε * log x ∧ towerDeg D.s / log D.b ≤ #D.thick`

- All five scale inequalities hold together.　`Data` · New/Data/AdmissibleData.lean L22–45　`1e12 * P.c ≤ log logB ∧ 100 * log logB ≤ logX ∧ 1e6 * logX ≤ logX₁ ∧ 1e6 * logX₁ ≤ logB ∧ 6 * log logX₁ ≤ log logB`

Supported · One datum realizes W = x^(ε/6), B = W⁶, squared-window coverage and T ≥ A/B. The sphere count, order test, prime windows and generator construction agree with the supplied existence argument. Decreasing U within the stated interval preserves all five inequalities and the independent arithmetic fields.

Reader · ¶¶1,5–6,9. For 0 < ε < 1/100, W = x^(ε/6) covers (10⁶L)² eventually and B = W⁶ meets the scale constraints. The sphere count gives T > 2ˢ/(2ⁿnW³) ≥ A/B eventually. The stated prime-window theorem and ideal-class argument supply the auxiliary primes and generator. Decreasing U within [10⁶L,W] preserves admissibility.

Discovery review · The endpoint range, thickness budget, sphere losses and prime windows are motivated quantitatively. The tower exponent has a plausible size comparison. The stronger congruence and weighted configuration exclusion enter as additional arithmetic requirements, with the origin of the cutoff 324s expressly unresolved.

Final reading · ¶¶1, 4–9. Taking B = x^ε and W = B^(1/6) covers the squared logarithmic window. The chosen powers give m ≥ √x and 2ˢ = m²². The sphere construction absorbs polynomial logarithmic losses into W, yielding T ≥ A/B. Congruence-prime windows and ideal-class repetition supply the auxiliary primes and generator. Decreasing U within the specified interval preserves admissibility.

## Determine the lower volume estimate the family must meet

For every P, D : Data P, n ∈ ℕ, y : Fin n → D.rows and real δ,V, suppose y is ℂ-linearly independent, n ≥ (1 − 4/D.b²)D.rowDim, D.IndexLe y δ and every σ satisfies covolumeSq(D.Θ 1 ∘ y,σ) ≤ exp(V). Then D.rowDim(D.mainHeight − 3 D.logB D.budget) ≤ V + 2δ.

In star_inequality instantiate i = i, hn = big, I = I and hV = short from the selected family, with V = n(D.mainHeight − D.m D.remainder + D.logB D.budget). The squared volume comparison contributes 2δ.

riemannHypothesis → New.grh → eventually_primeError_le_rpow → star_inequality → Data.integral_forms_long

- The family is independent and nearly full rank.　`Data.integral_forms_long` · New/Endgame/LongForms.lean L13–14　`(i : LinearIndependent ℂ y) (hn : (1 - 4 / D.b ^ 2) * D.rowDim ≤ n)`

- The index and all squared covolume bounds concern that same y.　`Data.integral_forms_long` · New/Endgame/LongForms.lean L13–14　`(I : D.IndexLe y δ) (hV : ∀ σ, covolumeSq (D.Θ 1 ∘ y) σ ≤ exp V)`

- All four hypotheses are included and the index loss is doubled.　`Data.integral_forms_long` · New/Endgame/LongForms.lean L63–71　`V + 2 * δ`

Supported · The same independent row family supplies the rank, local index and squared-covolume hypotheses. A common fit family allows the squared row ratio to cancel the inverse squared ratio. Product-formula nonnegativity and b ≤ L₀ give D₀(H − 3L₀) ≤ V + 2δ.

Reader · ¶¶5–9. For the same fit family, square the row ratio and multiply by its inverse squared ratio from lift factorization. Nonvanishing permits cancellation. The product formula gives 0 ≤ 2(V + 2δ + D₀b) + 2D₀(2L₀ − H). Using b ≤ L₀ yields D₀(H − 3L₀) ≤ V + 2δ under the four stated row hypotheses.

Discovery review · The row estimate captures denominator costs but lacks −H and an identity for the product formula. The inverse lift comparison supplies both after matching twists and squaring the first ratio. The constant factor and doubled index charge explain the resulting allowances 3L₀ and 2δ.

Final reading · ¶¶1, 4–9. The row comparison charges V + 2δ + D₀b. Lift factorization bounds the inverse squared ratio by 2D₀(2L₀ − H). Using the same fit family makes the squared row ratio cancel exactly. Product-formula nonnegativity and b ≤ L₀ then yield D₀(H − 3L₀) ≤ V + 2δ.

## Select independent rows without losing the local index bound

For every P and D : Data P, write d = D.rowDim, b = D.b and B = D.budget. There exist n ∈ ℕ, y : Fin n → D.rows and real δ such that y is ℂ-linearly independent, n ≥ (1 − 4/b²)d, δ ≤ 5d log(1 + b²)B, D.IndexLe y δ holds and for every σ, covolumeSq(D.Θ 1 ∘ y,σ) ≤ exp(n(D.mainHeight − D.m D.remainder + D.logB B)).

Choose a basis from the short translated generators spanning the range supplied by enough_forms. In star_inequality pass this same n,y,δ to integral_forms_long with V = n(D.mainHeight − D.m D.remainder + D.logB B).

riemannHypothesis → New.grh → eventually_primeError_le_rpow → star_inequality → Data.exists_family_covolumeSq_le

- One independent family has the required rank.　`Data.exists_family_covolumeSq_le` · New/Endgame/LongForms.lean L78–92　`∃ n, ∃ y : Fin n → _, LinearIndependent ℂ y ∧ (1 - 4 / D.b ^ 2) * D.rowDim ≤ n`

- The same family has a bounded index witness.　`Data.exists_family_covolumeSq_le` · New/Endgame/LongForms.lean L78–92　`∃ δ ≤ 5 * D.rowDim * log (1 + D.b ^ 2) * D.budget, D.IndexLe y δ`

- Its squared covolumes have one common ceiling.　`Data.exists_family_covolumeSq_le` · New/Endgame/LongForms.lean L78–92　`∀ σ, covolumeSq (D.Θ 1 ∘ y) σ ≤ exp (n * (D.mainHeight - D.m * D.remainder + D.logB * D.budget))`

Supported · The projected maps have domain V_ram, while the translation charge uses the full column dimension. Nonzero rational scaling preserves their ranges. A basis selected from the controlled generators simultaneously inherits the rank, index allowance and all local norm bounds. Hadamard gives exp(nh) for every squared covolume.

Reader · ¶¶5–9. Since S spans V_ram and q₀ ≠ 0, the scaled generators span the translated ranges. Extracting a basis from those generators preserves the required rank, integrality and norm bounds simultaneously. The translation count gives δ ≤ 5D₀ log(1 + b²)J. Hadamard gives V = nh, so the lower comparison applies to this same family.

Discovery review · An arbitrary basis preserves rank but can destroy norm and integrality control. Extracting a basis from the translated generators retains both estimates under the common rational scaling. The range theorem controls translation cost, and Hadamard gives the desired ceiling at the price of a rank deficit.

Final reading · ¶¶1, 4–9. Nonzero rational scaling preserves each translated range, and the integral short generators span the ramifying domain. Extracting a basis directly from their translated images preserves the rank, index and norm guarantees simultaneously. Hadamard’s inequality gives squared covolume ≤ exp(nh), so the lower comparison applies with V = nh and δ ≤ 5D₀ log(1 + b²)J.

## Pay explicitly for the missing rows

For every P and D : Data P, D.m D.remainder ≤ D.logB² D.budget.

Put d = D.rowDim, L = D.logB D.budget and h = D.mainHeight − D.m D.remainder + L. For the same family, nh = dh + (d − n)(−h). Since 0 ≤ d − n ≤ 4d/D.b² and −h ≤ D.b² D.x⁹⁹, the rank loss is at most 4d D.x⁹⁹. Divide by d > 0 and absorb 4L + 4D.x⁹⁹ + 10 log(1 + D.b²)D.budget into D.logB² D.budget. Apply this to D′ in the prime-error estimate.

riemannHypothesis → New.grh → eventually_primeError_le_rpow → star_inequality

- The lower estimate uses exactly the selected family and its witnesses.　`star_inequality` · New/Main.lean L121–145　`integral_forms_long i big I short`

- The row dimension is positive.　`star_inequality` · New/Main.lean L121–145　`have d0 : (0 : ℝ) < D.rowDim`

- Independence gives n ≤ d.　`star_inequality` · New/Main.lean L121–145　`i.fintype_card_le_finrank`

- The rank deficit has the required upper bound.　`star_inequality` · New/Main.lean L121–145　`d - n ≤ 4 / D.b ^ 2 * d`

- The signed height loss has a crude upper bound.　`star_inequality` · New/Main.lean L121–145　`-h ≤ D.b ^ 2 * D.x ^ 99`

- The doubled index and rank costs fit the logarithmic budget.　`star_inequality` · New/Main.lean L121–145　`4 * L + 4 * D.x ^ 99 + 10 * log (1 + D.b ^ 2) * D.budget`

Supported · The selected witnesses give the required comparison. Independence and the rank threshold bound the nonnegative deficit. Multiplication by the crude bound for −h costs at most 4D₀x⁹⁹. The doubled index contributes 10 log(1 + b²)J per row. The scale inequalities absorb the total into B²J, consistent with the rank trials.

Reader · ¶¶5–9. Independence and the rank threshold give 0 ≤ D₀ − n ≤ 4D₀/b². The crude height estimate bounds −h by b²x⁹⁹, so the deficit costs at most 4D₀x⁹⁹. Substitution cancels H. Using L₀ = BJ, x⁹⁹ ≤ J and log(1 + b²) ≤ 3B gives mR ≤ (34B + 4)J ≤ B²J for large B.

Discovery review · Replacing n by D₀ works only for nonnegative h. The exact deficit correction isolates the dangerous sign. The crude bound b²x⁹⁹ makes a deficit fraction 4/b² sufficient, costing 4x⁹⁹ per full row. The scale inequalities absorb this and the logarithmic index charge.

Final reading · ¶¶1, 4–9. Since h may be negative, retain nh = D₀h + (D₀ − n)(−h). The rank deficit and crude height bound limit the correction to 4D₀x⁹⁹. Canceling H gives mR ≤ 4L₀ + 4x⁹⁹ + 10 log(1 + b²)J. Using L₀ = BJ, x⁹⁹ ≤ J and logarithmic absorption gives mR ≤ B²J.

## Combine the common endpoint with the geometric estimate

For every fixed Parameters P and real ε with 0 < ε/6 and ε < 1/100, for every sufficiently large real x, primeError(P.d,P.N₀,x) ≤ x^(8ε + 1/2 − 1).

At each large x take D from exists_data(P,ε). Put T = #D.thick, A = towerDeg(D.s), B = D.logB = x^ε and t = 10⁶ log x. Then 0 ≤ A/T ≤ B ≤ exp(t). Take the window witness u and replace only D.logX₁ by u. Since t ≤ u ≤ t² ≤ D.logX₁, the scale and thickness persist. The remainder identity and star_inequality give an upper bound B² D′.budget/(D′.m D′.a T) + exp(−t). Using budget = f a B³, m ≥ √x and the logarithmic bounds gives ≤ x^(8ε − 1/2). New.grh uses this for every prime in its class with β = 1/2 + 8ε.

riemannHypothesis → New.grh → eventually_primeError_le_rpow

- The estimate holds eventually over all real x for the fixed P and admissible ε.　`eventually_primeError_le_rpow` · New/Main.lean L149–167　`(P : Parameters) {ε : ℝ} (h : 0 < ε / 6 ∧ ε < 1 / 100) : ∀ᶠ x in atTop`

- The polar hypotheses use d = P.d with M = P.N₀ and M = 1 respectively.　`eventually_primeError_le_rpow` · New/Main.lean L149–167　`(P.coprime_N₁_d 0).coprime_mul_right).exists_window_sub_mul_le (isPolar_primeError PrimeSevenModEight.mod_eight P.d.coprime_one_left)`

- Thickness gives a positive denominator and controls the coefficient.　`exists_data` · New/Data/DataExist.lean L49–108　`towerDeg D.s / log D.b ≤ #D.thick`

- The window is applied to X = A/T within its permitted range.　`eventually_primeError_le_rpow` · New/Main.lean L149–167　`W (towerDeg D.s / #D.thick) ⟨by bound, D.le_of_hasLogBound⟩`

- The original auxiliary scale covers the whole window.　`exists_data` · New/Data/DataExist.lean L49–108　`(1e6 * log x) ^ 2 ≤ log D.x₁`

- Changing logX₁ preserves the scale and the thickness lower bound.　`eventually_primeError_le_rpow` · New/Main.lean L149–167　`let D' := {D with logX₁ := u, scale := by grw [b, l] <;> grind} have := D'.hasLogLower_of_le H'`

- The budget cancels the factor a and contributes three powers of logB.　`Data.budget` · New/Data/AdmissibleData.lean L143–143　`D.f * D.a * D.logB ^ 3`

- The final comparison bounds the remainder contribution together with the window error.　`eventually_primeError_le_rpow` · New/Main.lean L149–167　`D'.logB ^ 2 * D'.budget / D'.m / D'.a / #D.thick + exp (-(1e6 * D.logX))`

Supported · The updated datum preserves thickness and admissibility. Canceling C gives fB⁵/(mT). The declared logarithmic bounds yield −1/2 + 32ε/5. Both residual exponents and endpoint fractions are transcribed correctly. Their sum of ratios tends to zero for fixed admissible ε. The alternative f/T ≤ φ(N₀)B also suffices.

Reader · ¶¶1,5–9. Construct D before choosing X = A/T ≤ B ≤ exp(t), with t = 10⁶L. The common witness u ≤ t² ≤ U preserves admissibility. Applying both estimates to D′ gives e_N₀(x) ≤ fB⁵/(mT) + x^(−1000000). Since f/T ≤ φ(N₀)B and m ≥ √x, both terms together are eventually ≤ x^(8ε−1/2) for fixed positive ε < 1/100.

Discovery review · Absolute growth at the initial endpoint overwhelms the desired decay. Constructing the datum first fixes X, and uniformity then permits a compatible witness. The scale floor determines c = 10⁶. Reapplying the arithmetic estimate after modification leaves exponent −1/2 + 32ε/5, with explicit slack below the target.

Final reading · ¶¶1, 4–9. Construct D before choosing X = A/T ≤ B. The common window supplies u compatible with the modified datum. Applying the remainder identity and arithmetic bound there gives e_N₀(x) ≤ fB⁵/(mT) + x^(−1000000). Directly, f/T ≤ φ(N₀)B and m ≥ √x yield an exponent 6ε − 1/2, leaving sufficient slack for 8ε − 1/2.

## Fit the error exponent to each proposed Dirichlet zero

For every positive integer q, every Dirichlet character χ modulo q and every complex ρ with Re(ρ) > 1/2 and (χ ≠ 1 or ρ ≠ 1), DirichletCharacter.LFunction(χ,ρ) ≠ 0. Only the pair χ = 1 and ρ = 1 is excepted.

Assume a zero. Set ε = (min(Re(ρ),1) − 1/2)/51, so 0 < ε/6, ε < 1/100 and 1/2 < β = 1/2 + 8ε < Re(ρ). Changing level to M = 18480q gives an entireL zero for χ′ = χ.changeLevel(q ∣ M). Apply the criterion with M, a = 9240q − 1, β, ρ and χ′, using the eventual bound for each corresponding P. This contradicts the induced zero. Supply New.grh as h to New.zeta_zeros_on_line.

riemannHypothesis → New.grh

- The modulus is positive and the exception concerns the pair.　`DirichletLNonvanishingRightOfHalf` · Statements.lean L6–8　`∀ (N : ℕ) [NeZero N] (χ : DirichletCharacter ℂ N) (s : ℂ), 1 / 2 < s.re → (χ ≠ 1 ∨ s ≠ 1)`

- The chosen ε is positive and small enough for the power bound.　`New.grh` · New/Main.lean L174–190　`set ε := (ρ.re ⊓ 1 - 2⁻¹) / 51`

- The assumed zero induces an entireL zero at the enlarged modulus.　`New.grh` · New/Main.lean L174–190　`entireL (χ.changeLevel (dvd_mul_left q 18480)) ρ = 0`

- The criterion uses the matching exponent and unit class.　`New.grh` · New/Main.lean L174–190　`entireL_ne_zero_of_primeError_le (β := 8 * ε + 2⁻¹) (by grind) (.of_mul_eq_one (9240 * q - 1)`

- The same P supplies the arithmetic conditions and eventual power estimate.　`New.grh` · New/Main.lean L174–190　`⟨⟨P.instHeegD.2, (P.coprime_N₁_d 0).coprime_mul_right⟩, eventually_primeError_le_rpow P (by grind)⟩`

Supported · The capped distance gives ε ≤ 1/102 and 8ε < Δ. Change of level preserves the assumed zero under the stated pole exception. Each class prime supplies one matching P and exponent β − 1. Every K > 50 works, while K = 50 fails at Δ = 1/2.

Reader · ¶¶5–9. Taking ε = (min(Re(ρ),1) − 1/2)/51 ensures 0 < ε < 1/100 and 1/2 < β = 1/2 + 8ε < Re(ρ). Change of level transfers any assumed zero to modulus 18480q. The pole exclusion preserves it under regularization. The progression and eventual prime bound then satisfy the criterion, contradicting that zero.

Discovery review · Fixed ε leaves a strip uncovered. Choosing ε from the proposed zero’s capped distance gives the simultaneous requirements K > 50 and K > 8, explaining 51. The cost is a point-dependent threshold. Change of level transfers the zero while the pole exclusion justifies regularization.

Final reading · ¶¶1, 3–9. For each proposed zero choose Δ = min(Re(ρ),1) − 1/2 and ε = Δ/51. Then ε < 1/100 and β = 1/2 + 8ε < Re(ρ). The finite change-of-level product preserves the assumed zero, including principal regularization away from 1. The progression estimate and common-twist criterion contradict that induced zero.

## Reflect the remaining zeta zeros onto the forbidden side

For every complex s with ζ(s) = 0, s ≠ 1 and s ≠ −2(n + 1) for every n ∈ ℕ, Re(s) = 1/2.

Apply New.zeta_zeros_on_line with h = New.grh. For Re(s) > 1/2 use h with N = 1, χ = 1 and argument s. For Re(s) < 1/2 use N = 1, χ = 1 and argument 1 − s. Since ζ(0) ≠ 0, s ≠ 0. The excluded negative even integers remove the remaining gamma-factor exceptions, so the completed functional equation transfers the zero to 1 − s, contradicting h. Both strict inequalities are excluded.

riemannHypothesis

- s is a zeta zero outside the negative even integers and distinct from 1.　`RiemannZetaZerosOnLine` · Statements.lean L3–4　`riemannZeta s = 0 → (¬∃ n : ℕ, s = -2 * ((n : ℂ) + 1)) → s ≠ 1`

- Both arguments use the trivial character modulo 1, with zero excluded separately.　`New.zeta_zeros_on_line` · New/Main.lean L200–204　`h 1 1 s, h 1 1 (1 - s), @Nat.or_exists_add_one, riemannZeta_zero`

- Reflection uses the completed functional equation and gamma-factor zero characterization.　`New.zeta_zeros_on_line` · New/Main.lean L200–204　`completedRiemannZeta_one_sub, Complex.Gammaℝ_eq_zero_iff`

- The nonvanishing theorem supplies the hypothesis of the final implication.　`riemannHypothesis` · Main.lean L4–4　`New.zeta_zeros_on_line New.grh`

Supported · The level-one applications exclude both strict half-planes after removing zero and the negative even gamma exceptions. Reflection preserves the completed zero, and s ≠ 0 excludes the reflected pole. The final implication, overview and abstract accurately summarize the supplied theorem chain within the stated exposition scope.

Reader · ¶¶2–4. Modulus-one nonvanishing excludes zeros with Re(s) > 1/2. The exclusions and ζ(0) ≠ 0 remove exceptional gamma arguments. For Re(s) < 1/2, the functional equation transfers a completed zero to 1 − s, where the gamma factor is finite and nonzero and 1 − s ≠ 1. This contradicts modulus-one nonvanishing, leaving Re(s) = 1/2.

Discovery review · Level-one nonvanishing immediately excludes the right half-plane. Reflection transfers a remaining left-hand zero there. The exclusions of zero and negative even arguments ensure valid conversion through the gamma factor, and s ≠ 0 also prevents reflection onto the principal pole.

Final reading · ¶¶1–4. Modulus-one nonvanishing excludes zeta zeros right of 1/2. The exclusions and ζ(0) ≠ 0 remove the exceptional gamma arguments. A remaining zero left of 1/2 gives a completed zero at 1 − s by reflection. Its gamma factor is finite and nonzero, and 1 − s ≠ 1. This contradicts modulus-one nonvanishing.

## Declarations and uses

- `New.grh`　New/Main.lean L174–190 → entry, grh, target

- `riemannHypothesis`　Main.lean L4–4 → target

- `DirichletLNonvanishingRightOfHalf`　Statements.lean L6–8 → entry, criterion, bound, grh, target

- `entireL`　Lib/General/NumberTheory/QuadField.lean L31–31 → entry, twist, criterion, scale, remainder, loss, window, bound, grh, target

- `primeError`　New/Endgame/PrimeError.lean L38–39 → entry, twist, criterion, scale, remainder, loss, window, bound, grh, target

- `Parameters.instHeegD`　New/Data/Different.lean L36–37 → entry, criterion, scale, remainder, short, long, loss, window, bound, grh, target

- `Parameters`　New/Data/Different.lean L23–28 → entry, criterion, scale, remainder, short, long, loss, window, bound, grh, target

- `towerDeg`　New/Data/Different.lean L41–41 → entry, criterion, scale, remainder, short, long, loss, window, bound, grh, target

- `entireL_ne_zero_of_primeError_le`　New/Endgame/OneSidedCriterion.lean L28–36 → entry, criterion, grh

- `Parameters.coprime_N₁_d`　New/Data/Different.lean L74–75 → entry, bound, grh

- `eventually_primeError_le_rpow`　New/Main.lean L149–167 → entry, bound, grh

- `lambdaSum`　New/Endgame/PrimeError.lean L29–29 → entry, criterion, remainder, window, bound, grh

- `logDerivMean`　New/Endgame/PrimeError.lean L33–34 → entry, criterion, remainder, window, bound, grh

- `PrimeSevenModEight`　Lib/General/NumberTheory/QuadField.lean L40–40 → entry, scale, remainder, bound, grh

- `exists_entireL_quadTwist_ne_zero`　Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L193–206 → twist, criterion, grh

- `zero_density_quadTwist`　Lib/Analytic/QuadraticTwist/ZeroFreeTwist.lean L147–187 → twist

- `quadTwist`　Lib/General/NumberTheory/QuadField.lean L26–27 → twist, criterion, scale, remainder, loss, window, bound, grh

- `IsPolar`　Lib/Analytic/Landau/PolarLandau.lean L34–36 → twist, criterion, window, bound, grh

- `chiK`　Lib/General/NumberTheory/QuadField.lean L20–20 → twist, criterion, scale, remainder, short, window, bound, grh

- `gaussianMonomial`　Lib/Analytic/DirichletTheta/MellinTheta.lean L16–16 → twist

- `gaussianTheta`　Lib/Analytic/DirichletTheta/MellinTheta.lean L19–19 → twist

- `thetaTailIntegral`　Lib/Analytic/DirichletTheta/MellinTheta.lean L23–23 → twist

- `gaussianMellin`　Lib/Analytic/DirichletTheta/MellinTheta.lean L27–27 → twist

- `isPolar_primeError`　New/Endgame/PrimeError.lean L69–111 → criterion, window, bound

- `IsPolar.landau`　Lib/Analytic/Landau/PolarLandau.lean L88–136 → criterion

- `tendsto_sub_mul_logDeriv_entireL`　Lib/Analytic/Landau/PolarLandau.lean L64–73 → criterion

- `entireL_ne_zero`　Lib/Analytic/Landau/PolarLandau.lean L55–56 → criterion

- `lambdaClass`　New/Endgame/PrimeError.lean L25–25 → criterion, remainder, loss, window, bound

- `exists_data`　New/Data/DataExist.lean L49–108 → scale, bound

- `Data`　New/Data/AdmissibleData.lean L22–45 → scale, remainder, short, long, loss, window, bound, grh

- `exists_prime_modEq_one_log_mem`　Lib/Analytic/Primes/AuxiliaryPrimes.lean L69–119 → scale

- `exists_three_term_free`　New/Data/DataExist.lean L20–36 → scale

- `Data.HasLogLower`　New/Data/Magnitudes.lean L41–41 → scale, remainder, long, loss, window, bound, grh

- `Data.x`　New/Data/AdmissibleData.lean L52–52 → scale, remainder, short, long, loss, window, bound, grh

- `Data.x₁`　New/Data/AdmissibleData.lean L55–55 → scale, remainder, short, long, loss, window, bound, grh

- `Data.b`　New/Data/AdmissibleData.lean L58–58 → scale, remainder, short, long, loss, window, bound, grh

- `Parameters.N₁`　New/Data/Different.lean L44–44 → scale, remainder, short, long, loss, bound, grh

- `Parameters.K`　New/Data/Different.lean L64–64 → scale, remainder, short, long, loss, bound

- `FinPlace`　Lib/Adelic/Adeles/CoprimeValuation.lean L32–32 → scale, short, long, loss, bound

- `FinPlace.q`　Lib/Adelic/Adeles/CoprimeValuation.lean L67–67 → scale, long, bound

- `Parameters.c`　New/Data/AdmissibleData.lean L15–17 → scale, remainder, short, long, loss, window, bound, grh

- `Parameters.placeClass`　New/Data/Different.lean L139–139 → scale, remainder, short, long, loss, window, bound

- `Parameters.placeOfInt`　New/Data/Different.lean L135–135 → scale, remainder, window, bound

- `Parameters.Φ`　New/Data/Different.lean L83–83 → scale, remainder, short, long, loss, window, bound, grh

- `QuadField`　Lib/General/NumberTheory/QuadField.lean L52–52 → scale, bound

- `Parameters.Mω`　New/Data/Different.lean L68–68 → scale, remainder, short, long, loss, bound

- `Parameters.lt_d`　New/Data/Different.lean L52–52 → scale

- `QuadField.prime_inert_or_eq_mul`　Lib/General/NumberTheory/QuadFieldSplitting.lean L108–114 → scale

- `FinPlace.exists_natCast_mem`　Lib/General/NumberTheory/QuadFieldSplitting.lean L15–17 → scale

- `QuadField.q_eq_iff_legendreSym_ne_neg_one`　Lib/General/NumberTheory/QuadFieldSplitting.lean L92–104 → scale

- `Parameters.two_pow_dvd_N₁`　New/Data/Different.lean L193–194 → scale

- `Parameters.N₁_mul_d_dvd_M_omega`　New/Data/Different.lean L71–72 → scale

- `exists_mul_principal`　New/Data/DataExist.lean L41–45 → scale

- `Data.remainder`　New/Endgame/ShortAndEnough.lean L42–42 → scale, remainder, short, long, loss, window, bound, grh

- `Data.remainder_eq`　New/Endgame/ShortAndEnough.lean L86–112 → remainder, window, bound

- `Data.primeSum`　New/Data/AdmissibleData.lean L138–139 → remainder, short, loss, window, bound

- `Data.mainAsk`　New/Endgame/ShortAndEnough.lean L36–37 → remainder, short, loss, window, bound

- `Data.placeClass_of_thick`　New/Data/Magnitudes.lean L34–35 → remainder

- `Parameters.card_placeClass_eq`　New/Data/Different.lean L174–176 → remainder, bound

- `primeError_eq_sum`　New/Endgame/PrimeError.lean L60–64 → remainder

- `re_logDerivMean_one`　New/Endgame/PrimeError.lean L52–54 → remainder

- `Data.a`　New/Data/AdmissibleData.lean L101–101 → remainder, short, long, loss, window, bound, grh

- `Data.Φ`　New/Data/AdmissibleData.lean L66–66 → remainder, short, long, loss, window, bound, grh

- `Data.tops`　New/Data/AdmissibleData.lean L127–127 → remainder, short, loss, window, bound, grh

- `chowlaSelbergConst`　Lib/General/NumberTheory/QuadField.lean L35–35 → remainder, short, long, loss, window, bound

- `Data.E`　New/Data/AdmissibleData.lean L62–62 → remainder, short, long, loss, window, bound

- `Data.f`　New/Data/AdmissibleData.lean L72–72 → remainder, short, long, loss, window, bound, grh

- `Data.nominalWeight`　New/Data/AdmissibleData.lean L134–134 → remainder, loss, window, bound

- `Data.placeOfInt`　New/Data/AdmissibleData.lean L113–113 → remainder, loss, window, bound

- `Parameters.card_infinitePlace_E`　New/Data/Different.lean L168–170 → remainder

- `Data.le_of_hasLogBound`　New/Data/Magnitudes.lean L121–121 → remainder, long, loss, bound

- `Data.exists_family_covolumeSq_le`　New/Endgame/LongForms.lean L78–92 → short, loss

- `star_inequality`　New/Main.lean L121–145 → loss, bound

- `Data.short_forms`　New/Endgame/ShortAndEnough.lean L138–168 → short

- `Data.enough_forms`　New/Endgame/ShortAndEnough.lean L173–178 → short

- `Data.IndexLe`　New/Endgame/ShortAndEnough.lean L130–132 → short, long, loss, bound

- `LevelPlaces.LevelForm.covolumeSq_le`　Lib/Adelic/CuspForms/LevelForms.lean L229–233 → short

- `Data.budget`　New/Data/AdmissibleData.lean L143–143 → short, long, loss, window, bound, grh

- `Data.t`　New/Data/AdmissibleData.lean L85–85 → short, long, loss, bound

- `Data.Y`　New/Seesaw/IndexTypes.lean L270–270 → short, long, loss, bound

- `Data.rowDim`　New/Trace/GoodIdempotent.lean L121–121 → short, long, loss, bound

- `Data.Θ`　New/Rows/RowVolume.lean L27–27 → short, long, loss, bound

- `LevelPlaces.LevelForm.covolumeSq`　Lib/Adelic/CuspForms/LevelForms.lean L206–206 → short, long, loss, bound

- `Data.mainHeight`　New/Endgame/ShortAndEnough.lean L32–32 → short, long, loss, bound

- `U`　Lib/General/Groups/ValuationPair.lean L189–190 → short, long, loss

- `Data.n`　New/Data/AdmissibleData.lean L116–116 → short, long, loss

- `SubmoduleElem`　Lib/General/LinearAlgebra/Base.lean L57–57 → short, long, loss, bound

- `Space.Form`　Lib/Adelic/Reduction/Defs.lean L214–218 → short, long, loss, bound

- `Data.RowIndex`　New/Seesaw/IndexTypes.lean L267–267 → short, long, loss, bound

- `Data.signsY`　New/Exchange/GridParameters.lean L50–50 → short, long, loss, bound

- `instFintypeYT`　New/Seesaw/IndexTypes.lean L245–246 → short, long, loss, bound

- `Data.integral_forms_long`　New/Endgame/LongForms.lean L63–71 → long, loss

- `Data.heightLe_volume_rows`　New/Endgame/LongForms.lean L39–58 → long

- `Data.heightLe_volume_ratio_sq`　New/Endgame/LongForms.lean L19–32 → long

- `Data.heightLe_liftVolume_ratio`　New/Rows/LiftVolumeHeight.lean L103–127 → long

- `Data.volume_iota_eq_prod_liftVolume`　New/Rows/RowVolume.lean L37–58 → long

- `exists_isFitFamily`　New/Selmer/FitTwistsExist.lean L24–65 → long

- `Data.IsFitFamily`　New/Selmer/FitTwists.lean L256–263 → long, loss

- `HeightLe.nonneg`　New/Heights/Heights.lean L65–77 → long

- `Data.rows`　New/Trace/GoodIdempotent.lean L118–118 → long, loss, bound

- `Data.liftVolume`　New/Rows/RowVolume.lean L23–23 → long, loss

- `Data.spaceY`　New/Trace/GoodIdempotent.lean L95–95 → long, loss, bound

- `typeKernel`　Lib/Adelic/Reduction/Defs.lean L135–135 → long, loss, bound

- `Data.paramW`　New/Seesaw/IndexTypes.lean L285–285 → long, loss, bound

- `Data.abs_mainHeight_add_remainder_le`　New/Endgame/ShortAndEnough.lean L74–82 → loss

- `Data.finrank_rows_ne_zero`　New/Filling/FillingTheorem.lean L45–47 → loss

- `Data.hasLogBound_mul`　New/Data/Magnitudes.lean L63–63 → loss, window, bound, grh

- `Data.hasLogBound_add`　New/Data/Magnitudes.lean L65–66 → loss, window, bound, grh

- `IsPolar.exists_window_sub_mul_le`　New/Endgame/OneSidedCriterion.lean L73–99 → window, bound

- `IsPolar.eventually_moment_le`　New/Endgame/OneSidedCriterion.lean L41–67 → window

- `laplace_pow`　Lib/Analytic/Landau/PolarLandau.lean L47–50 → window

- `Data.hasLogLower_of_le`　New/Data/Magnitudes.lean L113–113 → bound

- `Data.hasLogBound_f`　New/Data/Magnitudes.lean L155–156 → bound, grh

- `Data.HasLogBound.pos`　New/Data/Magnitudes.lean L43–43 → bound

- `New.zeta_zeros_on_line`　New/Main.lean L200–204 → target

- `RiemannZetaZerosOnLine`　Statements.lean L3–4 → target

## Open review items

The preceding counting and scale constraints do not predict which weighted configurations obstruct the arithmetic construction. Give the downstream obstruction requiring their exclusion and explain how its index range yields 324s.

Some candidates have the same pattern of successes and failures.

The affine model is internally consistent. For every sufficiently small fixed ε > 0, negligibility requires u > 1/2 − 8ε, and coefficient coverage requires u ≥ ε. The imposed scale floor gives u ≥ 10⁶, including equality. For fixed u, u²(log x)² is eventually below x^(ε/6). However, the excerpt uses 10⁶ directly and omits the definitions establishing the proposed scale constraints and remainder assumptions. It does not establish necessity of that floor. Verify the scale definition, exists_data bounds and final remainder estimate for arbitrary fixed u ≥ 10⁶. Keep the eventual threshold dependent on ε and u.

# From weighted prime errors to the critical line

We reconstruct a route from arithmetic volume estimates to nonvanishing of Dirichlet L-functions. A quadratic twist converts a one-sided prime estimate into a zero exclusion. The required estimate follows by comparing two bounds for the same family of forms and choosing a common auxiliary endpoint for two prime errors. We give the parameter choices, cancellation identities and final exponent comparisons explicitly. The conclusion depends on the analytic and arithmetic theorems identified below.

## Find a residue class satisfying both divisibility tests

Fix a positive integer q. Our eventual aim is to exclude a zero of a character modulo q. The arithmetic construction works at a larger modulus N₀ divisible by 18480. It requires a prime d with N₀ ∣ 2(d + 1) and N₀ ∤ d + 1. The analytic argument also needs d ≡ 7 modulo 8 and gcd(N₀,d) = 1. We seek a single unit class imposing all these conditions. Take M = 18480q, which permits a later change of level from q.

The class −1 modulo M is the simplest way to make d + 1 highly divisible.

The unshifted class is self-inverse, gives d ≡ 7 modulo 8 and ensures M ∣ 2(d + 1).

It forces M ∣ d + 1. Moving by M/4 removes that divisibility but gives 2(d + 1) ≡ M/2 modulo M, defeating the other test.

Keep the shift from −1 and solve for its exact order. Write d ≡ h − 1 modulo M with 0 ≤ h < M. The required conditions say that h is a nonzero element killed by 2.

Since 0 ≤ 2h < 2M, the only possible nonzero multiple of M is 2h = M. Thus h = M/2 and the desired class is a = 9240q − 1 modulo M.

For the congruence modulo 8 we need 8 ∣ h, equivalently 16 ∣ M. For the inverse calculation it suffices that 4 ∣ M. Both follow from our choice. Indeed a² = 1 − M + M²/4 ≡ 1 modulo M. Consequently a is a unit, with inverse a itself.

Every prime d in this class now satisfies d ≡ 7 modulo 8 and gcd(M,d) = 1. Moreover d + 1 ≡ M/2 modulo M proves both divisibility tests. Denote by P = (N₀,d) the arithmetic parameters consisting of a positive multiple N₀ of 18480 and a prime satisfying those two tests. We have constructed P with N₀ = M for every class prime.

More generally, the same half-modulus argument applies to every such P. It supplies the congruence modulo 8 and coprimality needed below. We write χ_d for the quadratic character modulo d, extended by zero on multiples of d.

The shift imposes divisibility requirements on the modulus. The factor 18480 accommodates these and the stronger arithmetic hypothesis.

The half-modulus shift is forced by the two divisibility tests. Its success does not depend on finding a favorable prime by numerical search.

The analytic criterion can now ask for an estimate for each prime in a fixed unit progression. The arithmetic construction can work separately with each resulting P.

## Turn a one-sided prime estimate into a zero exclusion

For a character ξ modulo a positive integer j, let L⁎(ξ,s) equal L(ξ,s) for ξ nonprincipal. For the principal character use (s − 1)L(ξ,s) away from 1 and ∏_{p∣j}(1 − 1/p) at 1. We use the analytic theorem that these functions are entire and nonzero for Re(s) ≥ 1. Write oξ(s) for their zero orders. For a prime d ≡ 7 modulo 8 coprime to j, let ξ_d be the product of the extensions of ξ and χ_d to modulus jd. Write oξ,d for its order. We need a transform whose residues distinguish oξ from oξ,d and whose input admits an upper bound alone.

Given an eventual inequality E(v) ≤ exp((β − 1)v), try to continue its Laplace integral directly into Re(s) > β.

For real s > β the positive part is integrable after multiplication by exp((1 − s)v), since its eventual majorant is exp((β − s)v).

The negative part can be much larger. The upper inequality alone gives no absolute convergence there, so an argument based solely on integrating that inequality cannot exclude poles.

Construct a prime error with explicitly known polar continuation. A positivity argument will then turn the one-sided bound and the signs of real residues into the vanishing of all residues to the right of β.

Let Λ(pᵃ) = log p for primes p and integers a ≥ 1, with Λ zero otherwise. Character orthogonality selects the coefficient λⱼ(k) = Λ(k)1_{k≡1 mod j}(1 − χ_d(k)). It is nonnegative. The quadratic factor is 0, 1 or 2 according as χ_d(k) is 1, 0 or −1. In particular the modulus-one filter is unrestricted.

To obtain a cutoff vanishing at x, subtract the constant endpoint weight 1/x from 1/k. Define Sⱼ(r,x) = x^(−r)Σ_{1≤k≤⌊x⌋} λⱼ(k)k^(r−1) for r = 0,1. Their difference is exactly Σ_{k≤x}λⱼ(k)(1/k − 1/x). For Re(s) > 2, its transform under x = exp(v), with kernel exp((1 − s)v), is Σₖλⱼ(k)k^(−s)/(s(s − 1)). Indeed the two integrations from log k to infinity give denominators s − 1 and s respectively.

Put Gⱼ(s) = (Σξ((L⁎)′/L⁎(ξ_d,s) − (L⁎)′/L⁎(ξ,s)) − 1)/φ(j), summing all characters modulo j. The logarithmic derivative series and orthogonality give Σₖλⱼ(k)k^(−s) = Gⱼ(s) + s/(φ(j)(s − 1)). Here every twist is nonprincipal, and regularizing the one untwisted principal character contributes 1/(s − 1) before averaging. The extra −1 in Gⱼ makes the remaining term exactly s/(φ(j)(s − 1)).

Thus subtracting log x/φ(j) removes the double pole. Set κⱼ = Re Gⱼ(1) and eⱼ(x) = Sⱼ(0,x) − Sⱼ(1,x) − log x/φ(j) − κⱼ. Equivalently eⱼ(x) ≤ w precisely when Σ_{k≤x}λⱼ(k)(1/k − 1/x) ≤ log x/φ(j) + κⱼ + w. Write Eⱼ(v) = eⱼ(exp v). Its transform is Φⱼ(s) = (Gⱼ(s)/s − κⱼ)/(s − 1). Reality on the real axis gives Gⱼ(1) = κⱼ.

Call (E,r) polar if E is measurable, |E(v)| ≤ C exp(v) for v ≥ 0, its transform on Re(s) > 2 has a meromorphic continuation Φ, the function (s − 1)Φ(s) is analytic near Re(s) ≥ 1 with value zero at 1, and lim_{z→s}(z − s)Φ(z) = r(s) for Re(s) > 0. The prime transform theorem gives these properties here, with rⱼ(s) = Σξ(oξ(s) − oξ,d(s))/(φ(j)s(1 − s)) away from 1 and rⱼ(1) = 0. Indeed a zero of order m contributes m/(z − s) to the logarithmic derivative.

Landau's implication for any polar pair is that β > 0, Re r(z) ≥ 0 for all real z > β and E(v) ≤ exp((β − 1)v) eventually imply r(ρ) = 0 whenever Re(ρ) > β. To see the mechanism, choose K large enough that K exp(βv) − E(v)exp(v) ≥ 0 throughout v > 0. Its transform is K/(s − β) − Φ(s). At a real convergence boundary above β its possible residue is −r, forced to be nonnegative by positivity. The sign assumption makes it zero. Removability and the Taylor expansion in nonnegative moments then give convergence past the boundary, a contradiction.

The positivity argument requires a genuine polar continuation and residue signs at every real point above β.

The prime need only be chosen before applying Landau. The eventual threshold for e_M may therefore depend on d. No uniform estimate across the progression is required.

Consequently, for M > 0, β > 1/2 and a unit a whose class primes meet the arithmetic conditions, suppose each such d satisfies e_M(x) ≤ x^(β−1) eventually. For any Re(ρ) > β choose one d clearing every twist on Re(s) ≥ β, |Im(s)| ≤ |Im(ρ)|. For real β < z < 1 the residue is nonnegative, and for z ≥ 1 it vanishes. Substitution x = exp(v) gives Landau's bound. If Re(ρ) < 1, the zero residue forces Σξ oξ(ρ) = 0, hence every order is zero. For Re(ρ) ≥ 1 use the initial nonvanishing theorem. This proves the criterion subject to the common twist choice, which we establish next.

## Clear every twisted order with one prime

Fix a positive modulus N, a unit class a modulo N, β > 1/2 and a real height y. Suppose every class prime is 7 modulo 8 and coprime to N. The previous residue calculation requires one prime d for which L⁎(ξ_d,s) ≠ 0 simultaneously for every ξ modulo N and every Re(s) ≥ β, |Im(s)| ≤ y.

For each ξ separately choose a prime dξ whose twist has no zero in the region.

The density theorem makes each individual exceptional set sparse enough to leave a suitable class prime for its own character.

In the transform formed with dξ, the other twisted orders oψ,dξ still occur. Even one positive order can cancel an untwisted contribution. Separate existence statements leave the sign calculation unresolved.

Count the union of all bad sets before choosing a prime. We need a counting exponent below 1 and a density region containing the proposed region.

Use the quadratic-twist density theorem in the following form. For every N > 0, every character ξ modulo N, every η > 0 and every real y, the number of primes d ≤ x with d ≡ 7 modulo 8, gcd(N,d) = 1 and a twisted zero satisfying Re(s) ≥ 1/2 + 9η, |Im(s)| ≤ y is O(x^(1−η/2)). The constant may depend on the fixed inputs.

Containment requires 9η ≤ β − 1/2. To pass from counts to convergence we also want 1 − η/2 ≥ 0. It suffices to choose 0 < 9η < min(1,β − 1/2). Then 0 ≤ 1 − η/2 < 1 − η/4 < 1.

For each ξ the primes bad in our smaller region form a subset of the density exceptional set. The cardinality of a finite union is bounded by the sum of its cardinalities. There are φ(N) characters, so the union still has size O(x^(1−η/2)). Suppose it contains every class prime. Let aₙ equal 1 at primes congruent to a and 0 elsewhere. Then Σ_{n≤x}|aₙ| = O(x^(1−η/2)).

We use two convergence implications. If a sequence has absolute partial sums O(xʳ) with r ≥ 0, its Dirichlet series converges absolutely for Re(s) > r. If its absolute convergence abscissa is below Re(s), multiplication of its coefficients by log n preserves absolute convergence there. The first implication at 1 − η/4 puts the abscissa strictly below 1. The second at 1 gives Σ_{p≡a mod N} log(p)/p < ∞.

The progression divergence theorem asserts that this sum diverges for every unit a modulo every positive N. Indeed the prime terms of the residue-class von Mangoldt sum are exactly log(p)/p. This contradiction leaves a class prime outside the union.

The union bound retains dependence on N, η and y. We obtain no common prime for unbounded heights by this argument.

The criterion fixes ρ first. Its finite height and the finite character group make precisely this degree of simultaneity sufficient.

Take N = M and y = |Im(ρ)|. The single selected d covers ρ and every real point above β. The progression from the first unit satisfies the hypotheses, so the only outstanding condition of the criterion is the prime-error estimate for each P.

## Isolate the desired error by canceling the main contribution

Fix P = (N₀,d). We seek an upper bound for e_N₀(x) at each large real x. An admissible arithmetic datum D has a tower index s, scales x and x₁, and b > 0. Write L = log x, U = log x₁ and B = log b. The tower degree is A = 3^(⌊log₃ s⌋+5)2ˢ and N₁ = N₀A. The associated cyclotomic extension of ℚ(√−d) has a group of infinite places identified with the units modulo N₁. Reduction modulo N₀ defines their place classes. There are f = Aφ(N₀) places, and the kernel, called the tops, has size A. A distinguished thick subset of size T has class −1. We use these counting facts for every admissible D.

Use a common cutoff C/x at every place, where C is the datum's integer rounding up of xb.

The factor K_x(ν)/C reproduces the desired cutoff 1/ν − 1/x exactly on its positive support.

Summing identical contributions over the tops gives Aλ₁(ν). There is no condition selecting ν ≡ 1 modulo N₀, so the resulting sum only detects the modulus-one error.

Start with a common auxiliary cutoff C/x₁ and change it to C/x on the thick places. Translate the place argument by −ν before applying this rule. This makes the difference between the cutoffs carry the missing congruence condition.

Write w(σ) = C/x on the thick subset and C/x₁ elsewhere. For an integer k let p(k) be the place corresponding to k modulo N₁ when k is a unit, and the identity place otherwise. Denote max(v,0) by v⁺. For every 0 < z ≤ C define K_z(ν) = (C/ν − C/z)⁺. The positive part is zero for ν ≥ z. Hence the prime-error definition is equivalent to

Σ_{ν=1}^C λⱼ(ν)K_z(ν) = C(eⱼ(z) + log z/φ(j) + κⱼ).

This recovers the original floor cutoff, including its zero endpoint. The datum gives xb ≤ C ≤ exp(1)xb and the scale bounds give x,x₁ ≤ C.

For a top τ the prime sum at C is Pτ = Σ_{ν=1}^C λ₁(ν)(C/ν − w(p(−ν)τ))⁺. Let tν count the tops with p(−ν)τ thick. Before cancellation the contribution at ν is λ₁(ν)[tν K_x(ν) + (A − tν)K_x₁(ν)].

Translation by p(−ν) is a bijection. For a unit ν, the translated tops have class −ν, so they contain the entire thick set exactly when ν ≡ 1 modulo N₀. Otherwise the intersection is empty. If ν is a nonunit modulo N₁, it is also a nonunit modulo N₀ because the tower introduces only 2 and 3, already dividing N₀. The identity translation then cannot reach class −1. Thus tν λ₁(ν) = Tλ_N₀(ν). Summing yields T times the difference of the two modulus-N₀ sums plus A times the modulus-one sum at x₁.

Put c_d = γ − Re((L⁎)′/L⁎((1)_d,1)), where γ is Euler's constant and (1)_d is the quadratic twist of the level-one character. The level-one regularization gives κ₁ = −1 − c_d. The common contribution in Στ Pτ is therefore C[T(L − U)/φ(N₀) + A(U − 1 − c_d)].

The main term per top is Q = C(log C − 1 − c_d − Σσ log w(σ)/f), with the sum over all places. Since Σσ log w(σ) = f log C − TL − (f − T)U and f = Aφ(N₀), multiplication by A gives exactly that common contribution. Define R = Σ_{τ top}(Pτ − Q). Cancellation proves R = C[T(e_N₀(x) − e_N₀(x₁)) + A e₁(x₁)].

The modulus filter introduces two auxiliary errors with the prescribed relative coefficient A/T.

The common cutoff still supplies the baseline term A e₁(x₁). Changing only the translated thick contribution produces the exact correction that the next argument must estimate.

Whenever T > 0, division by CT gives the equivalent identity e_N₀(x) = R/(CT) + E_N₀(U) − (A/T)E₁(U). In particular e_N₀(x) ≤ w precisely when R ≤ CT[w − E_N₀(U) + (A/T)E₁(U)]. We must control the signed correction at the very endpoint used to define R.

## Control the weighted correction at a common point

Consider any two polar pairs (E,r) and (E′,r′) in the sense defined above. The prime identity requires E(u) − XE′(u) to be small at one u, where X ≥ 0 will be determined by the arithmetic data. We want a threshold chosen before X. A useful target is that for all sufficiently large t and every 0 ≤ X ≤ exp(t), some u ∈ [t,t²] satisfies E(u) − XE′(u) ≤ exp(−t).

Choose a point minimizing E alone, resolving ties at the first point. Alternatively optimize the two terms independently.

In an illustrative two-point model take E₁ = E₂ = −1/2, E′₁ = −1/2 and E′₂ = −3/8. At X = 1 the first point gives correction 0, meeting a threshold of 1/4.

In the same model change X to 2. The first correction is 1/2 > 1/4, whereas the second is 1/4. For a target value −1/2 the corresponding normalized remainders are −1 and −3/4. Both exact decompositions survive. Combining terms evaluated at different points can also destroy the decomposition itself.

Test the signed difference F = E − XE′ directly against a nonnegative weight concentrated inside the window. A fixed moment estimate for both functions will retain uniformity in X. Existence of a good point suffices, so no minimum needs to be attained.

For any polar pair the moment implication is as follows. For every radius R₀ sufficiently close to 3 from above, eventually in t one has |E(v)| ≤ t exp(v) for v ≥ 0 and, simultaneously for all integers k ≥ 0,

|∫₀∞ vᵏ exp(−3v)E(v)dv| ≤ k!t/R₀ᵏ.

To recover this radius, differentiate the transform at 4. On Re(s) > 2 the exponential growth bound permits differentiation under the integral, with a smaller positive decay margin absorbing each additional power of v. The kth derivative at 4 is (−1)ᵏ times the displayed moment. The closed ball centered at 4 of radius 3 lies in Re(s) ≥ 1. Compactness allows a small thickening within the analyticity region of H(s) = (s − 1)Φ(s). Since H(1) = 0, its extended divided difference (H(s) − H(1))/(s − 1) removes the possible singularity. Its Taylor series at 4 converges absolutely at 4 + R₀ for R₀ slightly above 3. Each normalized derivative is bounded by the sum of the absolute Taylor terms. Taking t above this sum and the growth constant proves the implication.

Choose one 3 < R₀ < 4 in the intersection of the two allowed radius intervals and take the larger threshold. The signed moment is bounded by k!t(1 + X)/R₀ᵏ. Growth alone would give a denominator of only 2^(k+1), insufficient against the mass k!/3^(k+1).

For k approximately ct² the peak of vᵏ exp(−3v) is k/3. To put it inside the window eventually we may take 0 < c < 3. The far tail below requires c log 3 < 1, while the radius gain requires c > 0. Thus 0 < c < min(3,1/log 3) suffices. Take k = ⌈t²/9⌉, so t²/9 ≤ k < t²/9 + 1.

Suppose F(v) > exp(−t) throughout the window. Outside it the negative part of exp(−3v)(F(v) − exp(−t)) is bounded by exp(2t − 2v), since t + tX + 1 ≤ exp(2t) eventually. For 0 < v < t this is at most exp(7t − R₀v), using R₀ < 4. For v > t² it is at most exp(2t − t² − v). Adding both majorants therefore makes the integrand nonnegative everywhere.

Multiply by vᵏ and integrate. The identity ∫₀∞ vᵏ exp(−av)dv = k!/a^(k+1) for a > 0 yields

exp(−t)/3^(k+1) ≤ exp(7t)/R₀^(k+1) + exp(2t − t²) + t(1 + X)/R₀ᵏ.

Relative to the left side the three terms are exp(8t)(3/R₀)^(k+1), exp(3t − t²)3^(k+1) and 3t(1 + X)exp(t)(3/R₀)ᵏ. Each tends to zero uniformly over 0 ≤ X ≤ exp(t). The first and third gain a negative quadratic term from log(R₀/3) > 0. The second has quadratic coefficient −1 + log(3)/9 < 0. Eventually each ratio is below 1/3, a contradiction.

The witness may depend on X. Both analytic estimates must hold at one radius with a common threshold independent of the subsequent choice of X.

At X = 2 the first point would require E′₁ ≥ −3/8, which it misses by 1/8. The second point achieves equality. The finite trial assumes a good second point. The moment argument establishes existence without that assumption.

The common-window implication is proved with the quantifiers in the needed order. For each sufficiently large t, every admissible X has a witness u, and that same u enters both error terms.

## Build data with room for the entire auxiliary window

The window requires an initial datum whose auxiliary logarithm can be decreased to any point in a prescribed interval. There is also an arithmetic reason to seek a large thick set. The volume comparison will give mR ≤ fCB⁵. Dividing by mCT in the remainder identity leaves fB⁵/(mT). Since f = Aφ(N₀), taking T ≥ A/B limits the loss from thinning to one power of B. Taking m ≥ √x then gives the desired half-power saving before the losses in B.

For fixed P let c_P be the positive constant absorbing the fixed field, character and cyclotomic quantities in the size estimates. Admissibility requires 10¹²c_P ≤ log B, 100 log B ≤ L, 10⁶L ≤ U, 10⁶U ≤ B and 6 log U ≤ log B. Here B = log b.

Set U = 10⁶L immediately, the smallest permissible value.

The floor satisfies the lower constraint exactly and eventually obeys both upper constraints, since B = x^ε dominates every fixed power of log x.

The window starting at 10⁶L may deliver a point as high as (10⁶L)². Starting at the floor gives no guarantee that the chosen endpoint can be reached by decreasing U.

Prescribe log B = εL with 0 < ε < 1/100. For U = x^α, covering the squared logarithm eventually requires α > 0 within this family. The two upper constraints give α < ε and 6α ≤ ε. Thus 0 < α ≤ ε/6 suffices. Take the maximal choice W = U = x^(ε/6), so B = W⁶.

The arithmetic construction imposes further conditions. Its dimensions involve ϱ = m/2 − 1, k = r + 1 − m, t = 5r and n(m) = k + m(t + 1). The filling estimates require 1000(2ϱ + 2)⁹ ≤ k and k ≤ f. With m of order √x the ninth power costs x^(9/2), so r of order x⁵ leaves a positive power of slack. Then n(m) has order x^(11/2). The prescribed tower 2ˢ = m²² has the scale x¹¹ of n(m)² and supplies ample room for k ≤ f. These comparisons explain sufficient room in the chosen scales. They do not establish that 22 is necessary.

Counting the prime sums required only class −1 modulo N₀. The arithmetic datum additionally requires class −1 modulo M₀ = N₀3^(⌊log₃ s⌋+5) and excludes nonconstant weighted three-term configurations after reduction ψ modulo 2^(s+1). For 0 < i < j ≤ 324s and thick σ,τ,ρ, the equality ψ(τ/σ)ʲ = ψ(ρ/σ)ⁱ must imply ψ(τ/σ) = 1. In exponent coordinates this excludes a strict weighted intermediate point. The exact cutoff is an imported arithmetic requirement. Its origin deeper in the argument is unresolved here.

We also need distinct primes g₀,g₁ in [b¹⁰,b¹¹], each congruent to 1 modulo Mω², where Mω = (N₀d)^(s+6), and an algebraic integer π in ℚ(√−d) with ππ̄ = g₀g₁. Since N₁d ∣ Mω the congruences give splitting and the level congruences. The filling construction uses the two residue-field sizes, disjoint chosen places avoiding their conjugates and a simultaneous divisibility test for g₀g₁. The generator selects places through π̄. The size bounds give b²⁰ ≤ g₀g₁ ≤ b²², inside the required [b¹⁹,b²³]. A separate level prime must be available with log p ∈ [V,V + √B] and p ≡ 1 modulo Mω² for every V ∈ [100B,2ˢ]. Its target depends on the weights and g₀g₁, so it must remain available when U changes.

For every fixed P and 0 < ε/6 with ε < 1/100, the arithmetic existence theorem gives, for every sufficiently large real x, one admissible D with this x, log B = εL, U = W ≥ (10⁶L)² and T ≥ A/B. We explain how its requirements fit together.

For y ≥ 1 and h > 1 there is an integer o ≥ 0 with hᵒ ≤ y < h^(o+1). Taking the next powers at √x and x⁵ gives m = 2^(o+1) ∈ [√x,2√x] and r = 3^(e+1) ∈ [x⁵,3x⁵]. Set s = 22(o+1). Then 2ˢ = m²² ≥ x¹¹ and s ≤ 32L eventually since 11/log 2 < 32. The five scale inequalities follow respectively from εL → ∞, 100ε < 1, W/L² → ∞, W⁵ → ∞ and 6 log W = log B.

To preserve class −1 modulo M₀ take c = p(−1) and g = p(M₀ + 1). Both are units since M₀ contains every prime divisor of N₁. Every cgᵉ has the required class, hence also class −1 modulo each divisor of M₀. For any integer q with |q| > 1 and positive a, qᵃ ≡ 1 modulo 2^(s+1) implies 2ˢ ≤ (|q| + 1)a. Applying this to q = M₀ + 1 gives ord(ψ(g)) ≥ 2ˢ/(M₀ + 2).

For a homomorphism ψ of commutative groups, elements c,g and positive integers n,H,J₀ with (J₀H)ⁿ ≤ ord(ψ(g)), the sphere construction gives at least Hⁿ/(nH²) elements cgᵉ satisfying the stated three-term implication up to J₀. Encode vectors with digits below H in base J₀H. There are at most nH² squared radii, so one sphere retains the indicated number. The base prevents carries in jv = iw + (j − i)u and the order prevents modular wraparound. Strict convexity forces the three vectors to coincide.

Here J₀ = 324s. We must absorb the factor (M₀ + 2)J₀ⁿ in the order test and nH² in the count. Fix an integer n > max(6,99N₀d/(ε/6)). Choose H = 2ᵏ with Hⁿ ≤ 2ˢ/W < 2ⁿHⁿ. Since s ≤ 32L and M₀ ≤ 8019N₀L eventually, W dominates (M₀ + 2)J₀ⁿ. Thus the order test holds. Also 2ˢ ≤ Wⁿ, so H ≤ W. Consequently T ≥ Hⁿ/(nH²) > 2ˢ/(2ⁿnW³). Since A ≤ 8019L·2ˢ and W³ eventually exceeds 8019·2ⁿnL, this gives T ≥ A/W⁶ = A/B.

For fixed positive Q divisible by 4 and integer n, eventually in W, every k > 1 with Qᵏ ≤ Wⁿ and every V ∈ [W,Wⁿ] admit a prime p ≡ 1 modulo Qᵏ with log p ∈ [V,V + W]. Take Q = N₀d and k = 2(s + 6). Indeed k log Q ≤ 99QL < n log W eventually, and 2ˢ ≤ Qᵏ. For i from 0 through the class number of ℚ(√−d), take disjoint windows starting at 10W⁶ + 2iW. Their endpoints lie below 11W⁶ eventually and n > 6 puts their starts below Wⁿ. The resulting distinct primes split by the quadratic splitting criterion since they are 1 modulo N₁d. Write (pᵢ) = IᵢJᵢ with both ideal norms pᵢ. Two Iᵢ have equal ideal class, so IᵢJⱼ is principal for i ≠ j. Taking norms gives ππ̄ = pᵢpⱼ. Use these two primes. Finally [100B,2ˢ] lies in [W,Wⁿ] and W ≤ √B, giving every required level-prime window.

The initial scale must cover a squared logarithm while retaining U ≤ B^(1/6). The sphere construction also spends part of the available thickness on the order and cardinality losses. The threshold depends on P and ε.

The floor remains the lower endpoint of the analytic window. The larger initial scale covers every possible witness and supplies the growing factor W used to absorb the arithmetic losses.

Retain this entire datum while changing U. If 10⁶L ≤ u ≤ U, replace log x₁ by u and update the scale certificate. The lower bound 10⁶L ≤ u holds by selection, 10⁶u ≤ 10⁶U ≤ B and 6 log u ≤ 6 log U ≤ log B. The first two inequalities are unchanged. The tower, thick set, primes, generator, prime-window assertion and fields m,r,x,b remain fixed. Quantities defined from the nominal weights may now be evaluated at the new endpoint.

## Determine the lower volume estimate the family must meet

We now seek a purely arithmetic upper bound on R valid for every admissible D, including one with a changed endpoint. Reserve d for the prime and write D₀ for the complex dimension of the row space. Put J = fCB³, L₀ = BJ and H = m k₀ D_dir, where k₀ and D_dir are the datum's height parameter and directional cost. The key comparison concerns the forms obtained from rows by a linear map Θϑ at twist ϑ. The trivial twist is denoted by 1. For a row family y, its squared covolume at σ is the absolute determinant of the Gram matrix of Θ₁y there.

Use only an upper height estimate for the ratio of twisted and untwisted row volumes.

The row determinant argument bounds the height of Z(θ)/Z(1) using the common complex ceiling and the local matrices. This already accounts for rescaling denominators.

The available product-formula nonnegativity statement applies to the constant family 1. The ratio need not equal 1. Moreover its estimate does not yet contain the negative main height required to control R.

Find a second comparison for the inverse squared ratio and require both comparisons to use exactly the same family of twists. Their product will be identically 1 after squaring the first ratio.

First specify the denominator condition. For n rows y₁,…,yₙ, index cost at most δ means there are real costs eℓ with Σ_{ℓ∈S}eℓ ≤ δ for every finite set S, such that for each prime ℓ, each associated ℓ-adic place ι and each twist ϑ with gcd(ℓ,levelNorm(ϑ)) = 1, some n by n matrix Uℓ over the valuation ring satisfies |det Uℓ|ι ≥ exp(−eℓ) and all Θϑ(Σₖ(Uℓ)ᵢₖyₖ) are integral at ι. This records the cost of making the same rows integral locally.

Write ℋ(F) ≤ c for the arithmetic height bound on a family indexed by a prime and an isomorphism from ℂ to its algebraic ℓ-adic closure. We use its product and power implications, which add bounds and multiply them by nonnegative integer powers respectively. The product formula gives ℋ(1) ≤ c ⇒ 0 ≤ c.

The fit-family existence theorem provides for every D a family θι of m-fold twists. Their defining local characters have no trivial powers at the lift indices 1 ≤ j ≤ m on their auxiliary support. At each index ι the level norm is coprime to its prime. For each j there is one denominator allowance γⱼ(ℓ) with sums over finite prime sets bounded by the datum's B₀. At every ι it controls both the good lift range at θιʲ and each corresponding rank-one trivial-lift line with its prescribed projector. For every ramified pair, lift index and ratio argument, the inverse local ratio family has height bound x⁹⁹⁹. These simultaneous conditions are the compatibility hypotheses of the volume comparisons.

Let Z(ϑ) be the square of the determinant norm of Θϑ. The row comparison theorem says that whenever y is independent, n ≥ (1 − 4/b²)D₀, its index cost is at most δ and all squared covolumes are ≤ exp(V), every fit θ satisfies ℋ(Z(θ)/Z(1)) ≤ V + 2δ + D₀b. The index is doubled because the Gram determinant uses squared volume.

The lift factorization theorem gives nonzero Z(ϑ) = |c(ϑ)|^D₀ ∏_{j=1}^m Zⱼ(ϑ), with Zⱼ the squared determinant norm of the jth good lift at ϑʲ. For every fit θ the lift comparisons together give height bound D₀(L₀ − H) for ∏ⱼ Zⱼ(1)/Zⱼ(θ). The inverse squared constant ratio has bound 2L₀. Squaring the lift product and raising the constant ratio to D₀ gives ℋ(Z(1)²/Z(θ)²) ≤ 2D₀(2L₀ − H).

Use the same θ in both inequalities. Nonvanishing allows cancellation, so 0 ≤ 2(V + 2δ + D₀b) + 2D₀(2L₀ − H). Since C ≥ xb, f ≥ 1 and B is large, b ≤ L₀. Rearranging proves D₀(H − 3L₀) ≤ V + 2δ.

The two comparisons require a common fit family with simultaneous coprimality, denominator and ramified-ratio controls. The resulting lower estimate retains 2δ.

The first comparison supplies V and the denominator charge. The inverse comparison supplies −H. Exact cancellation is what permits the product formula to relate them.

For every admissible D the lower comparison is now a reusable implication with four requirements on one family. We need independence, the stated rank threshold, an index bound and a common squared-covolume ceiling at all σ.

## Select independent rows without losing the local index bound

The previous comparison dictates how short forms must be selected. To recover R after canceling H, seek a per-row logarithmic norm-square ceiling h = H − mR + L₀. A family of n such rows will have a squared-covolume ceiling exp(nh), provided the same vectors also satisfy the local index condition.

Construct a large span of short generators and then take an arbitrary basis of that span.

Any basis preserves independence and the dimension of the span, so it would satisfy the rank requirement.

Multiplying a basis vector by a nonzero scalar c multiplies its norm square by |c|². Even an independent basis of the correct span can have arbitrarily large norms. General linear combinations also lose the generator-membership hypothesis used for the index bound.

Extract a basis from the actual translated short generators. The spanning and range estimates must use maps on the same domain. The metric and local estimates must use the same rational scaling and the same selected translations.

Let V_col be the column space of complex dimension c₀, and let V_ram ⊆ V_col be the range of the ramifying operator. Write V_row for the row space of dimension D₀. A vector of V_ram is integral if its underlying form is integral at every prime and every corresponding place. Denote this set by I. For each translation g in the datum's group define the complex linear map P_g : V_ram → V_row by composing the scaled inclusion of V_ram into V_col, the Poincaré map and projected translation by g. Thus range P_g already means P_g(V_ram). The dimension c₀ used to charge for translations is that of the full column space.

The short-form theorem gives, for every admissible D, a rational q₀ > 0, maps B_g = q₀P_g and a set S ⊆ I with spanℂ S = V_ram such that for every φ ∈ S, every translation g and every place σ,

‖Θ₁(B_gφ)‖²σ ≤ exp(h).

For the same maps, every finite translation set t₀, every n and every family y of n rows with each entry in {B_gφ ∣ g ∈ t₀, φ ∈ I} have index cost at most #t₀ c₀J. This joint conclusion makes the rational scaling compatible with both the archimedean bound and the local integrality condition.

The independent range theorem gives, for every admissible D, c₀,D₀ > 0 and a finite translation set t₀ satisfying

#t₀ c₀ ≤ 5D₀ log(1 + b²),

dimℂ(Σ_{g∈t₀} range P_g) ≥ (1 − 4/b²)D₀.

Use this t₀ with the q₀ and S above. For each selected g, linearity gives spanℂ(B_g(S)) = B_g(spanℂ S) = B_g(V_ram). Since q₀ ≠ 0, multiplication by q₀ maps every complex subspace onto itself, so B_g(V_ram) = P_g(V_ram). Consequently, for Y = {B_gφ ∣ g ∈ t₀, φ ∈ S},

spanℂ Y = Σ_{g∈t₀} range P_g.

Every spanning set of a finite-dimensional subspace contains a basis of that subspace. Choose such a basis y₁,…,yₙ from Y. It is independent and n ≥ (1 − 4/b²)D₀.

Since S ⊆ I, each selected row meets the index hypothesis with the same t₀. Thus δ = #t₀ c₀J is an index allowance and δ ≤ 5D₀ log(1 + b²)J because J > 0. Membership in Y also gives the individual norm bound at every σ. For any positive semidefinite Gram matrix, Hadamard's inequality bounds its determinant by the product of its diagonal entries. Applied to the forms Θ₁yᵢ at σ, this bounds the squared covolume by ∏ᵢ exp(h) = exp(nh).

Selection from the controlled generators guarantees only the dimension provided by the translated ranges. A small deficit from full rank remains.

An arbitrary change of basis would require new norm and denominator estimates. Keeping the original generators allows the two imported theorems to apply together, leaving only the rank deficit to estimate.

All four hypotheses of the lower comparison hold for these same n,y,δ, with V = nh. We obtain D₀(H − 3L₀) ≤ nh + 2δ and retain the explicit upper bound on δ.

## Pay explicitly for the missing rows

The lower bound is measured in D₀ rows, while the upper bound uses n. Before fixing a tolerated deficit fraction κ, suppose −h ≤ b²x⁹⁹. Losing at most κD₀ rows can then cost κb²x⁹⁹ per full row. To keep that cost within 4x⁹⁹ it suffices to require κ ≤ 4/b². This explains the rank threshold in the two volume theorems.

Use n ≤ D₀ to replace nh by D₀h directly.

When h ≥ 0 the proposed replacement is valid and immediately aligns the two dimensions.

The sign is unknown. For example, D₀ = 10, n = 9 and h = −2 give nh = −18 > −20 = D₀h.

Keep the exact correction nh = D₀h + (D₀ − n)(−h). Independence controls the sign of the deficit, while a crude absolute-height theorem bounds its other factor.

For every admissible D the crude estimate is |H| + m|R| ≤ b²x⁹⁹. Its prime-sum component uses the nonnegative nominal weights and the bound on the von Mangoldt coefficients. Its fixed arithmetic constants are absorbed by c_P. Since L₀ ≥ 0 and m > 0, it implies −h = −H + mR − L₀ ≤ |H| + m|R| ≤ b²x⁹⁹. Only this last one-sided consequence is needed.

Independence in a space of dimension D₀ gives n ≤ D₀. The lower rank estimate gives D₀ − n ≤ 4D₀/b², so 0 ≤ D₀ − n ≤ 4D₀/b². Multiplying first by the upper bound for −h and then by the nonnegative bound b²x⁹⁹ yields (D₀ − n)(−h) ≤ 4D₀x⁹⁹.

Substitute this and 2δ ≤ 10D₀ log(1 + b²)J into the volume comparison. Since D₀ > 0 we may divide by D₀, obtaining H − 3L₀ ≤ H − mR + L₀ + 4x⁹⁹ + 10 log(1 + b²)J. Cancellation gives

mR ≤ 4L₀ + 4x⁹⁹ + 10 log(1 + b²)J.

For clarity, the logarithmic absorption can be seen directly from the scale bounds. They give B very large, 10⁶L ≤ U and 10⁶U ≤ B, hence B ≥ 10¹²L. As b = exp(B), log(1 + b²) ≤ 2B + log 2 ≤ 3B. Also J = fCB³ ≥ b since f ≥ 1, C ≥ xb and x,B ≥ 1. In particular x⁹⁹ = exp(99L) ≤ b ≤ J. Thus the right side is at most (34B + 4)J, which is ≤ B²J for the admissible large B. The scale hypothesis 10¹²c_P ≤ log B supplies ample fixed slack.

The sign-independent calculation adds at most 4x⁹⁹ per full row before absorption.

The deficit fraction 4/b² precisely offsets the b² in the crude bound. The illustrative sign failure explains why this compensation cannot simply be omitted.

We have proved the uniform arithmetic conclusion mR ≤ B²J for every admissible datum. It applies again after a permissible change of the auxiliary logarithm, even though R and its associated forms may change.

## Combine the common endpoint with the geometric estimate

Fix P and 0 < ε < 1/100 before letting x tend to infinity through real values. We seek e_N₀(x) ≤ x^(8ε−1/2) eventually. For a window starting at t = c log x, its additive error is negligible if c > 1/2 − 8ε. To cover all X ≤ x^ε we need c ≥ ε. To accept every window witness while retaining the scale floor we need c ≥ 10⁶. For any fixed c, c²(log x)² ≤ x^(ε/6) eventually. The joint sufficient range is therefore [10⁶,∞). Choose c = 10⁶.

Use the initial endpoint U = x^(ε/6) and bound the two auxiliary terms in absolute value.

The volume inequality already applies at U, and polar growth gives |E_N₀(U) − XE₁(U)| ≤ (C₀ + XC₁)exp(U) for fixed growth constants C₀,C₁.

The resulting bound grows faster than every fixed power of x. It cannot demonstrate the desired decay. Moreover, choosing an analytic witness before constructing D would leave the multiplier A/T undetermined.

Construct D first, determine its multiplier, apply the uniform common-window implication and then modify only the auxiliary logarithm. Invoke both the exact remainder identity and the arithmetic inequality on the resulting datum.

For each sufficiently large x the existence theorem supplies D with B = x^ε, U ≥ t² and T ≥ A/B. The tower degree and B are positive, so T > 0 and 0 ≤ X = A/T ≤ B ≤ exp(t). The prime d of P is 7 modulo 8 and coprime to N₀, and it is automatically coprime to 1. The prime transform theorem thus makes both (E_N₀,r_N₀) and (E₁,r₁) polar. They are fixed before x varies. Since t → ∞, their common threshold is eventually met. Select u ∈ [t,t²] with E_N₀(u) − XE₁(u) ≤ exp(−t).

Form D′ by replacing log x₁ with u and updating the scale certificate. The first two scale inequalities contain no u. The third follows from u ≥ t = 10⁶L. The fourth follows from 10⁶u ≤ 10⁶U ≤ B. The fifth follows from 6 log u ≤ 6 log U ≤ log B. All arithmetic fields, including m,C,A,f and the thick subset, remain fixed. In particular T ≥ A/B still holds. Write R′ and J′ for the remainder and budget evaluated on D′.

Since m,C,T > 0, the identity and arithmetic bound give

e_N₀(x) = mR′/(mCT) + E_N₀(u) − XE₁(u) ≤ B²J′/(mCT) + exp(−t) = fB⁵/(mT) + x^(−1000000).

Here J′ = fCB³ supplies three powers of B and cancels the positive C. The two powers outside J′ come from the volume comparison.

We expand the logarithmic estimates used for the remaining factors. An upper logarithmic bound l on F means |F| ≤ exp(l), and a lower bound l means exp(l) ≤ F. Products add bounds. A positive denominator with a lower bound contributes the negative of that bound to an upper logarithmic estimate for its inverse.

The m bound is log m ≥ L/2. The tower bounds are 11L ≤ log A ≤ 11L + log B/5. The lower one follows from 2ˢ = m²². The upper follows from m ≤ 2√x, 3^⌊log₃ s⌋ ≤ s + 1 and s ≤ 32L, with the scale absorbing the fixed factor and log(s + 1). Thickness transfers the lower bound to log T ≥ 11L − log B. The place-count estimate gives log f ≤ 11L + log B/5 + c_P. Since 10¹²c_P ≤ log B, the weaker log f ≤ 11L + 2 log B/5 suffices.

Using these in the indicated directions gives fB⁵/(mT) ≤ x^(11+2ε/5+5ε−1/2−11+ε) = x^(−1/2+32ε/5). Relative to x^(−1/2+8ε) the two exponents are −8ε/5 and −1999999/2 − 8ε. The first varies from 0 to −2/125 at the endpoints 0 and 1/100, with strict negativity on the open interval. The second is negative even at ε = 0 and reaches −49999979/50 at 1/100. For each fixed admissible ε both ratios tend to zero. Eventually their sum is at most 1.

The analytic threshold must precede the choice of X, and the arithmetic remainder estimate must be available for every admissible modified datum.

Both requirements have now been met. A smaller c such as 1 can meet the power comparison yet miss the scale floor. The choice 10⁶ is sufficient for this construction, without a claim of intrinsic optimality.

For every fixed P and 0 < ε/6 with ε < 1/100 we have e_N₀(x) ≤ x^(8ε−1/2) for every sufficiently large real x. As a separate check, f = Aφ(N₀) and T ≥ A/B also give f/T ≤ φ(N₀)B, leading to φ(N₀)x^(6ε−1/2). This shorter comparison suffices for fixed P and ε. The explicit argument above additionally accounts for the individual logarithmic bounds and their slack.

## Fit the error exponent to each proposed Dirichlet zero

We now prove the Dirichlet nonvanishing implication for every positive integer q, character χ modulo q and complex ρ satisfying Re(ρ) > 1/2 and either χ ≠ 1 or ρ ≠ 1. The prime estimate has exponent −1/2 + 8ε, while the criterion requires the exponent β − 1 and the strict separation β < Re(ρ).

Choose one fixed positive ε and apply the prime estimate for every proposed zero.

A fixed ε excludes every proposed zero with Re(ρ) > 1/2 + 8ε.

A point with Re(ρ) = 1/2 + 4ε is still strictly to the right of the critical line but does not satisfy the criterion's strict inequality for that β.

Fix the proposed zero first. We need 0 < ε < min(1/100,(Re(ρ) − 1/2)/8). Cap the available distance by putting Δ = min(Re(ρ),1) − 1/2. Then 0 < Δ ≤ 1/2. For ε = Δ/K, uniform satisfaction of the size bound follows from K > 50, and separation follows from K > 8. Choose K = 51.

With ε = Δ/51 one has 0 < ε/6 and ε ≤ 1/102 < 1/100. Moreover 8ε = 8Δ/51 < Δ ≤ Re(ρ) − 1/2. Thus β = 1/2 + 8ε satisfies 1/2 < β < Re(ρ).

Suppose L(χ,ρ) = 0. Set M = 18480q and let χ′ be the character obtained by extending χ to level M. The change-of-level theorem asserts that whenever q and M are positive, q ∣ M and χ ≠ 1 or ρ ≠ 1,

L(χ′,ρ) = L(χ,ρ) ∏_{p∣M}(1 − χ(p)p^(−ρ)).

Extension preserves principality in both directions. Our divisibility and pole hypotheses are exactly those required. The product is finite, so the assumed zero gives L(χ′,ρ) = 0. If χ′ is principal, χ was principal and ρ ≠ 1. Multiplication by ρ − 1 therefore also gives L⁎(χ′,ρ) = 0. In the nonprincipal case the same conclusion holds by definition.

Use the class a = 9240q − 1 modulo M. It is a unit and every class prime d gives parameters P with N₀ = M, d ≡ 7 modulo 8 and gcd(M,d) = 1. For each such P the prime estimate, with the ε just chosen, gives e_M(x) ≤ x^(8ε−1/2) = x^(β−1) eventually. All hypotheses of the zero criterion now hold. Its common twist can be chosen at height |Im(ρ)|, and the criterion gives L⁎(χ′,ρ) ≠ 0. This contradicts the induced zero.

The eventual prime-error threshold can depend on ρ through ε, as well as on the class prime through P.

Any real K > 50 in the same capped-distance formula meets both strict requirements. At K = 50 and Δ = 1/2 one gets ε = 1/100, where the prime theorem is unavailable. The generalization concerns the margin alone and entails no uniform threshold in K.

We conclude that L(χ,ρ) ≠ 0 for every positive q, every character χ modulo q and every Re(ρ) > 1/2 satisfying χ ≠ 1 or ρ ≠ 1. The sole excluded pair is the principal character at 1.

## Reflect the remaining zeta zeros onto the forbidden side

The Dirichlet conclusion excludes zeta zeros strictly right of the critical line through the trivial character of modulus 1. To obtain equality of real parts we must transfer any remaining zero on the left to the forbidden half-plane and check the exceptional arguments of the completion.

Use the following reflection implication. If Dirichlet nonvanishing holds for all positive moduli, characters and arguments with real part above 1/2 outside the principal pole pair, then every ζ(s) = 0 with s ≠ 1 and s ≠ −2(n + 1) for every integer n ≥ 0 has Re(s) = 1/2.

At level one the trivial Dirichlet L-function is ζ. The completed zeta functional equation identifies the completion at s and 1 − s. Away from the exceptional gamma arguments, the completion is Γℝ(s)ζ(s), where Γℝ(s) = π^(−s/2)Γ(s/2). The exceptional arguments for this conversion are 0 and the negative even integers. We use also ζ(0) ≠ 0.

Let s satisfy the stated zero and exclusion hypotheses. Then s ≠ 0, so all the exceptional gamma arguments at s have been removed. If Re(s) > 1/2, Dirichlet nonvanishing at modulus 1 and argument s immediately contradicts ζ(s) = 0, since s ≠ 1.

If Re(s) < 1/2, the completed value at s is zero. The functional equation makes the completed value at 1 − s zero as well. Here Re(1 − s) > 1/2, so the gamma factor there is finite and nonzero, and 1 − s ≠ 1 because s ≠ 0. Consequently ζ(1 − s) = 0 contradicts the same level-one nonvanishing implication. Both strict inequalities have been excluded.

In assembly, the arithmetic existence and volume theorems give a remainder bound on the whole admissible family. The polar moment argument selects a compatible endpoint, and the resulting power estimate satisfies the one-sided criterion after the margin is chosen. Quadratic-twist density supplies a common prime for that criterion. Changing level gives the Dirichlet assertion, which supplies the hypothesis of reflection.

Therefore every complex s with ζ(s) = 0, s ≠ 1 and s ≠ −2(n + 1) for all integers n ≥ 0 satisfies Re(s) = 1/2.

## Scope and remaining dependencies

This is a reconstruction of the mathematical implications in the specified inputs. It does not independently establish the full underlying theory or certify a formal proof. Imported results include the analytic theory of regularized Dirichlet L-functions, quadratic-twist density, progression divergence, the polar continuation and Landau implications, congruence-prime windows, arithmetic data existence, the fit-twist and lift-volume comparisons, the short-form and range theorems, the crude height estimate, and the zeta completion identities. The text explains their roles and derives the connecting transformations, cancellations, simultaneous witness choices, loss estimates and exponent comparisons. The two-point example is illustrative and assumes a good second point. Finite arithmetic trials cannot establish the analytic window theorem. The alternative margin and place-count simplifications are direct consequences of the displayed inequalities for fixed parameters. Neither supplies new uniformity or replaces the imported arithmetic construction.

Checked references in imported compilation records. No independent kernel replay or formal verification of prose.

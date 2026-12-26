  
                                                       
                                                                   
                                   
  
import Minimal.Blocks

   
                                                            

                                                                                             
                                                                      

                                                                                             
                                                                                                       
                                                                                                             
                                                                                                  

                                                                               

                                                                                
                                                                                      
                                                                                                           
                                                                        

                                                                                          

                                                                                                 
                                                                                           
                                                                                                      
                     
                                                                                               
                                                                                      
                                                                                                 
                                                                                                           
                                                                                      
                                                                                                       
                                                         
                                                                                                   
                                                                                                        
                                                                                                                   
                                                                                                               
                     
                                                                                                  
                                   
  

open Polynomial

noncomputable section

namespace IspMinimal

                                                              

                                                                                      
                                                                                         
                                                          
                                                                        
                          
                                                                                      
                                    
                                                            
                                                                        
                            
                                                   
private theorem descPochhammer_smeval_eq_prod (a : ℂ) (n : ℕ) :
    (descPochhammer ℤ n).smeval a = ∏ j ∈ Finset.range n, (a - j) := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [descPochhammer_succ_right, Polynomial.smeval_mul, ih, Polynomial.smeval_sub,
      Polynomial.smeval_X, Polynomial.smeval_natCast, Finset.prod_range_succ]
    simp

private theorem prod_add_le_factorial (ε : ℝ) (h0 : 0 ≤ ε) (h1 : ε ≤ 1) (n : ℕ) (hn : 1 ≤ n) :
    ∏ j ∈ Finset.range n, (ε + j) ≤ n.factorial * ε := by
  induction n, hn using Nat.le_induction with
  | base => simp [Nat.factorial]
  | succ m hm ih =>
    rw [Finset.prod_range_succ, Nat.factorial_succ]
    push_cast
    have hp : 0 ≤ ∏ j ∈ Finset.range m, (ε + (j : ℝ)) :=
      Finset.prod_nonneg fun j _ => by positivity
    calc (∏ j ∈ Finset.range m, (ε + (j : ℝ))) * (ε + m)
        ≤ (m.factorial * ε) * (m + 1) := mul_le_mul ih (by linarith) (by positivity) (by positivity)
      _ = (m + 1) * m.factorial * ε := by ring

                                                                                                  
                       
private theorem norm_choose_le (ν : ℕ) (hν : 1 ≤ ν) (n : ℕ) (hn : 1 ≤ n) :
    ‖Ring.choose (-(ν : ℂ)⁻¹) n‖ ≤ (ν : ℝ)⁻¹ := by
  have hν1 : (1 : ℝ) ≤ ν := by exact_mod_cast hν
  have hε1 : (ν : ℝ)⁻¹ ≤ 1 := inv_le_one_of_one_le₀ hν1
  rw [Ring.choose_eq_smul, descPochhammer_smeval_eq_prod, smul_eq_mul, norm_mul, norm_inv,
    Complex.norm_natCast, norm_prod]
  have hterm : ∀ j ∈ Finset.range n, ‖(-(ν : ℂ)⁻¹ - (j : ℂ))‖ = (ν : ℝ)⁻¹ + j := by
    intro j _
    rw [show (-(ν : ℂ)⁻¹ - (j : ℂ)) = -((((ν : ℝ)⁻¹ + j : ℝ)) : ℂ) by push_cast; ring, norm_neg,
      Complex.norm_real, Real.norm_of_nonneg (by positivity)]
  rw [Finset.prod_congr rfl hterm, inv_mul_le_iff₀ (by positivity)]
  exact prod_add_le_factorial _ (by positivity) hε1 n hn

                                                              

private theorem binomialSeries_pow (a : ℂ) :
    ∀ m : ℕ, (PowerSeries.binomialSeries ℂ a) ^ m = PowerSeries.binomialSeries ℂ ((m : ℂ) * a)
  | 0 => by simp
  | m + 1 => by
    rw [pow_succ, binomialSeries_pow a m, ← PowerSeries.binomialSeries_add]
    congr 1; push_cast; ring

                                                                               
private theorem binomialSeries_inv_pow (ν : ℕ) (hν : ν ≠ 0) :
    (PowerSeries.binomialSeries ℂ (-(ν : ℂ)⁻¹)) ^ ν * (1 + PowerSeries.X) = 1 := by
  have hνC : (ν : ℂ) ≠ 0 := by exact_mod_cast hν
  rw [binomialSeries_pow, mul_neg, mul_inv_cancel₀ hνC,
    show (1 + PowerSeries.X : PowerSeries ℂ) = PowerSeries.binomialSeries ℂ ((1 : ℕ) : ℂ) by
      rw [PowerSeries.binomialSeries_nat, pow_one],
    ← PowerSeries.binomialSeries_add]
  simp

                                                                                        
private theorem X_pow_dvd_sub_of_trunc_eq {n : ℕ} {P Q : ℂ[X]}
    (h : PowerSeries.trunc n (P : PowerSeries ℂ) = PowerSeries.trunc n (Q : PowerSeries ℂ)) :
    (X : ℂ[X]) ^ n ∣ P - Q := by
  rw [X_pow_dvd_iff]
  intro d hd
  have := congrArg (fun p : ℂ[X] => p.coeff d) h
  simp only [PowerSeries.coeff_trunc, hd, ite_true, Polynomial.coeff_coe] at this
  rw [coeff_sub, this, sub_self]

                                                                                                     
private theorem trunc_pow_mul (ν N : ℕ) (hν : ν ≠ 0) :
    (X : ℂ[X]) ^ N ∣
      (PowerSeries.trunc N (PowerSeries.binomialSeries ℂ (-(ν : ℂ)⁻¹))) ^ ν * (1 + X) - 1 := by
  apply X_pow_dvd_sub_of_trunc_eq
  simp only [Polynomial.coe_mul, Polynomial.coe_pow, Polynomial.coe_add, Polynomial.coe_one,
    Polynomial.coe_X]
  rw [← PowerSeries.trunc_trunc_mul, PowerSeries.trunc_trunc_pow, PowerSeries.trunc_trunc_mul,
    binomialSeries_inv_pow ν hν]

                                                                                                
private theorem comp_neg_sq (ν N : ℕ) (G : ℂ[X]) (h : (X : ℂ[X]) ^ N ∣ G ^ ν * (1 + X) - 1) :
    (X : ℂ[X]) ^ (2 * N) ∣ (G.comp (-X ^ 2)) ^ ν * (1 - X ^ 2) - 1 := by
  obtain ⟨Q, hQ⟩ := h
  have hc := congrArg (fun p : ℂ[X] => p.comp (-X ^ 2)) hQ
  simp only [sub_comp, mul_comp, pow_comp, add_comp, one_comp, X_comp] at hc
  rw [← sub_eq_add_neg] at hc
  refine ⟨(-1) ^ N * Q.comp (-X ^ 2), ?_⟩
  rw [hc, neg_pow (X ^ 2 : ℂ[X]) N, pow_mul]
  ring

                                                   

                                                                                                              
                           
private def gPoly (ν N' : ℕ) : ℂ[X] :=
  (PowerSeries.trunc (N' + 1) (PowerSeries.binomialSeries ℂ (-(ν : ℂ)⁻¹))).comp (-X ^ 2)

                                      
private theorem gPoly_dvd (ν N' : ℕ) (hν : ν ≠ 0) :
    (X : ℂ[X]) ^ (2 * (N' + 1)) ∣ gPoly ν N' ^ ν * (1 - X ^ 2) - 1 :=
  comp_neg_sq ν (N' + 1) _ (trunc_pow_mul ν (N' + 1) hν)

private theorem gPoly_eval (ν N' : ℕ) (z : ℂ) :
    (gPoly ν N').eval z =
      ∑ i ∈ Finset.range (N' + 1), Ring.choose (-(ν : ℂ)⁻¹) i * (-z ^ 2) ^ i := by
  rw [gPoly, eval_comp, eval_neg, eval_pow, eval_X, ← eval₂_id,
    PowerSeries.eval₂_trunc_eq_sum_range]
  simp only [RingHom.id_apply, PowerSeries.binomialSeries_coeff, smul_eq_mul, mul_one]

private theorem gPoly_coeff_zero (ν N' : ℕ) : (gPoly ν N').coeff 0 = 1 := by
  rw [coeff_zero_eq_eval_zero, gPoly_eval, Finset.sum_range_succ']
  simp

                                                                                                         
                                                                           
private theorem one_le_of_root (N' : ℕ) (c : ℕ → ℂ) (ε B : ℝ) (hB : 1 ≤ B) (hc0 : c 0 = 1)
    (hc : ∀ i, 1 ≤ i → ‖c i‖ ≤ ε) (w : ℂ) (hw : ‖w‖ ≤ B)
    (hroot : ∑ i ∈ Finset.range (N' + 1), c i * w ^ i = 0) : 1 ≤ N' * B ^ N' * ε := by
  rw [Finset.sum_range_succ', hc0, pow_zero, one_mul] at hroot
  have hsum : ∑ i ∈ Finset.range N', c (i + 1) * w ^ (i + 1) = -1 := by
    linear_combination hroot
  have hε : 0 ≤ ε := (norm_nonneg _).trans (hc 1 le_rfl)
  calc (1 : ℝ) = ‖∑ i ∈ Finset.range N', c (i + 1) * w ^ (i + 1)‖ := by rw [hsum]; simp
    _ ≤ ∑ i ∈ Finset.range N', ‖c (i + 1) * w ^ (i + 1)‖ := norm_sum_le _ _
    _ ≤ ∑ i ∈ Finset.range N', ε * B ^ N' := by
      refine Finset.sum_le_sum fun i hi => ?_
      rw [norm_mul, norm_pow]
      have hi' : i + 1 ≤ N' := Finset.mem_range.1 hi
      exact mul_le_mul (hc (i + 1) (Nat.le_add_left 1 i))
        ((pow_le_pow_left₀ (norm_nonneg w) hw (i + 1)).trans (pow_le_pow_right₀ hB hi'))
        (pow_nonneg (norm_nonneg w) _) hε
    _ = N' * B ^ N' * ε := by
      rw [Finset.sum_const, Finset.card_range, nsmul_eq_mul]; ring

                                                                                             
                                                
private theorem gPoly_inv_root_le (ν N' : ℕ) (hν : 1 ≤ ν) (τ : ℝ) (hτ0 : 0 < τ) (hτ1 : τ ≤ 1)
    (hlarge : (N' : ℝ) * (τ⁻¹ ^ 2) ^ N' < ν) (ρ : ℂ) (hρ : ρ ∈ (gPoly ν N').roots) :
    ‖ρ⁻¹‖ ≤ τ := by
  have hg0 : gPoly ν N' ≠ 0 := fun h => by simpa [h] using gPoly_coeff_zero ν N'
  have hroot : ∑ i ∈ Finset.range (N' + 1), Ring.choose (-(ν : ℂ)⁻¹) i * (-ρ ^ 2) ^ i = 0 := by
    rw [← gPoly_eval]
    exact (mem_roots hg0).1 hρ
  have hρ0 : ρ ≠ 0 := by
    rintro rfl
    rw [Finset.sum_range_succ'] at hroot
    simp at hroot
  by_contra hlt
  rw [not_le, norm_inv] at hlt
  have hρn : 0 < ‖ρ‖ := norm_pos_iff.2 hρ0
  have hρlt : ‖ρ‖ < τ⁻¹ := (lt_inv_comm₀ hτ0 hρn).1 hlt
  have hw : ‖-ρ ^ 2‖ ≤ τ⁻¹ ^ 2 := by
    rw [norm_neg, norm_pow]
    exact pow_le_pow_left₀ (norm_nonneg _) hρlt.le 2
  have hB : 1 ≤ τ⁻¹ ^ 2 := one_le_pow₀ ((one_le_inv₀ hτ0).2 hτ1)
  have h1 := one_le_of_root N' (Ring.choose (-(ν : ℂ)⁻¹)) (ν : ℝ)⁻¹ (τ⁻¹ ^ 2) hB
    (Ring.choose_zero_right _) (fun i hi => norm_choose_le ν hν i hi) (-ρ ^ 2) hw hroot
  have hν0 : (0 : ℝ) < ν := by exact_mod_cast hν
  have h2 : (N' : ℝ) * (τ⁻¹ ^ 2) ^ N' * (ν : ℝ)⁻¹ < 1 := by
    rw [← div_eq_mul_inv, div_lt_one hν0]
    exact hlarge
  linarith

                                       

                                                                                                  
                       
private theorem eq_prod_one_sub_inv_roots (p : ℂ[X]) (h0 : p.coeff 0 = 1) :
    p = (p.roots.map fun ρ => 1 - C ρ⁻¹ * X).prod := by
  have hp : p ≠ 0 := fun h => by simp [h] at h0
  have hne : ∀ ρ ∈ p.roots, ρ ≠ 0 := by
    intro ρ hρ hρ0
    rw [mem_roots hp, IsRoot.def, hρ0, ← coeff_zero_eq_eval_zero, h0] at hρ
    exact one_ne_zero hρ
  have h1 := C_leadingCoeff_mul_prod_multiset_X_sub_C
    (IsAlgClosed.card_roots_eq_natDegree (p := p))
  have h2 : (p.roots.map fun a => X - C a).prod
      = C (p.roots.map fun a => -a).prod * (p.roots.map fun ρ => 1 - C ρ⁻¹ * X).prod := by
    rw [map_multiset_prod C, Multiset.map_map, ← Multiset.prod_map_mul]
    refine congrArg Multiset.prod (Multiset.map_congr rfl fun a ha => ?_)
    simp only [Function.comp_apply]
    calc X - C a = -C a + C (a * a⁻¹) * X := by
          rw [mul_inv_cancel₀ (hne a ha), C_1, one_mul, neg_add_eq_sub]
      _ = C (-a) * (1 - C a⁻¹ * X) := by rw [C_mul, C_neg]; ring
  have h3 : ((p.roots.map fun ρ => 1 - C ρ⁻¹ * X).prod).coeff 0 = 1 := by
    rw [coeff_zero_multiset_prod]
    refine Multiset.prod_eq_one fun x hx => ?_
    obtain ⟨f, hf, rfl⟩ := Multiset.mem_map.1 hx
    obtain ⟨ρ, _, rfl⟩ := Multiset.mem_map.1 hf
    simp
  have h4 : p = C (p.leadingCoeff * (p.roots.map fun a => -a).prod)
      * (p.roots.map fun ρ => 1 - C ρ⁻¹ * X).prod := by
    rw [C_mul, mul_assoc, ← h2]
    exact h1.symm
  have h5 : p.leadingCoeff * (p.roots.map fun a => -a).prod = 1 := by
    have := congrArg (fun f : ℂ[X] => f.coeff 0) h4
    simp only [coeff_C_mul, h3, h0, mul_one] at this
    exact this.symm
  rw [h5, C_1, one_mul] at h4
  exact h4

                                                                     

                                                            
private def RootsGood (r : ℝ) (p : ℂ[X]) : Prop :=
  ∃ l : List ℂ, (∀ v ∈ l, ‖v‖ ≤ r) ∧ p = (l.map fun v => (1 - C v * X : ℂ[X])).prod

private theorem rootsGood_one (r : ℝ) : RootsGood r 1 := ⟨[], by simp, by simp⟩

private theorem rootsGood_mul {r : ℝ} {p q : ℂ[X]} (hp : RootsGood r p) (hq : RootsGood r q) :
    RootsGood r (p * q) := by
  obtain ⟨l, hl, rfl⟩ := hp
  obtain ⟨m, hm, rfl⟩ := hq
  refine ⟨l ++ m, ?_, by simp⟩
  intro v hv
  rcases List.mem_append.1 hv with h | h
  · exact hl v h
  · exact hm v h

private theorem rootsGood_pow {r : ℝ} {p : ℂ[X]} (hp : RootsGood r p) (m : ℕ) :
    RootsGood r (p ^ m) := by
  induction m with
  | zero => simpa using rootsGood_one r
  | succ m ih => rw [pow_succ]; exact rootsGood_mul ih hp

private theorem rootsGood_multiset {r : ℝ} (s : Multiset ℂ) (hs : ∀ v ∈ s, ‖v‖ ≤ r) :
    RootsGood r (s.map fun v => (1 - C v * X : ℂ[X])).prod :=
  ⟨s.toList, fun v hv => hs v (Multiset.mem_toList.1 hv), by
    rw [← Multiset.prod_coe, ← Multiset.map_coe, Multiset.coe_toList]⟩

                    

                                                                                
theorem exists_multipliers (q : ℕ) (r : ℝ) (hr : 0 < r) :
    ∃ d : ℕ, 2 * q ≤ d ∧ 1 ≤ d ∧ ∃ u : Fin (d + 1) → ℂ, u 0 = -1 ∧ u (Fin.last d) = 1 ∧
      (∀ t, t ≠ 0 → t ≠ Fin.last d → ‖u t‖ ≤ r) ∧
      (X : ℂ[X]) ^ q ∣ (∏ t, (1 - C (u t) * X)) - 1 := by
                                                                                
  obtain ⟨τ, hτ0, hτ1, hτr⟩ : ∃ τ : ℝ, 0 < τ ∧ τ ≤ 1 ∧ τ ≤ r :=
    ⟨min r 1, lt_min hr one_pos, min_le_right _ _, min_le_left _ _⟩
                                                                                                        
  obtain ⟨N', hqN⟩ : ∃ N' : ℕ, q ≤ 2 * (N' + 1) := ⟨(q - 1) / 2, by omega⟩
                                  
  obtain ⟨ν, hν1, hlarge⟩ : ∃ ν : ℕ, 1 ≤ ν ∧ (N' : ℝ) * (τ⁻¹ ^ 2) ^ N' < ν := by
    refine ⟨⌊(N' : ℝ) * (τ⁻¹ ^ 2) ^ N'⌋₊ + 1, Nat.le_add_left 1 _, ?_⟩
    push_cast
    exact Nat.lt_floor_add_one _
  have hν0 : ν ≠ 0 := by omega
                                                
  have hfac := eq_prod_one_sub_inv_roots (gPoly ν N') (gPoly_coeff_zero ν N')
  have hgood : RootsGood τ (gPoly ν N') := by
    have hmap : ((gPoly ν N').roots.map fun ρ => 1 - C ρ⁻¹ * X)
        = (((gPoly ν N').roots.map (·⁻¹)).map fun v => (1 - C v * X : ℂ[X])) := by
      rw [Multiset.map_map]; rfl
    rw [hfac, hmap]
    refine rootsGood_multiset _ fun v hv => ?_
    obtain ⟨ρ, hρ, rfl⟩ := Multiset.mem_map.1 hv
    exact gPoly_inv_root_le ν N' hν1 τ hτ0 hτ1 hlarge ρ hρ
                                    
  obtain ⟨l, hl, hlprod⟩ := rootsGood_pow hgood ν
                                                                              
  obtain ⟨L, hLlen, hL, hLprod⟩ : ∃ L : List ℂ, 2 * q ≤ L.length + 1 ∧ (∀ v ∈ L, ‖v‖ ≤ r) ∧
      (L.map fun v => (1 - C v * X : ℂ[X])).prod = gPoly ν N' ^ ν := by
    refine ⟨l ++ List.replicate (2 * q - 1) 0, ?_, ?_, ?_⟩
    · simp only [List.length_append, List.length_replicate]; omega
    · intro v hv
      rcases List.mem_append.1 hv with h | h
      · exact (hl v h).trans hτr
      · rw [List.eq_of_mem_replicate h]; simpa using hr.le
    · rw [hlprod]; simp
                                                                             
  refine ⟨L.length + 1, by omega, by omega,
    Fin.cons (-1) (Fin.snoc (α := fun _ => ℂ) (fun i : Fin L.length => L[i.1]) 1), ?_, ?_, ?_, ?_⟩
  · simp
  · rw [← Fin.succ_last, Fin.cons_succ, Fin.snoc_last]
  · intro t
    refine Fin.cases ?_ (fun s => ?_) t
    · intro h; exact absurd rfl h
    · refine Fin.lastCases ?_ (fun i => ?_) s
      · intro _ h; exact absurd (Fin.succ_last _) h
      · intro _ _
        rw [Fin.cons_succ, Fin.snoc_castSucc]
        exact hL _ (List.getElem_mem _)
  · rw [Fin.prod_univ_succ, Fin.prod_univ_castSucc]
    simp only [Fin.cons_zero, Fin.cons_succ, Fin.snoc_castSucc, Fin.snoc_last]
    rw [Fin.prod_univ_fun_getElem L (fun v => (1 - C v * X : ℂ[X])), hLprod]
    refine (pow_dvd_pow X hqN).trans ?_
    convert gPoly_dvd ν N' hν0 using 1
    rw [C_neg, C_1]
    ring

end IspMinimal

  
                                                       
                                                                   
                                   
  
import Minimal.Lemma2
import Minimal.Tower

   
                                              

                                                                                                               
                                                                                                           
                                                                                                                  
                                                                                                 
                                                                     
                                                                                     

                                                                                                          
                                                                                                      
                                                                                                            
                                                                                                   
                                                                                                        
                                            
  

open Polynomial Module
open scoped InnerProductSpace

noncomputable section

namespace IspMinimal

                                                                                                 
                                                            
structure Level where
  K : Type
  [nacg : NormedAddCommGroup K]
  [ips : InnerProductSpace ℂ K]
  [fd : FiniteDimensional ℂ K]
  T : K →L[ℂ] K
  q : ℕ
  one_le_q : 1 ≤ q
  block : IsBlock T q
  τ : ℝ
  μ : ℝ
  μmin : ℝ
  τ_pos : 0 < τ
  μ_pos : 0 < μ
  μmin_pos : 0 < μmin
  μmin_le : μmin ≤ μ
  norm_T : ‖T‖ + τ ≤ 1

attribute [instance] Level.nacg Level.ips Level.fd

                                                
def baseLevel : Level where
  K := ℂ
  T := 0
  q := 1
  one_le_q := le_rfl
  block := by
    refine isBlock_of_cyclic (x0 := (1 : ℂ)) (Module.finrank_self ℂ) (by simp) fun ξ => ⟨C ξ, ?_⟩
    rw [aeval_C, Algebra.algebraMap_eq_smul_one]
    simp
  τ := 1
  μ := 1
  μmin := 1
  τ_pos := one_pos
  μ_pos := one_pos
  μmin_pos := one_pos
  μmin_le := le_rfl
  norm_T := by simp

                                                                                                      
                                                            
structure Link (n : ℕ) (a b : Level) where
  V : a.K →ₗᵢ[ℂ] b.K
  Vm : b.K →L[ℂ] a.K
  Vp : b.K →L[ℂ] a.K
  τ_half : b.τ ≤ a.τ / 2
  γ_le : 24 * Lconst a.T * b.τ ≤ (1 / 2) ^ (n + 3) * a.μmin
  μmin_eq : b.μmin = min a.μmin b.μ
  inter : ∀ v : a.K, ‖b.T (V v) - V (a.T v)‖ ≤ b.τ * ‖v‖
  aeval_le : ∀ p : ℂ[X], ‖aeval b.T p‖ ≤ ‖aeval a.T p‖ + ell p * b.τ
  Vm_V : ∀ v : a.K, Vm (V v) = v
  Vp_V : ∀ v : a.K, Vp (V v) = v
  pyth : ∀ v : b.K, (‖Vm v‖ ^ 2 + ‖Vp v‖ ^ 2) / 2 ≤ ‖v‖ ^ 2
  reach : ∀ v w : b.K, ‖v‖ ≤ 2 → ‖w‖ ≤ 2 → 1 / 2 ≤ ‖Vm v‖ → 1 / 2 ≤ ‖Vp w‖ →
    ∃ A ∈ I1 b.T, b.μ ≤ (⟪w, A v⟫_ℂ).re
  split : ∀ Ap Am : a.K →L[ℂ] a.K, Ap ∈ I1 a.T → Am ∈ I1 a.T →
    ∃ G ∈ I1 b.T, ∀ v w : b.K,
      ‖⟪w, G v⟫_ℂ - (⟪Vp w, Ap (Vp v)⟫_ℂ + ⟪Vm w, Am (Vm v)⟫_ℂ) / 2‖
        ≤ 24 * Lconst a.T * b.τ * ‖v‖ * ‖w‖
  rank_lt : finrank ℂ a.K < finrank ℂ b.K

                                                                                                    
                                                                                          
theorem Level.exists_next (a : Level) (n : ℕ) : Nonempty (Σ b : Level, Link n a b) := by
  have hL := one_le_Lconst a.T
  have hτ := a.τ_pos
  have hμ := a.μmin_pos
                                                                                
  set τ' : ℝ := min (a.τ / 2) ((1 / 2) ^ (n + 3) * a.μmin / (24 * Lconst a.T)) with hτ'
  have hτ'0 : 0 < τ' := lt_min (by positivity) (by positivity)
  have hτ'1 : τ' ≤ a.τ / 2 := min_le_left _ _
  have hτ'2 : 24 * Lconst a.T * τ' ≤ (1 / 2) ^ (n + 3) * a.μmin := by
    have := min_le_right (a.τ / 2) ((1 / 2) ^ (n + 3) * a.μmin / (24 * Lconst a.T))
    rw [le_div_iff₀ (by positivity)] at this
    linarith
  have hn : ‖a.T‖ + τ' ≤ 1 := by linarith [a.norm_T]
              
  obtain ⟨d, hd2, S, μ', hμ', hblock, ha, hS1, hreach, hsplit⟩ :=
    lemma2 a.T a.q a.block a.one_le_q τ' hτ'0 hn
  have hd1 : 1 ≤ d := by omega
  have ht1 : ‖a.T‖ ≤ 1 := by linarith
  have hx1 : ‖lift d a.T‖ ≤ 1 := (norm_lift_le _).trans ht1
  let b : Level :=
    { K := Pw d a.K, T := S, q := a.q * (d + 1), one_le_q := by nlinarith [a.one_le_q]
      block := hblock, τ := τ', μ := μ', μmin := min a.μmin μ', τ_pos := hτ'0, μ_pos := hμ'
      μmin_pos := lt_min hμ hμ', μmin_le := min_le_right _ _
      norm_T := by
        have := norm_le_norm_add_norm_sub' S (lift d a.T)
        have := norm_lift_le (d := d) a.T
        linarith [a.norm_T] }
  refine ⟨⟨b, ⟨⟨(Vmap d a.K).toLinearMap, norm_Vmap hd1⟩, Vminus d a.K, Vplus d a.K, hτ'1, hτ'2, rfl,
    ?_, ?_, ?_, ?_, ?_, hreach, ?_, ?_⟩⟩⟩
  ·                                                   
    intro v
    change ‖S (Vmap d a.K v) - Vmap d a.K (a.T v)‖ ≤ τ' * ‖v‖
    rw [← lift_Vmap, ← sub_apply]
    refine ((S - lift d a.T).le_opNorm _).trans ?_
    rw [norm_Vmap hd1]
    exact mul_le_mul_of_nonneg_right ha (norm_nonneg _)
  ·                                                     
    intro p
    have h1 := norm_le_norm_add_norm_sub' (aeval S p) (aeval (lift d a.T) p)
    have h2 := norm_aeval_sub_le S (lift d a.T) hS1 hx1 p
    have h3 : ‖aeval (lift d a.T) p‖ ≤ ‖aeval a.T p‖ := by
      rw [aeval_lift]; exact norm_lift_le _
    have h4 := mul_le_mul_of_nonneg_left ha (ell_nonneg p)
    change ‖aeval S p‖ ≤ ‖aeval a.T p‖ + ell p * τ'
    linarith
  · exact fun v => Vminus_Vmap hd1 v
  · exact fun v => Vplus_Vmap hd1 v
  · exact fun v => pyth_V hd1 v
  ·                           
    intro Ap Am hAp hAm
    obtain ⟨G, hG, hGn⟩ := hsplit Ap Am hAp hAm
    refine ⟨G, hG, fun v w => ?_⟩
    change ‖⟪w, G v⟫_ℂ - (⟪Vplus d a.K w, Ap (Vplus d a.K v)⟫_ℂ +
      ⟪Vminus d a.K w, Am (Vminus d a.K v)⟫_ℂ) / 2‖ ≤ 24 * Lconst a.T * τ' * ‖v‖ * ‖w‖
    rw [← inner_sepOp_V hd1, ← inner_sub_right, ← sub_apply]
    refine (norm_inner_le_norm _ _).trans ?_
    have := (G - sepOp d Ap Am).le_opNorm v
    have h2 : ‖G - sepOp d Ap Am‖ * ‖v‖ ≤ 24 * Lconst a.T * τ' * ‖v‖ :=
      mul_le_mul_of_nonneg_right hGn (norm_nonneg _)
    nlinarith [norm_nonneg w, norm_nonneg v]
  ·        
    change finrank ℂ a.K < finrank ℂ (Pw d a.K)
    rw [finrank_Pw, a.block.finrank_eq]
    nlinarith [a.one_le_q]

                                            
def levelSeq : ℕ → Level
  | 0 => baseLevel
  | n + 1 => (Classical.choice ((levelSeq n).exists_next n)).1

                                            
def linkSeq (n : ℕ) : Link n (levelSeq n) (levelSeq (n + 1)) :=
  (Classical.choice ((levelSeq n).exists_next n)).2

theorem μmin_le_μ (k n : ℕ) (h : k ≤ n) : (levelSeq n).μmin ≤ (levelSeq k).μ := by
  induction n with
  | zero =>
    obtain rfl : k = 0 := Nat.le_zero.mp h
    exact (levelSeq 0).μmin_le
  | succ n ih =>
    rcases Nat.lt_or_eq_of_le h with h1 | rfl
    · have : (levelSeq (n + 1)).μmin = min (levelSeq n).μmin (levelSeq (n + 1)).μ :=
        (linkSeq n).μmin_eq
      rw [this]
      exact (min_le_left _ _).trans (ih (Nat.lt_succ_iff.mp h1))
    · exact (levelSeq (n + 1)).μmin_le

                                                                                           
def tower : Tower where
  K := fun n => (levelSeq n).K
  T := fun n => (levelSeq n).T
  V := fun n => (linkSeq n).V
  Vm := fun n => (linkSeq n).Vm
  Vp := fun n => (linkSeq n).Vp
  τ := fun n => (levelSeq n).τ
  μ := fun n => (levelSeq n).μ
  τ_pos := fun n => (levelSeq n).τ_pos
  μ_pos := fun n => (levelSeq n).μ_pos
  τ_zero := rfl
  μ_zero := rfl
  τ_half := fun n => (linkSeq n).τ_half
  γ_le := fun n k hk => (linkSeq n).γ_le.trans
    (mul_le_mul_of_nonneg_left (μmin_le_μ k n hk) (by positivity))
  norm_T := fun n => by
    have := (levelSeq n).norm_T
    have := (linkSeq n).τ_half
    have := (levelSeq (n + 1)).τ_pos
    linarith
  inter := fun n => (linkSeq n).inter
  aeval_le := fun n => (linkSeq n).aeval_le
  Vm_V := fun n => (linkSeq n).Vm_V
  Vp_V := fun n => (linkSeq n).Vp_V
  pyth := fun n => (linkSeq n).pyth
  reach := fun n => (linkSeq n).reach
  split := fun n => (linkSeq n).split
  rank_lt := fun n => (linkSeq n).rank_lt

theorem exists_tower : Nonempty Tower := ⟨tower⟩

end IspMinimal

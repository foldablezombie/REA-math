import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt2_test1 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-v1) - (v0 * v2))
    let v4 : Rat := (v1 * v3)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (max (max v4 (-v4)) (max v5 (-v5)))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test1
theorem run1_fork1_alt2_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-v1) - (v0 * v2))
    let v4 : Rat := (v1 * v3)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (max (max v4 (-v4)) (max v5 (-v5)))
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 8) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test2
theorem run1_fork1_alt3_test1 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((-v1) - (v0 * v2))
    let v4 : Rat := ((((((1 : Rat) / 1) + v1) * (((1 : Rat) / 1) + v3)) + ((((2 : Rat) / 1) * v0) * v2)) / ((2 : Rat) / 1))
    let v5 : Rat := (((v0 * (((1 : Rat) / 1) + v3)) + (v2 * (((1 : Rat) / 1) + v1))) / ((2 : Rat) / 1))
    let v6 : Rat := (max (max v4 (-v4)) (max v5 (-v5)))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test1
theorem run1_fork1_alt3_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-v1) - (v0 * v2))
    let v4 : Rat := ((((((1 : Rat) / 1) + v1) * (((1 : Rat) / 1) + v3)) + ((((2 : Rat) / 1) * v0) * v2)) / ((2 : Rat) / 1))
    let v5 : Rat := (((v0 * (((1 : Rat) / 1) + v3)) + (v2 * (((1 : Rat) / 1) + v1))) / ((2 : Rat) / 1))
    let v6 : Rat := (max (max v4 (-v4)) (max v5 (-v5)))
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((7 : Rat) / 16) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test2
theorem run1_fork1_alt4_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((-v1) - (v0 * v2))
    let v4 : Rat := (((v0 * v3) + (v1 * v2)) + ((1 : Rat) / 1))
    let v5 : Rat := ((v3 + (v0 * v2)) + v1)
    let v6 : Rat := (max (max v4 (-v4)) (max v5 (-v5)))
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 8) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt4_test2
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((v0 * v1) - ((1 : Rat) / 1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := (((1 : Rat) / 1) / v0)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := (((v0 * v2) + (((v0 * (v0 - ((1 : Rat) / 1))) * (v1 ^ (2 : Nat))) / ((2 : Rat) / 1))) - (v0 * v1))
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test2
theorem run1_fork2_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := (v2 ^ (2 : Nat))
    let lhs : Rat := v3
    let rhs : Rat := (v1 ^ (4 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test3
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := (((1 : Rat) / 1) / v0)
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := (((v0 * v2) + (((v0 * (v0 - ((1 : Rat) / 1))) * (v1 ^ (2 : Nat))) / ((2 : Rat) / 1))) - (v0 * v1))
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 4) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork2_alt3_test3 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := v2
    let lhs : Rat := v3
    let rhs : Rat := (v1 ^ (4 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test3
theorem run1_fork2_alt4_test3 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((v0 + ((1 : Rat) / 1)) / (((2 : Rat) / 1) * (v0 ^ (2 : Nat))))
    let v3 : Rat := v2
    let lhs : Rat := v3
    let rhs : Rat := (v1 ^ (4 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt4_test3
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / ((384 : Rat) / 1))
    let v3 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let lhs : Rat := v3
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((1 : Rat) / 32) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / ((384 : Rat) / 1))
    let v3 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let v6 : Rat := (((v4 * (((1 : Rat) / 1) + v5)) * (((1 : Rat) / 1) + (v5 ^ (2 : Nat)))) * (((1 : Rat) / 1) + (v5 ^ (4 : Nat))))
    let lhs : Rat := v6
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 2) ∧ rhs = ((1 : Rat) / 32) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test2
theorem run1_fork3_alt1_test3 :
    let v0 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v1 : Rat := (((2 : Rat) / 1) * v0)
    let lhs : Rat := v1
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test3
theorem run1_fork3_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / ((384 : Rat) / 1))
    let v3 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let lhs : Rat := v4
    let rhs : Rat := (((((1 : Rat) / 1) - v5) * v0) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test4
theorem run1_fork3_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / (((384 : Rat) / 1) * v1))
    let v3 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let lhs : Rat := v3
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((1 : Rat) / 32) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test1
theorem run1_fork3_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / (((384 : Rat) / 1) * v1))
    let v3 : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let v6 : Rat := (((v4 * (((1 : Rat) / 1) + v5)) * (((1 : Rat) / 1) + (v5 ^ (2 : Nat)))) * (((1 : Rat) / 1) + (v5 ^ (4 : Nat))))
    let lhs : Rat := v6
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((255 : Rat) / 2048) ∧ rhs = ((1 : Rat) / 32) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test2
theorem run1_fork3_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / (((384 : Rat) / 1) * v1))
    let v3 : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let lhs : Rat := v4
    let rhs : Rat := (((((1 : Rat) / 1) - v5) * v0) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((1 : Rat) / 128) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test4
theorem run1_fork3_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (min (((1 : Rat) / 1) / ((384 : Rat) / 1)) (v0 / (((384 : Rat) / 1) * v1)))
    let v3 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let v6 : Rat := (((v4 * (((1 : Rat) / 1) + v5)) * (((1 : Rat) / 1) + (v5 ^ (2 : Nat)))) * (((1 : Rat) / 1) + (v5 ^ (4 : Nat))))
    let lhs : Rat := v6
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 32) ∧ rhs = ((1 : Rat) / 32) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test2
theorem run1_fork3_alt3_test3 :
    let v0 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v1 : Rat := (((2 : Rat) / 1) * v0)
    let lhs : Rat := v1
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs < rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test3
theorem run1_fork3_alt3_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (min (((1 : Rat) / 1) / ((384 : Rat) / 1)) (v0 / (((384 : Rat) / 1) * v1)))
    let v3 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v4 : Rat := ((((24 : Rat) / 1) * v1) * v2)
    let v5 : Rat := (((2 : Rat) / 1) * v3)
    let lhs : Rat := v4
    let rhs : Rat := (((((1 : Rat) / 1) - v5) * v0) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 256) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test4
end REA

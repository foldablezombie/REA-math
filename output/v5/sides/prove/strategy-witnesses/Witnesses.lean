import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (v1 / (((2 : Rat) / 1) - v2))
    let v4 : Rat := ((v0 - v3) / (((2 : Rat) / 1) - v2))
    let v5 : Rat := ((v4 ^ (2 : Nat)) + (v3 ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((5 : Rat) / 4) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt2_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := v0
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((v0 - ((((2 : Rat) / 1) - v2) * v4)) - v3)
    let v6 : Rat := (v1 - ((((2 : Rat) / 1) - v2) * v3))
    let v7 : Rat := (((((2 : Rat) / 1) + v2) * v5) + v6)
    let lhs : Rat := (max (max v5 (-v5)) (max v7 (-v7)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 2) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test2
theorem run1_fork1_alt3_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (v1 / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 - v3) / ((2 : Rat) / 1))
    let v5 : Rat := ((v0 - ((((2 : Rat) / 1) - v2) * v4)) - v3)
    let v6 : Rat := (v1 - ((((2 : Rat) / 1) - v2) * v3))
    let v7 : Rat := (((((2 : Rat) / 1) + v2) * v5) + v6)
    let lhs : Rat := (max (max v5 (-v5)) (max v7 (-v7)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((5 : Rat) / 8) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test2
theorem run1_fork2_alt1_test4 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 2)
    let v4 : Rat := (v2 / (((2 : Rat) / 1) * v0))
    let v5 : Rat := (((v1 / v0) - v4) / ((2 : Rat) / 1))
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 2) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test4
theorem run1_fork2_alt2_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((1 : Rat) / 4)
    let v4 : Rat := (v1 / v0)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := (((v0 / ((2 : Rat) / 1)) * v7) + (((v0 / ((2 : Rat) / 1)) * ((v0 / ((2 : Rat) / 1)) - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + ((v0 / ((2 : Rat) / 1)) * v7)) + (((v0 / ((2 : Rat) / 1)) ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((5 : Rat) / 16) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test3
theorem run1_fork2_alt2_test4 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 4)
    let v4 : Rat := (v1 / v0)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 8) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test4
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (v2 / v0)
    let v4 : Rat := ((v1 / v0) - v3)
    let v5 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v4)) - v3)
    let lhs : Rat := (max v5 (-v5))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 8) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork2_alt3_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((1 : Rat) / 4)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := ((v1 / v0) - v4)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := (((v0 / ((2 : Rat) / 1)) * v7) + (((v0 / ((2 : Rat) / 1)) * ((v0 / ((2 : Rat) / 1)) - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + ((v0 / ((2 : Rat) / 1)) * v7)) + (((v0 / ((2 : Rat) / 1)) ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((5 : Rat) / 16) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test3
theorem run1_fork2_alt3_test4 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 4)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := ((v1 / v0) - v4)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 8) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test4
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((v1 / v0) - v2)
    let v4 : Rat := ((v0 ^ (2 : Nat)) * (v3 ^ (2 : Nat)))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt1_test2 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v2 / v0)
    let v4 : Rat := ((v1 / v0) - v2)
    let v5 : Rat := ((v0 ^ (2 : Nat)) * ((v4 ^ (2 : Nat)) + (v3 ^ (2 : Nat))))
    let lhs : Rat := v5
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((2 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test2
theorem run1_fork3_alt2_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (v1 / (v0 ^ (2 : Nat)))
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (((v1 / (v0 ^ (2 : Nat))) - (v4 / v0)) - v3)
    let v6 : Rat := ((v2 / (v0 ^ (2 : Nat))) - (v3 / v0))
    let v7 : Rat := ((v0 ^ (2 : Nat)) * ((v5 ^ (2 : Nat)) + (v6 ^ (2 : Nat))))
    let lhs : Rat := v7
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((9 : Rat) / 16) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test3
theorem run1_fork3_alt3_test1 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((2 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v2 / (((2 : Rat) / 1) * (v0 ^ (2 : Nat))))
    let v4 : Rat := (((v1 / (v0 ^ (2 : Nat))) - v3) / ((2 : Rat) / 1))
    let v5 : Rat := ((v0 ^ (2 : Nat)) * (v4 ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((25 : Rat) / 64) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test1
theorem run1_fork3_alt3_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (v2 / (((2 : Rat) / 1) * (v0 ^ (2 : Nat))))
    let v4 : Rat := (((v1 / (v0 ^ (2 : Nat))) - v3) / ((2 : Rat) / 1))
    let v5 : Rat := (((v1 / (v0 ^ (2 : Nat))) - (v4 / v0)) - v3)
    let v6 : Rat := ((v2 / (v0 ^ (2 : Nat))) - (v3 / v0))
    let v7 : Rat := ((v0 ^ (2 : Nat)) * ((v5 ^ (2 : Nat)) + (v6 ^ (2 : Nat))))
    let lhs : Rat := v7
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((261 : Rat) / 1024) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test3
theorem run2_fork1_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((3 : Rat) / 2)
    let v3 : Rat := (v1 / (((2 : Rat) / 1) - v2))
    let v4 : Rat := ((v0 - v3) / (((2 : Rat) / 1) - v2))
    let v5 : Rat := ((v4 ^ (2 : Nat)) + (v3 ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((2 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork1_alt1_test1
theorem run2_fork1_alt2_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := v0
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((v0 - ((((2 : Rat) / 1) - v2) * v4)) - v3)
    let v6 : Rat := (v1 - ((((2 : Rat) / 1) - v2) * v3))
    let v7 : Rat := (((((2 : Rat) / 1) + v2) * v5) + v6)
    let lhs : Rat := (max (max v5 (-v5)) (max v7 (-v7)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork1_alt2_test2
theorem run2_fork1_alt3_test2 :
    let v0 : Rat := ((-1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v1 / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 - v3) / ((2 : Rat) / 1))
    let v5 : Rat := ((v0 - ((((2 : Rat) / 1) - v2) * v4)) - v3)
    let v6 : Rat := (v1 - ((((2 : Rat) / 1) - v2) * v3))
    let v7 : Rat := (((((2 : Rat) / 1) + v2) * v5) + v6)
    let lhs : Rat := (max (max v5 (-v5)) (max v7 (-v7)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 8) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork1_alt3_test2
theorem run2_fork2_alt1_test4 :
    let v0 : Rat := ((6 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 2)
    let v4 : Rat := (v2 / (((2 : Rat) / 1) * v0))
    let v5 : Rat := (((v1 / v0) - v4) / ((2 : Rat) / 1))
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 2) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test4
theorem run2_fork2_alt2_test3 :
    let v0 : Rat := ((6 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((1 : Rat) / 4)
    let v4 : Rat := (v1 / v0)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := (((v0 / ((2 : Rat) / 1)) * v7) + (((v0 / ((2 : Rat) / 1)) * ((v0 / ((2 : Rat) / 1)) - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + ((v0 / ((2 : Rat) / 1)) * v7)) + (((v0 / ((2 : Rat) / 1)) ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((5 : Rat) / 16) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test3
theorem run2_fork2_alt2_test4 :
    let v0 : Rat := ((6 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 4)
    let v4 : Rat := (v1 / v0)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((7 : Rat) / 24) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test4
theorem run2_fork2_alt3_test3 :
    let v0 : Rat := ((6 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((1 : Rat) / 4)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := ((v1 / v0) - v4)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := (((v0 / ((2 : Rat) / 1)) * v7) + (((v0 / ((2 : Rat) / 1)) * ((v0 / ((2 : Rat) / 1)) - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + ((v0 / ((2 : Rat) / 1)) * v7)) + (((v0 / ((2 : Rat) / 1)) ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((5 : Rat) / 16) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test3
theorem run2_fork2_alt3_test4 :
    let v0 : Rat := ((6 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 2)
    let v3 : Rat := ((-1 : Rat) / 4)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := ((v1 / v0) - v4)
    let v6 : Rat := (((v1 / v0) - (((2 : Rat) / 1) * v5)) - v4)
    let v7 : Rat := ((v2 / v0) - (((2 : Rat) / 1) * v4))
    let v8 : Rat := (v3 / (v0 ^ (2 : Nat)))
    let v9 : Rat := ((v0 * v7) + ((v0 * (v0 - ((1 : Rat) / 1))) * v8))
    let v10 : Rat := ((v6 + (v0 * v7)) + ((v0 ^ (2 : Nat)) * v8))
    let lhs : Rat := (max (max v9 (-v9)) (max v10 (-v10)))
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((7 : Rat) / 24) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test4
theorem run2_fork3_alt1_test1 :
    let v0 : Rat := ((16 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((v1 / v0) - v2)
    let v4 : Rat := ((v0 ^ (2 : Nat)) * (v3 ^ (2 : Nat)))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((225 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test1
theorem run2_fork3_alt1_test2 :
    let v0 : Rat := ((16 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v2 / v0)
    let v4 : Rat := ((v1 / v0) - v2)
    let v5 : Rat := ((v0 ^ (2 : Nat)) * ((v4 ^ (2 : Nat)) + (v3 ^ (2 : Nat))))
    let lhs : Rat := v5
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((226 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test2
theorem run2_fork3_alt2_test3 :
    let v0 : Rat := ((16 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (v1 / (v0 ^ (2 : Nat)))
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (((v1 / (v0 ^ (2 : Nat))) - (v4 / v0)) - v3)
    let v6 : Rat := ((v2 / (v0 ^ (2 : Nat))) - (v3 / v0))
    let v7 : Rat := ((v0 ^ (2 : Nat)) * ((v5 ^ (2 : Nat)) + (v6 ^ (2 : Nat))))
    let lhs : Rat := v7
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((289 : Rat) / 65536) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt2_test3
theorem run2_fork3_alt3_test1 :
    let v0 : Rat := ((16 : Rat) / 1)
    let v1 : Rat := ((2 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v2 / (((2 : Rat) / 1) * (v0 ^ (2 : Nat))))
    let v4 : Rat := (((v1 / (v0 ^ (2 : Nat))) - v3) / ((2 : Rat) / 1))
    let v5 : Rat := ((v0 ^ (2 : Nat)) * (v4 ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((25 : Rat) / 4096) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test1
theorem run2_fork3_alt3_test3 :
    let v0 : Rat := ((16 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (v2 / (((2 : Rat) / 1) * (v0 ^ (2 : Nat))))
    let v4 : Rat := (((v1 / (v0 ^ (2 : Nat))) - v3) / ((2 : Rat) / 1))
    let v5 : Rat := (((v1 / (v0 ^ (2 : Nat))) - (v4 / v0)) - v3)
    let v6 : Rat := ((v2 / (v0 ^ (2 : Nat))) - (v3 / v0))
    let v7 : Rat := ((v0 ^ (2 : Nat)) * ((v5 ^ (2 : Nat)) + (v6 ^ (2 : Nat))))
    let lhs : Rat := v7
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    lhs = ((4805 : Rat) / 1048576) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test3
end REA

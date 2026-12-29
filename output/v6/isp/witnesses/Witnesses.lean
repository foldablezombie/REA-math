import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((0 : Rat) / 1)
    let v9 : Rat := ((0 : Rat) / 1)
    let v10 : Rat := (v0 * v6)
    let v11 : Rat := ((v0 * v7) + (v1 * v6))
    let v12 : Rat := (((v0 * v8) + (v1 * v7)) + (v2 * v6))
    let v13 : Rat := (((v0 * v9) + (v1 * v8)) + (v2 * v7))
    let v14 : Rat := (((v10 + (v3 * v11)) + (v4 * v12)) + (v5 * v13))
    let lhs : Rat := v14
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt1_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (v0 * v1)
    let lhs : Rat := v2
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((-2 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test2
theorem run1_fork1_alt1_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((v0 * v6) + (v1 * v5))
    let v9 : Rat := (((v0 * v7) + (v1 * v6)) + (v2 * v5))
    let lhs : Rat := (((v8 - v3) ^ (2 : Nat)) + ((v9 - v4) ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test3
theorem run1_fork1_alt1_test4 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := (((v0 * v6) + (v1 * v5)) + (v2 * v4))
    let lhs : Rat := v7
    let rhs : Rat := v3
    lhs = ((0 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test4
theorem run1_fork1_alt2_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((1 : Rat) / 1) / v0)
    let v7 : Rat := (v3 / v0)
    let v8 : Rat := (v4 / v0)
    let v9 : Rat := (v5 / v0)
    let v10 : Rat := (v0 * v6)
    let v11 : Rat := ((v0 * v7) + (v1 * v6))
    let v12 : Rat := (((v0 * v8) + (v1 * v7)) + (v2 * v6))
    let v13 : Rat := (((v0 * v9) + (v1 * v8)) + (v2 * v7))
    let v14 : Rat := (((v10 + (v3 * v11)) + (v4 * v12)) + (v5 * v13))
    let lhs : Rat := v14
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test1
theorem run1_fork1_alt2_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := (((1 : Rat) / 1) / v0)
    let v6 : Rat := (v3 / v0)
    let v7 : Rat := (v4 / v0)
    let v8 : Rat := ((v0 * v6) + (v1 * v5))
    let v9 : Rat := (((v0 * v7) + (v1 * v6)) + (v2 * v5))
    let lhs : Rat := (((v8 - v3) ^ (2 : Nat)) + ((v9 - v4) ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 4) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test3
theorem run1_fork1_alt2_test4 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := (v3 / v0)
    let v7 : Rat := (v4 / v0)
    let v8 : Rat := (v5 / v0)
    let v9 : Rat := (((v0 * v8) + (v1 * v7)) + (v2 * v6))
    let lhs : Rat := v9
    let rhs : Rat := v5
    lhs = ((-2 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test4
theorem run1_fork1_alt3_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := (((1 : Rat) / 1) / v0)
    let v7 : Rat := ((v3 / v0) - (v1 / (v0 ^ (2 : Nat))))
    let v8 : Rat := ((v4 / v0) - (((v1 * v3) + v2) / (v0 ^ (2 : Nat))))
    let v9 : Rat := ((v5 / v0) - (((v1 * v4) + (v2 * v3)) / (v0 ^ (2 : Nat))))
    let v10 : Rat := (v0 * v6)
    let v11 : Rat := ((v0 * v7) + (v1 * v6))
    let v12 : Rat := (((v0 * v8) + (v1 * v7)) + (v2 * v6))
    let v13 : Rat := (((v0 * v9) + (v1 * v8)) + (v2 * v7))
    let v14 : Rat := (((v10 + (v3 * v11)) + (v4 * v12)) + (v5 * v13))
    let lhs : Rat := v14
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test1
theorem run1_fork1_alt3_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := (((1 : Rat) / 1) / v0)
    let v6 : Rat := ((v3 / v0) - (v1 / (v0 ^ (2 : Nat))))
    let v7 : Rat := ((v4 / v0) - (((v1 * v3) + v2) / (v0 ^ (2 : Nat))))
    let v8 : Rat := ((v0 * v6) + (v1 * v5))
    let v9 : Rat := (((v0 * v7) + (v1 * v6)) + (v2 * v5))
    let lhs : Rat := (((v8 - v3) ^ (2 : Nat)) + ((v9 - v4) ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 16) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test3
theorem run1_fork1_alt3_test4 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := ((v3 / v0) - (v1 / (v0 ^ (2 : Nat))))
    let v7 : Rat := ((v4 / v0) - (((v1 * v3) + v2) / (v0 ^ (2 : Nat))))
    let v8 : Rat := ((v5 / v0) - (((v1 * v4) + (v2 * v3)) / (v0 ^ (2 : Nat))))
    let v9 : Rat := (((v0 * v8) + (v1 * v7)) + (v2 * v6))
    let lhs : Rat := v9
    let rhs : Rat := v5
    lhs = ((-5 : Rat) / 4) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test4
theorem run1_fork2_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := (((v0 * v2) + (((v0 * (v0 - ((1 : Rat) / 1))) * (v1 ^ (2 : Nat))) / ((2 : Rat) / 1))) - (v0 * v1))
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test2
theorem run1_fork2_alt1_test4 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    let lhs : Rat := (v1 * v3)
    let rhs : Rat := ((v3 ^ (2 : Nat)) + v2)
    lhs = ((1 : Rat) / 4) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test4
theorem run1_fork2_alt2_test1 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    let v3 : Rat := ((v1 * v2) - ((1 : Rat) / 1))
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 4) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test1
theorem run1_fork2_alt2_test2 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    let v3 : Rat := (((1 : Rat) / 1) / (v0 ^ (4 : Nat)))
    let v4 : Rat := (((v1 * v3) + (((v1 * (v1 - ((1 : Rat) / 1))) * (v2 ^ (2 : Nat))) / ((2 : Rat) / 1))) - (v1 * v2))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 16) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test2
theorem run1_fork2_alt3_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := (v0 ^ (2 : Nat))
    let v2 : Rat := ((v1 + ((1 : Rat) / 1)) / (((2 : Rat) / 1) * (v1 ^ (2 : Nat))))
    let v3 : Rat := (((1 : Rat) / 1) / (v0 ^ (2 : Nat)))
    let lhs : Rat := v2
    let rhs : Rat := (v3 ^ (2 : Nat))
    lhs = ((5 : Rat) / 32) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test3
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((v0 ^ (2 : Nat)) * (v1 ^ (2 : Nat)))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt1_test3 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := ((1 : Rat) / 1)
    let v8 : Rat := ((0 : Rat) / 1)
    let v9 : Rat := ((v0 * v8) * (v3 + ((v0 * v7) * v2)))
    let v10 : Rat := ((v0 * v8) * v4)
    let v11 : Rat := (v0 * ((((v5 * v0) * v8) * v4) + (v6 * v1)))
    let v12 : Rat := (v0 * (((v5 + v7) * v1) + (v6 * v2)))
    let lhs : Rat := ((((v9 ^ (2 : Nat)) + (v10 ^ (2 : Nat))) + ((v11 - (v0 * v1)) ^ (2 : Nat))) + ((v12 - (v0 * v2)) ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((2 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test3
theorem run1_fork3_alt3_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((1 : Rat) / 1)
    let v9 : Rat := ((v0 * v8) * (v3 + ((v0 * v7) * v2)))
    let v10 : Rat := ((v0 * v8) * v4)
    let v11 : Rat := (v0 * ((((v5 * v0) * v8) * v4) + (v6 * v1)))
    let v12 : Rat := (v0 * (((v5 + v7) * v1) + (v6 * v2)))
    let v13 : Rat := ((v0 * v8) * (v11 + ((v0 * v7) * v10)))
    let v14 : Rat := ((v0 * v8) * v12)
    let v15 : Rat := (v0 * ((((v5 * v0) * v8) * v12) + (v6 * v9)))
    let v16 : Rat := (v0 * (((v5 + v7) * v9) + (v6 * v10)))
    let lhs : Rat := ((((v13 ^ (2 : Nat)) + (v14 ^ (2 : Nat))) + (v15 ^ (2 : Nat))) + (v16 ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((4 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test2
theorem run1_fork3_alt3_test3 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((1 : Rat) / 1)
    let v9 : Rat := ((v0 * v8) * (v3 + ((v0 * v7) * v2)))
    let v10 : Rat := ((v0 * v8) * v4)
    let v11 : Rat := (v0 * ((((v5 * v0) * v8) * v4) + (v6 * v1)))
    let v12 : Rat := (v0 * (((v5 + v7) * v1) + (v6 * v2)))
    let lhs : Rat := ((((v9 ^ (2 : Nat)) + (v10 ^ (2 : Nat))) + ((v11 - (v0 * v1)) ^ (2 : Nat))) + ((v12 - (v0 * v2)) ^ (2 : Nat)))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((2 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test3
theorem run1_fork4_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := v0
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((v1 - v2) + v3) - ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1)))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test1
theorem run1_fork4_alt1_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := v0
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((v1 + v2) + v3) - ((((1 : Rat) / 1) + v0) / ((2 : Rat) / 1)))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test2
theorem run1_fork4_alt1_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := v0
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := (((v3 - v4) + v5) - ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1)))
    let v8 : Rat := (((v3 + v4) + v5) - ((((1 : Rat) / 1) + v0) / ((2 : Rat) / 1)))
    let v9 : Rat := ((v3 + (v4 * v6)) + (v5 * (v6 ^ (2 : Nat))))
    let v10 : Rat := (((v7 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 - ((1 : Rat) / 1)))) ^ (2 : Nat)))) + ((v1 ^ (4 : Nat)) * (v5 ^ (2 : Nat))))
    let v11 : Rat := ((v9 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v12 : Rat := (v8 ^ (2 : Nat))
    let lhs : Rat := (max v10 (max v11 v12))
    let rhs : Rat := (((((9 : Rat) / 1) * v1) / ((2 : Rat) / 1)) ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test4
theorem run1_fork4_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((v1 - v2) + v3) - ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1)))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test1
theorem run1_fork4_alt2_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((v1 + v2) + v3) - ((((1 : Rat) / 1) + v0) / ((2 : Rat) / 1)))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test2
theorem run1_fork4_alt2_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := (((v3 - v4) + v5) - ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1)))
    let v8 : Rat := (((v3 + v4) + v5) - ((((1 : Rat) / 1) + v0) / ((2 : Rat) / 1)))
    let v9 : Rat := ((v3 + (v4 * v6)) + (v5 * (v6 ^ (2 : Nat))))
    let v10 : Rat := (((v7 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 - ((1 : Rat) / 1)))) ^ (2 : Nat)))) + ((v1 ^ (4 : Nat)) * (v5 ^ (2 : Nat))))
    let v11 : Rat := ((v9 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v12 : Rat := (v8 ^ (2 : Nat))
    let lhs : Rat := (max v10 (max v11 v12))
    let rhs : Rat := (((((9 : Rat) / 1) * v1) / ((2 : Rat) / 1)) ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test4
theorem run1_fork4_alt3_test3 :
    let v0 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let lhs : Rat := v0
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 2) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt3_test3
theorem run1_fork4_alt3_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    let v4 : Rat := (v0 / ((2 : Rat) / 1))
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := (((v3 - v4) + v5) - ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1)))
    let v8 : Rat := (((v3 + v4) + v5) - ((((1 : Rat) / 1) + v0) / ((2 : Rat) / 1)))
    let v9 : Rat := ((v3 + (v4 * v6)) + (v5 * (v6 ^ (2 : Nat))))
    let v10 : Rat := (((v7 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 - ((1 : Rat) / 1)))) ^ (2 : Nat)))) + ((v1 ^ (4 : Nat)) * (v5 ^ (2 : Nat))))
    let v11 : Rat := ((v9 ^ (2 : Nat)) + ((v1 ^ (2 : Nat)) * ((v4 + (v5 * (v6 + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v12 : Rat := (v8 ^ (2 : Nat))
    let lhs : Rat := (max v10 (max v11 v12))
    let rhs : Rat := (((((9 : Rat) / 1) * v1) / ((2 : Rat) / 1)) ^ (2 : Nat))
    lhs = ((1 : Rat) / 4) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork4_alt3_test4
theorem run1_fork5_alt1_test3 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((4 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (min (((1 : Rat) / 1) / ((8 : Rat) / 1)) (((((1 : Rat) / 1) / ((2 : Rat) / 1)) - v0) / ((3 : Rat) / 1)))
    let v6 : Rat := (min (((1 : Rat) / 1) / ((8 : Rat) / 1)) (((((1 : Rat) / 1) / ((2 : Rat) / 1)) - v1) / ((3 : Rat) / 1)))
    let v7 : Rat := (((v2 * (v0 + v1)) + (v3 * ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))) + ((v4 * v0) * v1))
    let v8 : Rat := (((v2 * (v5 + v6)) + (v3 * ((v5 ^ (2 : Nat)) + (v6 ^ (2 : Nat))))) + ((v4 * v5) * v6))
    let v9 : Rat := (((1 : Rat) / 1) - ((v7 + (((15 : Rat) / 1) * v8)) / ((16 : Rat) / 1)))
    let lhs : Rat := v9
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork5_alt1_test3
theorem run1_fork5_alt2_test2 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((16 : Rat) / 1)
    let v6 : Rat := (min ((1 : Rat) / 1) (max ((0 : Rat) / 1) (((1 : Rat) / 1) + (((16 : Rat) / 1) * ((max v0 v1) - v2)))))
    let v7 : Rat := (((v3 * (v0 + v1)) + (v4 * ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))) + ((v5 * v0) * v1))
    let lhs : Rat := v7
    let rhs : Rat := v6
    lhs = ((0 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork5_alt2_test2
theorem run1_fork5_alt3_test1 :
    let v0 : Rat := (((3 : Rat) / 1) / ((8 : Rat) / 1))
    let lhs : Rat := (((2 : Rat) / 1) * (v0 ^ (2 : Nat)))
    let rhs : Rat := (((((7 : Rat) / 1) / ((8 : Rat) / 1)) - (((1 : Rat) / 1) / ((2 : Rat) / 1))) ^ (2 : Nat))
    lhs = ((9 : Rat) / 32) ∧ rhs = ((9 : Rat) / 64) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork5_alt3_test1
theorem run1_fork6_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((max v3 (-v3)) + (max v4 (-v4))) + (max v5 (-v5)))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v12 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v11
    let rhs : Rat := v12
    lhs = ((49 : Rat) / 64) ∧ rhs = ((9 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test1
theorem run1_fork6_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((max v3 (-v3)) + (max v4 (-v4))) + (max v5 (-v5)))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v10 : Rat := ((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat)))
    let v11 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v10
    let rhs : Rat := v11
    lhs = ((225 : Rat) / 256) ∧ rhs = ((9 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test2
theorem run1_fork6_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((max v3 (-v3)) + (max v4 (-v4))) + (max v5 (-v5)))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v12 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v13 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v14 : Rat := ((v11 ^ (2 : Nat)) + (v12 ^ (2 : Nat)))
    let v15 : Rat := ((v9 * v11) + (v10 * v12))
    let v16 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := ((v16 - v13) * (v16 - v14))
    let rhs : Rat := (v15 ^ (2 : Nat))
    lhs = ((-2187 : Rat) / 16384) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test3
theorem run1_fork6_alt2_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((max v4 (-v4)) + (((2 : Rat) / 1) * (max v5 (-v5))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v12 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v11
    let rhs : Rat := v12
    lhs = ((2 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test1
theorem run1_fork6_alt2_test2 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((max v4 (-v4)) + (((2 : Rat) / 1) * (max v5 (-v5))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v10 : Rat := ((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat)))
    let v11 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v10
    let rhs : Rat := v11
    lhs = ((2 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test2
theorem run1_fork6_alt2_test3 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((max v4 (-v4)) + (((2 : Rat) / 1) * (max v5 (-v5))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v12 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v13 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v14 : Rat := ((v11 ^ (2 : Nat)) + (v12 ^ (2 : Nat)))
    let v15 : Rat := ((v9 * v11) + (v10 * v12))
    let v16 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := ((v16 - v13) * (v16 - v14))
    let rhs : Rat := (v15 ^ (2 : Nat))
    lhs = ((-1 : Rat) / 2) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test3
theorem run1_fork6_alt3_test1 :
    let v0 : Rat := ((7 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := (max (((2 : Rat) / 1) * (max v3 (-v3))) (max (((3 : Rat) / 1) * (max v4 (-v4))) (((4 : Rat) / 1) * (max v5 (-v5)))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v12 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v11
    let rhs : Rat := v12
    lhs = ((5622529 : Rat) / 16777216) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt3_test1
theorem run1_fork6_alt3_test2 :
    let v0 : Rat := ((7 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (max (((2 : Rat) / 1) * (max v3 (-v3))) (max (((3 : Rat) / 1) * (max v4 (-v4))) (((4 : Rat) / 1) * (max v5 (-v5)))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v10 : Rat := ((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat)))
    let v11 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := v10
    let rhs : Rat := v11
    lhs = ((42961 : Rat) / 262144) ∧ rhs = ((9 : Rat) / 64) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt3_test2
theorem run1_fork6_alt3_test3 :
    let v0 : Rat := ((7 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := (max (((2 : Rat) / 1) * (max v3 (-v3))) (max (((3 : Rat) / 1) * (max v4 (-v4))) (((4 : Rat) / 1) * (max v5 (-v5)))))
    let v7 : Rat := (max (max (v1 - v0) (-(v1 - v0))) (max (max (((1 : Rat) / 1) - v0) (-(((1 : Rat) / 1) - v0))) (max (((1 : Rat) / 1) - (v0 * v2)) (-(((1 : Rat) / 1) - (v0 * v2))))))
    let v8 : Rat := (v3 * (v1 - (v0 ^ (2 : Nat))))
    let v9 : Rat := (v4 * (v1 - (v0 ^ (3 : Nat))))
    let v10 : Rat := (v5 * (v1 - ((v0 ^ (4 : Nat)) * v2)))
    let v11 : Rat := (v3 * (((1 : Rat) / 1) - (v0 ^ (2 : Nat))))
    let v12 : Rat := (v4 * (((1 : Rat) / 1) - ((v0 ^ (3 : Nat)) * v2)))
    let v13 : Rat := (((v8 ^ (2 : Nat)) + (v9 ^ (2 : Nat))) + (v10 ^ (2 : Nat)))
    let v14 : Rat := ((v11 ^ (2 : Nat)) + (v12 ^ (2 : Nat)))
    let v15 : Rat := ((v9 * v11) + (v10 * v12))
    let v16 : Rat := ((v6 * v7) ^ (2 : Nat))
    let lhs : Rat := ((v16 - v13) * (v16 - v14))
    let rhs : Rat := (v15 ^ (2 : Nat))
    lhs = ((-32242179375 : Rat) / 4398046511104) ∧ rhs = ((201327203025 : Rat) / 4398046511104) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork6_alt3_test3
theorem run1_fork6_alt5_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := (((4 : Rat) / 1) * (((max v0 (-v0)) + (max v1 (-v1))) + (max v2 (-v2))))
    let v4 : Rat := (((max v0 (-v0)) + (((2 : Rat) / 1) * (max v1 (-v1)))) + (((3 : Rat) / 1) * (max v2 (-v2))))
    let lhs : Rat := v3
    let rhs : Rat := (((2 : Rat) / 1) * v4)
    lhs = ((8 : Rat) / 1) ∧ rhs = ((6 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt5_test4
theorem run1_fork7_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 1024)
    let v1 : Rat := ((4 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := (v0 / ((2 : Rat) / 1))
    let v4 : Rat := (v1 * v3)
    let lhs : Rat := v4
    let rhs : Rat := (v2 / ((64 : Rat) / 1))
    lhs = ((1 : Rat) / 512) ∧ rhs = ((1 : Rat) / 1024) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test2
theorem run1_fork7_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 1024)
    let v1 : Rat := ((64 : Rat) / 1)
    let v2 : Rat := (v0 / ((2 : Rat) / 1))
    let v3 : Rat := (v1 * v2)
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((64 : Rat) / 1))
    lhs = ((1 : Rat) / 32) ∧ rhs = ((1 : Rat) / 64) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test3
theorem run1_fork7_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 128)
    let v1 : Rat := ((64 : Rat) / 1)
    let v2 : Rat := (v0 / ((2 : Rat) / 1))
    let v3 : Rat := (v1 * v2)
    let v4 : Rat := (((((1 : Rat) / 1) / ((2 : Rat) / 1)) - v0) - v3)
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((31 : Rat) / 128) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test4
theorem run1_fork7_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 1024)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := ((min ((1 : Rat) / 1) v2) / (((64 : Rat) / 1) * v1))
    let lhs : Rat := v3
    let rhs : Rat := (v0 / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 256) ∧ rhs = ((1 : Rat) / 2048) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt2_test1
theorem run1_fork7_alt3_test3 :
    let v0 : Rat := ((1 : Rat) / 1024)
    let v1 : Rat := ((64 : Rat) / 1)
    let v2 : Rat := ((4 : Rat) / 1)
    let v3 : Rat := (min (v0 / ((2 : Rat) / 1)) (v2 / (((64 : Rat) / 1) * v1)))
    let v4 : Rat := (v1 * v3)
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((64 : Rat) / 1))
    lhs = ((1 : Rat) / 32) ∧ rhs = ((1 : Rat) / 64) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt3_test3
theorem run1_fork7_alt3_test4 :
    let v0 : Rat := ((1 : Rat) / 128)
    let v1 : Rat := ((64 : Rat) / 1)
    let v2 : Rat := ((32 : Rat) / 1)
    let v3 : Rat := (min (v0 / ((2 : Rat) / 1)) (v2 / (((64 : Rat) / 1) * v1)))
    let v4 : Rat := (v1 * v3)
    let v5 : Rat := (((((1 : Rat) / 1) / ((2 : Rat) / 1)) - v0) - v4)
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((31 : Rat) / 128) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork7_alt3_test4
end REA

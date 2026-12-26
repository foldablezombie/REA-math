import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let lhs : Rat := v0
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt1_test3 :
    let v0 : Rat := ((3 : Rat) / 8)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((3 : Rat) / 8)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((((1 : Rat) / 1) - (v4 ^ (2 : Nat))) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v9 : Rat := ((((2 : Rat) / 1) * v4) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v10 : Rat := ((v5 * (((-(v0 ^ (2 : Nat))) * v2) + ((v1 * v3) * v8))) + ((v0 * v3) * ((v8 * v6) + (v9 * v7))))
    let lhs : Rat := v10
    let rhs : Rat := (((1 : Rat) / 1) / ((8 : Rat) / 1))
    lhs = ((-15 : Rat) / 64) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test3
theorem run1_fork1_alt2_test3 :
    let v0 : Rat := ((3 : Rat) / 8)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((3 : Rat) / 8)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 8)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := (((v5 ^ (2 : Nat)) / (((1 : Rat) / 1) + v5)) ^ (2 : Nat))
    let v8 : Rat := ((0 : Rat) / 1)
    let v9 : Rat := ((((1 : Rat) / 1) - (v4 ^ (2 : Nat))) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v10 : Rat := ((((2 : Rat) / 1) * v4) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v11 : Rat := ((v6 * (((-(v0 ^ (2 : Nat))) * v2) + ((v1 * v3) * v9))) + ((v0 * v3) * ((v9 * v7) + (v10 * v8))))
    let lhs : Rat := v11
    let rhs : Rat := (((1 : Rat) / 1) / ((8 : Rat) / 1))
    lhs = ((0 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test3
theorem run1_fork1_alt3_test3 :
    let v0 : Rat := ((3 : Rat) / 8)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((3 : Rat) / 8)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((((1 : Rat) / 1) - (v4 ^ (2 : Nat))) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v9 : Rat := ((((2 : Rat) / 1) * v4) / (((1 : Rat) / 1) + (v4 ^ (2 : Nat))))
    let v10 : Rat := ((v5 * (((-(v0 ^ (2 : Nat))) * v2) + ((v1 * v3) * v8))) + ((v0 * v3) * ((v8 * v6) + (v9 * v7))))
    let lhs : Rat := v10
    let rhs : Rat := (((1 : Rat) / 1) / ((8 : Rat) / 1))
    lhs = ((0 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test3
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((v0 * v1) - ((1 : Rat) / 1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt2_test3 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := v1
    let lhs : Rat := v2
    let rhs : Rat := (((1 : Rat) / 1) / (v0 ^ (4 : Nat)))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test3
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((((2 : Rat) / 1) * (v0 ^ (4 : Nat))) + ((1 : Rat) / 1))
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((v1 * v3) + (((v1 * (v1 - ((1 : Rat) / 1))) * (v2 ^ (2 : Nat))) / ((2 : Rat) / 1))) - (v1 * v2))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-2 : Rat) / 3) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := (v0 ^ (2 : Nat))
    let lhs : Rat := v1
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := (v0 / ((2 : Rat) / 1))
    let v2 : Rat := v1
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := v1
    let v5 : Rat := ((((((v3 - v1) ^ (2 : Nat)) + ((v2 + v4) ^ (2 : Nat))) + (v2 ^ (4 : Nat))) + ((v3 * (v2 + v4)) ^ (2 : Nat))) + (v4 ^ (4 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((40961 : Rat) / 134217728) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test2
theorem run1_fork3_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := v1
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (v2 ^ (2 : Nat))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := (max v5 v6)
    let rhs : Rat := (v0 ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 4096) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test3
theorem run1_fork3_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := v1
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (v2 ^ (2 : Nat))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let v7 : Rat := ((((v0 ^ (2 : Nat)) - v5) * ((v0 ^ (2 : Nat)) - v6)) - ((v2 * v3) ^ (2 : Nat)))
    let lhs : Rat := v7
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-4095 : Rat) / 16777216) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test4
theorem run1_fork3_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := (v0 / ((2 : Rat) / 1))
    let v2 : Rat := v1
    let v3 : Rat := v1
    let v4 : Rat := (-v1)
    let v5 : Rat := ((((((v3 - v1) ^ (2 : Nat)) + ((v2 + v4) ^ (2 : Nat))) + (v2 ^ (4 : Nat))) + ((v3 * (v2 + v4)) ^ (2 : Nat))) + (v4 ^ (4 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 134217728) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test2
theorem run1_fork4_alt1_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := v1
    let v3 : Rat := (v2 + v0)
    let lhs : Rat := v3
    let rhs : Rat := v1
    lhs = ((-3 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test1
theorem run1_fork4_alt1_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := v2
    let v5 : Rat := v3
    let v6 : Rat := ((v5 + (v0 * v4)) + v1)
    let lhs : Rat := v6
    let rhs : Rat := v3
    lhs = ((0 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test2
theorem run1_fork4_alt1_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := v2
    let v6 : Rat := v3
    let v7 : Rat := v4
    let v8 : Rat := ((v7 + (v0 * v6)) + (v1 * v5))
    let lhs : Rat := v8
    let rhs : Rat := v4
    lhs = ((2 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test3
theorem run1_fork4_alt2_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := (v2 - v0)
    let v5 : Rat := ((v3 - (v0 * v2)) - v1)
    let v6 : Rat := ((v5 + (v0 * v4)) + v1)
    let lhs : Rat := v6
    let rhs : Rat := v3
    lhs = ((-5 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test2
theorem run1_fork4_alt2_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := (v2 - v0)
    let v6 : Rat := ((v3 - (v0 * v2)) - v1)
    let v7 : Rat := ((v4 - (v0 * v3)) - (v1 * v2))
    let v8 : Rat := ((v7 + (v0 * v6)) + (v1 * v5))
    let lhs : Rat := v8
    let rhs : Rat := v4
    lhs = ((-5 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test3
theorem run1_fork4_alt3_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := (v2 - v0)
    let v5 : Rat := (v3 - (v0 * v4))
    let v6 : Rat := ((v5 + (v0 * v4)) + v1)
    let lhs : Rat := v6
    let rhs : Rat := v3
    lhs = ((-2 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt3_test2
theorem run1_fork4_alt3_test3 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := (v2 - v0)
    let v6 : Rat := (v3 - (v0 * v5))
    let v7 : Rat := (v4 - (v0 * v6))
    let v8 : Rat := ((v7 + (v0 * v6)) + (v1 * v5))
    let lhs : Rat := v8
    let rhs : Rat := v4
    lhs = ((-2 : Rat) / 1) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt3_test3
theorem run1_fork5_alt1_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork5_alt1_test2
theorem run1_fork5_alt1_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 256)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((v0 - v1) / ((2 : Rat) / 1))
    let v7 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v8 : Rat := (((1 : Rat) / 1) / (((1 : Rat) / 1) + (((12 : Rat) / 1) * v2)))
    let v9 : Rat := (((1 : Rat) / 1) - v2)
    let v10 : Rat := (v9 + (v2 * v4))
    let v11 : Rat := (v9 + ((((2 : Rat) / 1) * v2) * v3))
    let v12 : Rat := ((-v9) + ((((2 : Rat) / 1) * v2) * v3))
    let v13 : Rat := ((((2 : Rat) / 1) * v2) * v3)
    let v14 : Rat := (v8 * (((v5 * (v11 ^ (2 : Nat))) + ((v6 * v10) * v11)) + (v7 * (v10 ^ (2 : Nat)))))
    let v15 : Rat := (v8 * (((v5 * (v12 ^ (2 : Nat))) + ((v6 * v10) * v12)) + (v7 * (v10 ^ (2 : Nat)))))
    let v16 : Rat := (v8 * (((v5 * (v13 ^ (2 : Nat))) + ((v6 * v10) * v13)) + (v7 * (v10 ^ (2 : Nat)))))
    let v17 : Rat := (max (max (v14 - (v0 * (v9 ^ (2 : Nat)))) (-(v14 - (v0 * (v9 ^ (2 : Nat)))))) (max (max (v15 - (v1 * (v9 ^ (2 : Nat)))) (-(v15 - (v1 * (v9 ^ (2 : Nat)))))) (max v16 (-v16))))
    let lhs : Rat := v17
    let rhs : Rat := (((24 : Rat) / 1) * v2)
    lhs = ((16129 : Rat) / 17152) ∧ rhs = ((3 : Rat) / 32) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork5_alt1_test4
theorem run1_fork5_alt2_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((v0 + v1) / ((4 : Rat) / 1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 2) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork5_alt2_test2
theorem run1_fork5_alt2_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 256)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((v0 + v1) / ((4 : Rat) / 1))
    let v6 : Rat := ((v0 - v1) / ((2 : Rat) / 1))
    let v7 : Rat := ((v0 + v1) / ((4 : Rat) / 1))
    let v8 : Rat := (((1 : Rat) / 1) / (((1 : Rat) / 1) + (((12 : Rat) / 1) * v2)))
    let v9 : Rat := (((1 : Rat) / 1) - v2)
    let v10 : Rat := (v9 + (v2 * v4))
    let v11 : Rat := (v9 + ((((2 : Rat) / 1) * v2) * v3))
    let v12 : Rat := ((-v9) + ((((2 : Rat) / 1) * v2) * v3))
    let v13 : Rat := ((((2 : Rat) / 1) * v2) * v3)
    let v14 : Rat := (v8 * (((v5 * (v11 ^ (2 : Nat))) + ((v6 * v10) * v11)) + (v7 * (v10 ^ (2 : Nat)))))
    let v15 : Rat := (v8 * (((v5 * (v12 ^ (2 : Nat))) + ((v6 * v10) * v12)) + (v7 * (v10 ^ (2 : Nat)))))
    let v16 : Rat := (v8 * (((v5 * (v13 ^ (2 : Nat))) + ((v6 * v10) * v13)) + (v7 * (v10 ^ (2 : Nat)))))
    let v17 : Rat := (max (max (v14 - (v0 * (v9 ^ (2 : Nat)))) (-(v14 - (v0 * (v9 ^ (2 : Nat)))))) (max (max (v15 - (v1 * (v9 ^ (2 : Nat)))) (-(v15 - (v1 * (v9 ^ (2 : Nat)))))) (max v16 (-v16))))
    let lhs : Rat := v17
    let rhs : Rat := (((24 : Rat) / 1) * v2)
    lhs = ((8065 : Rat) / 17152) ∧ rhs = ((3 : Rat) / 32) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork5_alt2_test4
theorem run1_fork5_alt3_test3 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 256)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v6 : Rat := ((v0 - v1) / ((2 : Rat) / 1))
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((1 : Rat) / 1)
    let v9 : Rat := (((1 : Rat) / 1) - v2)
    let v10 : Rat := (v9 + (v2 * v4))
    let v11 : Rat := (v9 + ((((2 : Rat) / 1) * v2) * v3))
    let v12 : Rat := ((-v9) + ((((2 : Rat) / 1) * v2) * v3))
    let v13 : Rat := ((((2 : Rat) / 1) * v2) * v3)
    let v14 : Rat := (v8 * (((v5 * (v11 ^ (2 : Nat))) + ((v6 * v10) * v11)) + (v7 * (v10 ^ (2 : Nat)))))
    let v15 : Rat := (v8 * (((v5 * (v12 ^ (2 : Nat))) + ((v6 * v10) * v12)) + (v7 * (v10 ^ (2 : Nat)))))
    let v16 : Rat := (v8 * (((v5 * (v13 ^ (2 : Nat))) + ((v6 * v10) * v13)) + (v7 * (v10 ^ (2 : Nat)))))
    let v17 : Rat := (max (max v14 (-v14)) (max (max v15 (-v15)) (max v16 (-v16))))
    let lhs : Rat := v17
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((66049 : Rat) / 65536) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork5_alt3_test3
theorem run1_fork6_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := ((1 : Rat) / 16)
    let v4 : Rat := (((1 : Rat) / 1) - (((4 : Rat) / 1) * (v0 + v1)))
    let v5 : Rat := (((1 : Rat) / 1) - (((4 : Rat) / 1) * (v2 + v3)))
    let v6 : Rat := ((v4 + (((15 : Rat) / 1) * v5)) / ((16 : Rat) / 1))
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((15 : Rat) / 32) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test3
theorem run1_fork6_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) - (((8 : Rat) / 1) * ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat)))))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 2) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test1
theorem run1_fork7_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 8)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    let v6 : Rat := (v5 / ((2 : Rat) / 1))
    let v7 : Rat := (v6 / ((2 : Rat) / 1))
    let v8 : Rat := v5
    let v9 : Rat := (v3 * v6)
    let v10 : Rat := (v4 * v7)
    let v11 : Rat := (max ((((16 : Rat) / 1) * v8) / v0) (max ((((32 : Rat) / 1) * v9) / (min v0 v1)) ((((64 : Rat) / 1) * v10) / (min (min v0 v1) v2))))
    let lhs : Rat := v11
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((8 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test2
theorem run1_fork7_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    let v4 : Rat := (v3 / ((2 : Rat) / 1))
    let v5 : Rat := (v4 / ((2 : Rat) / 1))
    let v6 : Rat := v3
    let v7 : Rat := (v1 * v4)
    let v8 : Rat := (v2 * v5)
    let v9 : Rat := (v6 + v7)
    let v10 : Rat := (v9 + v8)
    let lhs : Rat := v10
    let rhs : Rat := ((((7 : Rat) / 1) * v0) / ((32 : Rat) / 1))
    lhs = ((7 : Rat) / 64) ∧ rhs = ((7 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test3
theorem run1_fork7_alt1_test5 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    let v5 : Rat := (v4 / ((2 : Rat) / 1))
    let v6 : Rat := (v5 / ((2 : Rat) / 1))
    let v7 : Rat := v4
    let v8 : Rat := (v1 * v5)
    let v9 : Rat := (v2 * v6)
    let v10 : Rat := (v7 + v8)
    let v11 : Rat := (v10 + v9)
    let v12 : Rat := (((v0 / ((2 : Rat) / 1)) - v11) - ((((2 : Rat) / 1) * v0) * v3))
    let lhs : Rat := v12
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 64) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test5
theorem run1_fork7_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((16 : Rat) / 1)
    let v5 : Rat := (min (((1 : Rat) / 1) / ((16 : Rat) / 1)) (v0 / ((16 : Rat) / 1)))
    let v6 : Rat := (min (v5 / ((2 : Rat) / 1)) (v1 / (((32 : Rat) / 1) * v3)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v2 / (((64 : Rat) / 1) * v4)))
    let v8 : Rat := v5
    let v9 : Rat := (v3 * v6)
    let v10 : Rat := (v4 * v7)
    let v11 : Rat := (max ((((16 : Rat) / 1) * v8) / v0) (max ((((32 : Rat) / 1) * v9) / (min v0 v1)) ((((64 : Rat) / 1) * v10) / (min (min v0 v1) v2))))
    let lhs : Rat := v11
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((8 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt2_test2
theorem run1_fork7_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := ((1 : Rat) / 8)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := (min (((1 : Rat) / 1) / ((16 : Rat) / 1)) (v0 / ((16 : Rat) / 1)))
    let v6 : Rat := (min (v5 / ((2 : Rat) / 1)) (v1 / (((32 : Rat) / 1) * v3)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v2 / (((64 : Rat) / 1) * v4)))
    let v8 : Rat := v5
    let v9 : Rat := (v3 * v6)
    let v10 : Rat := (v4 * v7)
    let v11 : Rat := (v8 + v9)
    let v12 : Rat := (v11 + v10)
    let lhs : Rat := v12
    let rhs : Rat := ((((7 : Rat) / 1) * v0) / ((32 : Rat) / 1))
    lhs = ((21 : Rat) / 4096) ∧ rhs = ((7 : Rat) / 2048) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt2_test3
theorem run1_fork7_alt2_test5 :
    let v0 : Rat := ((1 : Rat) / 64)
    let v1 : Rat := ((1 : Rat) / 8)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := ((7 : Rat) / 64)
    let v6 : Rat := (min (((1 : Rat) / 1) / ((16 : Rat) / 1)) (v0 / ((16 : Rat) / 1)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v1 / (((32 : Rat) / 1) * v3)))
    let v8 : Rat := (min (v7 / ((2 : Rat) / 1)) (v2 / (((64 : Rat) / 1) * v4)))
    let v9 : Rat := v6
    let v10 : Rat := (v3 * v7)
    let v11 : Rat := (v4 * v8)
    let v12 : Rat := (v9 + v10)
    let v13 : Rat := (v12 + v11)
    let v14 : Rat := (((v0 / ((2 : Rat) / 1)) - v13) - ((((2 : Rat) / 1) * v0) * v5))
    let lhs : Rat := v14
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 4096) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork7_alt2_test5
theorem run1_fork7_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 8)
    let v2 : Rat := ((1 : Rat) / 64)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := (min (((1 : Rat) / 1) / ((16 : Rat) / 1)) (v0 / ((16 : Rat) / 1)))
    let v6 : Rat := (min (v5 / ((2 : Rat) / 1)) (v0 / (((32 : Rat) / 1) * v3)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v0 / (((64 : Rat) / 1) * v4)))
    let v8 : Rat := v5
    let v9 : Rat := (v3 * v6)
    let v10 : Rat := (v4 * v7)
    let v11 : Rat := (max ((((16 : Rat) / 1) * v8) / v0) (max ((((32 : Rat) / 1) * v9) / (min v0 v1)) ((((64 : Rat) / 1) * v10) / (min (min v0 v1) v2))))
    let lhs : Rat := v11
    let rhs : Rat := ((1 : Rat) / 1)
    lhs = ((8 : Rat) / 1) ∧ rhs = ((1 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork7_alt3_test2
end REA

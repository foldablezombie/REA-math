import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 2)
    let v4 : Rat := ((-2 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((v3 * (((1 : Rat) / 1) - (v4 * v4))) / (((1 : Rat) / 1) + (v4 * v4)))
    let v9 : Rat := (((((2 : Rat) / 1) * v3) * v4) / (((1 : Rat) / 1) + (v4 * v4)))
    let v10 : Rat := ((((v2 * v5) * v0) + (v8 * ((v5 * v1) + (v6 * v0)))) + ((v9 * v7) * v0))
    let lhs : Rat := v10
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((-1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test3
theorem run1_fork1_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := (((1 : Rat) / 1) / v0)
    let v2 : Rat := (((1 : Rat) / 1) - (v1 * v1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test1
theorem run1_fork1_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := ((-v1) / (v0 * v0))
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (((1 : Rat) / 1) - (v2 * v2))
    let v6 : Rat := (((v5 ^ (2 : Nat)) - (v3 * v3)) - (v4 * v4))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-7 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test2
theorem run1_fork1_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 2)
    let v4 : Rat := ((-2 : Rat) / 1)
    let v5 : Rat := (((1 : Rat) / 1) / v0)
    let v6 : Rat := ((-v1) / (v0 * v0))
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((v3 * (((1 : Rat) / 1) - (v4 * v4))) / (((1 : Rat) / 1) + (v4 * v4)))
    let v9 : Rat := (((((2 : Rat) / 1) * v3) * v4) / (((1 : Rat) / 1) + (v4 * v4)))
    let v10 : Rat := ((((v2 * v5) * v0) + (v8 * ((v5 * v1) + (v6 * v0)))) + ((v9 * v7) * v0))
    let lhs : Rat := v10
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test3
theorem run1_fork1_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) - (v1 * v1))
    let v5 : Rat := (((v4 ^ (2 : Nat)) - (v2 * v2)) - (v3 * v3))
    let lhs : Rat := v5
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test2
theorem run1_fork1_alt3_test3 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 2)
    let v4 : Rat := ((-2 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (((1 : Rat) / 1) / v0)
    let v7 : Rat := ((0 : Rat) / 1)
    let v8 : Rat := ((v3 * (((1 : Rat) / 1) - (v4 * v4))) / (((1 : Rat) / 1) + (v4 * v4)))
    let v9 : Rat := (((((2 : Rat) / 1) * v3) * v4) / (((1 : Rat) / 1) + (v4 * v4)))
    let v10 : Rat := ((((v2 * v5) * v0) + (v8 * ((v5 * v1) + (v6 * v0)))) + ((v9 * v7) * v0))
    let lhs : Rat := v10
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((-3 : Rat) / 10) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test3
theorem run1_fork2_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (v0 * v0)
    let lhs : Rat := v1
    let rhs : Rat := (((2 : Rat) / 1) * v2)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test3
theorem run1_fork2_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (v0 * v0)
    let lhs : Rat := v1
    let rhs : Rat := (v2 ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test4
theorem run1_fork2_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := v0
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (((v1 * v3) + ((((v1 * (v1 - ((1 : Rat) / 1))) * v2) * v2) / ((2 : Rat) / 1))) - (v1 * v2))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test2
theorem run1_fork2_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := (v0 * v0)
    let lhs : Rat := v2
    let rhs : Rat := (((2 : Rat) / 1) * v3)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test3
theorem run1_fork2_alt2_test5 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (v0 * v0)
    let v5 : Rat := (((v4 ^ (2 : Nat)) - (v2 * v4)) + v3)
    let lhs : Rat := v5
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-15 : Rat) / 256) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test5
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((2 : Rat) / 1)
    let v1 : Rat := v0
    let v2 : Rat := (((1 : Rat) / 1) / v0)
    let v3 : Rat := (((1 : Rat) / 1) / v0)
    let v4 : Rat := (((v1 * v3) + ((((v1 * (v1 - ((1 : Rat) / 1))) * v2) * v2) / ((2 : Rat) / 1))) - (v1 * v2))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 4) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork2_alt3_test3 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := (v0 * v0)
    let lhs : Rat := v2
    let rhs : Rat := (((2 : Rat) / 1) * v3)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test3
theorem run1_fork2_alt3_test4 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := (v0 * v0)
    let lhs : Rat := v2
    let rhs : Rat := (v3 ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test4
theorem run1_fork2_alt4_test3 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := (((1 : Rat) / 1) / v1)
    let v3 : Rat := (v0 * v0)
    let lhs : Rat := v2
    let rhs : Rat := (((2 : Rat) / 1) * v3)
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 8) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt4_test3
theorem run1_fork2_alt4_test4 :
    let v0 : Rat := ((1 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((v1 + ((1 : Rat) / 1)) / ((((2 : Rat) / 1) * v1) * v1))
    let v3 : Rat := (v0 * v0)
    let lhs : Rat := v2
    let rhs : Rat := (v3 ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((1 : Rat) / 256) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt4_test4
theorem run1_fork3_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((v0 ^ (4 : Nat)) * (v1 ^ (2 : Nat)))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test2
theorem run1_fork3_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((v0 * v1) / (((1 : Rat) / 1) + v0))
    let v3 : Rat := v2
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := ((((((2 : Rat) / 1) * (((v0 * v4) - v2) ^ (2 : Nat))) + ((((((4 : Rat) / 1) * v0) * v0) * v3) * v3)) + ((((((2 : Rat) / 1) * v3) * v3) * v5) * v5)) + ((((((2 : Rat) / 1) * v0) * v0) * v5) * v5))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((11 : Rat) / 1769472) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test3
theorem run1_fork3_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((v0 * v1) / (((1 : Rat) / 1) + v0))
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := v4
    let v6 : Rat := ((((((2 : Rat) / 1) * (((v0 * v4) - v2) ^ (2 : Nat))) + ((((((4 : Rat) / 1) * v0) * v0) * v3) * v3)) + ((((((2 : Rat) / 1) * v3) * v3) * v5) * v5)) + ((((((2 : Rat) / 1) * v0) * v0) * v5) * v5))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 165888) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test3
theorem run1_fork3_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((v0 * v1) / (((1 : Rat) / 1) + v0))
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := v4
    let v6 : Rat := ((((((v0 * v0) * v4) * v5) ^ (2 : Nat)) + (((((((2 : Rat) / 1) * v0) * v0) * v3) * v5) ^ (2 : Nat))) + (((((((2 : Rat) / 1) * v0) * v3) * v3) * v5) ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 110075314176) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test4
theorem run1_fork3_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := v1
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := (v2 / v0)
    let v5 : Rat := ((0 : Rat) / 1)
    let v6 : Rat := (max (max v3 (-v3)) (max (max v4 (-v4)) (max v5 (-v5))))
    let lhs : Rat := v6
    let rhs : Rat := v1
    lhs = ((1 : Rat) / 8) ∧ rhs = ((1 : Rat) / 64) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test1
theorem run1_fork4_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((v1 + v0) / ((2 : Rat) / 1))
    let v5 : Rat := ((v2 - v3) + v4)
    let lhs : Rat := v5
    let rhs : Rat := v0
    lhs = ((-1 : Rat) / 2) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test1
theorem run1_fork4_alt1_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((v1 + v0) / ((2 : Rat) / 1))
    let v5 : Rat := ((v2 + v3) + v4)
    let lhs : Rat := v5
    let rhs : Rat := v1
    lhs = ((-1 : Rat) / 2) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork4_alt1_test2
theorem run1_fork4_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 1024)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((-1 : Rat) / 1)
    let v4 : Rat := ((-1 : Rat) / 1)
    let v5 : Rat := ((-1 : Rat) / 1)
    let v6 : Rat := ((v3 + v2) / ((2 : Rat) / 1))
    let v7 : Rat := ((v3 - v2) / ((2 : Rat) / 1))
    let v8 : Rat := ((0 : Rat) / 1)
    let v9 : Rat := ((v6 + ((v7 * v1) * v4)) + ((((v8 * v1) * v1) * v4) * v4))
    let v10 : Rat := ((v1 * (v7 + ((v8 * v1) * (v4 + v5)))) / v0)
    let v11 : Rat := (((v8 * v1) * v1) / (v0 * v0))
    let v12 : Rat := (((v9 ^ (2 : Nat)) + (v10 ^ (2 : Nat))) + (v11 ^ (2 : Nat)))
    let v13 : Rat := (((((9 : Rat) / 1) * v1) * ((max v3 (-v3)) + (max v2 (-v2)))) / ((((2 : Rat) / 1) * v0) * v0))
    let lhs : Rat := v12
    let rhs : Rat := (v13 ^ (2 : Nat))
    lhs = ((1 : Rat) / 1) ∧ rhs = ((81 : Rat) / 65536) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork4_alt2_test3
theorem run1_fork5_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 8)
    let v2 : Rat := (((16 : Rat) / 1) * ((v0 + v1) ^ (2 : Nat)))
    let v3 : Rat := (((1 : Rat) / 1) - v2)
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((7 : Rat) / 16) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork5_alt1_test4
theorem run1_fork5_alt2_test1 :
    let v0 : Rat := ((7 : Rat) / 8)
    let v1 : Rat := (((1 : Rat) / 1) / ((8 : Rat) / 1))
    let v2 : Rat := (((v0 - (((1 : Rat) / 1) / ((2 : Rat) / 1))) ^ (2 : Nat)) - (((2 : Rat) / 1) * v1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-7 : Rat) / 64) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork5_alt2_test1
theorem run1_fork5_alt2_test2 :
    let v0 : Rat := ((7 : Rat) / 8)
    let v1 : Rat := (((1 : Rat) / 1) / ((8 : Rat) / 1))
    let v2 : Rat := (((v0 - (((1 : Rat) / 1) / ((2 : Rat) / 1))) ^ (2 : Nat)) - (((2 : Rat) / 1) * v1))
    let lhs : Rat := v2
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-7 : Rat) / 64) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork5_alt2_test2
theorem run1_fork6_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (v0 / ((2 : Rat) / 1))
    let v5 : Rat := (v4 / ((2 : Rat) / 1))
    let v6 : Rat := (v5 / ((2 : Rat) / 1))
    let v7 : Rat := ((((24 : Rat) / 1) * v2) * v4)
    let v8 : Rat := ((((24 : Rat) / 1) * v3) * v5)
    let v9 : Rat := ((((24 : Rat) / 1) * v2) * v6)
    let lhs : Rat := ((v7 + v8) + v9)
    let rhs : Rat := ((((7 : Rat) / 1) * v1) / ((32 : Rat) / 1))
    lhs = ((7 : Rat) / 64) ∧ rhs = ((7 : Rat) / 2048) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test3
theorem run1_fork6_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (v0 / ((2 : Rat) / 1))
    let v5 : Rat := (v4 / ((2 : Rat) / 1))
    let v6 : Rat := (v5 / ((2 : Rat) / 1))
    let v7 : Rat := ((((24 : Rat) / 1) * v3) * v5)
    let v8 : Rat := ((((24 : Rat) / 1) * v2) * v6)
    let lhs : Rat := (v7 + v8)
    let rhs : Rat := ((((3 : Rat) / 1) * v1) / ((16 : Rat) / 1))
    lhs = ((3 : Rat) / 64) ∧ rhs = ((3 : Rat) / 1024) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test4
theorem run1_fork6_alt1_test5 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (v0 / ((2 : Rat) / 1))
    let v4 : Rat := (v3 / ((2 : Rat) / 1))
    let v5 : Rat := (v4 / ((2 : Rat) / 1))
    let v6 : Rat := ((((24 : Rat) / 1) * v2) * v5)
    let lhs : Rat := v6
    let rhs : Rat := (v1 / ((8 : Rat) / 1))
    lhs = ((1 : Rat) / 64) ∧ rhs = ((1 : Rat) / 512) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt1_test5
theorem run1_fork6_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((1 : Rat) / 64)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := ((32 : Rat) / 1)
    let v6 : Rat := (min (v0 / ((2 : Rat) / 1)) (v1 / ((((16 : Rat) / 1) * ((24 : Rat) / 1)) * v4)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v2 / ((((32 : Rat) / 1) * ((24 : Rat) / 1)) * v5)))
    let v8 : Rat := (min (v7 / ((2 : Rat) / 1)) (v3 / ((((64 : Rat) / 1) * ((24 : Rat) / 1)) * v4)))
    let v9 : Rat := ((((24 : Rat) / 1) * v4) * v6)
    let v10 : Rat := ((((24 : Rat) / 1) * v5) * v7)
    let v11 : Rat := ((((24 : Rat) / 1) * v4) * v8)
    let lhs : Rat := ((v9 + v10) + v11)
    let rhs : Rat := ((((7 : Rat) / 1) * v1) / ((32 : Rat) / 1))
    lhs = ((73 : Rat) / 8192) ∧ rhs = ((7 : Rat) / 2048) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test3
theorem run1_fork6_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 64)
    let v3 : Rat := ((1 : Rat) / 4)
    let v4 : Rat := ((32 : Rat) / 1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := (min (v0 / ((2 : Rat) / 1)) (v1 / ((((16 : Rat) / 1) * ((24 : Rat) / 1)) * v4)))
    let v7 : Rat := (min (v6 / ((2 : Rat) / 1)) (v2 / ((((32 : Rat) / 1) * ((24 : Rat) / 1)) * v5)))
    let v8 : Rat := (min (v7 / ((2 : Rat) / 1)) (v3 / ((((64 : Rat) / 1) * ((24 : Rat) / 1)) * v4)))
    let v9 : Rat := ((((24 : Rat) / 1) * v5) * v7)
    let v10 : Rat := ((((24 : Rat) / 1) * v4) * v8)
    let lhs : Rat := (v9 + v10)
    let rhs : Rat := ((((3 : Rat) / 1) * v2) / ((16 : Rat) / 1))
    lhs = ((17 : Rat) / 4096) ∧ rhs = ((3 : Rat) / 1024) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt2_test4
theorem run1_fork6_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 192)
    let v1 : Rat := ((1 : Rat) / 64)
    let v2 : Rat := ((1 : Rat) / 64)
    let v3 : Rat := ((1 : Rat) / 64)
    let v4 : Rat := ((1 : Rat) / 1)
    let v5 : Rat := ((4 : Rat) / 1)
    let v6 : Rat := (v1 / ((((16 : Rat) / 1) * ((24 : Rat) / 1)) * v4))
    let v7 : Rat := ((min v1 v2) / ((((32 : Rat) / 1) * ((24 : Rat) / 1)) * v5))
    let v8 : Rat := ((min (min v1 v2) v3) / ((((64 : Rat) / 1) * ((24 : Rat) / 1)) * v4))
    let v9 : Rat := (max ((((2 : Rat) / 1) * v6) - v0) (max ((((2 : Rat) / 1) * v7) - v6) ((((2 : Rat) / 1) * v8) - v7)))
    let lhs : Rat := v9
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 65536) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork6_alt3_test2
theorem run1_fork7_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((((2 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := (((v1 * v0) * v0) / ((768 : Rat) / 1))
    let v5 : Rat := (v0 + ((((2 : Rat) / 1) * v4) * v2))
    let v6 : Rat := ((v5 ^ (2 : Nat)) / (v0 * v0))
    let v7 : Rat := (max (v6 - ((1 : Rat) / 1)) (-(v6 - ((1 : Rat) / 1))))
    let lhs : Rat := v3
    let rhs : Rat := v7
    lhs = ((1 : Rat) / 6144) ∧ rhs = ((24577 : Rat) / 150994944) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test1
theorem run1_fork7_alt1_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 64)
    let v3 : Rat := ((((2 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := (((1 : Rat) / 1) / (v0 * v0))
    let v5 : Rat := (v1 / ((16 : Rat) / 1))
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := ((((v1 / ((2 : Rat) / 1)) - v5) - v3) - (v4 * v6))
    let lhs : Rat := v7
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1369 : Rat) / 6144) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork7_alt1_test4
theorem run1_fork7_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 64)
    let v3 : Rat := ((((4 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := (((1 : Rat) / 1) / (v0 * v0))
    let v5 : Rat := (v1 / ((16 : Rat) / 1))
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := ((((v1 / ((2 : Rat) / 1)) - v5) - v3) - (v4 * v6))
    let lhs : Rat := v7
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-685 : Rat) / 3072) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork7_alt2_test4
theorem run1_fork7_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((((2 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := (((v1 * v0) * v0) / ((768 : Rat) / 1))
    let v5 : Rat := (v0 + ((((2 : Rat) / 1) * v4) * v2))
    let v6 : Rat := ((v5 ^ (2 : Nat)) / (v0 * v0))
    let v7 : Rat := (max (v6 - ((1 : Rat) / 1)) (-(v6 - ((1 : Rat) / 1))))
    let lhs : Rat := v3
    let rhs : Rat := v7
    lhs = ((1 : Rat) / 6144) ∧ rhs = ((24577 : Rat) / 150994944) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork7_alt3_test1
theorem run1_fork7_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((((2 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := (((1 : Rat) / 1) + v3)
    let v5 : Rat := (((v1 * v0) * v0) / ((768 : Rat) / 1))
    let v6 : Rat := (v0 + ((((2 : Rat) / 1) * v5) * v2))
    let v7 : Rat := ((v6 ^ (2 : Nat)) / (v0 * v0))
    let lhs : Rat := v4
    let rhs : Rat := v7
    lhs = ((6145 : Rat) / 6144) ∧ rhs = ((151019521 : Rat) / 150994944) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork7_alt3_test2
theorem run1_fork7_alt4_test4 :
    let v0 : Rat := ((1 : Rat) / 16)
    let v1 : Rat := ((1 : Rat) / 16)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((((24 : Rat) / 1) * (((v1 * v0) * v0) / ((768 : Rat) / 1))) / (v0 * v0))
    let v4 : Rat := ((2 : Rat) / 1)
    let v5 : Rat := (v1 / ((16 : Rat) / 1))
    let v6 : Rat := (v1 * v2)
    let v7 : Rat := ((((v1 / ((2 : Rat) / 1)) - v5) - v3) - (v4 * v6))
    let lhs : Rat := v7
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 512) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork7_alt4_test4
end REA

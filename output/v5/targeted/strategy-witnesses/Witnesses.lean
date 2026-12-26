import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (((-((3 : Rat) / 1)) * ((v0 * v0) - (v1 * v1))) / ((5 : Rat) / 1))
    let v6 : Rat := ((((-((6 : Rat) / 1)) * v0) * v1) / ((5 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((144 : Rat) / 25) ∧ rhs = ((25 : Rat) / 4) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt2_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := v0
    let v4 : Rat := v1
    let v5 : Rat := ((((((1 : Rat) / 1) - v0) ^ (2 : Nat)) - (v1 * v1)) / ((4 : Rat) / 1))
    let v6 : Rat := (((v0 - ((1 : Rat) / 1)) * v1) / ((2 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((81 : Rat) / 16) ∧ rhs = ((25 : Rat) / 4) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test1
theorem run1_fork1_alt3_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (((((4 : Rat) / 1) - (v0 * v0)) + (v1 * v1)) / ((5 : Rat) / 1))
    let v4 : Rat := ((((-((2 : Rat) / 1)) * v0) * v1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((12 : Rat) / 1) * v0) / ((25 : Rat) / 1))
    let v6 : Rat := ((((12 : Rat) / 1) * v1) / ((25 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((576 : Rat) / 625) ∧ rhs = ((25 : Rat) / 16) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test1
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := v1
    let v4 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((3 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := v5
    let v7 : Rat := ((((4 : Rat) / 1) * v3) / ((5 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-59 : Rat) / 200) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt1_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := v1
    let v4 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((3 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := v5
    let v7 : Rat := ((((4 : Rat) / 1) * v3) / ((5 : Rat) / 1))
    let v8 : Rat := ((((3 : Rat) / 1) * v4) / ((5 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3324697 : Rat) / 500000) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test2
theorem run1_fork2_alt2_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((v1 - ((1 : Rat) / 1)) / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v5 : Rat := ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1))
    let v6 : Rat := ((v5 - v3) / ((2 : Rat) / 1))
    let v7 : Rat := ((v4 + v5) / ((2 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test1
theorem run1_fork2_alt2_test2 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((v1 - ((1 : Rat) / 1)) / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v5 : Rat := ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1))
    let v6 : Rat := ((v5 - v3) / ((2 : Rat) / 1))
    let v7 : Rat := ((v4 + v5) / ((2 : Rat) / 1))
    let v8 : Rat := ((v3 - v4) / ((2 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 32) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test2
theorem run1_fork2_alt3_test1 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (v0 / ((5 : Rat) / 1))
    let v4 : Rat := ((((4 : Rat) / 1) + (((3 : Rat) / 1) * v1)) / ((5 : Rat) / 1))
    let v5 : Rat := ((((4 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := (v4 / ((5 : Rat) / 1))
    let v7 : Rat := (((((4 : Rat) / 1) * v3) + (((3 : Rat) / 1) * v5)) / ((5 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 40) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test1
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((-2 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (v0 / ((5 : Rat) / 1))
    let v4 : Rat := ((((4 : Rat) / 1) + (((3 : Rat) / 1) * v1)) / ((5 : Rat) / 1))
    let v5 : Rat := ((((4 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := (v4 / ((5 : Rat) / 1))
    let v7 : Rat := (((((4 : Rat) / 1) * v3) + (((3 : Rat) / 1) * v5)) / ((5 : Rat) / 1))
    let v8 : Rat := ((((4 : Rat) / 1) * v4) / ((5 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-5817 : Rat) / 20000) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 5)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := (((((4 : Rat) / 1) * v0) * v0) / (((5 : Rat) / 1) * v3))
    let v5 : Rat := ((((-((3 : Rat) / 1)) * v1) * v1) / (((5 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((9 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v7 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((25 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt2_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 20)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := ((v0 * v1) / v3)
    let v5 : Rat := (((v0 - v1) ^ (2 : Nat)) / (((4 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((v3 + ((v0 - v1) ^ (2 : Nat))) / (((4 : Rat) / 1) * v3)))
    let v7 : Rat := v6
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 200) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test1
theorem run1_fork3_alt3_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 5)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := ((((((4 : Rat) / 1) * v0) * v0) - (v1 * v1)) / (((5 : Rat) / 1) * v3))
    let v5 : Rat := (((((12 : Rat) / 1) * v0) * v1) / (((25 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((17 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v7 : Rat := (((1 : Rat) / 1) - ((((((25 : Rat) / 1) * v0) * v0) + (v1 * v1)) / (((25 : Rat) / 1) * v3)))
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-48 : Rat) / 625) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test1
theorem run2_fork1_alt1_test1 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((-3 : Rat) / 2)
    let v2 : Rat := ((3 : Rat) / 5)
    let v3 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := (((-((3 : Rat) / 1)) * ((v0 * v0) - (v1 * v1))) / ((5 : Rat) / 1))
    let v6 : Rat := ((((-((6 : Rat) / 1)) * v0) * v1) / ((5 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((729 : Rat) / 100) ∧ rhs = ((1089 : Rat) / 100) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt1_test1
theorem run2_fork1_alt2_test1 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((-3 : Rat) / 2)
    let v2 : Rat := ((2 : Rat) / 5)
    let v3 : Rat := v0
    let v4 : Rat := v1
    let v5 : Rat := ((((((1 : Rat) / 1) - v0) ^ (2 : Nat)) - (v1 * v1)) / ((4 : Rat) / 1))
    let v6 : Rat := (((v0 - ((1 : Rat) / 1)) * v1) / ((2 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((289 : Rat) / 64) ∧ rhs = ((121 : Rat) / 25) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt2_test1
theorem run2_fork1_alt3_test1 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((-3 : Rat) / 2)
    let v2 : Rat := ((2 : Rat) / 5)
    let v3 : Rat := (((((4 : Rat) / 1) - (v0 * v0)) + (v1 * v1)) / ((5 : Rat) / 1))
    let v4 : Rat := ((((-((2 : Rat) / 1)) * v0) * v1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((12 : Rat) / 1) * v0) / ((25 : Rat) / 1))
    let v6 : Rat := ((((12 : Rat) / 1) * v1) / ((25 : Rat) / 1))
    let v7 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v8 : Rat := ((v3 * v3) + (v4 * v4))
    let v9 : Rat := ((v5 * v5) + (v6 * v6))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((v2 * v7) ^ (2 : Nat))
    lhs = ((29 : Rat) / 20) ∧ rhs = ((121 : Rat) / 25) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt3_test1
theorem run2_fork2_alt1_test1 :
    let v0 : Rat := ((3 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 3)
    let v3 : Rat := v1
    let v4 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((3 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := v5
    let v7 : Rat := ((((4 : Rat) / 1) * v3) / ((5 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-323 : Rat) / 900) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test1
theorem run2_fork2_alt1_test2 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 5)
    let v3 : Rat := v1
    let v4 : Rat := (((4 : Rat) / 1) / ((5 : Rat) / 1))
    let v5 : Rat := ((((3 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := v5
    let v7 : Rat := ((((4 : Rat) / 1) * v3) / ((5 : Rat) / 1))
    let v8 : Rat := ((((3 : Rat) / 1) * v4) / ((5 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-823381 : Rat) / 1000000) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test2
theorem run2_fork2_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-4 : Rat) / 3)
    let v2 : Rat := ((1 : Rat) / 3)
    let v3 : Rat := ((v1 - ((1 : Rat) / 1)) / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v5 : Rat := ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1))
    let v6 : Rat := ((v5 - v3) / ((2 : Rat) / 1))
    let v7 : Rat := ((v4 + v5) / ((2 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-4175 : Rat) / 20736) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test1
theorem run2_fork2_alt2_test2 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((4 : Rat) / 3)
    let v2 : Rat := ((1 : Rat) / 3)
    let v3 : Rat := ((v1 - ((1 : Rat) / 1)) / ((2 : Rat) / 1))
    let v4 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v5 : Rat := ((((1 : Rat) / 1) - v0) / ((2 : Rat) / 1))
    let v6 : Rat := ((v5 - v3) / ((2 : Rat) / 1))
    let v7 : Rat := ((v4 + v5) / ((2 : Rat) / 1))
    let v8 : Rat := ((v3 - v4) / ((2 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-55451519 : Rat) / 241864704) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test2
theorem run2_fork2_alt3_test1 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((-4 : Rat) / 3)
    let v2 : Rat := ((1 : Rat) / 3)
    let v3 : Rat := (v0 / ((5 : Rat) / 1))
    let v4 : Rat := ((((4 : Rat) / 1) + (((3 : Rat) / 1) * v1)) / ((5 : Rat) / 1))
    let v5 : Rat := ((((4 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := (v4 / ((5 : Rat) / 1))
    let v7 : Rat := (((((4 : Rat) / 1) * v3) + (((3 : Rat) / 1) * v5)) / ((5 : Rat) / 1))
    let v8 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v9 : Rat := (v4 - (v0 * v3))
    let v10 : Rat := (v7 - (v0 * v6))
    let v11 : Rat := (((v9 * v9) + (v10 * v10)) - (((v2 * v2) * v8) * (((1 : Rat) / 1) + (v0 * v0))))
    let lhs : Rat := v11
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-70013 : Rat) / 101250) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test1
theorem run2_fork2_alt3_test2 :
    let v0 : Rat := ((-3 : Rat) / 2)
    let v1 : Rat := ((-4 : Rat) / 3)
    let v2 : Rat := ((1 : Rat) / 3)
    let v3 : Rat := (v0 / ((5 : Rat) / 1))
    let v4 : Rat := ((((4 : Rat) / 1) + (((3 : Rat) / 1) * v1)) / ((5 : Rat) / 1))
    let v5 : Rat := ((((4 : Rat) / 1) * v0) / ((5 : Rat) / 1))
    let v6 : Rat := (v4 / ((5 : Rat) / 1))
    let v7 : Rat := (((((4 : Rat) / 1) * v3) + (((3 : Rat) / 1) * v5)) / ((5 : Rat) / 1))
    let v8 : Rat := ((((4 : Rat) / 1) * v4) / ((5 : Rat) / 1))
    let v9 : Rat := ((((1 : Rat) / 1) + (v0 * v0)) + (v1 * v1))
    let v10 : Rat := (v4 - (v0 * v3))
    let v11 : Rat := (v5 - (v1 * v3))
    let v12 : Rat := (v7 - (v0 * v6))
    let v13 : Rat := (v8 - (v1 * v6))
    let v14 : Rat := (((v10 * v10) + (v12 * v12)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v0 * v0))))
    let v15 : Rat := (((v10 * v11) + (v12 * v13)) - ((((v2 * v2) * v9) * v0) * v1))
    let v16 : Rat := (((v11 * v11) + (v13 * v13)) - (((v2 * v2) * v9) * (((1 : Rat) / 1) + (v1 * v1))))
    let lhs : Rat := ((v14 * v16) - (v15 * v15))
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-6310881937 : Rat) / 7381125000) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test2
theorem run2_fork3_alt1_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-3 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := (((((4 : Rat) / 1) * v0) * v0) / (((5 : Rat) / 1) * v3))
    let v5 : Rat := ((((-((3 : Rat) / 1)) * v1) * v1) / (((5 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((9 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v7 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((25 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test1
theorem run2_fork3_alt2_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-3 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 10)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := ((v0 * v1) / v3)
    let v5 : Rat := (((v0 - v1) ^ (2 : Nat)) / (((4 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((v3 + ((v0 - v1) ^ (2 : Nat))) / (((4 : Rat) / 1) * v3)))
    let v7 : Rat := v6
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 50) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt2_test1
theorem run2_fork3_alt3_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((-3 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((v0 * v0) + (v1 * v1))
    let v4 : Rat := ((((((4 : Rat) / 1) * v0) * v0) - (v1 * v1)) / (((5 : Rat) / 1) * v3))
    let v5 : Rat := (((((12 : Rat) / 1) * v0) * v1) / (((25 : Rat) / 1) * v3))
    let v6 : Rat := (((1 : Rat) / 1) - ((((((16 : Rat) / 1) * v0) * v0) + ((((17 : Rat) / 1) * v1) * v1)) / (((25 : Rat) / 1) * v3)))
    let v7 : Rat := (((1 : Rat) / 1) - ((((((25 : Rat) / 1) * v0) * v0) + (v1 * v1)) / (((25 : Rat) / 1) * v3)))
    let v8 : Rat := (((max ((0 : Rat) / 1) ((max v4 (-v4)) - (v2 * v2))) ^ (2 : Nat)) - (((((2 : Rat) / 1) * v2) * v2) * (v6 + v7)))
    let v9 : Rat := (((max ((0 : Rat) / 1) (((max v5 (-v5)) - (((2 : Rat) / 1) * v2)) - (v2 * v2))) ^ (2 : Nat)) - (v6 * v7))
    let lhs : Rat := (max v8 v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-903 : Rat) / 6400) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test1
end REA

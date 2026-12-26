import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((((1 : Rat) / 1) - (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v0) * v1)
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((0 : Rat) / 1) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) - (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v1) - ((((2 : Rat) / 1) * v0) * v1))
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((25 : Rat) / 64) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test1
theorem run1_fork1_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) + (v0 ^ (2 : Nat))) - (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v1) + ((((2 : Rat) / 1) * v0) * v1))
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((1 : Rat) / 16) ∧ rhs = ((25 : Rat) / 64) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test1
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((-3 : Rat) / 4)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := (((1 : Rat) / 1) - (v0 ^ (2 : Nat)))
    let v4 : Rat := v0
    let v5 : Rat := (-(v0 ^ (2 : Nat)))
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-3 : Rat) / 32) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) - (v0 ^ (2 : Nat)))
    let v4 : Rat := (((1 : Rat) / 1) + v0)
    let v5 : Rat := ((v0 ^ (2 : Nat)) - ((1 : Rat) / 1))
    let v6 : Rat := ((2 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test1
theorem run1_fork2_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((((1 : Rat) / 1) - v0) ^ (2 : Nat))
    let v4 : Rat := (((1 : Rat) / 1) - v0)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) ^ (2 : Nat))
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test1
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 512)
    let v3 : Rat := ((1 : Rat) / 32)
    let v4 : Rat := (v0 + v1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := v0
    let v7 : Rat := (((1 : Rat) / 1) + v0)
    let v8 : Rat := (v0 + v1)
    let v9 : Rat := ((1 : Rat) / 1)
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((49 : Rat) / 1) ∧ rhs = ((3291673 : Rat) / 65536) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt2_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 8)
    let v3 : Rat := ((1 : Rat) / 512)
    let v4 : Rat := ((((1 : Rat) / 1) + v0) - v1)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) - v1)
    let v6 : Rat := (((1 : Rat) / 1) + v0)
    let v7 : Rat := ((((1 : Rat) / 1) - v0) - (((2 : Rat) / 1) * v1))
    let v8 : Rat := (v0 - ((1 : Rat) / 1))
    let v9 : Rat := (((2 : Rat) / 1) - (((2 : Rat) / 1) * v1))
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((900 : Rat) / 1) ∧ rhs = ((58258521 : Rat) / 16384) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test1
theorem run1_fork3_alt3_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 512)
    let v3 : Rat := ((1 : Rat) / 32)
    let v4 : Rat := ((((1 : Rat) / 1) - v0) + v1)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) + v1)
    let v6 : Rat := (((1 : Rat) / 1) - v0)
    let v7 : Rat := (((1 : Rat) / 1) - v0)
    let v8 : Rat := (((1 : Rat) / 1) - v0)
    let v9 : Rat := ((0 : Rat) / 1)
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((64 : Rat) / 1) ∧ rhs = ((2351195 : Rat) / 32768) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test1
theorem run2_fork1_alt1_test1 :
    let v0 : Rat := ((-5 : Rat) / 4)
    let v1 : Rat := ((-3 : Rat) / 4)
    let v2 : Rat := ((2 : Rat) / 3)
    let v3 : Rat := ((((1 : Rat) / 1) - (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v0) * v1)
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((225 : Rat) / 64) ∧ rhs = ((625 : Rat) / 144) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt1_test1
theorem run2_fork1_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-1 : Rat) / 4)
    let v2 : Rat := ((2 : Rat) / 3)
    let v3 : Rat := (((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) - (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v1) - ((((2 : Rat) / 1) * v0) * v1))
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((10897 : Rat) / 20736) ∧ rhs = ((28561 : Rat) / 46656) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt2_test1
theorem run2_fork1_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-3 : Rat) / 4)
    let v2 : Rat := ((2 : Rat) / 3)
    let v3 : Rat := (((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) + (v0 ^ (2 : Nat))) - (v1 ^ (2 : Nat)))
    let v4 : Rat := (((-((2 : Rat) / 1)) * v1) + ((((2 : Rat) / 1) * v0) * v1))
    let v5 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v6 : Rat := ((v3 ^ (2 : Nat)) + (v4 ^ (2 : Nat)))
    let lhs : Rat := v6
    let rhs : Rat := ((v2 ^ (2 : Nat)) * (v5 ^ (2 : Nat)))
    lhs = ((21025 : Rat) / 20736) ∧ rhs = ((58081 : Rat) / 46656) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork1_alt3_test1
theorem run2_fork2_alt1_test1 :
    let v0 : Rat := ((-4 : Rat) / 5)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 6)
    let v3 : Rat := (((1 : Rat) / 1) - (v0 ^ (2 : Nat)))
    let v4 : Rat := v0
    let v5 : Rat := (-(v0 ^ (2 : Nat)))
    let v6 : Rat := ((1 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-2 : Rat) / 75) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test1
theorem run2_fork2_alt2_test1 :
    let v0 : Rat := ((3 : Rat) / 5)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 32)
    let v3 : Rat := ((((1 : Rat) / 1) - (((2 : Rat) / 1) * v0)) - (v0 ^ (2 : Nat)))
    let v4 : Rat := (((1 : Rat) / 1) + v0)
    let v5 : Rat := ((v0 ^ (2 : Nat)) - ((1 : Rat) / 1))
    let v6 : Rat := ((2 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-33 : Rat) / 2000) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test1
theorem run2_fork2_alt3_test1 :
    let v0 : Rat := ((3 : Rat) / 5)
    let v1 : Rat := ((1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 6)
    let v3 : Rat := ((((1 : Rat) / 1) - v0) ^ (2 : Nat))
    let v4 : Rat := (((1 : Rat) / 1) - v0)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) ^ (2 : Nat))
    let v6 : Rat := ((0 : Rat) / 1)
    let v7 : Rat := (((max v3 (-v3)) - (v1 * (max v4 (-v4)))) - v2)
    let v8 : Rat := (((max v5 (-v5)) - (v1 * (max v6 (-v6)))) - v2)
    let v9 : Rat := ((max ((v3 * v6) - (v4 * v5)) (-((v3 * v6) - (v4 * v5)))) - (v2 * ((max v4 (-v4)) + (max v6 (-v6)))))
    let lhs : Rat := (max (max v7 v8) v9)
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 375) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test1
theorem run2_fork3_alt1_test1 :
    let v0 : Rat := ((-3 : Rat) / 4)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 256)
    let v3 : Rat := ((1 : Rat) / 64)
    let v4 : Rat := (v0 + v1)
    let v5 : Rat := ((1 : Rat) / 1)
    let v6 : Rat := v0
    let v7 : Rat := (((1 : Rat) / 1) + v0)
    let v8 : Rat := (v0 + v1)
    let v9 : Rat := ((1 : Rat) / 1)
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((7921 : Rat) / 4096) ∧ rhs = ((88549963 : Rat) / 33554432) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test1
theorem run2_fork3_alt2_test1 :
    let v0 : Rat := ((-3 : Rat) / 4)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := ((1 : Rat) / 1024)
    let v4 : Rat := ((((1 : Rat) / 1) + v0) - v1)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) - v1)
    let v6 : Rat := (((1 : Rat) / 1) + v0)
    let v7 : Rat := ((((1 : Rat) / 1) - v0) - (((2 : Rat) / 1) * v1))
    let v8 : Rat := (v0 - ((1 : Rat) / 1))
    let v9 : Rat := (((2 : Rat) / 1) - (((2 : Rat) / 1) * v1))
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((600625 : Rat) / 4096) ∧ rhs = ((5427042075 : Rat) / 33554432) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt2_test1
theorem run2_fork3_alt3_test1 :
    let v0 : Rat := ((-3 : Rat) / 4)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((1 : Rat) / 16)
    let v3 : Rat := ((1 : Rat) / 1024)
    let v4 : Rat := ((((1 : Rat) / 1) - v0) + v1)
    let v5 : Rat := ((((1 : Rat) / 1) - v0) + v1)
    let v6 : Rat := (((1 : Rat) / 1) - v0)
    let v7 : Rat := (((1 : Rat) / 1) - v0)
    let v8 : Rat := (((1 : Rat) / 1) - v0)
    let v9 : Rat := ((0 : Rat) / 1)
    let v10 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + (v1 ^ (2 : Nat)))
    let v11 : Rat := (((v4 ^ (2 : Nat)) + (v5 ^ (2 : Nat))) + (v6 ^ (2 : Nat)))
    let v12 : Rat := (((v7 ^ (2 : Nat)) + (v8 ^ (2 : Nat))) + (v9 ^ (2 : Nat)))
    let v13 : Rat := ((v4 + (v0 * v5)) + (v1 * v6))
    let v14 : Rat := ((v7 + (v0 * v8)) + (v1 * v9))
    let v15 : Rat := (((v4 * v7) + (v5 * v8)) + (v6 * v9))
    let v16 : Rat := ((((v5 * v9) - (v6 * v8)) - (v0 * ((v4 * v9) - (v6 * v7)))) + (v1 * ((v4 * v8) - (v5 * v7))))
    let v17 : Rat := ((((((v10 * v11) - (v13 ^ (2 : Nat))) + (v10 * v12)) - (v14 ^ (2 : Nat))) + (v11 * v12)) - (v15 ^ (2 : Nat)))
    let v18 : Rat := ((((262 : Rat) / 1) * (v3 ^ (2 : Nat))) + ((v2 ^ (2 : Nat)) * ((((29 : Rat) / 1) * v10) + (((3 : Rat) / 1) * v11))))
    let lhs : Rat := (v16 ^ (2 : Nat))
    let rhs : Rat := ((((4 : Rat) / 1) * v17) * v18)
    lhs = ((117649 : Rat) / 4096) ∧ rhs = ((1514081075 : Rat) / 33554432) ∧ ¬ (lhs > rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test1
end REA

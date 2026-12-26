import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((4 : Rat) / 9) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test1
theorem run1_fork1_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) / ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((5 : Rat) / 14) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test2
theorem run1_fork1_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((v0 ^ (2 : Nat)) / ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v2
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test2
theorem run1_fork1_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((4 : Rat) / 9) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test1
theorem run1_fork1_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((16 : Rat) / 45) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork1_alt3_test2
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((2 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + (v0 ^ (2 : Nat)))) / (((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))) ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((80 : Rat) / 441) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((2 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + (v0 ^ (2 : Nat)))) / (((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))) ^ (2 : Nat)))
    let v6 : Rat := v5
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((80 : Rat) / 441) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test2
theorem run1_fork2_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (((v0 ^ (2 : Nat)) * (((v0 * v1) - (((2 : Rat) / 1) * v2)) ^ (2 : Nat))) / ((v0 ^ (2 : Nat)) + (v2 ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test1
theorem run1_fork2_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := ((2 : Rat) / 1)
    let v4 : Rat := (((((v2 * v3) ^ (2 : Nat)) * (v1 ^ (2 : Nat))) * (v0 ^ (2 : Nat))) / ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test2
theorem run1_fork2_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((2 : Rat) / 1)
    let v5 : Rat := ((((v3 * v4) ^ (2 : Nat)) * ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) * (((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) ^ (2 : Nat))))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((64 : Rat) / 289) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test1
theorem run1_fork2_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((2 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat)))) / (((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((64 : Rat) / 289) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork2_alt3_test2
theorem run1_fork3_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((512 : Rat) / 2563) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test1
theorem run1_fork3_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v5 : Rat := ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) * v4)
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((515 : Rat) / 2563) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test2
theorem run1_fork3_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((2 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v5 : Rat := (((((4 : Rat) / 1) * v3) * (v0 ^ (2 : Nat))) * v4)
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((2 : Rat) / 19) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test3
theorem run1_fork3_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := (((((v0 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v2) / ((((3 : Rat) / 1) * v2) + ((1 : Rat) / 1))) / (((((v0 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v2) / ((((3 : Rat) / 1) * v2) + ((1 : Rat) / 1))) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 259) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test2
theorem run1_fork3_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) / ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test1
theorem run1_fork3_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test2
theorem run1_fork3_alt3_test3 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((1 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v5 : Rat := ((((((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat)) * (v1 ^ (2 : Nat))) * (((((3 : Rat) / 1) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1))) - (v3 / (v3 + ((1 : Rat) / 1))))) * v4) / (((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((64009 : Rat) / 648767) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt3_test3
theorem run2_fork1_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((36 : Rat) / 89) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork1_alt1_test1
theorem run2_fork1_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 2)
    let v3 : Rat := ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) / ((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((40 : Rat) / 89) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork1_alt1_test2
theorem run2_fork1_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((v0 ^ (2 : Nat)) / ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v2
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 10) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork1_alt2_test2
theorem run2_fork1_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((1 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((45 : Rat) / 94) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork1_alt3_test1
theorem run2_fork1_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 3)
    let v1 : Rat := ((-2 : Rat) / 1)
    let v2 : Rat := ((-1 : Rat) / 1)
    let v3 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((9 : Rat) / 22) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork1_alt3_test2
theorem run2_fork2_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((3 : Rat) / 4)
    let v4 : Rat := ((3 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + (v0 ^ (2 : Nat)))) / (((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))) ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((45 : Rat) / 196) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test1
theorem run2_fork2_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((3 : Rat) / 4)
    let v4 : Rat := ((3 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + (v0 ^ (2 : Nat)))) / (((((1 : Rat) / 1) + (v0 ^ (2 : Nat))) + ((v2 - (v0 * v1)) ^ (2 : Nat))) ^ (2 : Nat)))
    let v6 : Rat := v5
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((45 : Rat) / 196) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt1_test2
theorem run2_fork2_alt2_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := (((v0 ^ (2 : Nat)) * (((v0 * v1) - (((2 : Rat) / 1) * v2)) ^ (2 : Nat))) / ((v0 ^ (2 : Nat)) + (v2 ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test1
theorem run2_fork2_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((3 : Rat) / 4)
    let v3 : Rat := ((3 : Rat) / 1)
    let v4 : Rat := (((((v2 * v3) ^ (2 : Nat)) * (v1 ^ (2 : Nat))) * (v0 ^ (2 : Nat))) / ((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((81 : Rat) / 320) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt2_test2
theorem run2_fork2_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((3 : Rat) / 4)
    let v4 : Rat := ((3 : Rat) / 1)
    let v5 : Rat := ((((v3 * v4) ^ (2 : Nat)) * ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) / ((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) * (((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) ^ (2 : Nat))))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((81 : Rat) / 289) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test1
theorem run2_fork2_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 2)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 4)
    let v3 : Rat := ((3 : Rat) / 4)
    let v4 : Rat := ((3 : Rat) / 1)
    let v5 : Rat := (((((v3 * v4) ^ (2 : Nat)) * ((v2 - (v0 * v1)) ^ (2 : Nat))) * (((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat)))) / (((((1 : Rat) / 1) + ((v1 / ((2 : Rat) / 1)) ^ (2 : Nat))) + ((v2 - ((v0 * v1) / ((2 : Rat) / 1))) ^ (2 : Nat))) ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((81 : Rat) / 289) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork2_alt3_test2
theorem run2_fork3_alt1_test1 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((64 : Rat) / 323) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test1
theorem run2_fork3_alt1_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v5 : Rat := ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) * v4)
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((67 : Rat) / 323) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test2
theorem run2_fork3_alt1_test3 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((32 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((6 : Rat) / 1) * v3) * (v0 ^ (2 : Nat)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let v5 : Rat := (((((4 : Rat) / 1) * v3) * (v0 ^ (2 : Nat))) * v4)
    let lhs : Rat := v5
    let rhs : Rat := (((1 : Rat) / 1) / ((16 : Rat) / 1))
    lhs = ((2 : Rat) / 19) ∧ rhs = ((1 : Rat) / 16) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run2_fork3_alt1_test3
theorem run2_fork3_alt2_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((1 : Rat) / 4)
    let v2 : Rat := ((8 : Rat) / 1)
    let v3 : Rat := (((((v0 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v2) / ((((3 : Rat) / 1) * v2) + ((1 : Rat) / 1))) / (((((v0 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v2) / ((((3 : Rat) / 1) * v2) + ((1 : Rat) / 1))) + (v1 ^ (2 : Nat))))
    let lhs : Rat := v3
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((3 : Rat) / 203) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork3_alt2_test2
theorem run2_fork3_alt3_test1 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) / ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test1
theorem run2_fork3_alt3_test2 :
    let v0 : Rat := ((1 : Rat) / 32)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((2 : Rat) / 1)
    let v3 : Rat := ((8 : Rat) / 1)
    let v4 : Rat := (((1 : Rat) / 1) / ((((1 : Rat) / 1) + ((((v1 ^ (2 : Nat)) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) + ((v2 - ((((v0 * v1) * ((3 : Rat) / 1)) * v3) / ((((3 : Rat) / 1) * v3) + ((1 : Rat) / 1)))) ^ (2 : Nat))))
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) / ((4 : Rat) / 1))
    lhs = ((1 : Rat) / 5) ∧ rhs = ((1 : Rat) / 4) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run2_fork3_alt3_test2
end REA

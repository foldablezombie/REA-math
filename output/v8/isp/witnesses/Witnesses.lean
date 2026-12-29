import Std
namespace REA
set_option maxRecDepth 8192
set_option maxHeartbeats 2000000
theorem run1_fork1_alt1_test2 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := (v0 ^ (3 : Nat))
    let lhs : Rat := v1
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test2
theorem run1_fork1_alt1_test4 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((0 : Rat) / 1)
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((((v1 * v3) * v2) * v0) + (v2 ^ (2 : Nat)))
    let lhs : Rat := v4
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt1_test4
theorem run1_fork1_alt2_test3 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := v0
    let v2 : Rat := v0
    let v3 : Rat := (v2 * (v1 ^ (2 : Nat)))
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((1 : Rat) / 512) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test3
theorem run1_fork1_alt2_test4 :
    let v0 : Rat := ((1 : Rat) / 8)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((1 : Rat) / 1)
    let v3 : Rat := v0
    let v4 : Rat := v0
    let v5 : Rat := ((((v2 * v4) * v3) * v1) + (v3 ^ (2 : Nat)))
    let lhs : Rat := v5
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((0 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≠ rhs) := by decide +kernel
#print axioms run1_fork1_alt2_test4
theorem run1_fork2_alt1_test1 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((v2 - v3) + v4)
    let lhs : Rat := v5
    let rhs : Rat := v0
    lhs = ((-3 : Rat) / 4) ∧ rhs = ((-1 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test1
theorem run1_fork2_alt1_test2 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 2)
    let v2 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v3 : Rat := ((0 : Rat) / 1)
    let v4 : Rat := ((0 : Rat) / 1)
    let v5 : Rat := ((v2 + v3) + v4)
    let lhs : Rat := v5
    let rhs : Rat := v1
    lhs = ((-3 : Rat) / 4) ∧ rhs = ((-1 : Rat) / 2) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt1_test2
theorem run1_fork2_alt2_test3 :
    let v0 : Rat := ((-1 : Rat) / 1)
    let v1 : Rat := ((-1 : Rat) / 1)
    let v2 : Rat := ((v0 + v1) / ((2 : Rat) / 1))
    let v3 : Rat := v2
    let lhs : Rat := v3
    let rhs : Rat := ((0 : Rat) / 1)
    lhs = ((-1 : Rat) / 1) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs = rhs) := by decide +kernel
#print axioms run1_fork2_alt2_test3
theorem run1_fork3_alt1_test3 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((0 : Rat) / 1)
    let v2 : Rat := ((v0 + v1) / ((4 : Rat) / 1))
    let v3 : Rat := (((((8 : Rat) / 1) - v0) - v1) / ((8 : Rat) / 1))
    let v4 : Rat := (((1 : Rat) / 1) - v2)
    let v5 : Rat := (((1 : Rat) / 1) - v3)
    let v6 : Rat := ((v4 + (((3 : Rat) / 1) * v5)) / ((4 : Rat) / 1))
    let lhs : Rat := v6
    let rhs : Rat := (((1 : Rat) / 1) / ((2 : Rat) / 1))
    lhs = ((1 : Rat) / 4) ∧ rhs = ((1 : Rat) / 2) ∧ ¬ (lhs ≥ rhs) := by decide +kernel
#print axioms run1_fork3_alt1_test3
theorem run1_fork3_alt2_test1 :
    let v0 : Rat := ((0 : Rat) / 1)
    let v1 : Rat := ((4 : Rat) / 1)
    let v2 : Rat := (((v0 ^ (2 : Nat)) + (v1 ^ (2 : Nat))) / ((32 : Rat) / 1))
    let v3 : Rat := (max ((0 : Rat) / 1) ((max v0 v1) - ((3 : Rat) / 1)))
    let v4 : Rat := (((1 : Rat) / 1) - v2)
    let lhs : Rat := v4
    let rhs : Rat := (((1 : Rat) / 1) - v3)
    lhs = ((1 : Rat) / 2) ∧ rhs = ((0 : Rat) / 1) ∧ ¬ (lhs ≤ rhs) := by decide +kernel
#print axioms run1_fork3_alt2_test1
end REA

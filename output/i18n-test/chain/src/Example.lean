import Bridge

namespace Example

theorem chain (a b c d : Nat) (hab : a ≤ b) (hbc : b ≤ c) (hcd : c ≤ d) : a ≤ d := by
  have hac := bridge a b c hab hbc
  exact Nat.le_trans hac hcd

end Example

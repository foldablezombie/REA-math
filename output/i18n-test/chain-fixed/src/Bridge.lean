namespace Example

lemma bridge (a b c : Nat) (hab : a ≤ b) (hbc : b ≤ c) : a ≤ c :=
  Nat.le_trans hab hbc

end Example

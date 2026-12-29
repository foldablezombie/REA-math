# Example.chain

原文の参照経路と局所計算を照合しました。Lean カーネル検証は未実施です。モデルが誤りを見落とす可能性があります。

## 再構成した動機

Nat.le_trans hab hbc を用いて hac : a ≤ c を構成する。

Bridge.lean · 3–4

Example.chain → Example.bridge

根拠あり · Example.bridge と Example.chain により、端点に関する論証が成立する。bridge_span の記録から、変更を加えなかった二つの比較がそれぞれ 27 点中 9 点で検査に合格し、18 点で不合格となったことが確認できる。合成した場合は全 27 点で合格し、不合格は 0 点であった。いずれの候補にも未定義の点はなかった。別途行った gap_sum の試行では、異なる候補を検査している。いずれの有限試行も、普遍的な主張や極限に関する主張を確立するものではない。

## どの端点を残す必要があるか

bridge の抜粋には Nat.le_trans hab hbc とある。

Bridge.lean · 3–4

Example.chain → Example.bridge

根拠あり · Example.bridge は Nat.le_trans hab hbc を明示的に適用し、両方の仮定を満たす任意の自然数について、a ≤ b と b ≤ c を合成して a ≤ c を得ている。hab をそのまま残す場合、意図した合成には b = c が必要であり、hbc をそのまま残す場合、意図した結論を得るには a = b が必要である。いずれの等式も保証されていない。数値例はこの一般的な論証を正しく例示している。

## 共通の端点で不等式の連鎖を完成させる

hac を bridge a b c hab hbc に束縛し、Nat.le_trans hac hcd を適用する。

Example.lean · 5–7

Example.chain

根拠あり · Example.chain は hac を bridge a b c hab hbc に束縛しており、その宣言上の結果は a ≤ c である。次に、Nat.le_trans hac hcd が a ≤ c と c ≤ d を合成し、まさに a ≤ d を導く。反例 a = b = c = 1, d = 0 は、最初の二つの仮定だけでは不十分であることを正しく示している。該当する二つの抜粋はいずれも途中で切れていない。

## 要確認

候補の中には、成功と失敗のパターンが同じものがある。

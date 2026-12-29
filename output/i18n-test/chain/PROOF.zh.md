# Example.chain

已核对原文依赖与局部计算。未执行 Lean 内核验证。模型复核仍可能遗漏错误。

## 重构动机

利用 Nat.le_trans hab hbc 构造 hac : a ≤ c。

Bridge.lean · 3–4

Example.chain → Example.bridge

有支持 · Example.bridge 和 Example.chain 确立了关于端点的论证。bridge_span 的记录证实，每个未经改动的比较式在 27 个点中均有 9 个点通过检验，18 个点未通过。复合所得的比较式在全部 27 个点上均通过检验，未通过的点数为 0。所有候选式在各点上均有定义。另行开展的 gap_sum 试验检验的是不同的候选式。这两项有限试验均不足以确立普遍性断言或有关极限的断言。

## 必须保留哪些端点？

bridge 的摘录中给出了 Nat.le_trans hab hbc。

Bridge.lean · 3–4

Example.chain → Example.bridge

有支持 · Example.bridge 显式应用 Nat.le_trans hab hbc，对满足两个假设的任意自然数，将 a ≤ b 和 b ≤ c 合成为 a ≤ c。若直接保留 hab，则须有 b = c 才能完成预期的合成；若保留 hbc，则须有 a = b 才能得到预期的结论。两个等式均不保证成立。数值示例正确地说明了这一一般性论证。

## 在公共端点处完成不等式链的推导

将 hac 绑定到 bridge a b c hab hbc，并应用 Nat.le_trans hac hcd。

Example.lean · 5–7

Example.chain

有支持 · Example.chain 将 hac 绑定到 bridge a b c hab hbc，其声明的结果为 a ≤ c。随后，Nat.le_trans hac hcd 将 a ≤ c 与 c ≤ d 合成，恰好得到 a ≤ d。反例 a = b = c = 1，d = 0 正确地表明，仅凭前两个假设并不足以推出结论。两处相关摘录均未被截断。

## 待复核

有些候选方案的成功与失败模式相同。

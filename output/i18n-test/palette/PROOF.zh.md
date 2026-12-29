# SmallPalette.no_monochromatic

已核对原文依赖与局部计算。未执行 Lean 内核验证。模型复核仍可能遗漏错误。

## 重构动机

针对另一端所在的每个块分别选取用于比较的位。

Example.lean · 7–8

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.edge → SmallPalette.bit

有支持 · 每个块中两种奇偶性的顶点各有两个，因此每个块内三角形都必然同时出现两种块内边颜色。三个不同的块没有共同的可用颜色。对于跨两个块的三角形，块内边不可能取其所在块对应的颜色，因而单色三角形唯一可能的颜色是外部顶点所在块对应的颜色。所提出的两条替代规则在各自给出的例子中均告失败。

## 使两条着色规则相互配合

对循环顺序中的下一个块选取低位，对另一个块选取高位。

Example.lean · 10–15

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.edge

有支持 · 对于 x = 4i+2h+ℓ，提取出的两个比特分别为 ℓ 和 h。奇偶性相同的不同偏移量在 h 位上取值不同。因此，每条颜色为 j 的块内边的两个端点具有不同的 bⱼ 值。启用匹配且端点按递增顺序排列时，颜色为 j 要求两个相应比特在 i < j 时相同，在 i > j 时不同。在任一情形下，固定 w 后，bⱼ(x) 都只能取同一个值，因而两个端点与该固定顶点相连的边不可能同时具有这一颜色。

## 恰好遍历每个三角形一次

嵌套的取值范围保证 u < v 且 v < w。

Example.lean · 17–19

SmallPalette.no_monochromatic → SmallPalette.violations → SmallPalette.triples

有支持 · 三个取值范围各自恰好包含每个小于 12 的自然数一次。依次进行的筛选保证 u < v < w，而 flatMap 和 map 使每种符合条件的选择都恰好保留一次。由递增排列的唯一性可得，三角形共有 12 × 11 × 10 ÷ 6 = 220 个。除以四取整保持非严格序关系，因此不同的块按索引递增的顺序出现。仅凭计数无法证明遍历的完备性。

## 识别单色三角形

要求两项比较均成立，且两者都以边 uw 的颜色作为共同的比较项。

Example.lean · 21–22

SmallPalette.no_monochromatic → SmallPalette.violations

有支持 · 自然数上的布尔相等性检验与逻辑合取共同实现了条件 a = b ∧ b = c，无论开关取何值，该条件都等价于三条边的颜色相同。启用匹配的例子给出 (1,1,0)，禁用匹配的例子给出 (2,1,1)。这两个例子分别否定了仅保留第一项比较或仅保留第二项比较的做法。因此，筛选条件在枚举出的三元组上恰好刻画了单色性。

## 完成全部有限情形的检验

定理摘录对 violations true = [] 调用了 decide +kernel。

Example.lean · 30–30

SmallPalette.no_monochromatic

有支持 · 完整的定理摘录直接对 violations true = [] 调用 decide +kernel。过滤结果为空意味着枚举出的每个三元组都不满足该合取式。因此，由枚举的完备性和检测的正确性可得针对所有递增三元组的排除结论。开关禁用时得到的计数 40 对应于另一种着色。所引证明中未出现任何一个计数定理。推导这一结论无需使用抽样网格。

## 待复核

Lean 摘录未提供独立的执行记录或探测结果。应将所报告的样本计数和网格覆盖情况视为独立的经验性断言，而非所引定理的推论。

所示依赖链确实存在。no_monochromatic 调用 violations true，violations 调用 edge，edge 又调用 bit。然而，violations 还直接使用了 triples，而摘录中缺少其定义。报告称有五个节点，但所示路径仅有四项。仅凭这些摘录，无法独立确定枚举的覆盖范围、次序或所报告的违规计数。请补充 triples 的定义，并核对节点数以消除这一出入。验证每个元素均小于 12 的递增三元组都恰好出现一次。应将结构重建与所示的内核判定分开论述。

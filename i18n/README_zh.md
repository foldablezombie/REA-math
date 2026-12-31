<div align="center">

[English](../README.md) · [한국어](README_ko.md) · [日本語](README_ja.md) · **简体中文**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../docs/wordmark-dark.svg">
  <img src="../docs/wordmark-light.svg" width="240" alt="REA-math">
</picture>

**Lean 给出证明，REA-math 解释原因。**

还原证明思路，检验其他方法，追溯每一步的依据。

</div>

$$
\underbrace{G \longrightarrow X}_{\text{用 Lean 4 构造并验证}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{用 REA 还原策略}}
$$

<div align="center">

**在这个 Lean 证明中，两种简化方法为什么都会失效？**<br>埃尔德什–塞凯赖什定理

<a href="../docs/erdos-szekeres/README.md">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/erdos-szekeres/zh.svg">
    <img src="../docs/erdos-szekeres/zh.gif" width="680" alt="对于 4, 2, 6，数出前面较小的数再加一，得到 3。对于 1, 5, 3，只选连续的数，得到 1。允许跳过中间的数，两例的最长递增子序列长度都是 2。">
  </picture>
</a>

REA-math 用 **27 个三元组检验了 3 种规则**。一种高估了长度，另一种漏掉了可以跳过中间数的情况。

[**分析自己的证明 →**](https://foldablezombie.github.io/REA-math/zh/guide/#setup) · [查看实验记录（英文）](../docs/erdos-szekeres/README.md) · [查看 Lean 源码](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Archive/Wiedijk100Theorems/AscendingDescendingSequences.lean#L39-L60)

[`v0.2.8`](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · 源码 **v0.2.10-dev** · `Lean 4` · `Codex` · `Claude Code` · `Gemini CLI`

</div>

## 快速开始

### 在智能体中试用

```text
请安装 https://github.com/foldablezombie/REA-math 并逆向分析 ./Solution.lean 中的 Solution.main。说明更简单的策略为何失败，列出每一步推理的 Lean 依据。
```

请替换为自己的路径和定理名。

### [下载 Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

安装 Node.js 22+ 和 Python 3.9+，在仓库根目录运行以下命令。在浏览器中打开终端显示的本机地址。按 Ctrl+C 停止服务。

```sh
node rea-math/scripts/studio.js
```

**导入证明**　在 **新建分析** 中选择 Lean 文件或项目文件夹，确认推荐的定理。**本地探索** 无需登录即可按名称推断依赖、检查声明位置、核对原文行。可以试用 [Example.lean](../examples/order/Example.lean)，或选择 `output/v8/isp/src` 下的 `Solution.not_ISP`。

**生成解说**　选择已登录的撰写和审查服务以及报告语言，确认发送后点击 **生成解说**。所选 Lean 文件将传到本地服务器，各分析阶段所需的资料交给所选服务，可能产生费用。输出保存在 `rea-books/run-…/book`，随后自动运行 `audit-reverse`。

**[无需模型即可查看](https://foldablezombie.github.io/REA-math/studio.html?lang=zh#new)** · 选择 Lean 文件或目录后，浏览器会推断依赖关系。打开保存的报告文件夹即可查看还原的论证。网页版支持本地浏览。要生成新分析，请在本机运行 Studio 并选择已登录的服务。

<details>
<summary>在工作区中打开 Lean 文件并查看已保存的分析及其依据</summary>

![在工作区中打开 Lean 文件并查看已保存的分析及其依据](../docs/rea-math-workspace.gif)

**离线使用**　下载后直接打开 [REA-math.html](../rea-math/REA-math.html) 即可查看五个模型、本地分析和已有报告。GitHub 只显示源码。**打开记录** 可读取 `evidence.json`，**打开报告文件夹** 还可加载论证和有限实验。打开文件夹还可加载保存的译文。导入记录需要另行核对。

**验证 → 核对报告文件**　按随附的 SHA-256 清单比对文件。此操作仅检查文件夹内部的一致性。

</details>

<details>
<summary>安装技能或使用 CLI</summary>

[**v0.2.8**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8)　[下载完整版](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)　·　[智能体插件](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-plugin.zip)　·　[技能](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-skill.zip)　·　[校验和](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/SHA256SUMS.txt)

| 工具 | 在仓库根目录安装技能 | 在新会话中调用 |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | 请 Gemini 使用 `rea-math` 技能 |

[技能与插件安装指南](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

请在仓库或完整版 ZIP 的根目录运行。生成时会调用所选服务，审计则离线核对已保存的记录。

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex
node rea-math/scripts/cli.js audit-reverse ./analysis
```

请选择已登录的 CLI。只用一个服务时可以省略 `--reviewer`。例如，使用 `--provider claude --reviewer gemini` 让 Claude 撰写、Gemini 审查。每个服务都会收到相应阶段所需的材料，可能产生费用。

</details>

## 直接问 AI，能得到哪些结果？

我们用同一个模型，围绕同一定理分两次提问。AI 也猜中了证明策略，并给出了反例。REA-math 还用相同的五个条件检验了三种规则，记录了每种规则违反的条件。

Lean 证明把以每个位置结尾的最长递增和最长递减子序列的长度配成一对。动画展示了递增的情形。记录的长度必须能由实际的子序列达到，并且遇到更大的数时还能延长。

| 计算各位置长度的规则 | 失败次数 | 实验发现 |
| :--- | :---: | :--- |
| 数出前面较小的数，再加一 | 8/27 | 在 `4, 2, 6` 中，4 和 2 都小于 6，但 4 在 2 前面，不能同时选入递增子序列。 |
| 只选连续的数 | 8/27 | 在 `1, 5, 3` 中，5 后面的数更小。跳过 5，就能从 1 递增到 3。 |
| 找出以当前位置结尾的最长递增子序列 | 0/27 | 这个长度对应真实的子序列，后面出现更大的数时还能继续延长。 |

实验也检查了递减的情况。有限个例子无法证明一般定理。本次运行中，REA-math 调用了 14 次模型，对照组调用了 2 次。

[查看双方的预测、提示词和开销（英文）](../docs/erdos-szekeres/README.md#same-model-two-workflows)

## 如何还原数学思路

**这一步要解决什么问题？什么线索能让人想到这一步？更简单的方法能走多远？**

1. **预测**　只看命题和定义，记录解题思路。
2. **还原思路**　阅读证明，找出启发每一步的线索。
3. **检验其他方法**　当比较有助于理解时，用相同的输入测试更简单的规则并记录反例。
4. **追溯依据**　将解释与 Lean 源码的对应行关联起来。
5. **评审**　分别评估推理和每一步的动机。

[思路还原与审阅](../rea-math/references/motivated.md) · [黎曼猜想相关解读（英文）](../output/rh-0.2.3-auto/paper.md)

## 6174 • 反推隐藏的规律

<div align="center">

**从一份 Lean 证明中反推出的规律，可以解释 384 组输入。**

**Lean 4 证明**　`kaprekar 10 6174 = 6174 := by decide`

把 6174 的四个数字从大到小排列，再减去倒序排列的数。 **7641 − 1467 = 6174**

<a href="https://foldablezombie.github.io/REA-math/zh/#kaprekar">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/kaprekar-384-zh.svg">
    <img src="../docs/kaprekar-384-zh.gif" width="580" alt="从 6174 = 999x + 90y 反推出首尾相差 6、中间相差 2。单独枚举 0000 到 9999 得到 384 组符合条件的输入。">
  </picture>
</a>

REA-math 从 **6174** 反推。按降序排列后，首尾必须相差 **6**，中间必须相差 **2**。

设首尾之差为 x，中间两位之差为 y，则 999x + 90y = 6174。两边同除以 9，得到 111x + 10y = 686。

单独检验 0000 到 9999，符合条件的共有 384 组，其中 27 组以 0 开头。

[查看全部 384 组输入](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) · [**换个数字试试 →**](https://foldablezombie.github.io/REA-math/zh/#k-try)

</div>

[6174 · 查看预测 7641 − 1467 的记录 (EN) ↗](https://foldablezombie.github.io/REA-math/kaprekar/report.html#discovery-path) · [对比 6 篇解说的原文摘录 (EN)](../docs/preview/6174-comparison.md)

[**如何分析自己的证明 →**](https://foldablezombie.github.io/REA-math/zh/guide/#setup) · [阅读自动解析 (EN)](https://foldablezombie.github.io/REA-math/kaprekar/paper.html) · [查看 Lean 依据 (EN)](https://foldablezombie.github.io/REA-math/kaprekar/report.html)

## 证明示例

| 证明与源码 | 还原的内容 | 结果 |
|---|---|---|
| [不变子空间问题](../output/v8/isp/src/Solution.lean) | 与陶哲轩的解说相比，初稿遗漏了什么？ | [四语摘要](https://foldablezombie.github.io/REA-math/zh/invariant-subspace-problem/) · [存档 · 한국어](../output/v8/isp/PROOF.md) |
| [三角形的边着色](../output/i18n-test/palette-fixed/src/Example.lean) | 一个比特如何防止出现单色三角形？ | [报告](https://foldablezombie.github.io/REA-math/palette/report.html?lang=zh) · [解说论文](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=zh) · [证据](../output/i18n-test/palette-fixed/PROOF.zh.md) |
| [自然数的顺序](../output/i18n-test/chain-fixed/src/Example.lean) | 为什么中间不等式的右端必须是 c？ | [报告](https://foldablezombie.github.io/REA-math/chain/report.html?lang=zh) · [解说论文](https://foldablezombie.github.io/REA-math/chain/paper.html?lang=zh) · [证据](../output/i18n-test/chain-fixed/PROOF.zh.md) |
| [埃尔德什问题 183](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | 怎样把部分颜色数的下界推广到所有足够大的颜色数？ | [四语摘要](https://foldablezombie.github.io/REA-math/zh/#ramsey) · [存档 · 한국어](../output/ramsey/rea/paper.md) |

### [为什么要换一个比特来比较？](https://foldablezombie.github.io/REA-math/zh/)

比较三种规则。中间一项是额外实验。Lean 文件中的开关对应第一项和第三项。

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

| 为什么要换一个比特来比较？ | / 220 | 判断 |
|---|---:|---|
| 不比较 · (0, 1, 4) | 40 | 三条边都是颜色 1。每个橙色点表示一个反例。 |
| 最低位 · (0, 2, 8) | 12 | 0 和 2 都是偶数。最低位无法区分它们，三条边都是颜色 2。 |
| 按块选择 · (0, 2, 8) | 0 | 对方为块 2 时使用次低位。这样能区分 0 和 2，边 2–8 变为颜色 0。 |

[Lean 源码](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [还原的论证](../output/i18n-test/palette-fixed/paper.zh.md) → [待审查项目](../output/i18n-test/palette-fixed/open.json)

**黎曼猜想案例**中，六项阅读任务的得分分别为 0.2.2 自动版 6/12、编辑版 8/12、未经人工编辑的 0.2.3 自动版 **9/12**。仍有三项待审阅。评分由模型给出，各版的语言和篇幅不同。本次运行没有独立验证 Lean 证明。

[**查看报告**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [**英文论文**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [**三版对比**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

[报告 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-en.zip) · [三版对比 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-comparison.zip) · [评估方法](../benchmarks/v023/README.md)

## 如何从一个小证明还原思路？

把 12 个顶点分成 3 组，每组 4 个。将每对顶点相连，能否用三种颜色给所有边着色，使每个三角形的三条边都不完全同色？Lean 会检查全部 220 个三角形。**为什么要根据另一端所在的组来选择比较的比特？** 把规则简化，就能看到哪些三角形会再次变成单色。

[![开启比特比较、查看 Lean 证据、打开论文并切换语言的实际操作](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/zh/#colour)

220 个三角形中的单色三角形从 **40 个减至 12 个，最后归零**。只比较最低位时仍有 (0, 2, 8)。按对方所在块选择比特，余下 12 个也消失了。

| 读者解说 | 智能体索引 |
|---|---|
| [打开报告](https://foldablezombie.github.io/REA-math/palette/report.html?lang=zh) · [阅读解说论文](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=zh) | [PROOF.zh.md](../output/i18n-test/palette-fixed/PROOF.zh.md) · [索引格式](../docs/proof-index.md) |

## 启发 REA-math 的问题

[陶哲轩的博客](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)和[解说论文](https://arxiv.org/abs/2612.21477v2)围绕不变子空间问题提出了一个问题。**如果从头开始，怎样才能想到这样的构造？** REA-math 把这个问题带到 Lean 证明中，运用 [REA](https://github.com/morluto/rea) 的方法，从完成的证明反推构造背后的规则。

按照规则 $G$ 组合定义和引理，就能得到证明 $X$。REA-math 从 $X$ 出发，还原能够解释每一步为何必要的策略 $\hat{G}$。同一个证明可以有多种合理的解释。还原出的策略是一种假设，作者实际的思考过程仍然未知。

## 同一证明的四种读法

回到陶哲轩讨论的不变子空间问题。**为什么从移位算子而非对角矩阵出发？** 下表对照了去掉注释的 Anthropic Lean 证明、REA 8 初稿和陶哲轩的解说。这里使用的是参考陶哲轩的解说修订之前的初稿。

| 不变子空间问题 | 判断 |
|---|---|
| [Lean 源码](../output/v8/isp/src/Minimal/Blocks.lean#L42-L44) | `IsBlock t d` · `∀ f : ℂ[X], aeval t f x0 = 0 ↔ X ^ d ∣ f` |
| 直译 | 一个向量在多项式作用下生成整个块，其零化理想由 Xᵈ 生成。 |
| [REA 初稿](../output/v8/isp/reading.md#L47-L55) | 三坐标模型排除了循环反馈。单向链保留幂零性并传递信号。 |
| [陶哲轩的解说](https://arxiv.org/pdf/2612.21477v2#page=10) · §8 | 特征值互异的对角矩阵要求支集重叠，右移却能到达后面的坐标。在 d 维中，两例分别有 2ᵈ 和 d+1 个不变子空间。 |

**部分还原 · 检验了链，但遗漏了这组比较。** [对照陶哲轩 →](https://foldablezombie.github.io/REA-math/zh/invariant-subspace-problem/)

## 从 Lean 源码到证明动机的六个层次

```mermaid
flowchart LR
    A["L0 · 源码"] --> B["L1 · 计算"] --> C["L2 · 引理"] --> D["L3 · 思路"] --> E["L4 · 策略"] --> F["L5 · 动机"]
```

1. **从命题出发。** 在阅读证明前比较候选策略，并记录什么结果可以排除每种策略。
2. **追踪证据。** 找出每个选择在何处被使用。适合做有限实验时，比较不同方案。无法区分的情况留待进一步研究。
3. 单独复核重构步骤与 Lean 原文及数值记录。存在争议的论断将通过扩大原文范围并结合计算结果再次核查。

<details>
<summary>为什么每次把误差减半还不够？</summary>

[Anthropic 对不变子空间问题的证明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)通过一系列有限维的构造逐步得到一个算子。每次进入下一阶段时，变化的幅度必须同时满足两个条件。

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**即使变化很小，估计误差时也可能被大幅放大。** 第一个条件把允许的步长减半。第二个条件保护此前得到的正下界。在[误差估计式](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)中，步长要乘以 $24L$，而 $L$ 可能随阶段增大。

![减半得到 1/16，乘以 48 得到 3，超过上限。选取 1/3072，乘以 48 刚好得到 1/64。](../docs/error-budget.svg)

把步长减半到 $1/16$ 后，得到的误差估计值是**上限的 192 倍**。取两个条件各自允许的最大步长中较小的那个，就得到 $1/3072$。这正是 [Lean 代码中 `min` 的作用](../output/v8/isp/src/Minimal/Construction.lean#L99-L108)。

### 从六个层次理解同一个选择

| 层次 | 开头的误差示例 |
|---|---|
| L5 · 动机 | 经过无穷多步，什么必须保留下来？一个正下界。 |
| L4 · 策略 | 只允许后续所有误差的总和占用下界的一部分。 |
| L3 · 概念 | 很小的变化经放大后也可能产生很大的误差。 |
| L2 · 引理 | `Level.exists_next` 给出满足两个条件的下一阶段。 |
| L1 · 推导 | 将允许的误差除以 $24L$，再与上一步允许步长的一半比较。 |
| L0 · 源码 | [`Link.τ_half` 和 `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

</details>

## [REA-math Bench](https://foldablezombie.github.io/REA-math/zh/benchmarks/)

这是模型对同一证明的八个问题所作的历史判断。初稿在第 2、3 问上仅部分满足。修订版参考了陶哲轩。分数不能推断一般准确率。

| 解说依据 | 满足的问题 | 仍存局限 |
|---|---|---|
| [初稿](../output/v8/test-v8.json) | 6 / 8 | Q2 · Q3 |
| [陶哲轩 v2](../output/v8/test-tao.json) | 8 / 8 | — |
| [参考陶哲轩的修订版](../output/v8/test-edited.json) | 8 / 8 | — |

**v0.2.1 · 证据与局限**　当前两个案例仍有待审查项。索引数字统计 PROOF.md 中出现的声明名。三角形测试用两份独立实现核对三种有限规则的 660 项结果。 **未重新运行内核**

| 证明 | 源码路径 | 索引声明 | 待审查 |
|---|---|---|---|
| [`SmallPalette.no_monochromatic`](../output/i18n-test/palette-fixed/PROOF.zh.md) | 5 / 5 | 5 / 5 | [2](../output/i18n-test/palette-fixed/open.json) |
| [`Example.chain`](../output/i18n-test/chain-fixed/PROOF.zh.md) | 3 / 3 | 2 / 2 | [1](../output/i18n-test/chain-fixed/open.json) |

使用 Node.js 22 以上和 Python 3.9 以上复查。将 pdftotext 加入 PATH 并把 TAO_PDF 指向 v2 PDF 可核对原件。默认使用存档记录。

```sh
python3 benchmarks/recovery/check.py
python3 benchmarks/recovery/providers.py
```

[评估方法](../benchmarks/recovery/README.md) · [结果](../benchmarks/recovery/results.json) · [服务比较](../benchmarks/recovery/providers.md)

已存 Codex 分析未记录生成时间、令牌和费用。目前没有同条件的 Claude 或 Gemini 结果。比较工具支持统一输入和可选用量记录。

<details>
<summary>验证范围 · i18n</summary>

**v0.2.1 · 两份证明。** 未指定语言时，两份分析均以英文打开。每份证明的三种译文都引用了同一英文原文的哈希。我们核对了 266 段文字，在 390px 和 1280px 宽度下测试，并修复了六处英语所有格识别错误，随后重新检查四种语言版本。这些检查针对输出的一致性。数学等价性和译文的流畅度仍需单独审查。 [验证记录](../output/i18n-test/verification.json)

</details>

<details>
<summary>早期基准测试 · 不变子空间问题</summary>

8.0 实验对[一个证明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)的 13 个文件、3,713 行代码去除了注释。下面各项检查衡量的内容不同。

| 检查内容 | 存档结果 |
|---|---|
| 从数学思路通向目标定理的路径 | 追踪到 11/11 条 |
| 用独立实现核对有限计算 | 903/903 项一致 |
| 经过 Lean 验证的具体数值失败案例 | 9 个 |

[评估方法与局限（韩文）](../benchmarks/v8/README.md) · [对比结果](../output/v8/index.html) · [复核记录](../output/v8/verification.json)

用以下命令离线重放已保存的检查。默认只核对陶哲轩论文 PDF 的存档记录，不会重新评分。

```sh
node benchmarks/v8/verify.js
```

</details>

## 输出文件的用途

| 文件 | 用途 |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html?lang=zh) | 查看候选策略、数值反例、源码依赖路径和待审查项目。 |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=zh) | 按数学推理的顺序阅读论证。 |
| [`PROOF.zh.md`](../output/i18n-test/palette-fixed/PROOF.zh.md) | 为智能体提供推理、Lean 源码位置和审查意见的索引。 |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | 核对分析的来源及尚未解决的主张。 |

[PROOF.zh.md](../output/i18n-test/palette-fixed/PROOF.zh.md) → [`SmallPalette.edge`](../output/i18n-test/palette-fixed/src/Example.lean#L10-L15) → [`open.json`](../output/i18n-test/palette-fixed/open.json) · [索引格式](../docs/proof-index.md)

## 常见问题

<details>
<summary>有限计算能验证解说吗？</summary>

结论只覆盖已检查的情况。按名称推断的依赖关系、模型判断与内核验证的命题提供不同的证据。两个当前案例都还有待审查项。

</details>

<details>
<summary>文件会发送给模型吗？需要安装 Lean 吗？</summary>

浏览器在本地预览声明。生成命令会将材料发送至配置的服务提供方。浏览示例和复核存档无需安装 Lean。没有 Lean 追踪记录时，工具根据声明名推断依赖关系，并标明推断来源。

</details>

<details>
<summary>如何切换语言？</summary>

0.2.8 默认仅生成英文版。需要翻译时请指定 `--lang zh`、`--lang ko`、`--lang ja` 或 `--lang all`。翻译会额外调用模型。界面语言由 `--ui-lang` 设置。

</details>

<details>
<summary>如何翻译已有分析？</summary>

请选择新的输出目录。程序会先审计原始记录，再复用已有分析并调用写作服务进行翻译。

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex --lang zh
```

</details>

<details>
<summary>怎样核对有疑问的解说？</summary>

从证据索引找到相关推理，查看 Lean 源码和待审查项目。即使审计通过，仍可能显示 `REVIEW_REQUIRED`。审计检查已保存记录的一致性。Lean 内核验证是单独的步骤。

</details>

## 0.2.8 的变化

证明中的 `a ≤ b` 可以在讲解中写成 `b ≥ a`。现在，`verify-lean` 生成的引用图会记录定理的类型，以及经过 Lean 确认具有定义等价性的简单不等式写法。请只对可信项目执行此命令。没有引用图也可以从源码分析。

源码审阅者会逐项引用讲解中支持各个论断的段落。独立的 Challenger 会检查某项选择是否必要、其他方法究竟在哪一步失败，以及推导是否预先假定了答案。依据见 `agent-review.json`，未解决的问题见 `open.json`。

与 0.2.7-dev 相比，初稿减少两次模型调用，每次修改后减少一次。旧报告仍按生成时的流程复核。Lean 的检查范围限于相关数学表达式，讲解文字的正确性仍需审阅。

**默认只生成英文版。** 需要翻译时再指定 `--lang zh`、`--lang ko` 或 `--lang ja`。默认运行不会调用翻译模型。

## 版本与贡献

[开发与测试](../docs/development.md) · [智能体仓库指南](../AGENTS.md)

- [v0.2.8](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · 结合 Lean 类型信息，对关键选择的理由进行独立审查 [版本记录](../CHANGELOG.md)
- [v0.2.6](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.6) · 解释关键选择的理由，在同一轮中审阅推理和动机 [版本记录](../CHANGELOG.md)
- [v0.2.5](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.5) · 将命题预测与 Lean 证明进行对照 [版本记录](../CHANGELOG.md)
- [v0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3) · 支持还原数学思路、逐段追踪依据、自动改稿和按需翻译。
- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · 支持证明逆向分析、默认英文离线报告及跨页面保留语言选择。
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · 引入 Studio 并支持多种 AI 服务。

欢迎提交公开证明或报告错误。请提供定理名、Lean 源码行号和有疑问的主张，并先删除私人信息。

[提交证明](https://github.com/foldablezombie/REA-math/issues/new?template=proof.md) · [报告不一致](https://github.com/foldablezombie/REA-math/issues/new?template=mismatch.md) · [使用流程](../docs/workflow.md) · [构建示例页面](../docs/preview/README.md)

案例对比、读者与智能体分别使用的输出，以及分阶段审查都借鉴了 [REA-video](https://github.com/JuneYaooo/rea-video)。[设计笔记](../output/rea-video-review.md) · [开发者指南](../docs/languages.md) · [证明许可证](../output/v8/isp/LICENSE) · [声明](../output/v8/isp/NOTICE)

[三角形染色](https://foldablezombie.github.io/REA-math/zh/#colour) · [**对照陶哲轩**](https://foldablezombie.github.io/REA-math/zh/invariant-subspace-problem/) · [使用指南与常见问题](https://foldablezombie.github.io/REA-math/zh/guide/) · [REA-math Bench](https://foldablezombie.github.io/REA-math/zh/benchmarks/) · [下载 Studio](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

[![MIT License](https://img.shields.io/badge/license-MIT-00695f.svg)](../LICENSE) · [llms.txt](https://foldablezombie.github.io/REA-math/llms.txt) · [CITATION.cff](../CITATION.cff)

## 许可证

REA-math 的原创软件及配套文档采用 [MIT 许可证](../LICENSE)。第三方代码、证明及引文仍适用各自的原有条款。详见[第三方声明](../THIRD-PARTY-NOTICES.md)。

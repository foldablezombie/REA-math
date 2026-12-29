<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**面向 Lean 4 的数学反编译器**　<sub>v0.2</sub>

Codex　·　Claude Code　·　Gemini CLI

从 Lean 证明中逆向还原数学思路。

[English](../README.md)　·　[한국어](README_ko.md)　·　[日本語](README_ja.md)　·　**简体中文**

[打开工作区](../rea-math/REA-math.html) · [快速开始](#快速开始) · [案例](#案例) · [解说论文（韩文）](../output/v8/isp/paper.pdf) · [PROOF.md](../output/v8/isp/PROOF.md) · [基准测试](#基准测试)

[下载完整版](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2.zip)　·　[智能体插件](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-plugin.zip)　·　[技能](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-skill.zip)

</div>

| Lean 4 原文 | 为什么需要这一行？ |
|---|---|
| [`set τ' : ℝ := min …`](../output/v8/isp/src/Minimal/Construction.lean#L104) | 即使把步长减半，误差仍可能被放大 **48 倍**。取两个上界中较小的一个，才能保护先前得到的下界。 |

[![动手计算 · 围绕同一个思路，切换解说、重新推导、Lean 依据和验证。](../docs/explorer-zh.png)](../rea-math/REA-math.html)

**围绕同一个思路，切换解说、重新推导、Lean 依据和验证。**

## 快速开始

安装 Node.js 22+ 和 Python 3.9+，在仓库根目录运行以下命令。在浏览器中打开终端显示的本机地址。按 Ctrl+C 停止服务。

```sh
node rea-math/scripts/studio.js
```

**从示例开始**　选择 **两个条件**，观察最大步长从 `1/16` 变成 `1/3072`。把上限改为 `1/128`，打开 **重新推导**。查看提示前先写下答案，再核对变式题。关闭标签页前可导出记录。

**导入证明**　在 **新建分析** 中选择 Lean 文件或项目文件夹，确认推荐的定理。**本地探索** 无需登录即可按名称推断依赖、练习重建证明、核对原文行。可以试用 [Example.lean](../examples/order/Example.lean)，或选择 `output/v8/isp/src` 下的 `Solution.not_ISP`。

**生成解说**　选择已登录的撰写和审查服务以及报告语言，确认发送后点击 **生成解说**。所选 Lean 文件将传到本地服务器，各分析阶段所需的资料交给所选服务，可能产生费用。输出保存在 `rea-books/run-…/book`，随后自动运行 `audit8`。

**核对已有报告**　以下命令无需调用模型即可重新核对保存的韩文分析。**验证** 显示 11 条路径和 8 个待复核项，可以追踪到对应的 Lean 依据。`REVIEW_REQUIRED` 表示仍需复核。自然语言解说未经形式验证。

```sh
node rea-math/scripts/studio.js output/v8/isp
```

**离线使用**　下载后直接打开 [REA-math.html](../rea-math/REA-math.html) 即可查看五个模型、本地分析和已有报告。GitHub 只显示源码。**打开记录** 可读取 `evidence.json`，**打开报告文件夹** 还可加载练习和有限实验。保留原稿语言，导入记录需要另行核对。

**验证 → 核对报告文件**　按随附的 SHA-256 清单比对文件。此操作仅检查文件夹内部的一致性。

### 在智能体中试用

```text
使用本仓库的 REA-math 用简体中文解说 output/v8/isp/src/Solution.lean 中的 Solution.not_ISP。先仅根据命题比较策略，再给出一个失败的方案、解决问题的 Lean 代码、一道变式题和核对结果。
```

### 选择撰写和审查服务

请选择已登录的 CLI。只用一个服务时可以省略 `--reviewer`。例如，使用 `--provider claude --reviewer gemini` 让 Claude 撰写、Gemini 审查。每个服务都会收到相应阶段所需的材料，可能产生费用。

| 工具 | 在仓库根目录安装技能 | 在新会话中调用 |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | 请 Gemini 使用 `rea-math` 技能 |

[技能与插件安装指南](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

<details>
<summary>在命令行准备示例或生成新解说</summary>

第一行在本地准备命题。查看 `preview/problem.txt`，如需用 Gemini CLI 继续，请执行最后三行。每次都要使用新文件夹。

```sh
node rea-math/scripts/cli.js prepare8 output/v8/isp/src Solution.lean Solution.not_ISP ./preview --provider gemini --lang zh --ui-lang zh
node rea-math/scripts/cli.js resume8 ./preview
node rea-math/scripts/cli.js audit8 ./preview
node rea-math/scripts/studio.js ./preview
```

</details>

## 为什么每次把误差减半还不够？

[Anthropic 对不变子空间问题的证明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)通过一系列有限维的构造逐步得到一个算子。每次进入下一阶段时，变化的幅度必须同时满足两个条件。

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**即使变化很小，估计误差时也可能被大幅放大。** 第一个条件把允许的步长减半。第二个条件保护此前得到的正下界。在[误差估计式](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)中，步长要乘以 $24L$，而 $L$ 可能随阶段增大。

试算一个例子。假设当前允许的步长是 $1/8$，放大倍数是 $48$。如果放大后的误差不能超过 $1/64$，下一步最多能走多远？

![减半得到 1/16，乘以 48 得到 3，超过上限。选取 1/3072，乘以 48 刚好得到 1/64。](../docs/error-budget.svg)

把步长减半到 $1/16$ 后，得到的误差估计值是**上限的 192 倍**。取两个条件各自允许的最大步长中较小的那个，就得到 $1/3072$。这正是 [Lean 代码中 `min` 的作用](../output/v8/isp/src/Minimal/Construction.lean#L99-L108)。

<details>
<summary><strong>自己试一试</strong> · 如果此前的下界减半，会发生什么？</summary>

保持 $n=1$、$L=2$ 和 $\tau_1=1/8$ 不变。只把第二个条件中此前各个下界的最小值 $m$ 从 $1/4$ 改为 $1/8$。此时 $\tau_2$ 的最大值是多少？

<details>
<summary>展开计算过程</summary>

新的上限是 $2^{-4}/8=1/128$。第一个条件仍然允许步长达到 $1/16$，但第二个条件要求 $48\tau_2\le 1/128$。因此最大步长为 $1/6144$。这些数值是为单独考察两个不等式而设定的练习数据，与证明中实际构造的数列有别。

[Lean 结构体中的条件](../output/v8/isp/src/Minimal/Construction.lean#L77-L85) · [练习与审查记录（韩文）](../output/v8/isp/proof/05-budget.md)

</details>
</details>

<details>
<summary>为什么重复无穷多次仍能保住下界？</summary>

固定一个已经得到正下界 $\mu_b$ 的阶段 $b$。此后各阶段记录的最小下界都不超过 $\mu_b$。因此，下一步的误差最多占这个下界的 $1/8$，再下一步最多占 $1/16$，接下来是 $1/32$，依此类推。

$$
\sum_{j=0}^{k-1}\gamma_{b+1+j}
\le \mu_b \sum_{j=0}^{k-1} 2^{-(j+3)}
\le \frac{\mu_b}{4}.
$$

[Lean 引理 `sum_gam_le`](../output/v8/isp/src/Minimal/Tower.lean#L152-L165) 给出了任意有限部分和的上界。无论再走多少步，这些误差的总和都不超过基准下界的四分之一。

</details>

## 案例

| 数学问题 | 可以探索的思路 | 源码与结果 |
|---|---|---|
| 怎样用一个算子排除所有非平凡的闭不变子空间？ | **泛函分析 · 8.0** — 追踪如何让有限维块上的下界在取极限后依然成立。 | [Lean](../output/v8/isp/src/Solution.lean) · [最初的策略](../output/v8/isp/proof/00-entry.md) · [极限](../output/v8/isp/proof/08-limit.md) |
| 为什么要让链条的末端保持开放？ | **线性代数 · 8.0** — 在同一证明的有限模型中比较三种构造。首尾相连会破坏幂零性。 | [实验](../rea-math/REA-math.html#entry/read) · [计算](../output/v8/isp/proof/02-chain.md) |
| 怎样把特定颜色数下的下界推广到所有充分大的颜色数？ | **组合数学 · 5.0 存档** — 阅读埃尔德什第 183 号问题中的递归染色，以及填补相邻阶段之间空隙的论证。 | [OpenAI 的 Lean 源码](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) · [解说](../output/ramsey/rea/paper.md) |
| 中间项如何消去？ | **序关系 · 本地结构分析** — 选择 `examples/order`，从 `Example.chain` 追溯到辅助引理，再隐藏证明尝试重建。 | [Example.lean](../examples/order/Example.lean) · [Bridge.lean](../examples/order/Bridge.lean) |

存档中的文章和审查记录为韩文。为保留原有校验值，存档沿用了当时的项目名。前两例来自同一个证明。第三例是早期版本的案例，未计入 8.0 基准测试。

## 工作原理

[陶哲轩的博客](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)和[解说论文](https://arxiv.org/abs/2612.21477v2)都在探讨读者如何自己想到这个构造。REA-math 把这个问题与 [REA](https://github.com/morluto/rea) 从成品反推构造规则的方法结合起来。

$$
\underbrace{G \longrightarrow X}_{\text{用 Lean 4 构造并验证}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{用 REA 还原策略}}
$$

$G$ 表示将定义和引理组织成证明 $X$ 的规则。同一个证明可能有多种合理的解释 $\hat{G}$。还原出的动机是一种教学假设，用来说明各个步骤为何能够衔接。作者实际的思考过程仍然未知。

1. **从命题出发。** 在阅读证明前比较候选策略，并记录什么结果可以排除每种策略。
2. **追踪证据。** 找出每个选择在何处被使用。适合做有限实验时，比较不同方案。无法区分的情况留待进一步研究。
3. **检验解说。** 将源码核对和读者评估分开。考察读者能否重新推导某一步的理由并用于变式题，保留初稿和修订历史。

### 从六个层次理解同一个选择

| 层次 | 开头的误差示例 |
|---|---|
| L5 · 动机 | 经过无穷多步，什么必须保留下来？一个正下界。 |
| L4 · 策略 | 只允许后续所有误差的总和占用下界的一部分。 |
| L3 · 概念 | 很小的变化经放大后也可能产生很大的误差。 |
| L2 · 引理 | `Level.exists_next` 给出满足两个条件的下一阶段。 |
| L1 · 推导 | 将允许的误差除以 $24L$，再与上一步允许步长的一半比较。 |
| L0 · 源码 | [`Link.τ_half` 和 `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

### 面向读者与智能体的输出

| 目标 | 打开已有示例 |
|---|---|
| 按六个层次阅读，或在查看提示前尝试解题 | [论文](../output/v8/isp/paper.html) · [练习](../output/v8/isp/workshop.html) |
| 查找一个思路涉及的 Lean 声明和失败的方案 | [PROOF.md](../output/v8/isp/PROOF.md) → [思路顺序](../output/v8/isp/proof/timeline.md) → [具体选择](../output/v8/isp/proof/05-budget.md) |
| 查看证据与未解决的问题 | [evidence.json](../output/v8/isp/evidence.json) · [open.json](../output/v8/isp/open.json) |

`PROOF.md` 是项目中按需阅读的索引。智能体可以从一个条目追踪到引用的声明。在浏览器界面中选择“**打开记录**”即可载入 `evidence.json`。

## 基准测试

8.0 实验对[一个证明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)的 13 个文件、3,713 行代码去除了注释。下面各项检查衡量的内容不同。

| 检查内容 | 存档结果 |
|---|---|
| 从数学思路通向目标定理的路径 | 追踪到 11/11 条 |
| 用独立实现核对有限计算 | 903/903 项一致 |
| 经过 Lean 验证的具体数值失败案例 | 9 个 |
| 模型认为材料足以回答的阅读题数，共 8 题 | 7.0 修订版 **8/8** · 8.0 初稿 **6/8** · 8.0 修订版 **8/8** · 陶哲轩 **8/8** |

8.0 修订时参考了陶哲轩的解说。评估模型即使没有阅读材料也答对了全部 6 道数值题。这些分数无法证明学习效果，也无法证明解说能力与陶哲轩相当。**自然语言解说尚未经过形式化验证。**

[评估方法与局限（韩文）](../benchmarks/v8/README.md) · [对比结果](../output/v8/index.html) · [复核记录](../output/v8/verification.json)

用以下命令离线重放已保存的检查。默认只核对陶哲轩论文 PDF 的存档记录，不会重新评分。

```sh
node benchmarks/v8/verify.js
```

## 常见问题

<details>
<summary>文件会发送给模型吗？需要安装 Lean 吗？</summary>

浏览器在本地预览声明。生成命令会将材料发送至配置的服务提供方。浏览示例和复核存档无需安装 Lean。没有 Lean 追踪记录时，工具根据声明名推断依赖关系，并标明推断来源。

</details>

<details>
<summary>如何切换语言？</summary>

默认语言是英语。可选值为 `en`、`ko`、`ja` 和 `zh`。用 `--lang` 设置新文章的语言，用 `--ui-lang` 设置命令行消息的语言。`REA_LANG` 和 `REA_UI_LANG` 分别设置两者的默认值。菜单切换的是界面语言。要生成其他语言的文章，请使用新目录。部分诊断信息和 [2.0 版复核工具](../rea-math/ledger.html)仍使用韩文。[语言指南](../docs/languages.md)

</details>

<details>
<summary>如何推荐证明或报告错误？</summary>

推荐案例时，请提供公开仓库、提交版本、Lean 文件、定理名称和希望理解的步骤。报告错误时，请附上相关的 `proof/*.md` 条目和源码行，如有反例也请提供。分享前请移除私密信息。

</details>

## 项目动态

**v0.2** 将证明探索、思路重建和报告验证整合在同一个工作区。下文的 8.0 等数字表示分析引擎和存档报告的版本。

**8.0** 支持逐项追踪证据与修订历史。**7.0** 引入了重新推导初始策略的练习。**6.0** 引入了六个阅读层次。[历史版本（韩文）](../HISTORY.ko.md)

案例对比、读者与智能体分别使用的输出，以及分阶段审查都借鉴了 [REA-video](https://github.com/JuneYaooo/rea-video)。[设计笔记](../output/rea-video-review.md) · [开发者指南](../docs/languages.md) · [证明许可证](../output/v8/isp/LICENSE) · [声明](../output/v8/isp/NOTICE)

<div align="center">

[English](../README.md) · [한국어](README_ko.md) · **日本語** · [简体中文](README_zh.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../docs/wordmark-dark.svg">
  <img src="../docs/wordmark-light.svg" width="240" alt="REA-math">
</picture>

**Lean が証明し、REA-math が理由を解説します。**

証明の方針を復元し、別の方法を試し、根拠をたどります。

</div>

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4 による構成と検証}}
$$

$$
\underbrace{X \longrightarrow \hat{G}}_{\text{REA による方針の復元}}
$$

<div align="center">

**この Lean 証明で、二つの近道がうまくいかないのはなぜ？**<br>エルデシュ–セケレシュの定理

<a href="../docs/erdos-szekeres/README.md">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/erdos-szekeres/ja.svg">
    <img src="../docs/erdos-szekeres/ja.gif" width="680" alt="4, 2, 6 で前の小さい数の個数に 1 を足すと長さは 3、1, 5, 3 で連続する数だけを選ぶと 1 になります。途中の数を飛ばすと、どちらも最長の長さは 2 です。">
  </picture>
</a>

REA-math は **27 組の数列で 3 つの規則**を試しました。一つは長さを過大に見積もり、もう一つは途中を飛ばせる場合を見落とします。

[**自分の証明を分析する →**](https://foldablezombie.github.io/REA-math/ja/guide/#setup) · [実験記録（英語）](../docs/erdos-szekeres/README.md) · [Lean の原文](https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Archive/Wiedijk100Theorems/AscendingDescendingSequences.lean#L39-L60)

[`v0.2.8`](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · ソース **v0.2.10-dev** · `Lean 4` · `Codex` · `Claude Code` · `Gemini CLI`

</div>

## クイックスタート

### エージェントへの依頼例

```text
https://github.com/foldablezombie/REA-math をインストールし、./Solution.lean の Solution.main を逆解析してください。単純な方針が失敗する理由と各推論の Lean 上の根拠を示してください。
```

パスと定理名はご自身のものに置き換えてください。

### [Studio をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

Node.js 22 以上と Python 3.9 以上を用意し、リポジトリのルートで実行します。端末に表示されるローカル URL をブラウザで開きます。終了は Ctrl+C です。

```sh
node rea-math/scripts/studio.js
```

**自分の証明を読む**　**新しい解析**で Lean ファイルかプロジェクトフォルダを選び、候補の命題を確認します。**ローカルで読む**では名前から推定した依存関係、宣言の位置、原文の行の照合をログインなしで使えます。[Example.lean](../examples/order/Example.lean) や `output/v8/isp/src` の `Solution.not_ISP` で試せます。

**解説を作る**　ログイン済みの執筆・検討用サービスと言語を選び、送信に同意して **解説を生成** を押します。選択した Lean ファイルはローカルサーバーへ、各段階に必要な入力は各サービスへ送られます。料金が生じる場合があります。結果は `rea-books/run-…/book` に保存され、自動で `audit-reverse` が実行されます。

**[モデルなしで調べる](https://foldablezombie.github.io/REA-math/studio.html?lang=ja#new)** · Lean ファイルかフォルダを選ぶとブラウザが依存関係を推定します。保存した報告書のフォルダを開くと復元済みの論証を確認できます。ウェブ版ではローカルで探索できます。新しい分析は手元で Studio を起動し、ログイン済みのサービスを選んで生成します。

<details>
<summary>Lean ファイルを開き、保存済みの分析と根拠を調べる手順</summary>

![Lean ファイルを開き、保存済みの分析と根拠を調べる手順](../docs/rea-math-workspace.gif)

**オフライン**　ダウンロードした [REA-math.html](../rea-math/REA-math.html) で五つの模型、ローカル解析、既存の報告を開けます。GitHub ではソースが表示されます。**記録を開く**で `evidence.json` を読み、**レポートフォルダを開く**で論証と有限実験も読み込めます。フォルダを開くと保存済みの翻訳も読み込めます。照合は別途行ってください。

**検証 → レポートファイルを照合**　同梱の SHA-256 一覧とファイルを比較します。フォルダ内の整合性だけを確認します。

</details>

<details>
<summary>スキルの導入と CLI の使い方</summary>

[**v0.2.8**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8)　[全体版をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)　·　[エージェントプラグイン](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-plugin.zip)　·　[スキル](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8-skill.zip)　·　[チェックサム](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/SHA256SUMS.txt)

| ツール | リポジトリのルートでインストール | 新しいセッションで呼び出す |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | `rea-math` スキルを使うよう依頼 |

[スキルとプラグインの導入手順](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

リポジトリまたは全体版 ZIP のルートで実行します。生成時は選んだサービスを呼び出し、監査は保存済みの記録をオフラインで照合します。

```sh
node rea-math/scripts/cli.js decompile examples/order Example.lean Example.chain ./analysis --provider codex
node rea-math/scripts/cli.js audit-reverse ./analysis
```

ログイン済みの CLI を選びます。一つのサービスで完結させる場合は `--reviewer` を省略します。`--provider claude --reviewer gemini` なら Claude が執筆し、Gemini が検討します。各サービスに担当する段階の資料が送られ、料金が発生する場合があります。

</details>

## AI に直接質問した場合とどう違うのか

同じモデルに同じ定理を示し、2 回に分けて質問しました。AI も証明の方針を当て、反例を示しました。REA-math はさらに、3 つの規則を同じ 5 条件で調べ、どの条件が破れるかを記録しました。

Lean の証明では、各位置で終わる最長の増加部分列と減少部分列の長さを組にします。動画は増加する場合を示しています。記録した長さの部分列を実際に作れて、後から大きな数が現れたときに延ばせることが必要です。

| 各位置で長さを求める規則 | 失敗 | 実験で分かったこと |
| :--- | :---: | :--- |
| 前にある小さい数の個数に 1 を足す | 8/27 | `4, 2, 6` の 4 と 2 はどちらも 6 より小さくても、4 の次に 2 が来るため両方は使えません。 |
| 連続する数に限る | 8/27 | `1, 5, 3` では 5 の後で値が下がります。5 を飛ばせば `1 → 3` と続けられます。 |
| その位置で終わる最長増加部分列を求める | 0/27 | その長さの部分列を実際に作れます。後により大きい数があれば末尾に追加できます。 |

減少する場合も調べました。有限個の例だけでは定理の証明にはなりません。今回のモデル呼び出しは REA-math が 14 回、比較対象が 2 回でした。

[両方の予想、プロンプト、コストを比較する（英語）](../docs/erdos-szekeres/README.md#same-model-two-workflows)

## 数学的な着想を復元する仕組み

**この段階で何を解決したかったのか。何が次の一手のヒントになるのか。もっと簡単な方法でどこまで進めるのか。**

1. **予想**　命題と定義だけを見て方針を記録します。
2. **着想の復元**　証明を読み、各手の手がかりを探ります。
3. **別の方法を試す**　比較が役立つときは、同じ入力でより単純な規則を試し、反例を記録します。
4. **根拠の対応**　解説を Lean の該当行に結び付けます。
5. **検討**　論理と着想の動機を別々に評価します。

[着想の復元と検討](../rea-math/references/motivated.md) · [リーマン予想に関する解説（英語）](../output/rh-0.2.3-auto/paper.md)

## 6174 • 隠れた規則をたどる

<div align="center">

**一つの Lean 証明から得た規則で、384 通りの入力を説明できます。**

**Lean 4 の証明**　`kaprekar 10 6174 = 6174 := by decide`

6174 の各桁を降順に並べ、逆順の数を引きます。 **7641 − 1467 = 6174**

<a href="https://foldablezombie.github.io/REA-math/ja/#kaprekar">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="../docs/kaprekar-384-ja.svg">
    <img src="../docs/kaprekar-384-ja.gif" width="580" alt="6174 = 999x + 90y から逆算すると両端の差は 6、中央の差は 2。0000 から 9999 までの別の検算で 384 通りが該当しました。">
  </picture>
</a>

REA-math は **6174** から逆算します。数字を降順に並べると、両端の差は **6**、中央の差は **2** に決まります。

両端の差を x、中央の差を y とすると 999x + 90y = 6174。両辺を 9 で割ると 111x + 10y = 686 です。

0000 から 9999 まで別途調べると、先頭が 0 の 27 通りを含む 384 通りが該当しました。

[全 384 通りを見る](https://foldablezombie.github.io/REA-math/kaprekar/inputs.txt) · [**別の数で試す →**](https://foldablezombie.github.io/REA-math/ja/#k-try)

</div>

[6174 · 7641 − 1467 と予想した記録を見る (EN) ↗](https://foldablezombie.github.io/REA-math/kaprekar/report.html#discovery-path) · [6 編の抜粋を比較 (EN)](../docs/preview/6174-comparison.md)

[**自分の証明を分析する方法 →**](https://foldablezombie.github.io/REA-math/ja/guide/#setup) · [解説を読む (EN)](https://foldablezombie.github.io/REA-math/kaprekar/paper.html) · [Lean の根拠を見る (EN)](https://foldablezombie.github.io/REA-math/kaprekar/report.html)

## 証明ギャラリー

| 証明と原文 | 復元する内容 | 結果 |
|---|---|---|
| [不変部分空間問題](../output/v8/isp/src/Solution.lean) | タオの解説と比べて初稿に欠けていたものは？ | [4 言語の要約](https://foldablezombie.github.io/REA-math/ja/invariant-subspace-problem/) · [保存版 · 한국어](../output/v8/isp/PROOF.md) |
| [三角形の辺彩色](../output/i18n-test/palette-fixed/src/Example.lean) | 1 ビットの比較で単色三角形をどう防ぐか。 | [報告書](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) · [解説論文](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) · [根拠](../output/i18n-test/palette-fixed/PROOF.ja.md) |
| [自然数の順序](../output/i18n-test/chain-fixed/src/Example.lean) | 中間の不等式の右辺が c であるべき理由は何か。 | [報告書](https://foldablezombie.github.io/REA-math/chain/report.html?lang=ja) · [解説論文](https://foldablezombie.github.io/REA-math/chain/paper.html?lang=ja) · [根拠](../output/i18n-test/chain-fixed/PROOF.ja.md) |
| [エルデシュ問題 183](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | 一部の色数の下界をどう全体に広げるか？ | [4 言語の要約](https://foldablezombie.github.io/REA-math/ja/#ramsey) · [保存版 · 한국어](../output/ramsey/rea/paper.md) |

### [なぜ比較するビットを変えるのか](https://foldablezombie.github.io/REA-math/ja/)

三つの規則を比較します。中央は追加実験です。Lean のスイッチは最初と最後の規則に対応します。

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

| なぜ比較するビットを変えるのか | / 220 | 判定 |
|---|---:|---|
| 比較なし · (0, 1, 4) | 40 | 3 辺がすべて色 1 です。オレンジの点は反例を表します。 |
| 下位ビット · (0, 2, 8) | 12 | 0 と 2 はともに偶数です。最下位ビットでは区別できず、3 辺とも色 2 です。 |
| ブロック別 · (0, 2, 8) | 0 | 相手がブロック 2 のときは次のビットを使います。0 と 2 が区別でき、辺 2–8 は色 0 になります。 |

[Lean 原文](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [復元した論証](../output/i18n-test/palette-fixed/paper.ja.md) → [未解決項目](../output/i18n-test/palette-fixed/open.json)

**リーマン予想の事例**では、6 問の読解評価で 0.2.2 自動版が 6/12、編集版が 8/12、手作業で編集していない 0.2.3 自動版が **9/12** でした。未解決の指摘は 3 件です。言語や分量の異なる文章をモデルが評価したもので、Lean 証明の独立検証は行っていません。

[**報告書を開く**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/report.html) · [**英語の論文**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/paper.html) · [**3 版を比較**](https://foldablezombie.github.io/REA-math/riemann-hypothesis/comparison.html)

[レポート ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-en.zip) · [3 版の比較 ZIP](https://github.com/foldablezombie/REA-math/releases/download/v0.2.3/REA-math-RH-0.2.3-comparison.zip) · [評価方法](../benchmarks/v023/README.md)

## 小さな証明からどう着想を復元するか

12 個の頂点を 4 個ずつ 3 組に分けます。すべての頂点対を辺で結び、3 辺が同じ色の三角形が一つもできないように 3 色で塗れるでしょうか。Lean は 220 個の三角形をすべて調べます。**なぜ相手の組に応じて比較するビットを変えるのでしょうか。** 規則を単純にすると、どの三角形で失敗するかが見えてきます。

[![ビット比較を有効にし、Lean の根拠を展開して解説論文の言語を切り替える画面](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/ja/#colour)

220 個の三角形のうち単色は **40 → 12 → 0 個**。最下位ビットだけでは (0, 2, 8) が残ります。相手のブロックによってビットを選ぶと残りの 12 個も消えます。

| 読者向け解説 | エージェント用索引 |
|---|---|
| [報告書を開く](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) · [解説論文を読む](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) | [PROOF.ja.md](../output/i18n-test/palette-fixed/PROOF.ja.md) · [索引の形式](../docs/proof-index.md) |

## REA-math の出発点となった問い

不変部分空間問題を扱った[テレンス・タオのブログ](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)と[解説論文](https://arxiv.org/abs/2612.21477v2)では、最初から問題に取り組んだとき、どうすればこの構成を思いつけるかを問います。REA-math はこの問いを Lean の証明に当てはめ、[REA](https://github.com/morluto/rea) の方法で完成した証明から構成の規則をたどります。

規則 $G$ に従って定義と補題を組み合わせると、証明 $X$ ができます。REA-math は $X$ から各段階の必要性を説明する方針 $\hat{G}$ を復元します。同じ証明を説明できる方針は複数あり得ます。復元した方針は一つの仮説であり、著者の実際の思考過程は分かりません。

## 一つの証明を読む四つの視点

タオが扱った不変部分空間問題に戻ります。**なぜ対角行列ではなくシフトから出発するのでしょうか。** コメントを除いた Anthropic の Lean 証明、REA 8 の初稿、タオの解説を比較します。初稿はタオを参照して改訂する前のものです。

| 不変部分空間問題 | 判定 |
|---|---|
| [Lean 原文](../output/v8/isp/src/Minimal/Blocks.lean#L42-L44) | `IsBlock t d` · `∀ f : ℂ[X], aeval t f x0 = 0 ↔ X ^ d ∣ f` |
| 逐語訳 | 一つのベクトルが多項式の作用でブロックを生成し、その零化イデアルは Xᵈ で生成される。 |
| [REA 初稿](../output/v8/isp/reading.md#L47-L55) | 3 座標のモデルで循環を棄却する。一方向の鎖なら冪零性を保って信号を伝えられる。 |
| [タオの解説](https://arxiv.org/pdf/2612.21477v2#page=10) · §8 | 固有値が相異なる対角行列では台の重なりが必要だが、右シフトなら後方の座標に届く。d 次元で両例の不変部分空間はそれぞれ 2ᵈ 個と d+1 個。 |

**部分的 · 鎖の検査はあるが、この比較が欠けている。** [タオと比較 →](https://foldablezombie.github.io/REA-math/ja/invariant-subspace-problem/)

## Lean の原文から動機までの六つの段階

```mermaid
flowchart LR
    A["L0 · 原文"] --> B["L1 · 計算"] --> C["L2 · 補題"] --> D["L3 · 着想"] --> E["L4 · 方針"] --> F["L5 · 動機"]
```

1. **命題から始める。** 証明を読む前に方針を比較し、それぞれを棄却する条件を記録します。
2. **根拠をたどる。** 選択が使われる箇所を探し、適切な場合は有限モデルで別案を試します。判別できない点は保留します。
3. 別の検討段階で Lean の原文と数値記録を照合します。疑義のある箇所は範囲を広げて再検討します。

<details>
<summary>誤差を毎回半分にするだけでは、なぜ足りないのか？</summary>

[Anthropic による不変部分空間問題の証明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)では、有限次元の段階を積み重ねて一つの作用素を構成します。次の段階で許す変化の大きさには、二つの条件が課されます。

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**わずかな変化でも、誤差の評価では大きく増幅されます。** 最初の条件は許容幅を半分にします。二つ目の条件はそれまでに得た正の下界を守ります。[誤差の評価式](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)では変化の大きさに $24L$ が掛かり、$L$ は段階を追うごとに大きくなる可能性があります。

![半分の 1/16 を 48 倍すると 3 になり、上限を超えます。1/3072 なら 48 倍してちょうど 1/64 です。](../docs/error-budget.svg)

$1/16$ に半減しても誤差の評価値が**上限の 192 倍**になります。二つの条件がそれぞれ許す最大値のうち、小さい方を選ぶと $1/3072$ です。[Lean の `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108) がこの選択に対応します。

### 一つの選択を六つの深さで読む

| 深さ | 冒頭の誤差の例 |
|---|---|
| L5・動機 | 無限に繰り返しても何を残す必要があるか。正の下界です。 |
| L4・方針 | 以後の誤差の総和に、下界の一部だけを割り当てます。 |
| L3・概念 | 小さな変化でも、増幅されると大きな誤差になり得ます。 |
| L2・補題 | `Level.exists_next` が両方の条件を満たす次の段階を与えます。 |
| L1・推論 | 許される誤差を $24L$ で割り、直前の許容幅の半分と比較します。 |
| L0・原文 | [`Link.τ_half` と `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

</details>

## [REA-math Bench](https://foldablezombie.github.io/REA-math/ja/benchmarks/)

一つの証明に関する 8 問のモデル判定記録です。初稿は問 2 と 3 が部分的でした。改訂版はタオを参照しています。一般的な精度は推定できません。

| 解説の根拠 | 充足した設問 | 残る課題 |
|---|---|---|
| [初稿](../output/v8/test-v8.json) | 6 / 8 | Q2 · Q3 |
| [タオ v2](../output/v8/test-tao.json) | 8 / 8 | — |
| [タオ参照の改訂版](../output/v8/test-edited.json) | 8 / 8 | — |

**v0.2.1 · 根拠と限界**　当時の 2 例には未解決項目があります。索引は PROOF.md の宣言名を数えます。三角形は 3 規則の独立した二つの実装で 660 件を照合します。 **カーネル再実行なし**

| 証明 | 原文経路 | 索引の宣言 | 未解決 |
|---|---|---|---|
| [`SmallPalette.no_monochromatic`](../output/i18n-test/palette-fixed/PROOF.ja.md) | 5 / 5 | 5 / 5 | [2](../output/i18n-test/palette-fixed/open.json) |
| [`Example.chain`](../output/i18n-test/chain-fixed/PROOF.ja.md) | 3 / 3 | 2 / 2 | [1](../output/i18n-test/chain-fixed/open.json) |

Node.js 22 以上と Python 3.9 以上で再現できます。原本も照合するには pdftotext を PATH に追加し、TAO_PDF に v2 PDF のパスを指定します。既定では保存記録を使います。

```sh
python3 benchmarks/recovery/check.py
python3 benchmarks/recovery/providers.py
```

[評価手順](../benchmarks/recovery/README.md) · [結果](../benchmarks/recovery/results.json) · [サービス比較](../benchmarks/recovery/providers.md)

保存した Codex の生成時間、トークン数、料金は未記録です。同条件の Claude と Gemini の結果もありません。比較ツールで同じ入力と利用記録を扱えます。

<details>
<summary>検証した範囲 · i18n</summary>

**v0.2.1 · 二つの証明。** 言語オプションを省いて英語で開くこと、各証明の三つの翻訳が同じ英文のハッシュを参照することを確認しました。計 266 箇所を照合し、幅 390px と 1280px で表示を検査しました。英語の所有格を誤認した 6 箇所を修正し、全言語版を再確認しました。検査の対象は出力の整合性です。数学的な同値性と訳文の自然さは別途確認が必要です。 [検証記録](../output/i18n-test/verification.json)

</details>

<details>
<summary>以前のベンチマーク · 不変部分空間問題</summary>

8.0 では[一つの証明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)を対象に、13 ファイル、3,713 行からコメントを除いて解析しました。検査ごとに測っているものが異なります。

| 検査 | 保存済みの結果 |
|---|---|
| 着想から目標の定理までの経路 | 11/11 件を追跡 |
| 独立した実装での有限計算の照合 | 903/903 件が一致 |
| Lean で確認した具体的な数値上の失敗例 | 9 件 |

[評価方法と限界・韓国語](../benchmarks/v8/README.md) · [比較結果](../output/v8/index.html) · [検算記録](../output/v8/verification.json)

保存した検査をオフラインで再実行します。既定の実行ではタオの論文を再採点せず、PDF について保存した照合記録を確認します。

```sh
node benchmarks/v8/verify.js
```

</details>

## 出力ファイルの使い分け

| ファイル | 用途 |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) | 候補の方針、数値反例、原文の参照経路と未解決項目を確認します。 |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) | 数学的な論証を順に読みます。 |
| [`PROOF.ja.md`](../output/i18n-test/palette-fixed/PROOF.ja.md) | エージェントが推論、Lean の参照位置、検討内容をたどるための索引です。 |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | 分析の出典と未解決の主張を確認します。 |

[PROOF.ja.md](../output/i18n-test/palette-fixed/PROOF.ja.md) → [`SmallPalette.edge`](../output/i18n-test/palette-fixed/src/Example.lean#L10-L15) → [`open.json`](../output/i18n-test/palette-fixed/open.json) · [索引の形式](../docs/proof-index.md)

## よくある質問

<details>
<summary>有限計算で解説を検証できますか？</summary>

結論は調べた範囲に限られます。名前から推定した依存関係、モデル判定、カーネル検証済みの命題は根拠が異なります。当時の 2 例には確認事項が残ります。

</details>

<details>
<summary>ファイルはモデルに送られますか？ Lean のインストールは必要ですか？</summary>

ブラウザでの宣言のプレビューはローカルで処理します。生成コマンドは設定したプロバイダーに資料を送信します。例の閲覧と保存済みの解析の検算には Lean は不要です。Lean の追跡記録がない場合は、宣言名から依存関係を推定し、その旨を表示します。

</details>

<details>
<summary>言語はどう切り替えますか？</summary>

0.2.8 は既定で英語版だけを生成します。翻訳を追加する場合は `--lang ja`、`--lang ko`、`--lang zh`、または `--lang all` を指定します。翻訳には追加のモデル呼び出しが必要です。画面の言語は `--ui-lang` で設定します。

</details>

<details>
<summary>既存の分析を翻訳するには？</summary>

新しい出力先を指定します。元の記録を照合した後、その分析を再利用して執筆サービスに翻訳を依頼します。

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex --lang ja
```

</details>

<details>
<summary>解説の疑わしい点を確認するには？</summary>

索引から該当する推論を開き、Lean の原文と未解決項目を照合してください。監査が成功しても `REVIEW_REQUIRED` が残る場合があります。監査は保存した記録の整合性を調べます。Lean カーネルによる検証は別途行います。

</details>

## 0.2.8 の変更点

証明中の `a ≤ b` は、解説では `b ≥ a` とも書けます。`verify-lean` で生成する参照マップに、定理の型と Lean が定義的に等しいと確認した単純な不等式の表記を収録します。このコマンドは信頼できるプロジェクトでのみ実行してください。マップがなくてもソースから解析できます。

原文の検討では、各主張を支える解説の箇所を引用します。独立した Challenger は、その選択が本当に必要か、別の方法がどこで失敗するか、既知の答えを前提にしていないかを検討します。根拠は `agent-review.json`、未解決の点は `open.json` で確認できます。

0.2.7-dev と比べて、初稿で 2 回、変更した原稿ごとに 1 回、モデルの呼び出しが減ります。過去のレポートは作成時の手順で再検査します。Lean による確認は数式が対象で、解説文の妥当性には別途検討が必要です。

**既定では英語版のみを生成します。** 翻訳が必要な場合だけ `--lang ja`、`--lang ko`、`--lang zh` を指定してください。

## リリースと貢献

[開発とテスト](../docs/development.md) · [エージェント向けリポジトリガイド](../AGENTS.md)

- [v0.2.8](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.8) · Lean の型情報を活用し、重要な選択の根拠を独立に検討 [変更履歴](../CHANGELOG.md)
- [v0.2.6](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.6) · 重要な選択の理由を説明し、論理と動機を一度に検討 [変更履歴](../CHANGELOG.md)
- [v0.2.5](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.5) · 命題からの予想と Lean 証明の照合 [変更履歴](../CHANGELOG.md)
- [v0.2.3](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.3) · 着想の復元、段落ごとの根拠、自動改稿、指定時のみの翻訳に対応しました。
- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · 証明の逆解析、英語を既定とするオフライン報告書、ページ間での表示言語の維持に対応しました。
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · Studio と複数の AI サービスへの対応を導入しました。

公開の証明をご提案ください。誤りを報告する場合は、定理名、Lean の行番号、該当する主張を添えてください。非公開情報は除いてください。

[証明を提案](https://github.com/foldablezombie/REA-math/issues/new?template=proof.md) · [不一致を報告](https://github.com/foldablezombie/REA-math/issues/new?template=mismatch.md) · [使い方](../docs/workflow.md) · [ギャラリーのビルド方法](../docs/preview/README.md)

[REA-video](https://github.com/JuneYaooo/rea-video) の事例比較、読者とエージェント向けの出力の区別、段階的な検討方法を参考にしました。[設計メモ](../output/rea-video-review.md) · [開発者ガイド](../docs/languages.md) · [証明のライセンス](../output/v8/isp/LICENSE) · [告知](../output/v8/isp/NOTICE)

[三角形の塗り分け](https://foldablezombie.github.io/REA-math/ja/#colour) · [**タオと比較**](https://foldablezombie.github.io/REA-math/ja/invariant-subspace-problem/) · [使い方とよくある質問](https://foldablezombie.github.io/REA-math/ja/guide/) · [REA-math Bench](https://foldablezombie.github.io/REA-math/ja/benchmarks/) · [Studio をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.8/REA-math-v0.2.8.zip)

[![MIT License](https://img.shields.io/badge/license-MIT-00695f.svg)](../LICENSE) · [llms.txt](https://foldablezombie.github.io/REA-math/llms.txt) · [CITATION.cff](../CITATION.cff)

## ライセンス

REA-math 独自のソフトウェアと付属文書には [MIT ライセンス](../LICENSE) が適用されます。第三者のコード、証明、引用にはそれぞれ元の条件が適用されます。[第三者の著作物に関する表示](../THIRD-PARTY-NOTICES.md)をご覧ください。

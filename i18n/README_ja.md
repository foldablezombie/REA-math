<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**Lean 4 の証明を読み解く数学デコンパイラ**　<sub>v0.2.1</sub>

Codex　·　Claude Code　·　Gemini CLI

Lean の証明は何を示し、なぜこの構成でうまくいくのでしょうか。

[**デモを試す**](https://foldablezombie.github.io/REA-math/?lang=ja) · [報告書を開く](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) · [解説論文を読む](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) · [Studio をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)

[English](../README.md)　·　[한국어](README_ko.md)　·　**日本語**　·　[简体中文](README_zh.md)

[![ビット比較を有効にし、Lean の根拠を展開して解説論文の言語を切り替える画面](../docs/rea-math-demo.gif)](https://foldablezombie.github.io/REA-math/?lang=ja)

</div>

**1 ビットの比較で単色三角形が 40 個から 0 個に。** 比較しない場合、220 個の三角形のうち 40 個は 3 辺が同じ色です。比較を有効にすると一つも残りません。ブラウザで両方を計算できます。

## カーネルの判定から数学的な着想へ

REA-math は証明全体の戦略、中間の制約、単純な代案が失敗する理由を復元します。各段階で Lean の宣言、計算結果、未解決の点を示します。

Lean は次の閉じた式を計算して命題を判定します。違反のリストが空になる理由は、辺の色を決める規則にあります。

```lean
theorem no_monochromatic : violations true = [] := by decide +kernel
```

頂点 **0、1、4** を考えます。0 と 1 を結ぶ辺は色 1 です。4 に向かう 2 辺に 4 のブロックの色をそのまま使うと、3 辺は同色になります。しかし 0 と 1 の下位ビットは異なるので、4 で選んだビットと一致するのは一方だけです。そのため辺 1–4 の色が変わります。解説論文では、この議論がどのブロック対でも成立する理由をたどります。

[Lean 原文](../output/i18n-test/palette-fixed/src/Example.lean#L7-L31) → [復元した論証](../output/i18n-test/palette-fixed/paper.ja.md) → [未解決項目](../output/i18n-test/palette-fixed/open.json)

## クイックスタート

### エージェントへの依頼例

> https://github.com/foldablezombie/REA-math をインストールし、./Solution.lean の Solution.main を逆解析してください。単純な方針が失敗する理由と各推論の Lean 上の根拠を示してください。

パスと定理名はご自身のものに置き換えてください。

### [Studio をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)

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

[**v0.2.1**](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1)　[全体版をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1.zip)　·　[エージェントプラグイン](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-plugin.zip)　·　[スキル](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/REA-math-v0.2.1-skill.zip)　·　[チェックサム](https://github.com/foldablezombie/REA-math/releases/download/v0.2.1/SHA256SUMS.txt)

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

## 問いから選ぶ証明例

| 証明と原文 | 復元する内容 | 結果 |
|---|---|---|
| [三角形の辺彩色](../output/i18n-test/palette-fixed/src/Example.lean) | 1 ビットの比較で単色三角形をどう防ぐか。 | [報告書](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) · [解説論文](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) · [根拠](../output/i18n-test/palette-fixed/PROOF.ja.md) |
| [自然数の順序](../output/i18n-test/chain-fixed/src/Example.lean) | 中間の不等式の右辺が c であるべき理由は何か。 | [報告書](https://foldablezombie.github.io/REA-math/chain/report.html?lang=ja) · [解説論文](https://foldablezombie.github.io/REA-math/chain/paper.html?lang=ja) · [根拠](../output/i18n-test/chain-fixed/PROOF.ja.md) |
| [不変部分空間問題](../output/v8/isp/src/Solution.lean) | 誤差を半分にしても上限の 192 倍になるのはなぜか。 | [保存版 · 한국어](../output/v8/isp/PROOF.md) |
| [エルデシュ問題 183](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) | 再帰的な彩色で別の色数に対する評価をどう得るか。 | [保存版 · 한국어](../output/ramsey/rea/paper.md) |

## 数学的な着想を復元する仕組み

[テレンス・タオのブログ](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)と[解説論文](https://arxiv.org/abs/2612.21477v2)は、読者が自力でその構成を思いつくにはどんな道筋をたどればよいかを問いかけます。REA-math はこの問いに、完成した成果物から規則を復元する [REA](https://github.com/morluto/rea) の手法を適用します。

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4 による構成と検証}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{REA による方針の復元}}
$$

$G$ は定義と補題を組み合わせて証明 $X$ を作る規則です。同じ証明を説明できる方針 $\hat{G}$ は複数あり得ます。復元した動機は、各段階の必要性を理解するための仮説です。著者が実際にどう考えたかは分かりません。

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

## 出力ファイルの使い分け

| ファイル | 用途 |
|---|---|
| [`report.html`](https://foldablezombie.github.io/REA-math/palette/report.html?lang=ja) | 候補の方針、数値反例、原文の参照経路と未解決項目を確認します。 |
| [`paper.html`](https://foldablezombie.github.io/REA-math/palette/paper.html?lang=ja) | 数学的な論証を順に読みます。 |
| [`PROOF.ja.md`](../output/i18n-test/palette-fixed/PROOF.ja.md) | エージェントが推論、Lean の参照位置、検討内容をたどるための索引です。 |
| [`evidence.json`](../output/i18n-test/palette-fixed/evidence.json) · [`open.json`](../output/i18n-test/palette-fixed/open.json) | 分析の出典と未解決の主張を確認します。 |

## 検証した範囲

**v0.2.1 · 二つの証明。** 言語オプションを省いて英語で開くこと、各証明の三つの翻訳が同じ英文のハッシュを参照することを確認しました。計 266 箇所を照合し、幅 390px と 1280px で表示を検査しました。英語の所有格を誤認した 6 箇所を修正し、全言語版を再確認しました。検査の対象は出力の整合性です。数学的な同値性と訳文の自然さは別途確認が必要です。 [検証記録](../output/i18n-test/verification.json)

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

## よくある質問

<details>
<summary>ファイルはモデルに送られますか？ Lean のインストールは必要ですか？</summary>

ブラウザでの宣言のプレビューはローカルで処理します。生成コマンドは設定したプロバイダーに資料を送信します。例の閲覧と保存済みの解析の検算には Lean は不要です。Lean の追跡記録がない場合は、宣言名から依存関係を推定し、その旨を表示します。

</details>

<details>
<summary>言語はどう切り替えますか？</summary>

報告書と解説論文は英語で開きます。上部のメニューで本文を韓国語、日本語、簡体字中国語に切り替えられます。既定の `--lang all` は同じ英語の分析から翻訳を作成し、執筆サービスに追加のリクエストを送ります。英語のみなら `--lang en`、英語と日本語なら `--lang ja` を使います。CLI の表示には `--ui-lang` を指定します。[言語ガイド](../docs/languages.md)

</details>

<details>
<summary>既存の分析を翻訳するには？</summary>

新しい出力先を指定します。元の記録を照合した後、その分析を再利用して執筆サービスに翻訳を依頼します。

```sh
node rea-math/scripts/cli.js localize ./analysis ./translated --provider codex
```

</details>

<details>
<summary>解説の疑わしい点を確認するには？</summary>

索引から該当する推論を開き、Lean の原文と未解決項目を照合してください。監査が成功しても `REVIEW_REQUIRED` が残る場合があります。監査は保存した記録の整合性を調べます。Lean カーネルによる検証は別途行います。

</details>

## リリースと貢献

- [v0.2.1](https://github.com/foldablezombie/REA-math/releases/tag/v0.2.1) · 証明の逆解析、英語を既定とするオフライン報告書、ページ間での表示言語の維持に対応しました。
- [v0.2](https://github.com/foldablezombie/REA-math/releases/tag/v0.2) · Studio と複数の AI サービスへの対応を導入しました。

公開の証明をご提案ください。誤りを報告する場合は、定理名、Lean の行番号、該当する主張を添えてください。非公開情報は除いてください。 [Issue を作成](https://github.com/foldablezombie/REA-math/issues/new) · [ギャラリーのビルド方法](../docs/preview/README.md)

[REA-video](https://github.com/JuneYaooo/rea-video) の事例比較、読者とエージェント向けの出力の区別、段階的な検討方法を参考にしました。[設計メモ](../output/rea-video-review.md) · [開発者ガイド](../docs/languages.md) · [証明のライセンス](../output/v8/isp/LICENSE) · [告知](../output/v8/isp/NOTICE)

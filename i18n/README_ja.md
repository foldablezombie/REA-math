<div align="center">

# <img src="../rea-math/app/mark.svg" width="38" align="top" alt=""> REA-math

**Lean 4 の証明を読み解く数学デコンパイラ**　<sub>v0.2</sub>

Codex　·　Claude Code　·　Gemini CLI

Lean の証明から数学的な着想をたどります。

[English](../README.md)　·　[한국어](README_ko.md)　·　**日本語**　·　[简体中文](README_zh.md)

[作業画面を開く](../rea-math/REA-math.html) · [クイックスタート](#クイックスタート) · [事例](#事例) · [解説論文・韓国語](../output/v8/isp/paper.pdf) · [PROOF.md](../output/v8/isp/PROOF.md) · [ベンチマーク](#ベンチマーク)

[全体版をダウンロード](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2.zip)　·　[エージェントプラグイン](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-plugin.zip)　·　[スキル](https://github.com/foldablezombie/REA-math/releases/download/v0.2/REA-math-v0.2-skill.zip)

</div>

| Lean 4 の原文 | なぜこの一行を選ぶのか？ |
|---|---|
| [`set τ' : ℝ := min …`](../output/v8/isp/src/Minimal/Construction.lean#L104) | 刻み幅を半分にしても、誤差は **48 倍**に増幅されることがあります。二つの上限の小さい方を取ることで、それまでに得た下限を守ります。 |

[![計算を試す · 同じ着想を選んだまま、解説、再発見、Lean の根拠、検証を行き来できます。](../docs/explorer-ja.png)](../rea-math/REA-math.html)

**同じ着想を選んだまま、解説、再発見、Lean の根拠、検証を行き来できます。**

## クイックスタート

Node.js 22 以上と Python 3.9 以上を用意し、リポジトリのルートで実行します。端末に表示されるローカル URL をブラウザで開きます。終了は Ctrl+C です。

```sh
node rea-math/scripts/studio.js
```

**例を試す**　**両条件を適用**を選ぶと、最大の刻み幅が `1/16` から `1/3072` に変わります。上限を `1/128` に変えて **再発見** を開きます。ヒントの前に答えを書き、応用問題まで比較します。タブを閉じる前に記録を書き出してください。

**自分の証明を読む**　**新しい解析**で Lean ファイルかプロジェクトフォルダを選び、候補の命題を確認します。**ローカルで読む**では名前から推定した依存関係、証明の復元練習、原文の行の照合をログインなしで使えます。[Example.lean](../examples/order/Example.lean) や `output/v8/isp/src` の `Solution.not_ISP` で試せます。

**解説を作る**　ログイン済みの執筆・検討用サービスと言語を選び、送信に同意して **解説を生成** を押します。選択した Lean ファイルはローカルサーバーへ、各段階に必要な入力は各サービスへ送られます。料金が生じる場合があります。結果は `rea-books/run-…/book` に保存され、自動で `audit8` が実行されます。

**既存の報告を検証する**　以下のコマンドでモデルを呼び出さずに保存済みの韓国語の解析を照合できます。**検証**で経路 11 件と未解決 8 件を確認し、Lean の根拠をたどります。`REVIEW_REQUIRED` は追加の検討が必要なことを示します。自然言語の説明は形式検証されていません。

```sh
node rea-math/scripts/studio.js output/v8/isp
```

**オフライン**　ダウンロードした [REA-math.html](../rea-math/REA-math.html) で五つの模型、ローカル解析、既存の報告を開けます。GitHub ではソースが表示されます。**記録を開く**で `evidence.json` を読み、**レポートフォルダを開く**で演習や有限実験も読み込めます。原稿の言語は保持されます。照合は別途行ってください。

**検証 → レポートファイルを照合**　同梱の SHA-256 一覧とファイルを比較します。フォルダ内の整合性だけを確認します。

### エージェントへの依頼例

```text
このリポジトリの REA-math で output/v8/isp/src/Solution.lean の Solution.not_ISP を日本語で解説してください。まず命題だけで戦略を比べ、失敗する別案、解決する Lean の行、応用問題と照合結果を示してください。
```

### 執筆と検討を担当するサービスを選ぶ

ログイン済みの CLI を選びます。一つのサービスで完結させる場合は `--reviewer` を省略します。`--provider claude --reviewer gemini` なら Claude が執筆し、Gemini が検討します。各サービスに担当する段階の資料が送られ、料金が発生する場合があります。

| ツール | リポジトリのルートでインストール | 新しいセッションで呼び出す |
|---|---|---|
| Codex | `node rea-math/scripts/install.js codex` | `$rea-math` |
| Claude Code | `node rea-math/scripts/install.js claude` | `/rea-math` |
| Gemini CLI | `node rea-math/scripts/install.js gemini` | `rea-math` スキルを使うよう依頼 |

[スキルとプラグインの導入手順](../rea-math/references/providers.md) · `node rea-math/scripts/install.js all` · `--provider codex|claude|gemini`

<details>
<summary>コマンドラインで例を準備する、または新しい解説を生成する</summary>

最初の行で命題をローカルで準備します。`preview/problem.txt` を確認し、Gemini CLI で続ける場合は残りの 3 行を実行します。毎回新しいフォルダを使います。

```sh
node rea-math/scripts/cli.js prepare8 output/v8/isp/src Solution.lean Solution.not_ISP ./preview --provider gemini --lang ja --ui-lang ja
node rea-math/scripts/cli.js resume8 ./preview
node rea-math/scripts/cli.js audit8 ./preview
node rea-math/scripts/studio.js ./preview
```

</details>

## 誤差を毎回半分にするだけでは、なぜ足りないのか？

[Anthropic による不変部分空間問題の証明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)では、有限次元の段階を積み重ねて一つの作用素を構成します。次の段階で許す変化の大きさには、二つの条件が課されます。

```lean
τ_half : b.τ ≤ a.τ / 2
γ_le : 24 * Lconst a.T * b.τ ≤
    (1 / 2) ^ (n + 3) * a.μmin
```

**わずかな変化でも、誤差の評価では大きく増幅されます。** 最初の条件は許容幅を半分にします。二つ目の条件はそれまでに得た正の下界を守ります。[誤差の評価式](../output/v8/isp/src/Minimal/Construction.lean#L91-L94)では変化の大きさに $24L$ が掛かり、$L$ は段階を追うごとに大きくなる可能性があります。

練習として、現在の許容幅を $1/8$、増幅率を $48$ とします。増幅後の誤差を $1/64$ 以下に抑えるには、次の変化をどこまで小さくすればよいでしょうか。

![半分の 1/16 を 48 倍すると 3 になり、上限を超えます。1/3072 なら 48 倍してちょうど 1/64 です。](../docs/error-budget.svg)

$1/16$ に半減しても誤差の評価値が**上限の 192 倍**になります。二つの条件がそれぞれ許す最大値のうち、小さい方を選ぶと $1/3072$ です。[Lean の `min`](../output/v8/isp/src/Minimal/Construction.lean#L99-L108) がこの選択に対応します。

<details>
<summary><strong>自分で解いてみる</strong> · それまでの下界が半分になったら？</summary>

$n=1$、$L=2$、$\tau_1=1/8$ のまま、二つ目の条件にある下界の最小値 $m$ だけを $1/4$ から $1/8$ に変えます。$\tau_2$ の最大値はいくつでしょうか。

<details>
<summary>計算を表示</summary>

新しい上限は $2^{-4}/8=1/128$ です。最初の条件は引き続き $1/16$ まで許しますが、もう一つの条件は $48\tau_2\le 1/128$ を要求します。したがって最大値は $1/6144$ です。ここでは二つの不等式の役割を切り分けるため、証明中の実際の数列とは別に練習用の値を設定しました。

[Lean の構造体のフィールド](../output/v8/isp/src/Minimal/Construction.lean#L77-L85) · [練習問題と検討記録・韓国語](../output/v8/isp/proof/05-budget.md)

</details>
</details>

<details>
<summary>無限に繰り返しても下界が保たれるのはなぜ？</summary>

正の下界 $\mu_b$ を得た段階 $b$ を固定します。それ以降、各段階での下界の最小値は $\mu_b$ 以下です。したがって直後の誤差はこの下界の $1/8$ 以下、次は $1/16$ 以下、その次は $1/32$ 以下となります。

$$
\sum_{j=0}^{k-1}\gamma_{b+1+j}
\le \mu_b \sum_{j=0}^{k-1} 2^{-(j+3)}
\le \frac{\mu_b}{4}.
$$

[Lean の補題 `sum_gam_le`](../output/v8/isp/src/Minimal/Tower.lean#L152-L165) は任意の有限部分和を評価します。何段階先まで進んでも、この誤差の合計は基準となる下界の 4 分の 1 を超えません。

</details>

## 事例

| 数学的な問い | 着目する点 | 原文と結果 |
|---|---|---|
| 一つの作用素で非自明な閉不変部分空間をすべて排除するには？ | **関数解析・8.0** — 有限次元のブロックで得た下界を極限まで保つ方法を追います。 | [Lean](../output/v8/isp/src/Solution.lean) · [最初の方針](../output/v8/isp/proof/00-entry.md) · [極限](../output/v8/isp/proof/08-limit.md) |
| なぜ鎖の末端を開いたままにするのか？ | **線形代数・8.0** — 同じ証明に基づく有限モデルで三つの構成を比べます。輪にするとべき零性が失われます。 | [実験](../rea-math/REA-math.html#entry/read) · [計算](../output/v8/isp/proof/02-chain.md) |
| 特定の色数での下界を、十分大きなすべての色数に広げるには？ | **組合せ論・5.0 の記録** — エルデシュの問題 183 の再帰的な彩色と、隣り合う段階の間を埋める論証を読みます。 | [OpenAI の Lean 原文](https://github.com/openai/ten-proofs/blob/94bc0feb6a9ff12c7d31d6de640a725c9d43d2b6/MulticolorTriangleRamsey.lean#L3035-L3040) · [解説](../output/ramsey/rea/paper.md) |
| 中間項はどう消えるのか？ | **順序・ローカル解析** — `examples/order` を選び、`Example.chain` から補題までたどり、証明を隠して復元します。 | [Example.lean](../examples/order/Example.lean) · [Bridge.lean](../examples/order/Bridge.lean) |

保存済みの解説と検討記録は韓国語です。検算結果を維持するため、当時のプロジェクト名を残しています。最初の二例は同じ証明を扱います。三つ目は旧版の事例で、8.0 の評価には含まれません。

## 仕組み

[テレンス・タオのブログ](https://terrytao.wordpress.com/2026/12/15/a-motivated-explanation-of-the-negative-solution-to-the-invariant-subspace-problem/)と[解説論文](https://arxiv.org/abs/2612.21477v2)は、読者が自力でその構成を思いつくにはどんな道筋をたどればよいかを問いかけます。REA-math はこの問いに、完成した成果物から規則を復元する [REA](https://github.com/morluto/rea) の手法を適用します。

$$
\underbrace{G \longrightarrow X}_{\text{Lean 4 による構成と検証}}
\qquad
\underbrace{X \longrightarrow \hat{G}}_{\text{REA による方針の復元}}
$$

$G$ は定義と補題を組み合わせて証明 $X$ を作る規則です。同じ証明を説明できる方針 $\hat{G}$ は複数あり得ます。復元した動機は、各段階の必要性を理解するための仮説です。著者が実際にどう考えたかは分かりません。

1. **命題から始める。** 証明を読む前に方針を比較し、それぞれを棄却する条件を記録します。
2. **根拠をたどる。** 選択が使われる箇所を探し、適切な場合は有限モデルで別案を試します。判別できない点は保留します。
3. **解説を試す。** 原文との照合と読者による評価を分けます。読者が理由を再構成して類題に応用できるかを調べ、初稿と改訂履歴を残します。

### 一つの選択を六つの深さで読む

| 深さ | 冒頭の誤差の例 |
|---|---|
| L5・動機 | 無限に繰り返しても何を残す必要があるか。正の下界です。 |
| L4・方針 | 以後の誤差の総和に、下界の一部だけを割り当てます。 |
| L3・概念 | 小さな変化でも、増幅されると大きな誤差になり得ます。 |
| L2・補題 | `Level.exists_next` が両方の条件を満たす次の段階を与えます。 |
| L1・推論 | 許される誤差を $24L$ で割り、直前の許容幅の半分と比較します。 |
| L0・原文 | [`Link.τ_half` と `Link.γ_le`](../output/v8/isp/src/Minimal/Construction.lean#L81-L82) · [`min`](../output/v8/isp/src/Minimal/Construction.lean#L104) |

### 読者とエージェントのための出力

| 目的 | 保存済みの例 |
|---|---|
| 六つの深さで読む、ヒントを開く前に問題を解く | [論文](../output/v8/isp/paper.html) · [演習](../output/v8/isp/workshop.html) |
| 一つの着想に関係する Lean の宣言や失敗する別案を探す | [PROOF.md](../output/v8/isp/PROOF.md) → [着想の順序](../output/v8/isp/proof/timeline.md) → [個別の選択](../output/v8/isp/proof/05-budget.md) |
| 根拠と未解決の問いを調べる | [evidence.json](../output/v8/isp/evidence.json) · [open.json](../output/v8/isp/open.json) |

`PROOF.md` は必要な着想だけを選んで読めるプロジェクト内の索引です。エージェントは一つの項目から引用された宣言をたどれます。画面で「**記録を開く**」を選ぶと `evidence.json` を読み込めます。

## ベンチマーク

8.0 では[一つの証明](https://github.com/anthropics/formal-math/tree/6bb031d7ecd6f25331359cd20e5d4333f389da9b/isp-hilbert-spaces)を対象に、13 ファイル、3,713 行からコメントを除いて解析しました。検査ごとに測っているものが異なります。

| 検査 | 保存済みの結果 |
|---|---|
| 着想から目標の定理までの経路 | 11/11 件を追跡 |
| 独立した実装での有限計算の照合 | 903/903 件が一致 |
| Lean で確認した具体的な数値上の失敗例 | 9 件 |
| 読解 8 問に答える根拠が十分だとモデルが判定した数 | 7.0 改訂版 **8/8** · 8.0 初稿 **6/8** · 8.0 改訂版 **8/8** · タオ **8/8** |

8.0 の改訂ではタオの解説を参照しました。評価モデルは資料を読まなくても数値問題 6 問をすべて解けました。この得点から学習効果やタオと同等の解説力を結論づけることはできません。**自然言語の解説は形式検証されていません。**

[評価方法と限界・韓国語](../benchmarks/v8/README.md) · [比較結果](../output/v8/index.html) · [検算記録](../output/v8/verification.json)

保存した検査をオフラインで再実行します。既定の実行ではタオの論文を再採点せず、PDF について保存した照合記録を確認します。

```sh
node benchmarks/v8/verify.js
```

## よくある質問

<details>
<summary>ファイルはモデルに送られますか？ Lean のインストールは必要ですか？</summary>

ブラウザでの宣言のプレビューはローカルで処理します。生成コマンドは設定したプロバイダーに資料を送信します。例の閲覧と保存済みの解析の検算には Lean は不要です。Lean の追跡記録がない場合は、宣言名から依存関係を推定し、その旨を表示します。

</details>

<details>
<summary>言語はどう切り替えますか？</summary>

既定は英語です。`en`、`ko`、`ja`、`zh` から選び、新しい原稿には `--lang`、CLI の表示には `--ui-lang` を指定します。既定値は `REA_LANG` と `REA_UI_LANG` で設定できます。メニューで変わるのは操作画面の言語です。別の言語の原稿は新しいフォルダに生成してください。一部の診断メッセージと [2.0 の検算ツール](../rea-math/ledger.html)は韓国語です。[言語ガイド](../docs/languages.md)

</details>

<details>
<summary>解析してほしい証明の提案や誤りの報告には何が必要ですか？</summary>

提案には公開リポジトリ、コミット、Lean ファイル、定理名、理解したい箇所を添えてください。誤りの報告には対応する `proof/*.md` の項目と原文の行を示し、可能なら反例も添えてください。共有前に非公開情報を取り除いてください。

</details>

## プロジェクト情報

**v0.2** では証明の探索、着想の再発見、報告の検証を一つの画面にまとめました。以下の 8.0 などは解析エンジンと保存済みレポートのバージョンです。

**8.0** では各選択の根拠と改訂履歴を追跡できます。**7.0** では最初の方針を導き直す演習を、**6.0** では六つの深さでの読み方を導入しました。[過去のバージョン・韓国語](../HISTORY.ko.md)

[REA-video](https://github.com/JuneYaooo/rea-video) の事例比較、読者とエージェント向けの出力の区別、段階的な検討方法を参考にしました。[設計メモ](../output/rea-video-review.md) · [開発者ガイド](../docs/languages.md) · [証明のライセンス](../output/v8/isp/LICENSE) · [告知](../output/v8/isp/NOTICE)

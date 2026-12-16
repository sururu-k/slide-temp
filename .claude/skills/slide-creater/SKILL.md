---
name: slide-creater
description: このリポジトリで、スライド・発表資料・デッキ・LT・勉強会の発表・研究発表を作る、作り直す、PDF にするときに使う。「スライドを作って」「発表資料にして」とだけ言われても使う。Slidev（slides.md）と theme/ の見た目（白地・紺の太字の見出し・枠なしのカード・対比の答えの側だけ薄い黄色・太字 1 文の要点・出典の行）で、1 発表 = 1 フォルダ（slides/<名前>/）を template/ から作り、ビルドして全スライドを撮って確かめてから渡す。
---

# slide-creater

このリポジトリのスライドは Slidev で書く。見た目は `theme/` に 1 つだけあり、発表フォルダの `slides.md` は中身だけを書く。手本は `template/slides.md`（全部の部品が 1 枚ずつ入った見本）。

## 最初に読むもの

1. `references/style.md`：作法（1 枚 1 メッセージ、出典は元の論文、過大な主張をしない、文は短く、色）。**必ず読む。**
2. `references/components.md`：部品の書き方と、見た目の決まり（カード・矢印・黄色の使い方）
   - `references/anti-slop.md`：「AI が作ったスライド」っぽさを避ける作法（横並びのカード・主役が 1 つ・要点を 1 枚に分ける）。**必ず読む。**
   - `references/reference-decks.md`：参考にした Slidev のスライドから分かった、アイコン・動き・レイアウトの使い方
3. `template/slides.md`：部品の見本。ここから写して直す
4. 論文・規格の図を使うなら `.claude/skills/paper-figure/SKILL.md`（図は生成せず、元の論文から引く。キャプションと `img/figures.json`）
5. 日本語の文を書くなら、使える環境では natural-japanese スキルも使う

## 形：1 発表 = 1 フォルダ

```
slides/<名前>/          ← npm run new -- <名前> "題" で template/ から作る
  slides.md             スライド（Slidev）
  PRD.md                企画：だれに、何を、何分で、一言で言うと何か
  draft.md              素材：メモ・引用の出どころ
  references.md         参考文献：元の論文・規格・記録
  article.md            記事版（article-creater）
  codelab/claat.md      手を動かす手順（codelab-creater、任意）
  sandbox/              動くデモ・検証のコード（任意）
  img/                  画像。slides.md からは ./img/<名前>
```

`<名前>` は公開の URL になる。英小文字・数字・ハイフンだけ。

## ワークフロー

1. `npm run new -- <名前> "題"` でフォルダを作る（`theme: ../../theme` に直してくれる）。手で写すなら、`slides.md` の `theme:` を `../../theme` に直す。
2. 内容の元（原稿・論文・メモ・会話）を全部読み、`PRD.md` に「一言で言うと」と章立てを書く。数字・引用・出典は `draft.md` と `references.md` に控える。
3. 章立てから目次（`agenda`）を作る。見出しの上に章タグ（小さなサブタイトル）は置かない（tanahiro さんのスライドと同じく、見出しだけ）。
4. `template/slides.md` の見本を写して 1 枚ずつ書く。1 枚 = 見出し（問いか主張）＋ 中身（カード・図・表・数字）＋ 下に要点 1 つ ＋ 発表者メモ `<!-- -->`。
5. ビルドして確かめる（下の「確かめ方」）。はみ出し・重なり・画像の失敗をゼロにし、代表的なスライド（表紙・比べるカード・表・コード・まとめ）を画像で目で見る。
6. 要れば PDF にする（`npm run pdf`）。

## カードを横に並べる前に、別の形を考える

同じ形のカードを横に 3 つ並べるのは、AI が作ったスライドの典型（`references/anti-slop.md`）。並べる前に、中身の関係に合う形を考える。

- 順番 → 縦の流れ（`<ol class="hiro-vflow">`）・`StepFlow`。比べる観点がそろう → 表。主役が 1 つ → 大きな 1 つ＋小さな補足（`hiro-lead-pair`）。仕組み → 図。1 つずつ言う → `ippon` に分ける
- 横に並べてよいのは、二つの違いを見せる対比（`Compare`）のように、並べること自体に意味があるときだけ。そのときも、答えの側を黄色にして主役を示す
- **大きな数字は、数字そのものがそのスライドの主語（言いたいことの中心）のときだけ。** 「30 秒で変わる」のように数字が主語なら大きくてよい。数字が主役でないのに飾りで大きくする、意味の薄い数字を並べる、は避ける
- **下の要点が本当に言いたいことなら、次の 1 枚に分ける。** 要点を `ippon` にし、元のスライドは例を上下の中央に寄せる（`class="hiro-middle"`）。要点が補足や言い換えなら、帯のまま残す

## 色の面を使うのは、表紙と章の扉だけ

表紙（`cover`・`cover-image`）と章の扉（`section`）だけは、Office のスライドのテンプレートのように画面の半分以上を紺（か写真）で塗る。中身のスライドは白地のまま。枠や水色の塗りを足さない。余白（上 34px・左右 56px・下 46px）は全部のレイアウトで同じ。

- **章の扉**は、章の切り替わりにだけ。短い発表なら `ippon` で足りる
- **変形（Morph）**は、「同じ物が続いている」ときだけ（表紙の鍵が見出しの横に移る、表の一列目が一枚のカードに集まる）。1 本の発表で 2〜3 か所まで。ただの切り替えに使わない
- **フォント**は既定の M PLUS 2 で、字幅が広い。長い見出し・数字と単位がはみ出さないか、`npm run check` で確かめる

## 部品の早見表（詳しくは references/components.md）

| 部品 | 書き方 | 使う所 |
|---|---|---|
| 表紙 | 1 枚目の頭に `layout: cover`（左 6 割が紺の面、右に題名）。`::panel::` に面に置く物、`::default::` に `eyebrow`・`# 題`・`subtitle`・`author`・`meta` | 1 枚目 |
| 写真の表紙 | `layout: cover-image`。`::image::` に `<img src="./img/…">`（なければ紺の面） | 1 枚目・最後の 1 枚 |
| 目次 | `<ol class="agenda">` に `<li><b>章</b><span>一言</span></li>`。今の章は `li class="now"`、ほかを薄くするなら `agenda focus` | 2 枚目・章の切り替わり |
| 章の扉 | `layout: section` と `no: 2`（特大の章番号）。本文に `# 章名`・一言（白地の帯に出る） | 長い発表の章の切れ目だけ |
| 画像だけの 1 枚 | `layout: ippon-image` に `image: ./img/…`・`fit: contain/cover`・`caption`（出どころ） | 図・写真・スクリーンショットを 1 つだけ大きく見せる |
| 文字だけの 1 枚 | `layout: ippon`（`size: l/xl`、`tone: light/navy`、`caption`）に一言だけ。強調は `**…**` | 章の切り替わり、問いと答えの間 |
| 見出し | `## …`（紺の太字。線なし）。長いときは `<h2 class="long">` | 全部 |
| 要点 | `<p class="takeaway">…</p>`（塗り・枠なしの太字 1 文。主役の語は `<strong>`）。限界・注意は `takeaway purple` | 下に 1 つ。全部のスライドには付けない |
| 出典の行 | `<p class="source">…</p>`。要点の後ろ | 借りた図・数字・引用のある所 |
| カード | `<Card title caption highlight plain center>` | 図・短い文を囲む |
| 比べる | `<Compare left right left-caption right-caption label highlight height>` ＋ `<template #left>`・`<template #right>` | 二つの対比 |
| 並べる | `<Row height>` の中に `<Card>` と `<FlowArrow />` | 流れ・三つ並べる |
| 矢印 | `<FlowArrow dir="right/left/down" label>` | カードの間 |
| 大きな数字 | `<BigNumber value unit label>`。`count` で 0 から数え上がる | 数字そのものがそのスライドの主語のときだけ |
| アイコン | `<Icon name="lock" />`（Material Symbols）、`<Icon name="logo:rust" />`（ロゴ）、`<carbon-xxx />`・`<ph-xxx />` | 文中・カード・図 |
| アイコンのカード | `<IconCard icon title caption highlight>` | 要素・役割を並べる |
| 変形 | 前のスライドに `transition: view-transition`。前後に同じ `id` の `<Morph id="lock">…</Morph>` | 同じ物が次のスライドに続くときだけ |
| フォント | headmatter に `font: mplus2`（既定）・`noto`・`meiryo` | 発表全体 |
| 技術スタック（層の図） | `<StackLayers :at="1" accent="層の名前" :layers="[{ name, note, items }]">` | 作ったものが、どの層を何で作っているか。下の層から積み上がる |
| ロゴのチップ | `<TechStack :items="['python','rust']" :at="1">` | 層の図の中身、または道具の一覧 |
| 手順を 1 段ずつ | `<StepFlow :at="1" :steps="[{icon,title,caption,note}]">`。`autoplay` で自動 | ログインの流れ・処理の段 |
| 図 | `<div class="figure">`（400px）/`figure short`/`figure tall` ＋ `<p class="caption">` | 図・写真 |
| 表 | Markdown の表。細かいときは `<table class="compact">`。強調の行は `<tr class="hl">` | 比較 |
| コード | ```` ```python {all|4-5|6-9} ```` と、上に `<p class="filename">` | 実物のコード |
| 段階表示 | `v-click` を要素に付ける（`<Card v-click>`、`<p v-click class="takeaway">`）。下からふわっと浮き上がる | 順に見せる |
| 組み上がる図 | `v-click="1"`・`"2"`… と番号を書く。`<FlowArrow v-click>` は線が伸びる。インライン SVG の `<path class="draw" pathLength="1">`（か、それを含む `<g v-click>`）は線が描かれる | 図を 1 段ずつ説明する |
| 今の所を強調 | `v-click` と一緒に `class="dim"`。次の段階に進むと薄くなる | 流れの最後に目を向けさせる |
| 引用 | `> 原文` の後に訳（`lead`）と `<p class="source">` | 人の言葉・規格の文 |
| まとめ | `<p class="summary">` ＋ `<Row>` に「言えたこと」「まだ言えないこと」のカード | 最後 |
| 発表者メモ | スライドの最後の `<!-- … -->` | 全部 |

色は紺（文字）と灰色（補足）が基本。差し色の青は 1 枚に 1 か所まで。限界・注意だけ紫、対比の答えの側だけ薄い黄色。水色の塗り・見出しの線・カードの枠（対比を除く）は使わない。**オレンジ・テラコッタ系は使わない。**

## 文字だけの 1 枚と、組み上がる図の使いどころ

- **アイコン**：言葉の代わりではなく、言葉の目印。アイコンの下か横に、必ず名前を書く。1 枚の中では同じアイコン集・同じ太さにそろえる。色は紺か灰色（差し色の青は 1 枚に 1 か所まで）。
- **技術スタック**：「何で作ったか・何で動くか」を見せる 1 枚に。ロゴは名前つきのチップで、5〜8 個まで。ロゴの色・形は変えない。
- **手順を 1 段ずつ（StepFlow）**：3〜6 段の流れを、話しながら 1 段ずつ進めるとき。自動で回す `autoplay` は、話しながら眺めてもらう図だけ。
- **数え上がる数字**：結論の数字 1 つか 2 つだけ。何でも数え上げない。

- **文字だけの 1 枚（ippon）**：章の切り替わりと、問いと答えの間に置く。一言は短く強く（大で 13 字、特大で 9 字くらいまで）。説明はしない（説明は次のスライドと発表者メモ）。1 本の発表で 4〜5 枚まで。続けて 2 枚置かない。紺地（`tone: navy`）は「答え」や「転換」に取っておく。
- **組み上がる図**：仕組み・流れ・対比を、話す順に 1 段ずつ見せたいとき。1 枚に 3〜7 段まで。最後の段階で図が完成し、それだけで読めるようにする（PDF と check は最後の段階を撮る）。段ごとに発表者メモに「クリック。〜」と書く。
- どちらも使わなくてよい所：表・コード・引用。読み物として配る資料だけなら、組み上がる図は普通の図にする。

## 壊れやすい所

- **区切りの `---` は前後に空行**。本文に `---` だけの行を書かない（スライドが割れる）。スライドごとの設定（`layout: section` など）は、区切りの直後に `---` で挟んで書く。
- **発表者メモは、スライドの最後の `<!-- -->` だけ**。途中の `<!-- -->` はメモにならず消える。
- **部品の中で Markdown を使うときは、前後に空行**。`<Card>` の直後と `</Card>` の直前に空行がないと、箇条書きや強調が効かない。`<template #left>` の中も同じ。
- **HTML の要素（`<p>`、`<div>`）の中では Markdown が効かない**。強調は `<strong>`。
- **矢印の部品を `Arrow` という名前にしない**。Slidev に同じ名前の部品（座標で描く矢印）があり、そちらが使われる。このテーマの矢印は `FlowArrow`。
- **画像は `./img/<名前>` の相対パス**。`/img/…` のような絶対パスは、GitHub Pages の base（`/slide-temp/<名前>/`）で壊れる。外部の URL を直接書かない。
- **`.slidev-layout` に背景色を付けない**。ページ番号と進み具合のバー（`global-bottom.vue`）はスライドの下に描かれるので、塗ると隠れる。
- **要点の帯と出典は、スライドの直下に置く**（`<div>` で包まない）。スライドは縦の flex で、`takeaway` と `source` は `margin-top: auto` で下に寄る。包むと寄らない。
- **高さは `Row`・`Compare` の `height` で決める**。キャンバスは 1280×720。見出しまでで約 140px、要点の帯と出典で約 120px 使う。中身は 380px 前後までに収める。
- **コードの行の強調 `{all|4-5|6-9}` は、最後の段階が止まった状態**として撮られる（check は v-click を全部出す）。最後に見せたい強調を最後に書く。
- **`theme:` の相対パス**。`template/` では `../theme`、`slides/<名前>/` では `../../theme`。
- **組み上がる図の v-click には番号を書く**（`v-click="1"`、`v-click="2"`）。部品の中に入れ子にした v-click は、番号を書かないと順番が入れ替わることがある。
- **スライドに直接書く SVG では `font-size="20"` と書かない**。Slidev の UnoCSS（attributify）が `font-size-20`（80px）と読んで、文字が 4 倍になる。`style="font-size:20px"` と書く。`img/` の SVG ファイルは関係ない。
- **線を描く（`.draw`）には `pathLength="1"` が要る**。ない線は、描かれずにふっと出るだけになる。
- **ippon の一言が 2 行に折れたら短くする**（文字を小さくしない）。
- **ippon の一言の最後に「。」を付けない**。句点の分だけ文字の塊が右に伸び、中央からずれて見える。文の途中の「、」はよい。普通のスライドの本文では「。」を付けてよい。
- **アイコンは、同梱の物か carbon・ph だけを使う**。`<material-symbols-… />`・`<logos-… />` は `npm install` の後でないとビルドが止まる。同梱にない名前の `<Icon>` は頭文字の丸になる。足し方は `theme/icons/LICENSES.md`。
- **StepFlow はクリックを `段の数 − 1` 回使う**。同じスライドのほかの v-click とは、番号（`at`）をずらす。
- **自動で動く部品（StepFlow の autoplay、BigNumber の count、`.flow-line`、animateMotion）は、check と PDF では止まる**。最後の状態で読めるように作る。
- **`global-bottom.vue` の `data-page`・`data-total` を消さない**。check.cjs と export-pdf.cjs が枚数を知るのに使う。

## 確かめ方

```sh
npx slidev build slides/<名前>/slides.md --out dist/<名前>
npm run check -- dist/<名前> --md slides/<名前>/slides.md --out shots/<名前>
```

check.cjs は dist を中で配り（`http://…` の URL も渡せる）、1 枚ずつ `/#/<番号>?clicks=999`（段階表示を全部出した状態）で開いて、次を数える。

- はみ出し（スライドの枠の scrollHeight・scrollWidth、中の要素の下端・右端が 1280×720 の外）
- 要点の帯・出典が上の部品に重なっていないか
- 画像が読めたか、読み込みの失敗（4xx/5xx）、コンソールのエラー
- 発表者メモの漏れ（`<!--` が画面に出ていないか）と、メモのないスライド（`--md` を渡したとき）
- 段階表示で隠れたままの要素

`shots/<名前>/` に `slide-001.png …` と、12 枚ずつの一覧 `sheet-01.png …` が出る。一覧を見てから、代表的なスライドを 1 枚ずつ見る。終了コードは、問題なし 0、問題あり 1。`--only 3,7` でその番号だけ撮る。`--steps 6,9` で、その番号のスライドをクリックの段階ごと（`slide-006-c0.png`、`-c1`…）にも撮る。組み上がる図は、これで順に出ているかを見る。`--json` で結果を JSON にする。

PDF：

```sh
npm run pdf -- dist/<名前> <名前>.pdf --md slides/<名前>/slides.md --notes
```

check と同じ画面を撮って 1 ページ 1 枚に並べる（`--notes` で各スライドの次に発表者メモのページ）。Slidev 自身の `npx slidev export` でもよい。

Playwright と Slidev は、このリポジトリの `node_modules` を使う。新しく入れられないときは `PLAYWRIGHT_MODULE` や `NODE_PATH` で既にある場所を指す。権限で止められたら、迂回しないで報告する。

## 報告に書くこと

作ったファイル、check の結果（枚数・はみ出し・重なり・画像・メモ）、目で見た所感、迷って決めた所、できなかったこと。commit・push は、頼まれない限りしない。

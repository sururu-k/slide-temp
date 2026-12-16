# slide-temp

村上 大岳のスライドのテンプレート。[Slidev](https://sli.dev) で書き、GitHub Pages に出す。

- **1 発表 = 1 フォルダ**：スライド（`slides.md`）と一緒に、企画・素材・参考文献・記事・コードラボを同じフォルダに置く
- **見た目はテーマに 1 つ**：白地に紺と灰色の 2 色。見出しは線なしの紺の太字、カードも対比も枠なし（答えの側だけ薄い黄色の地）、要点は太字の 1 文、出典の行、ページ番号と進み具合のバー。差し色の青は 1 枚に 1 か所まで
- **AI に作らせる仕組み**：`.claude/skills/` に、スライド・記事・コードラボを作る手順（スキル）を置いた

見本（template）の公開版：<https://sururu-k.github.io/slide-temp/template/>（push して Pages を有効にした後）

## 使い方

Node.js 22.12 以上が要る。

```sh
npm install                                   # 初回だけ

# 1. 新しい発表フォルダを作る（template/ を slides/<名前>/ に写す）
npm run new -- two-factor-auth "なぜ二段階認証は安全なのか"

# 2. slides/two-factor-auth/slides.md を書く（template/slides.md に全部の部品の見本がある）

# 3. 手元で見る（http://localhost:3030 。書き換えるとすぐ反映される）
npm run dev -- slides/two-factor-auth/slides.md

# 4. ビルドして、全スライドを撮って確かめる（はみ出し・重なり・画像・発表者メモ）
npx slidev build slides/two-factor-auth/slides.md --out dist/two-factor-auth
npm run check -- dist/two-factor-auth --md slides/two-factor-auth/slides.md --out shots/two-factor-auth
#    組み上がる図は、クリックの段階ごとにも撮る（--steps 6,9）

# 5. PDF にする（発表者メモのページつき）
npm run pdf -- dist/two-factor-auth two-factor-auth.pdf --md slides/two-factor-auth/slides.md --notes

# 6. GitHub Pages に出す：main に push すると .github/workflows/deploy.yml がビルドして公開する
git push
```

GitHub Pages は、初回だけ Settings → Pages → Source を「GitHub Actions」にする。公開の URL は `https://<ユーザー>.github.io/<リポジトリ名>/<発表フォルダ名>/`。一覧のページが `https://<ユーザー>.github.io/<リポジトリ名>/` にできる。

手元で公開と同じ形を作るなら：`BASE=/slide-temp/ npm run build:all`（`dist/` に全部の発表と一覧ができる）。

## フォルダの形

```
slide-temp/
├── template/                 1 発表の雛形（npm run new がここを写す）
│   ├── slides.md             スライド（Slidev）。全部の部品が 1 枚ずつ入った見本
│   ├── PRD.md                企画：だれに、何を、何分で、一言で言うと
│   ├── draft.md              素材：メモ・引用の出どころ
│   ├── references.md         参考文献：元の論文・規格・記録
│   ├── article.md            同じ内容の記事版
│   ├── codelab/claat.md      手を動かす手順（claat 形式、任意）
│   ├── sandbox/              動くデモ・検証のコード（任意）
│   └── img/                  画像（スライドと記事で共有）
├── slides/<発表名>/          本物の発表はここに置く（push すると全部公開される）
├── theme/                    見た目（Slidev のテーマ）
│   ├── styles/index.css      色・文字・カード・要点の帯など
│   ├── components/           Card・Compare・Row・FlowArrow・BigNumber・Icon・IconCard・TechStack・StackLayers・StepFlow
│   ├── layouts/ippon.vue     文字だけの 1 枚
│   ├── icons/                同梱のアイコン（Material Symbols・技術のロゴ。LICENSES.md に出どころ）
│   ├── global-bottom.vue     ページ番号と進み具合のバー
│   └── package.json          キャンバス 1280×720、M PLUS 2・Noto Sans JP、hash のルーター
├── scripts/
│   ├── new.cjs               新しい発表フォルダを作る
│   ├── check.cjs             全スライドを撮って確かめる
│   ├── export-pdf.cjs        PDF にする
│   ├── thesis-map.cjs        各スライドがどの主張を支えるかを表にし、本題から外れたスライドを見つける
│   ├── paper-figure.py       arXiv の論文の図を取って img/ に置き、img/figures.json に出どころを書く
│   └── build-all.cjs         全部の発表をビルドして dist/ にまとめる
├── .claude/
│   ├── skills/               slide-creater・article-creater・codelab-creater・paper-figure・thesis-check
│   └── agents/slide-agent.md
└── .github/workflows/deploy.yml
```

## 部品（スライドの中で使う）

| 部品 | 書き方 |
|---|---|
| 表紙 | `layout: cover`（左 6 割が紺の面、右に題名）。写真を敷くなら `layout: cover-image` |
| 章の扉 | `layout: section` と `no: 2`（紺の面に特大の章番号、白地の帯に章名） |
| 変形 | 前のスライドに `transition: view-transition`、前後に同じ id の `<Morph id="lock">…</Morph>`（PowerPoint の「変形」） |
| 見出し | `## 問いか主張`（紺の太字。線は引かない） |
| 要点 | `<p class="takeaway">結論を 1 つ</p>`（塗り・枠なしの太字 1 文。下に寄る。主役の語は `<strong>`）。限界・注意は `takeaway purple` |
| 出典の行 | `<p class="source">著者, 題, 出した所, 年</p>` |
| カード | `<Card title="見出し" highlight>中身</Card>`（枠なし）。対比なら `<Card compare>` か `Compare`（枠なし・答えの側だけ薄い黄色の地） |
| 比べる | `<Compare left="これまで" right="これから">` に `<template #left>`・`<template #right>` |
| 並べる | `<Row>` の中に `<Card>` と `<FlowArrow />` |
| 大きな数字 | `<BigNumber value="30" unit="秒" label="何を数えたか" />`。`count` で 0 から数え上がる。数字が主語のときだけ |
| アイコン | `<Icon name="lock" />`（Material Symbols）、`<Icon name="logo:rust" />`（ロゴ）、`<carbon-xxx />`・`<ph-xxx />` |
| アイコンのカード | `<IconCard icon="key" title="…" caption="…" />` |
| 技術スタックの図 | `<StackLayers :at="1" :layers="[{ name: '画面', items: ['react'] }, …]" />`（層ごとにロゴ。下から積み上がる） |
| ロゴのチップ | `<TechStack :items="['python', 'rust']" :at="1" />`（ロゴと名前のチップ。1 つずつ出せる） |
| 手順を 1 段ずつ | `<StepFlow :at="1" :steps="[{ icon, title, caption, note }]" />`（今の段だけ強調。`autoplay` で自動） |
| 図 | `<div class="figure"><img src="./img/x.svg"></div>` と `<p class="caption">` |
| 論文の図 | `python3 -I scripts/paper-figure.py <arXiv ID> --fig N --deck slides/<名前>` で取り、キャプションは「図：<著者>（<年>）<論文名>, Fig. N より」 |
| 画像だけの 1 枚 | `layout: ippon-image`（`image: ./img/…`、`fit: contain/cover`、`caption`）に、図・写真を 1 つだけ |
| 縦の流れ・大きな 1 つ＋補足 | `<ol class="hiro-vflow">`・`<div class="hiro-lead-pair">`（同じ形のカードを横に並べる代わり） |
| 文字だけの 1 枚 | `layout: ippon`（`size: l/xl`、`tone: light/navy`）に一言だけ。強調は `**…**` を 1 か所。下に小さな注釈は付けない |
| 段階表示 | `v-click` を付けると、下からふわっと浮き上がる |
| 組み上がる図 | `<FlowArrow v-click="1" />` は線が伸びる。SVG の `<path class="draw" pathLength="1" v-click="2">` は線が描かれる。`class="dim"` は次の段階で薄くなる |
| 表・コード・引用・発表者メモ | Slidev の書き方のまま（`template/slides.md` を見る） |

いつ使うかの目安：

- **カードの横並び**：同じ形のカードを横に 3 つ並べるのは AI っぽさの典型。順番なら縦の流れ、比べるなら表、主役が 1 つなら大きな 1 つ＋補足を先に考える（[anti-slop.md](.claude/skills/slide-creater/references/anti-slop.md)）
- **要点を 1 枚に**：下の要点が本当に言いたいことなら、次の文字だけの 1 枚に分け、元のスライドは例を中央に寄せる
- **画像だけの 1 枚**：図・写真そのものが話の主役のときに。出どころは caption に
- **問い・つかみ**：見せる中身がないなら文字だけの 1 枚にする。見出しの下を薄い中身で埋めない（中身が少ないなら `hiro-large` で大きく）
- **小さな灰色の注釈**：付けない。言うなら大きく、言わないなら消す（出典の行・図の出どころは小さいままでよい）
- **強調**：1 枚に 1 か所、本題の語に
- **色の面**：表紙と章の扉だけ。中身のスライドは白地のまま（枠や塗りを足さない）
- **章の扉**：章の切り替わりだけ。短い発表なら文字だけの 1 枚で足りる
- **変形**：同じ物が次のスライドに続いているときだけ。1 本の発表で 2〜3 か所まで

- **文字だけの 1 枚**：章の切り替わりと、問いと答えの間に。一言は短く（大で 13 字、特大で 9 字まで）、1 本の発表で 4〜5 枚まで
- **アイコン・技術スタック**：アイコンは言葉の目印。必ず名前を横か下に書く。技術スタックは名前つきのチップで 5〜8 個まで
- **手順を 1 段ずつ（StepFlow）**：3〜6 段の流れを、話しながら進めるとき
- **組み上がる図**：仕組み・流れ・対比を、話す順に 1 段ずつ見せたいとき。1 枚に 3〜7 段。最後の段階で図が完成するようにする（PDF には最後の段階が出る）

細かい作法と壊れやすい所は [`.claude/skills/slide-creater/SKILL.md`](.claude/skills/slide-creater/SKILL.md) にまとめた。

## フォント

headmatter（1 枚目の頭）の `font:` で選ぶ。

```yaml
font: mplus2   # M PLUS 2（既定）・noto（Noto Sans JP）・meiryo（メイリオ）
```

- M PLUS 2 と Noto Sans JP は Google Fonts から読む（どちらも SIL Open Font License 1.1）。M PLUS 2 は字幅が広いので、長い見出しは `npm run check` で確かめる
- `meiryo` は Windows に入っているメイリオを使う。**Windows 以外（Mac など）では Hiragino Sans などに落ちる**。メイリオのファイルはライセンス上、同梱しない
- 落ちる順は、選んだもの → メイリオ → Hiragino Sans → sans-serif。コードは等幅（JetBrains Mono）のまま

## AI に作らせる

Claude Code などでこのリポジトリを開き、「○○の発表を作って」と頼むと `.claude/skills/slide-creater` の手順で発表フォルダを作る。記事は `article-creater`、コードラボは `codelab-creater`。本題を外さないために、作る前と後に `thesis-check`（PRD.md に本題 1 文と主張を書き、`node scripts/thesis-map.cjs slides/<名前>` で各スライドの役割を表にし、PRD を見せないエージェントに本題を当てさせる）。論文の図を使うときは `paper-figure`（生成せず、元の論文の図をライセンスを確かめて引く）。

`scripts/paper-figure.py` は Python の標準ライブラリで動く。pdf の図を png にするときだけ PyMuPDF（`import pymupdf`）が要る。ダウンロードは一時フォルダに置き、リポジトリには入れない。

## 謝辞

1 発表 = 1 フォルダの形と、スキルで作らせる仕組みは、[tanahiro2010/slides](https://github.com/tanahiro2010/slides)（MIT）の設計を参考にした。中身と文章は、このリポジトリのために書いた。

## ライセンス

MIT（[LICENSE](LICENSE)）。

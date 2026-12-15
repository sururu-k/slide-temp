# 部品と見た目の決まり

部品の実物は `theme/components/`、見た目は `theme/styles/index.css`。見本は `template/slides.md`。

## 見た目の決まり

- **図が主役**。カードの中は図（SVG・写真）か、短い文。文字だけのスライドを続けない。
- **カード**：薄い灰色の地に角の丸い枠（14px）。中に白い内側の枠。上に太字・中央の見出し（紺）、下に小さな灰色の説明。
- **答えの側だけ黄色**：対比で、言いたい側（新しい方・正しい方・この発表の提案）のカードだけ `highlight`（薄い黄色 #fffbea）。黄色を 2 枚以上にしない。
- **矢印は青**：カードの間に `FlowArrow`。言葉を添えるなら `label`（「置き換える」など 6 字くらいまで）。
- **余白を残す**：キャンバスは 1280×720。中身を詰め込むより、2 枚に分ける。

## Card

```md
<Card title="見出し" caption="下の説明（1 行）" highlight>

中身。Markdown を使うなら、前後に空行を入れる。

</Card>
```

| 属性 | 意味 |
|---|---|
| `title` | 上の太字の見出し |
| `caption` | 下の小さな灰色の説明。1 行に収める |
| `highlight` | 薄い黄色にする（答えの側だけ） |
| `plain` | 白い内側の枠を消す（中が大きな数字や表のとき） |
| `center` | 中身を中央に寄せる |

図を入れるとき：`<img src="./img/x.svg" alt="図の説明" style="height:240px" />`。高さを決めないと、カードの高さが図に引っ張られる。

## Compare

二つを比べる。左のカード → 矢印 → 右のカード。

```md
<Compare left="これまで" left-caption="…" right="これから" right-caption="…" label="置き換える" height="400px">
<template #left>

<img src="./img/before.svg" alt="…" style="height:260px" />

</template>
<template #right>

<img src="./img/after.svg" alt="…" style="height:260px" />

</template>
</Compare>
```

- `highlight`：黄色にする側。`right`（既定）・`left`・`none`
- `height`：カードの高さ。見出しと要点の帯があるなら 400px くらいまで

## Row と FlowArrow

カードを横に並べる。カードは同じ幅・同じ高さになる。

```md
<Row height="300px">
  <Card title="A" caption="…">…</Card>
  <FlowArrow />
  <Card title="B" caption="…">…</Card>
  <FlowArrow label="まとめる" />
  <Card title="C" caption="…" highlight>…</Card>
</Row>
```

- 矢印なしで並べてもよい（「防ぐ／防がない」のような並列）
- `FlowArrow` の `dir`：`right`（既定）・`left`・`down`。縦に積むときは `down`
- 名前を `Arrow` にしない（Slidev に同じ名前の部品がある）

## BigNumber

```md
<BigNumber value="30" unit="秒" label="何を数えたか・どこの数字か" />
```

`Card plain center` の中に入れると、見出しと出典の説明が付けられる。

## CSS のクラス

| クラス | 使う所 |
|---|---|
| `section-tag` | 見出しの上の章タグ |
| `takeaway` / `takeaway purple` | 下の要点の帯（1 枚に 1 つ）／限界・注意 |
| `source` | 出典の行（要点の帯の下） |
| `caption` | 図の下の説明・出典 |
| `note-line` | 見出しや表のすぐ下の補足 1 行（用語の説明など） |
| `lead` | 少し大きな本文（引用の訳など） |
| `summary` | まとめのスライドの結論 1 行 |
| `agenda`（`ol`） | 目次。`li` に `<b>章</b><span>一言</span>`、今の章は `class="now"` |
| `figure` / `figure short` / `figure tall` | 図（高さ 400／300／460px） |
| `filename` | コードの上のファイル名 |
| `muted` / `small` / `center-text` | 灰色の文字／小さめ／中央寄せ |
| `table.compact` / `tr.hl` | 細かい表／黄色で強調する行 |
| 表紙：`eyebrow` `subtitle` `author` `meta` | `layout: cover` の中 |
| 章の扉：`no` | `layout: section` の中 |

UnoCSS も使える（`grid grid-cols-2 gap-6` など）。ただし色はテーマの色（紺・青・黄色・紫）に合わせ、オレンジ系の色のクラスを使わない。

## Slidev の書き方（よく使うもの）

- スライドごとの設定：区切りの直後に `---` で挟む

  ```md
  ---
  layout: section
  ---
  ```

- 段階表示：`v-click`（要素に付ける）、`<v-clicks>`（中の箇条書きを 1 つずつ）
- コードの行の強調：```` ```ts {2,3} ````、クリックで変える ```` ```ts {all|2|3-4} ````
- 発表者メモ：スライドの最後の `<!-- … -->`
- 使えるレイアウト：`cover`・`default`・`section`・`center`・`two-cols`・`image-right`・`iframe-right` など（Slidev 本体のもの。色と文字はこのテーマが当てる）

# 部品と見た目の決まり

部品の実物は `theme/components/`、見た目は `theme/styles/index.css`。見本は `template/slides.md`。

## 見た目の決まり

- **図が主役**。カードの中は図（SVG・写真）か、短い文。文字だけのスライドを続けない。
- **カード**：枠なし・塗りなし。上に太字・中央の見出し（紺）。区切りは余白で。答えの側だけ薄い黄色の地。
- **答えの側だけ黄色**：対比で、言いたい側（新しい方・正しい方・この発表の提案）のカードだけ `highlight`（薄い黄色 #fffbea）。黄色を 2 枚以上にしない。
- **矢印は灰色**：カードの間に `FlowArrow`。言葉を添えるなら `label`（「置き換える」など 6 字くらいまで）。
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
| `caption` | 下の説明。ふだんは付けない（付けるなら本文と同じ色の 1 行） |
| `highlight` | 薄い黄色にする（答えの側だけ） |
| `plain` | 中身の余白を詰める（中が大きな数字や表のとき） |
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

## 文字だけの 1 枚（layout: ippon）

画面の真ん中に、大きな一言だけを置く。見出し・要点・ページ番号は出ない。

```md
---
layout: ippon
size: xl          # l（大・既定）・xl（特大）
tone: navy        # light（白地に紺・既定）・navy（紺地に白）
# sub: 2 行目（ふだんは書かない。書くと本文の 6〜7 割の大きさ・同じ色で出る）
---

盗む物が、**二つ**になる
```

- `**…**` は差し色（白地では青、紺地では薄い黄色）で、一段太く・少し大きくなる。強調は 1 か所だけ。本題の語に付ける
- 下に小さな灰色の注釈は付けない（前の `caption:` は `sub:` と同じ大きな 2 行目として出る）
- 一言の長さ：大で 13 字、特大で 9 字くらいまで。折れたら短くする
- 置く所：章の切り替わり、問いのスライドと答えのスライドの間。4〜5 枚まで


最後に「。」は付けない（中央からずれて見える）。「パスワードは、**漏れる**」のように終える。

## 組み上がる図（動き）

v-click で出る要素は、下から 14px ふわっと浮き上がる（0.35 秒）。スライドの切り替えは fade。動きを減らす設定（prefers-reduced-motion）のときは、動かさずに出す。

| 書き方 | 動き |
|---|---|
| `<Card v-click="2">` / `<p v-click class="takeaway">` | 下から浮き上がる |
| `<FlowArrow v-click="1" />` | 矢印が左から伸び、矢じりが出る |
| `<path class="draw" pathLength="1" v-click="3" d="…" />` | 線が 1 本描かれる |
| `<g v-click="3"><path class="draw" pathLength="1" …/><text>…</text></g>` | 線が描かれ、文字が一緒に出る |
| `<Card v-click="1" class="dim">` | 出た後、次の段階に進むと薄くなる |

組み上げの順番の例（対比）：左のカード（最初から）→ `FlowArrow v-click="1"` → 右の黄色のカード `v-click="2"` → 右の図の中の線 `v-click="3"`・`"4"`… → 要点の帯 `v-click` で最後。

```md
<Row height="400px">
  <Card title="これまで" caption="…">…</Card>
  <FlowArrow v-click="1" />
  <Card v-click="2" highlight title="これから" caption="…">
    <svg viewBox="0 0 440 250" style="height:260px; display:block; margin:0 auto">
      <rect … />                                   <!-- 最初からある物 -->
      <g v-click="3">
        <path class="draw" pathLength="1" d="M222 76 L322 112" fill="none" stroke="#1f5f9e" stroke-width="2.5" />
        <text x="276" y="82" style="font-size:15px">入れる</text>
      </g>
    </svg>
  </Card>
</Row>
```

- 図はインライン SVG で書く（`<img>` の SVG の中は動かせない）。文字の大きさは `style="font-size:…px"`
- 矢じりは `marker-end` ではなく、同じ path の中に `M … L …` で描く（描かれる途中で矢じりだけ先に出ないように）
- 1 枚に 3〜7 段まで。最後の段階で図が完成するようにする
- 確かめるときは `npm run check -- … --steps <番号>` で段階ごとに撮る

## アイコン（Icon・IconCard）

```md
<Icon name="lock" />                               Material Symbols（同梱。色は文字の色）
<Icon name="lock" size="48px" color="var(--hiro-blue)" />
<Icon name="logo:rust" size="40px" />              技術のロゴ（同梱。ロゴの色のまま）
<carbon-information />  <ph-key />                 Slidev が持っているアイコン集（carbon・ph）
<IconCard icon="key" title="知っている物" caption="パスワード" />
```

- 同梱の Material Symbols（`theme/icons/material/`）：key, password, smartphone, lock, lock_open, verified_user, shield, person, group, dns, calculate, schedule, timer, fingerprint, phishing, warning, check_circle, cancel, cloud, database, code, terminal, mail, encrypted, sync, bolt, search, link, devices, login, block, visibility_off, help, lightbulb, settings, description, school, arrow_forward
- 同梱のロゴ（`theme/icons/logos/`）：rust, typescript, javascript, python, go, nodejs, react, vue, docker, github, ethereum, solidity, webassembly, cloudflare, postgresql（Lean はない。頭文字の丸で出る）
- carbon の名前は <https://icones.js.org/collection/carbon>、ph は <https://icones.js.org/collection/ph> で探す
- 意味のあるアイコンには `label`（読み上げ用）を付ける。名前の文字が横にあるなら要らない

## 技術スタックの図（StackLayers）

「何で作ったか」は、言語を並べるのではなく、層（画面・サーバー・認証・データ・基盤など）に分けて見せる。上が利用者に近い層。`at` を付けると、下の層から 1 層ずつ積み上がる。`accent` の層だけ薄い黄色になる（いちばん言いたい層）。

```html
<StackLayers :at="1" accent="認証" :layers="[
  { name: '画面', note: 'ブラウザで 6 桁を打つ', items: ['react', 'typescript'] },
  { name: 'サーバー', items: ['nodejs'] },
  { name: '認証', note: 'HMAC と時刻', items: [{ name: 'totp', label: 'TOTP' }] },
  { name: 'データ', items: ['postgresql'] },
  { name: '基盤', items: ['docker', 'cloudflare'] },
]" />
```

ロゴがない名前は頭文字の丸で出る。層は 3〜6 個。

## ロゴのチップ（TechStack）

```md
<TechStack :items="['python', 'typescript', 'go', 'rust']" :at="1" size="l" />
<TechStack title="動かす所" :items="['docker', { name: 'lean', label: 'Lean 4' }]" />
```

- `at`：その番号のクリックから 1 つずつ出す。省くと最初から全部
- `Card` の中に入れると、見出しと説明が付けられる（見本の 12 枚目）

## 手順を 1 段ずつ（StepFlow）

```md
<StepFlow :at="1" :steps="[
  { icon: 'password', title: 'パスワード', caption: '知っている物', note: 'パスワードを打つ' },
  { icon: 'smartphone', title: '6 桁', caption: '持っている物', note: '端末の 6 桁を打つ' },
  { icon: 'lock_open', title: '入れる', note: '二つとも合えば入れる' },
]" />
```

- 今の段は見出しが大きく太くなる、先の段は薄い、前の段はふつう。上に「①…」と今の段の `note` が出る。今の段へ向かう矢印の上を点が流れる
- クリックで進む（`段の数 − 1` 回）。`autoplay="3500"` で自動で回る（発表中だけ）
- PDF と check では最後の段で止まる

## 流れる線・動く点・数え上がる数字

```md
<path class="flow-line" d="M0 0 H200" stroke="#1f5f9e" />          破線が流れ続ける
<circle class="hiro-dot" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" path="M300 336 H648" /></circle>
<BigNumber value="1,000,000" unit="通り" label="…" count />         0 から数え上がる
<ol class="agenda focus"> … <li class="now"> …                       今の章だけ濃い目次
```

## CSS のクラス

| クラス | 使う所 |
|---|---|
| `takeaway` / `takeaway purple` | 下の要点（塗り・枠なしの太字 1 文、1 枚に 1 つ）／限界・注意（`<strong>` が紫） |
| `source` | 出典の行（要点の帯の下） |
| `caption` | 図の下の説明・出典 |
| `note-line` | 見出しや表のすぐ下の補足 1 行（用語の説明など） |
| `lead` | 少し大きな本文（引用の訳など） |
| `summary` | まとめのスライドの結論 1 行 |
| `agenda`（`ol`） | 目次。`li` に `<b>章</b><span>一言</span>`、今の章は `class="now"` |
| `figure` / `figure short` / `figure tall` | 図（高さ 400／300／460px） |
| `filename` | コードの上のファイル名 |
| `dim` | v-click と一緒に。次の段階で薄くなる |
| `draw`（SVG の path） | `pathLength="1"` と一緒に。v-click で線が描かれる |
| `muted` / `small` / `center-text` | 灰色の文字／小さめ／中央寄せ |
| `table.compact` / `tr.hl` | 細かい表／黄色で強調する行 |
| 表紙：`eyebrow` `subtitle` `author` `meta` | `layout: cover` の中 |
| 章の扉：frontmatter の `no` | `layout: section`（章番号は 2 桁で出る） |

UnoCSS も使える（`grid grid-cols-2 gap-6` など）。ただし色はテーマの色（紺・灰色。差し色の青は 1 枚に 1 か所、黄色・紫は役割どおり）に合わせ、オレンジ系の色のクラスを使わない。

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
- 使えるレイアウト：このテーマの `cover`・`cover-image`・`section`・`ippon`、Slidev 本体の `default`・`center`・`two-cols`・`image-right`・`iframe-right` など（Slidev 本体のもの。色と文字はこのテーマが当てる）

## 表紙と章の扉（色の面）

```md
---
layout: cover
transition: view-transition   # 次のスライドへ変形でつなぐときだけ
---

::panel::

<Morph id="lock"><Icon name="lock" :size="260" /></Morph>

::default::

<p class="eyebrow">会の名前</p>

# 題名

<p class="subtitle">副題</p>
<p class="author"><strong>名前</strong></p>
<p class="meta">日付・会場</p>
```

- `cover`：左 6 割（`--hiro-split`）が紺の面。`::panel::` は任意（アイコン・ロゴ）。題名は右の 4 割に入るので、1 行 8 字くらいで `<br>` を入れる
- `cover-image`：`::image::` に `<img src="./img/…" alt="">`。左 6 割に敷き詰める。写真の出どころとライセンスは `img/README.md` に書く。画像がなければ紺の面
- `section`：frontmatter に `no: 3`。本文の `# 章名` と一言が白地の帯に出る
- 表紙・扉ではページ番号と進み具合のバーを出さない

## 変形（Morph）

PowerPoint の「変形」と同じ。前後のスライドに同じ `id` の要素があると、位置・大きさを変えながら滑らかにつながる。

```md
---
transition: view-transition    # ← 前のスライドに書く（戻るときは、次のスライドの設定が使われる）
---
<Morph id="card-a"><IconCard icon="key" title="知っている物" /></Morph>

---
<Morph id="card-a" class="hiro-morph-chip"><Icon name="key" :size="44" /><span>知っている物</span></Morph>
```

- 1 枚の中で同じ `id` は 1 つだけ。文中に置くときは `as="span"`
- Morph の付いていない所は、ふつうに fade で入れ替わる
- 中身（色・文字）は前後で違ってよい。形と位置が補間され、中身は重ねて入れ替わる
- view-transition に対応しないブラウザでは fade になる。動きを減らす設定（prefers-reduced-motion）では動かない
- `npm run check` と PDF は変形を止めて撮る。動きは `npm run dev` で、前後のスライドを行き来して確かめる
- 見本：`template/slides.md` の表紙 → 目次（鍵）、「「要素」には、どんな種類があるのか？」の表の一列目 → 次の 1 枚のカード

## フォント

headmatter の `font:` で選ぶ。

| 値 | フォント | 備考 |
|---|---|---|
| `mplus2`（既定） | M PLUS 2（Google Fonts、SIL OFL 1.1） | 字幅が広い。はみ出しに注意 |
| `noto` | Noto Sans JP（Google Fonts、SIL OFL 1.1） | 前の既定 |
| `meiryo` | メイリオ | Windows にしかない。ほかでは Hiragino Sans などに落ちる。ファイルは同梱しない |

落ちる順：選んだもの → メイリオ → Hiragino Sans → sans-serif。コードは JetBrains Mono のまま。

## 画像だけの 1 枚（ippon-image）

```md
---
layout: ippon-image
image: ./img/two-factor.svg   # 発表フォルダの img/ の画像（http の URL も可）
fit: contain                  # contain：中央に大きく（既定）。cover：画面いっぱい（端は切れる、注釈は下の白い帯）
caption: 図：…（自作の図）     # 出どころを 1 行。論文の図なら「図：<著者>（<年>）<論文名>, Fig. N より」
---
```

- 本文は書かなくてよい（書けば注釈の上に小さく出る）。見出し・要点の帯・ページ番号は出さない
- `image:` の `./img/…` は、レイアウトが img/ の中から探してビルド後の URL に直す。img/ にない名前は、そのまま URL として使う
- 見本：`template/slides.md` の 6 枚目

## 中身を大きく（hiro-large）

見出しの下の中身が少なく、余白が大きいときに、包む要素に `class="hiro-large"` を付ける。縦の流れ（文字 36px・アイコン 60px）、StepFlow（アイコン 88px・段の名前 27px）、カード（見出し 27px・本文 28px）、引用（32px）が一段大きくなる。上下の中央に寄せるなら `hiro-middle` も一緒に。それでも薄いなら、問いを ippon に分ける。

## 横に並べる代わりの形

| 形 | 書き方 | 使う所 |
|---|---|---|
| 縦の流れ | `<ol class="hiro-vflow">` に `<li><Icon name="…" :size="44" /><div><b>段</b><span>補足</span></div></li>`。主役の段は `li class="is-key"`。`v-click`・`dim` も付く | 順番のある 3〜5 段 |
| 大きな 1 つ＋小さな補足 | `<div class="hiro-lead-pair">` に `<BigNumber …/>` と `<p class="hiro-aside"><b>見出し</b>補足</p>` | 主役の数字が 1 つ、脇に 1 つ |
| 上下の中央に寄せる | 中身に `class="hiro-middle"` | 要点を次の 1 枚に分けたあと |

## カードの見た目（2 種類）

| 書き方 | 見た目 | 使う所 |
|---|---|---|
| `<Card>`（既定） | 枠なし・塗りなし。見出し・中身・説明を余白で区切る。`highlight` なら薄い黄色の地だけ（枠なし） | まとまりを 1 つ示す |
| `<Card compare>`・`<Compare>` | 枠なし。左右を広めの余白で分け、答えの側だけ薄い黄色の地 | 二つを比べる対比だけ |

StackLayers の層は余白で区切る（主役の層だけ薄い黄色）。StepFlow の段は枠なしで、今の段は見出しが大きく太くなる。

## BigNumber を使う基準

数字そのものが、そのスライドの主語（言いたいことの中心）のときだけ大きく出す。見本の「30 秒」は「6 桁は 30 秒で変わる」の主語なので大きい。数字が主役でないのに飾りで大きくする、意味の薄い数字を並べる、は避ける。主役の数字の脇に補足の数字を置くなら、小さく（`hiro-lead-pair`）。

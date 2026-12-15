# 同梱したアイコンの出どころとライセンス

ネットにつながらなくても、`npm install` の前でも出るように、使いそうな分だけを SVG で置いている。
`<Icon name="…" />` で使う（`theme/components/Icon.vue`）。

## material/（Material Symbols, Outlined, 24px）

- 出どころ：Google, Material Design Icons — <https://github.com/google/material-design-icons>（`symbols/web/<名前>/materialsymbolsoutlined/<名前>_24px.svg`）
- ライセンス：Apache License 2.0 — <https://github.com/google/material-design-icons/blob/master/LICENSE>
- 変更：`width`・`height` を消し、`fill="currentColor"` を足した（文字の色で塗るため）。形は変えていない
- 名前は元のまま（例：`lock_open`、`check_circle`）。一覧は <https://fonts.google.com/icons>

## logos/（技術のロゴ）

- 出どころ：gilbarbara/logos — <https://github.com/gilbarbara/logos>（`logos/<名前>.svg`）
- ライセンス：CC0 1.0 Universal — <https://github.com/gilbarbara/logos/blob/main/LICENSE.txt>
- 変更：ファイル名を短くした（`typescript-icon.svg` → `typescript.svg`、`nodejs-icon` → `nodejs`、`docker-icon` → `docker`、`github-icon` → `github`、`cloudflare-icon` → `cloudflare`）。中身は変えていない
- ロゴはそれぞれの持ち主の商標。色や形を変えない。似せたロゴを自分で描かない
- Lean のロゴは、どちらのアイコン集にもなかったので入れていない。`<TechStack>` では頭文字の丸で出る

## 足すとき

1. 元のアイコン集から SVG を取る（ライセンスが Apache-2.0・CC0・MIT など、再配布できるものだけ）
2. 取ったファイルは作業用のフォルダに置き、中に `<script>`・外へのリンク・`onload` などがないことを見てから、ここに写す
3. この表に、出どころ・ライセンス・変えた所を書く

`npm install` したあとなら、Slidev のアイコンの書き方（`<carbon-xxx />`、`<ph-xxx />`、`<material-symbols-lock />`、`<logos-rust />`）も使える。carbon と ph は Slidev が最初から持っている。material-symbols と logos は package.json の devDependencies に入れてある（CI では入る）。

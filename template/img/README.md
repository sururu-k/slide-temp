# img/

スライドと記事の画像。`slides.md` からは `./img/<名前>` の相対パスで参照する（Slidev がビルドのときに取り込む）。

- 借りた図は、キャプション（`caption`）か出典（`source`）に出どころを書く
- 外部の URL を直接書かない（落ちる・PDF に出ない）。手元に置く
- SVG で描ける図は SVG にする（拡大しても崩れない）
- 1 枚 1MB を超える写真は縮めてから置く
- `figures.json`：論文から取った図の出どころ（`scripts/paper-figure.py` が書く。`.claude/skills/paper-figure` を見る）
- `cover-pattern.svg`：表紙（`layout: cover-image`）の見本の背景。このリポジトリで作った図（MIT）。写真に差し替えるときは、出どころとライセンスをここに書く

---
name: paper-figure
description: スライド・記事に、論文や規格の図を使いたいときに使う。「論文の図を入れて」「元の図を引いて」「この主張の図が欲しい」と言われたとき、または図を描く前に元の論文にちょうどよい図があるときに使う。図は生成しない。元の論文（arXiv なら e-print のソース）から図をそのまま取り出し、ライセンスを確かめ、img/figures.json に出どころを記録し、決まった形のキャプションを付ける。
---

# paper-figure

図を「作る」のではなく、元の論文の図を「正しく引く」ための手順。道具は `scripts/paper-figure.py`。

## 手順

1. **原典を決める。** その図が支える主張は、だれのどの論文・規格に書いてあるか。講義資料・まとめ記事・スライドから孫引きしない。元の論文を開いて、図番号と本文の主張を確かめる。
2. **図を取る。** arXiv の論文なら、まず図の一覧を見る：
   ```bash
   python3 -I scripts/paper-figure.py <arXiv ID> --list
   ```
   - ソース（`https://arxiv.org/e-print/<ID>`）の中の図のファイル（png・jpg・pdf）を優先する。一番きれいで、論文と同じ物。
   - ソースに画像がない（TikZ で描いた図など）、または eps だけなら、PDF のページから範囲を切り出す（`--page`・`--clip`）。
   - pdf の図・ページの切り出しには PyMuPDF が要る。`import pymupdf` できる Python で動かす（新しくは入れない）。
3. **ライセンスを確かめる。** スクリプトが arXiv の論文ページのライセンス表示を読んで出す。
   - CC BY・CC BY-SA・CC0：再配布してよい。出典とライセンスを書く（BY-SA は、改変したら同じライセンスで出す）。
   - それ以外（arXiv の既定の non-exclusive license、CC BY-NC など）：**引用**としてだけ使う。出典を明記し、主張に要る図だけ、改変せずに使う。スクリプトは `--quote` を付けないと保存しない。
   - arXiv 以外（学会の PDF・規格・Web の図）は手で同じ確認をし、`figures.json` に手で書く。
4. **置いて記録する。**
   ```bash
   python3 -I scripts/paper-figure.py <ID> --fig N --deck slides/<名前>
   ```
   `slides/<名前>/img/` に保存し、`img/figures.json` に 論文名・著者・年・URL・図番号・ライセンス・使い方（再配布 / 引用）・取り方・取得日・キャプションを追記する。ダウンロードは一時フォルダ（`--work` で変えられる）に置き、リポジトリには入れない。
5. **目で見て、図番号を確かめる。** `--list` の番号は「ソースの figure 環境の順」。付録の図・サブ図・`\setcounter` で PDF の番号とずれることがある。PDF のキャプションと見比べ、ずれていたら `figures.json` の `figure` を直す。
6. **スライドに置く。** 下の形で書き、`references.md` にも同じ論文を足す。

```md
<div class="figure short">
  <img src="./img/arxiv-XXXX.XXXXX-fig2.png" alt="図が何を示しているかを 1 文で" />
</div>
<p class="caption">図：<著者>（<年>）"<論文名>", Fig. N より（arXiv:<ID>, <ライセンス>）</p>
<p class="takeaway">この図から言えること 1 つ</p>
<p class="source">数字を本文から取ったなら、その場所。改変したなら、何をしたか。</p>
```

- キャプションは「図：<著者>（<年>）<論文名>, Fig. N より」。著者が 2 人以上なら「<筆頭著者> et al.」。スクリプトが例を出す。
- 図の中の英語はそのまま。訳や補足はスライドの文（カード・要点）に書く。
- 図に描いてないことを、図の主張にしない。本文の数字を使うなら、`source` に場所を書く。

## 見本

`template/slides.md` の「SMS で届く 6 桁は、だれが見ているのか？」。Moreno et al.（2023）の Fig. 2（CC BY 4.0）を、ソースの pdf から png にして使っている。記録は `template/img/figures.json`。

## 詳しく

- `references/citing.md`：キャプション・出典の書き方、図の大きさ、そのまま使うか描き直すか（参考にした Slidev のスライドの図の引き方も含む）
- `references/licenses.md`：ライセンスごとの使い方と、`figures.json` の項目

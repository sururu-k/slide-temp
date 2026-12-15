# ライセンスと記録

## arXiv のライセンス

論文ページ（`https://arxiv.org/abs/<ID>`）の右側に出ている。`paper-figure.py` はそこを読む。

| 表示 | 使い方 |
|---|---|
| CC BY 4.0 | 再配布してよい。著者・題・ライセンス・URL を書く。改変したら、そう書く |
| CC BY-SA 4.0 | 同じ。改変した図は CC BY-SA で出す |
| CC0 | 自由に使える。出典は書く（このリポジトリの決まり） |
| CC BY-NC・BY-NC-SA・BY-NC-ND | 公開リポジトリに入れる再配布は避け、引用として扱う |
| arXiv.org perpetual, non-exclusive license | 再配布の許可はない。引用としてだけ使う |

**引用として使うときの条件**（著作権法 32 条の考え方）：

- 自分の説明が主で、図は従。図がないと主張が伝わらないときだけ使う
- 出典（著者・題・年・図番号・URL）を明記する
- 必要な図 1 つだけ。切り取ったり色を変えたりしない
- `figures.json` の `use` を `引用` にする

迷ったら、図を使わずに本文の主張と数字を自分の図で描き、`source` に元の論文を書く。

## img/figures.json の項目

`paper-figure.py` が書く。手で足すときも同じ形にする。

```json
{
  "file": "arxiv-2306.14497-fig2.png",
  "arxiv": "2306.14497",
  "title": "論文名",
  "authors": ["著者 1", "著者 2"],
  "year": "2023",
  "url": "https://arxiv.org/abs/2306.14497",
  "figure": "Fig. 2",
  "license": "CC BY 4.0",
  "license_url": "http://creativecommons.org/licenses/by/4.0/",
  "use": "再配布",
  "how": "ソースの figures/messages-volume.pdf",
  "retrieved": "2026-12-15",
  "caption": "図：… より（arXiv:…, CC BY 4.0）"
}
```

arXiv 以外の図は `arxiv` の代わりに `doi` か `url` だけを書き、`how` に「PDF の 3 ページから切り出し」などと書く。

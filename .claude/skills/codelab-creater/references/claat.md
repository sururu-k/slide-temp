# claat の書き方

## 頭の情報（ファイルの先頭。空行なしで並べる）

```
summary: 1 文の概要
id: url-に使う-名前（英小文字とハイフン）
categories: security
tags: beginner
status: Draft
authors: 村上 大岳
Feedback Link: https://github.com/sururu-k/slide-temp/issues
```

その後に空行を 1 つ置き、`# 題` を 1 つだけ書く。

## 段

- `## 段の名前` が 1 段（1 ページ）。段の名前に「Step 1:」のような番号を付けない（claat が番号を振る）
- 段の名前のすぐ下に `Duration: 0:05:00`（時:分:秒）
- 段の中の小見出しは `###`

```md
## セットアップ
Duration: 0:03:00

本文。
```

## 注意の枠

```md
<aside class="positive">
うまくいったときの確かめ方・こつ。
</aside>

<aside class="negative">
本番で使ってはいけないこと・よくある失敗。
</aside>
```

## コード

- コマンドは ```` ```console ````（`$` は付けない）
- コードは言語を書く（```` ```python ````、```` ```ts ````）
- 長いコードは、段ごとに「ここを足す」と分けて見せる。最後に全体を 1 回載せる

## 画像

- `codelab/img/` か、発表フォルダの `img/` に置き、相対パスで `![説明](../img/x.svg)`
- 画面の写真は、何を見るかを本文に書く

## 書き出し（任意）

claat（Go の道具）が入っていれば：

```sh
claat export codelab/claat.md   # <id>/index.html ができる
```

入っていなければ、Markdown のまま GitHub で読める。書き出した HTML を公開するかは、発表ごとに決める。

# slides/

発表フォルダの置き場。1 発表 = 1 フォルダ。

```sh
npm run new -- <フォルダ名> "発表の題"   # template/ を slides/<フォルダ名>/ に写す
npm run dev -- slides/<フォルダ名>/slides.md
```

フォルダ名は公開の URL（`https://<ユーザー>.github.io/<リポジトリ>/<フォルダ名>/`）になる。英小文字・数字・ハイフンだけにする。
push すると、ここにある全部の発表が GitHub Pages に出る。公開しない下書きは、ここに置かない。

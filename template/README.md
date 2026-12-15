# なぜ二段階認証は安全なのか

このフォルダが 1 つの発表。上の題は `npm run new` で発表の題に書き換わる。

| ファイル | 中身 | 状態 |
|---|---|---|
| `PRD.md` | 企画：だれに、何を、何分で、一言で言うと何か | 見本 |
| `draft.md` | 素材：メモ・会話・引用の出どころ | 見本 |
| `references.md` | 参考文献：元の論文・規格・記録 | 見本 |
| `slides.md` | スライドの原稿（Slidev） | 見本 |
| `article.md` | 同じ内容の記事版（読み物） | 見本 |
| `codelab/claat.md` | 手を動かす手順（任意） | 見本 |
| `sandbox/` | 動くデモ・検証のコード（任意） | 空 |
| `img/` | 画像。スライドと記事で共有する | 見本の図 3 枚 |

作る順番のおすすめ：`PRD.md` → `draft.md` と `references.md` → `slides.md` → `article.md` → （要れば）`codelab/claat.md`。

```sh
npm run dev -- slides/<このフォルダ>/slides.md        # 手元で見る（http://localhost:3030）
npx slidev build slides/<このフォルダ>/slides.md --out dist/<このフォルダ>
npm run check -- dist/<このフォルダ> --md slides/<このフォルダ>/slides.md --out shots/<このフォルダ>
```

公開してよい物だけを置く。了承のない個人名・メールアドレス・非公開の資料の中身は書かない。

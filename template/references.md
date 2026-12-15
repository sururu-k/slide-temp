# 参考文献：なぜ二段階認証は安全なのか

> 見本。元の論文・規格・記録を書く。講義資料やまとめ記事ではなく、元をたどる。
> スライドの `source` と、記事の出典は、ここと合わせる。

## 規格

1. D. M'Raihi, M. Bellare, F. Hoornaert, D. Naccache, O. Ranen, "HOTP: An HMAC-Based One-Time Password Algorithm", RFC 4226, 2005. <https://www.rfc-editor.org/rfc/rfc4226>
   - 使った所：6 桁以上という決まり、動的切り詰め（dynamic truncation）の手順
2. D. M'Raihi, S. Machani, M. Pei, J. Rydell, "TOTP: Time-Based One-Time Password Algorithm", RFC 6238, 2011. <https://www.rfc-editor.org/rfc/rfc6238>
   - 使った所：Abstract の引用、時間の刻み 30 秒

## ガイドライン

3. NIST, "Digital Identity Guidelines: Authentication and Lifecycle Management", SP 800-63B. <https://pages.nist.gov/800-63-4/sp800-63b.html>
   - 使った所：要素の三つの種類、OTP の扱い（なりすましのサイトへの強さ）
   - 版によって書き方が変わる。引くときは、読んだ版と日付を書く

## 書き方

- 著者・題・出した所（会議・規格の番号）・年・URL
- 「使った所」に、スライドのどこで使ったかを一行で書く
- 読んでいないものは載せない

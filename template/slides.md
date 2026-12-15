---
# ここから下の 1 枚目の頭（headmatter）が、発表全体の設定。
# theme は相対パス。template/ では ../theme、slides/<名前>/ では ../../theme（scripts/new.cjs が直す）
theme: ../theme
title: なぜ二段階認証は安全なのか
info: |
  slide-temp の見本の発表（架空）。全部の部品が 1 枚ずつ入っている。
  ここから写して直す。
author: 村上 大岳
htmlAttrs:
  lang: ja
layout: cover
---

<p class="eyebrow">見本の発表 ・ 勉強会</p>

# なぜ二段階認証は<br>安全なのか

<p class="subtitle">盗まれる物を二つに増やす、という考え方</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">2026 年 ○月 ○日 ・ 会の名前</p>

<!--
これは slide-temp の見本です。中身は架空の勉強会の発表です。
今日は、二段階認証がなぜ安全なのか、そして何は防げないのかを話します。
-->

---

<p class="section-tag">目次</p>

## 今日の話

<ol class="agenda">
  <li><b>パスワードの弱さ</b><span>一つ漏れれば、それで入られる</span></li>
  <li><b>二つ目の要素</b><span>知っている物と、持っている物</span></li>
  <li><b>6 桁の数字の仕組み</b><span>時刻と秘密から、毎回ちがう数を作る</span></li>
  <li><b>防げないこと</b><span>偽のサイトでの中継</span></li>
  <li><b>まとめ</b><span>何が言えて、何がまだ言えないか</span></li>
</ol>

<!--
目次です。五つの章で話します。
章の名前は、この後のスライドの左上にある章タグと同じにしてあります。
-->

---

<p class="section-tag">パスワードの弱さ</p>

## パスワードだけでは、なぜ足りないのか？

<Row height="300px">
  <Card title="使い回す" caption="同じパスワードを、あちこちで使う" center>
    <div class="big">1 つ</div>
  </Card>
  <FlowArrow />
  <Card title="どこか一か所で漏れる" caption="こちらの落ち度とは限らない" center>
    <div class="big">漏洩</div>
  </Card>
  <FlowArrow />
  <Card title="ほかでも入られる" caption="漏れた組を、別のサービスで試される" center>
    <div class="big">全部</div>
  </Card>
</Row>

<p class="takeaway">パスワードは「知っていること」一つだけ。それが漏れたら、本人と区別がつかない。</p>
<p class="source">見本の図。流れの説明は一般的な話で、特定の事件の数字ではない。</p>

<!--
まず、パスワードだけの何が弱いのかです。
同じパスワードを使い回していると、どこか一か所で漏れたとき、ほかのサービスでも入られます。
サービス側から見ると、正しいパスワードを打った人は、本人と区別がつきません。
-->

---

<p class="section-tag">二つ目の要素</p>

## 二つ目の要素で、何が変わるのか？

<Compare left="パスワードだけ" left-caption="知っていることが一つ漏れれば、入られる" right="パスワード ＋ 手元の端末" right-caption="盗む物が、離れた場所に二つになる" height="400px">
<template #left>

<img src="./img/password-only.svg" alt="本人も、パスワードを盗んだ人も、同じパスワードでサービスに入れる図" style="height:260px" />

</template>
<template #right>

<img src="./img/two-factor.svg" alt="本人はパスワードと端末で入れる。盗んだ人はパスワードだけで、端末がないので入れない図" style="height:260px" />

</template>
</Compare>

<p class="takeaway">盗む側は、遠くのパスワードと、手元の端末の両方を手に入れなければならない。</p>

<!--
二つ目の要素を足すと、何が変わるかです。
左はパスワードだけ。盗んだ人も同じように入れます。
右は、パスワードに加えて、本人の手元にある端末が要ります。盗む側は、ネットの向こうで漏れたパスワードと、本人のポケットの中の端末を、両方そろえなければなりません。
答えの側、右のカードだけを薄い黄色にしています。
-->

---

<p class="section-tag">二つ目の要素</p>

## 「要素」には、どんな種類があるのか？

| 種類 | 例 | 弱いところ |
|---|---|---|
| 知っている物 | パスワード、暗証番号 | 漏れる・推測される・使い回される |
| 持っている物 | スマートフォンのアプリ、セキュリティキー | なくす・壊れる |
| 本人の体 | 指紋、顔 | 変えられない。ふつうは端末の鍵を開けるのに使う |

<p class="note-line">二段階認証＝この中の<strong>ちがう種類</strong>を二つ組み合わせること。パスワードを二つ聞いても二段階にはならない。</p>

<p class="takeaway">大事なのは「二回聞く」ことではなく、「種類のちがう物を二つ」求めること。</p>
<p class="source">要素の分け方：NIST SP 800-63B "Digital Identity Guidelines: Authentication and Lifecycle Management"。</p>

<!--
要素には三つの種類があります。知っている物、持っている物、本人の体です。
二段階認証は、この中の種類のちがう物を二つ組み合わせることです。パスワードを二回聞いても、種類は一つなので二段階にはなりません。
-->

---

<p class="section-tag">6 桁の数字の仕組み</p>

## 6 桁の数字は、どこから来るのか？

<div class="figure">
  <img src="./img/totp-flow.svg" style="height:350px" alt="端末とサービスが、同じ秘密と同じ時刻から、HMAC で同じ 6 桁の数を別々に計算し、打ち込んだ数を比べる図" />
</div>
<p class="caption">図：TOTP（時刻から作る使い捨てのパスワード）の流れ。見本のために描いた図。仕組みは RFC 6238 による</p>

<p class="takeaway">端末とサービスが、同じ秘密と同じ時刻から、同じ数を別々に計算している。</p>

<!--
認証アプリに出る 6 桁の数字は、どこから来るのでしょうか。
登録のとき、端末とサービスは一つの秘密を共有します。その後は、今の時刻を 30 秒ごとに区切った番号と、その秘密を混ぜて、6 桁の数を作ります。
サービスも同じ計算をして、打ち込まれた数と比べます。秘密そのものは、ログインのたびには送りません。
-->

---

<p class="section-tag">6 桁の数字の仕組み</p>

## 計算は、コードにすると 9 行

<p class="filename">totp.py</p>

```python {all|4-5|6-9}
import hmac, hashlib, struct, time

def totp(secret: bytes, step: int = 30, digits: int = 6) -> str:
    counter = int(time.time()) // step          # 30 秒ごとに 1 増える番号
    msg = struct.pack(">Q", counter)            # 8 バイトの数にする
    mac = hmac.new(secret, msg, hashlib.sha1).digest()
    offset = mac[-1] & 0x0F                     # 最後の 1 バイトで取り出す位置を決める
    code = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFFFFFF
    return str(code % 10 ** digits).zfill(digits)
```

<p class="takeaway">時刻を番号にして、秘密と混ぜ、6 桁に切り詰める。それだけ。</p>
<p class="source">RFC 4226（HOTP）・RFC 6238（TOTP）の手順を、説明のために短く書いたもの。本番では検証済みのライブラリを使う。</p>

<!--
同じ計算をコードにすると、これだけです。
クリックすると、まず時刻を番号にする所、次に秘密と混ぜて 6 桁に切り詰める所が光ります。
見せるための短いコードなので、本番では検証済みのライブラリを使ってください。
-->

---

<p class="section-tag">防げないこと</p>

## 6 桁の数字は、何を防ぎ、何を防がないか？

<Row height="360px">
  <Card title="防ぐ：漏れたパスワードの使い回し" caption="端末がなければ、6 桁が分からない" highlight>

  - 別のサービスで漏れたパスワードを試される
  - パスワードを推測される

  </Card>
  <Card v-click title="防がない：偽のサイトでの中継" caption="本人が偽のサイトに打った 6 桁を、その場で使われる">

  - 本物そっくりのログイン画面
  - 打った 6 桁を、裏で本物のサイトに渡す

  </Card>
</Row>

<p v-click class="takeaway purple">数字を打ち込む方式は、偽のサイトを見分けてくれない。そこはセキュリティキーなどの出番。</p>
<p class="source">NIST SP 800-63B は、使い捨てのパスワード（OTP）を、なりすましのサイトに強い方式としては扱っていない。</p>

<!--
では、6 桁の数字は何を防いで、何を防がないのか。
防ぐのは、よそで漏れたパスワードを試されることです。端末がなければ 6 桁が分からないからです。
クリックします。防がないのは、偽のサイトでの中継です。本人が偽の画面に 6 桁を打ち込めば、相手はそれをそのまま本物のサイトに渡せます。
もう一度クリックします。数字を打つ方式は、サイトが本物かどうかを見分けてくれません。そこはセキュリティキーのような方式の出番です。
-->

---

<p class="section-tag">6 桁の数字の仕組み</p>

## 規格は、なぜ時刻を使ったのか？

> A time-based variant of the OTP algorithm provides short-lived OTP values, which are desirable for enhanced security.

<p class="lead">時刻を使えば、OTP の値は短い時間しか使えない。安全のために、それが望ましい。</p>

<p class="takeaway">時刻を使う理由は「すぐに使えなくなる」こと。盗まれても、使える時間が短い。</p>
<p class="source">D. M'Raihi et al., "TOTP: Time-Based One-Time Password Algorithm", RFC 6238, 2011, Abstract。訳は発表者。</p>

<!--
規格そのものが、なぜ時刻を使ったのかを書いています。英語のまま引用して、下に訳を付けました。
時刻を使うと、数字は短い時間しか使えません。盗まれても、使える時間が短いということです。
-->

---

<p class="section-tag">6 桁の数字の仕組み</p>

## 数字で見ると

<Row height="330px">
  <Card title="コードが変わる間隔" caption="RFC 6238 が勧める時間の刻み" plain center>
    <BigNumber value="30" unit="秒" label="この間だけ、同じ 6 桁が使える" />
  </Card>
  <Card title="コードの桁数" caption="RFC 4226 は 6 桁以上を求める" plain center>
    <BigNumber value="6" unit="桁" label="当てずっぽうで当たるのは 100 万分の 1" />
  </Card>
</Row>

<p class="takeaway">短い時間と、当てにくい桁数。この二つで、数字そのものを当てるのは割に合わない。</p>
<p class="source">RFC 6238（時間の刻みの既定値 30 秒）・RFC 4226（6 桁以上）。試せる回数の上限はサービスごとに決めている。</p>

<!--
数字で見ると、こうなります。コードは 30 秒で変わり、桁数は 6 桁です。
当てずっぽうで当たるのは 100 万分の 1 です。そのうえ、ふつうのサービスは何回も間違えると止めます。
-->

---

<p class="section-tag">まとめ</p>

## 何が言えて、何がまだ言えないか

<p class="summary">二段階認証は、盗む物を「種類のちがう二つ」に増やすから強い。</p>

<Row height="280px">
  <Card title="言えたこと" highlight>

  - パスワードの漏れだけでは入られない
  - 6 桁は、端末とサービスが別々に計算する

  </Card>
  <Card title="まだ言えないこと">

  - 偽のサイトでの中継は防げない
  - 端末をなくしたときの戻し方（今日は扱わない）

  </Card>
</Row>

<p class="takeaway">まず、大事なアカウントから二段階認証をオンにする。</p>

<!--
まとめです。二段階認証は、盗む物を種類のちがう二つに増やすから強い、というのが今日の話でした。
一方で、偽のサイトでの中継は防げません。端末をなくしたときの戻し方も、今日は話していません。
まずは大事なアカウントから、二段階認証をオンにしてみてください。ありがとうございました。
-->

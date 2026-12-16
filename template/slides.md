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
# フォント：mplus2（M PLUS 2、既定）・noto（Noto Sans JP）・meiryo（メイリオ。Windows 以外では Hiragino などになる）
font: mplus2
layout: cover
# 次のスライドへ「変形」でつなぐ（同じ id の <Morph> が滑らかに動く）
transition: view-transition
---

::panel::

<Morph id="lock"><Icon name="lock" :size="260" /></Morph>

::default::

<p class="eyebrow">見本の発表 ・ 勉強会</p>

# なぜ二段階認証は<br>安全なのか

<p class="subtitle">盗まれる物を、二つに増やす</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">2026 年 ○月 ○日 ・ 会の名前</p>

<!--
これは slide-temp の見本です。中身は架空の勉強会の発表です。
今日は、二段階認証がなぜ安全なのか、そして何は防げないのかを話します。
-->

---

## <Morph id="lock" as="span"><Icon name="lock" :size="40" color="var(--hiro-blue)" /></Morph> 今日の話

<ol class="agenda">
  <li><b>パスワードの弱さ</b><span>一つ漏れれば、それで入られる</span></li>
  <li><b>二つ目の要素</b><span>知っている物と、持っている物</span></li>
  <li><b>6 桁の数字の仕組み</b><span>時刻と秘密から、毎回ちがう数を作る</span></li>
  <li><b>防げないこと</b><span>偽のサイトでの中継</span></li>
  <li><b>まとめ</b><span>何が言えて、何がまだ言えないか</span></li>
</ol>

<!--
目次です。五つの章で話します。
章の名前は、この後のスライドの見出しの流れと同じ順にしてあります。
-->

---
layout: ippon
caption: 漏れるのは、こちらの落ち度とは限らない
---

パスワードは、**漏れる**。

<!--
最初の章です。パスワードは漏れます。
自分が気をつけていても、サービスの側から漏れることがあります。
-->

---

## パスワードだけでは、なぜ足りないのか？

<Row height="300px">
  <IconCard v-click="1" class="dim" icon="password" title="使い回す" caption="同じパスワードを、あちこちで使う" />
  <FlowArrow v-click="2" />
  <IconCard v-click="2" class="dim" icon="warning" title="どこか一か所で漏れる" caption="こちらの落ち度とは限らない" />
  <FlowArrow v-click="3" />
  <IconCard v-click="3" icon="lock_open" title="ほかでも入られる" caption="漏れた組を、別のサービスで試される" highlight />
</Row>

<p class="takeaway">パスワードは「知っていること」一つだけ。それが漏れたら、本人と区別がつかない。</p>
<p class="source">見本の図。流れの説明は一般的な話で、特定の事件の数字ではない。</p>

<!--
まず、パスワードだけの何が弱いのかです。
クリックします。同じパスワードを、あちこちで使い回していると。
クリックします。どこか一か所で漏れたとき。
クリックします。ほかのサービスでも入られます。前の段階は薄くして、今の話の所だけを濃くしています。
サービス側から見ると、正しいパスワードを打った人は、本人と区別がつきません。
-->

---
layout: ippon
tone: navy
size: xl
---

盗む物を、**二つ**に。

<!--
では、どうするか。盗む物を二つにします。パスワードと、もう一つです。
-->

---

## 二つ目の要素で、何が変わるのか？

<Row height="400px">
  <Card title="パスワードだけ" caption="知っていることが一つ漏れれば、入られる">

<img src="./img/password-only.svg" alt="本人も、パスワードを盗んだ人も、同じパスワードでサービスに入れる図" style="height:260px" />

  </Card>
  <FlowArrow v-click="1" />
  <Card v-click="2" highlight title="パスワード ＋ 手元の端末" caption="盗む物が、離れた場所に二つになる">
    <svg viewBox="0 0 440 250" style="height:260px; display:block; margin:0 auto" font-family="Hiragino Sans, Noto Sans JP, sans-serif" role="img" aria-label="本人はパスワードと端末で入れる。盗んだ人はパスワードだけで、端末がないので入れない図">
      <g fill="none" stroke="#18334c" stroke-width="3">
        <circle cx="52" cy="58" r="18" /><path d="M22 118c0-22 13-34 30-34s30 12 30 34" />
        <circle cx="52" cy="168" r="18" stroke="#8a97a3" /><path d="M22 228c0-22 13-34 30-34s30 12 30 34" stroke="#8a97a3" />
        <rect x="330" y="70" width="84" height="120" rx="6" /><circle cx="398" cy="132" r="5" fill="#18334c" />
      </g>
      <g style="font-size:17px" fill="#263746" text-anchor="middle">
        <text x="52" y="142">本人</text><text x="52" y="248" fill="#5f6f7c">盗んだ人</text><text x="372" y="214">サービス</text>
      </g>
      <g style="font-size:16px" font-weight="700" fill="#18334c" text-anchor="middle">
        <rect x="104" y="42" width="112" height="30" rx="6" fill="#eef5fb" stroke="#a9c8e3" /><text x="160" y="63">パスワード</text>
        <rect x="104" y="80" width="112" height="30" rx="6" fill="#eef5fb" stroke="#a9c8e3" /><text x="160" y="101">手元の端末</text>
        <rect x="104" y="172" width="112" height="30" rx="6" fill="#eef5fb" stroke="#a9c8e3" /><text x="160" y="193">パスワード</text>
        <rect x="104" y="210" width="112" height="30" rx="6" fill="#fff" stroke="#c4ccd3" stroke-dasharray="5 4" /><text x="160" y="231" fill="#8a97a3">端末がない</text>
      </g>
      <g v-click="3">
        <path class="draw" pathLength="1" d="M222 76 L322 112 M312 102 L322 112 L308 115" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        <text x="276" y="82" style="font-size:15px" font-weight="700" fill="#1f5f9e" text-anchor="middle">入れる</text>
      </g>
      <g v-click="4">
        <path class="draw" pathLength="1" d="M222 190 L290 166" fill="none" stroke="#18334c" stroke-width="2.5" stroke-linecap="round" />
      </g>
      <g v-click="5">
        <path class="draw" pathLength="1" d="M290 152 L312 174 M312 152 L290 174" fill="none" stroke="#6541a5" stroke-width="4" stroke-linecap="round" />
        <text x="300" y="200" style="font-size:15px" font-weight="700" fill="#6541a5" text-anchor="middle">入れない</text>
      </g>
    </svg>
  </Card>
</Row>

<p v-click="5" class="takeaway">盗む側は、遠くのパスワードと、手元の端末の両方を手に入れなければならない。</p>

<!--
二つ目の要素を足すと、何が変わるかです。左はパスワードだけ。盗んだ人も同じように入れます。
クリックで矢印が伸びて、右のカードが出ます。パスワードに加えて、本人の手元にある端末が要ります。
クリック。本人は、パスワードと端末で入れます。
クリック。盗んだ人もパスワードは持っています。
クリック。でも端末がないので、入れません。
答えの側、右のカードだけを薄い黄色にしています。
-->

---

## ログインは、どう進むのか？

<StepFlow :at="1" :steps="[
  { icon: 'password', title: 'パスワード', caption: '知っている物', note: 'いつもどおり、パスワードを打つ' },
  { icon: 'dns', title: 'サービス', caption: '1 つ目を確かめる', note: 'サービスがパスワードを確かめる' },
  { icon: 'smartphone', title: '6 桁を求める', caption: '持っている物', note: '合っていたら、手元の端末の 6 桁を求める' },
  { icon: 'calculate', title: 'アプリが計算', caption: '秘密と時刻から', note: '認証アプリが、秘密と時刻から 6 桁を計算する' },
  { icon: 'lock_open', title: '入れる', caption: '二つとも合ったとき', note: '二つとも合ったときだけ、入れる' },
]" />

<p class="takeaway">1 つ目が漏れていても、2 つ目の段で止まる。</p>

<!--
ログインがどう進むのかを、1 段ずつ見ます。今の段だけが青い枠になり、上の黄色い帯に説明が出ます。
クリック。サービスがパスワードを確かめます。クリック。合っていたら、手元の端末の 6 桁を求めます。
クリック。認証アプリが、秘密と時刻から 6 桁を計算します。クリック。二つとも合ったときだけ入れます。
-->

---

## 「要素」には、どんな種類があるのか？

| 種類 | 例 | 弱いところ |
|---|---|---|
| <ph-key /> 知っている物 | パスワード、暗証番号 | 漏れる・推測される・使い回される |
| <ph-device-mobile /> 持っている物 | スマートフォン、セキュリティキー | なくす・壊れる |
| <ph-fingerprint /> 本人の体 | 指紋、顔 | 変えられない。ふつうは端末の鍵開けに使う |

<p class="note-line">二段階認証＝この中の<strong>ちがう種類</strong>を二つ組み合わせること。パスワードを二つ聞いても二段階にはならない。</p>

<p class="takeaway">大事なのは「二回聞く」ことではなく、「種類のちがう物を二つ」求めること。</p>
<p class="source">要素の分け方：NIST SP 800-63B "Digital Identity Guidelines: Authentication and Lifecycle Management"。</p>

<!--
要素には三つの種類があります。知っている物、持っている物、本人の体です。
二段階認証は、この中の種類のちがう物を二つ組み合わせることです。パスワードを二回聞いても、種類は一つなので二段階にはなりません。
-->

---
transition: view-transition
---

## 三つの要素は、どこに集まるのか？

<Row height="340px">
  <Morph id="f-know" class="hiro-morph-fill"><IconCard icon="key" title="知っている物" caption="パスワード・暗証番号" /></Morph>
  <Morph id="f-have" class="hiro-morph-fill"><IconCard icon="smartphone" title="持っている物" caption="スマートフォン・セキュリティキー" /></Morph>
  <Morph id="f-body" class="hiro-morph-fill"><IconCard icon="fingerprint" title="本人の体" caption="指紋・顔" /></Morph>
</Row>

<p class="takeaway">次のスライドで、三枚が一枚のカードに集まる（変形の見本）。</p>

<!--
変形（Morph）の見本です。三つの要素を、まずカード三枚で並べます。
次のスライドに進むと、三枚が一枚のカードの中に集まります。
-->

---

## 二段階認証は、三つのうち何を使うのか？

<div class="hiro-morph-stage">
  <Card title="ログイン 1 回に、種類のちがう二つ" caption="同じ種類を二つ聞いても、二段階にはならない" highlight>
    <div class="hiro-morph-chips">
      <Morph id="f-know" class="hiro-morph-chip"><Icon name="key" :size="44" /><span>知っている物</span></Morph>
      <Morph id="f-have" class="hiro-morph-chip"><Icon name="smartphone" :size="44" /><span>持っている物</span></Morph>
      <Morph id="f-body" class="hiro-morph-chip is-muted"><Icon name="fingerprint" :size="44" /><span>本人の体</span></Morph>
    </div>
  </Card>
</div>

<p class="takeaway">よくある組み合わせは、パスワード（知っている物）と、スマートフォン（持っている物）。</p>
<p class="source">要素の分け方：NIST SP 800-63B。体の特徴は、ふつう端末の鍵を開けるのに使う。</p>

<!--
三枚のカードが、一枚に集まりました。二段階認証は、この中から種類のちがう二つを、1 回のログインで求めます。
よくあるのは、パスワードとスマートフォンの組み合わせです。体の特徴は、多くの場合、スマートフォンの鍵を開けるのに使われます。
-->

---
layout: section
no: 3
---

# 6 桁の数字の仕組み

時刻と秘密から、毎回ちがう数を作る

<!--
章の扉（layout: section）の見本です。ここから三つ目の章、6 桁の数字の仕組みに入ります。
-->

---
layout: ippon
caption: 時刻と秘密から、毎回ちがう数を作る
---

6 桁は、**30 秒**で変わる。

<!--
次の章です。認証アプリの 6 桁は、30 秒で変わります。どうやって作っているのかを見ます。
-->

---

## 6 桁の数字は、どこから来るのか？

<div class="figure">
<svg viewBox="0 0 960 400" style="height:350px; display:block; margin:0 auto" font-family="Hiragino Sans, Noto Sans JP, sans-serif" role="img" aria-label="端末とサービスが、同じ秘密と同じ時刻から、HMAC で同じ 6 桁の数を別々に計算し、打ち込んだ数を比べる図">
  <g v-click="1">
    <text x="150" y="40" style="font-size:22px" font-weight="700" fill="#18334c" text-anchor="middle">手元の端末</text>
    <rect x="20" y="60" width="260" height="320" rx="16" fill="#fafbfc" stroke="#e2e6ea" stroke-width="2" />
  </g>
  <g v-click="2">
    <rect x="50" y="86" width="200" height="50" rx="8" fill="#fff" stroke="#a9c8e3" stroke-width="2" />
    <text x="150" y="118" style="font-size:20px" fill="#263746" text-anchor="middle">共有した秘密</text>
  </g>
  <g v-click="3">
    <rect x="50" y="156" width="200" height="50" rx="8" fill="#fff" stroke="#a9c8e3" stroke-width="2" />
    <text x="150" y="188" style="font-size:20px" fill="#263746" text-anchor="middle">今の時刻 ÷ 30 秒</text>
  </g>
  <g v-click="4">
    <path class="draw" pathLength="1" d="M250 111 H268 V261 H254 M250 181 H268 M260 255 L254 261 L260 267" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="50" y="236" width="200" height="50" rx="8" fill="#eef5fb" stroke="#1f5f9e" stroke-width="2" />
    <text x="150" y="268" style="font-size:20px" font-weight="700" fill="#18334c" text-anchor="middle">HMAC で混ぜる</text>
  </g>
  <g v-click="5">
    <path class="draw" pathLength="1" d="M150 290 V314 M143 306 L150 314 L157 306" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <text x="150" y="350" style="font-size:34px" font-weight="800" fill="#18334c" text-anchor="middle" letter-spacing="4">492 039</text>
  </g>
  <g v-click="6">
    <text x="810" y="40" style="font-size:22px" font-weight="700" fill="#18334c" text-anchor="middle">サービス</text>
    <rect x="680" y="60" width="260" height="320" rx="16" fill="#fffbea" stroke="#f0e2a8" stroke-width="2" />
    <rect x="710" y="86" width="200" height="50" rx="8" fill="#fff" stroke="#a9c8e3" stroke-width="2" />
    <text x="810" y="118" style="font-size:20px" fill="#263746" text-anchor="middle">共有した秘密</text>
    <rect x="710" y="156" width="200" height="50" rx="8" fill="#fff" stroke="#a9c8e3" stroke-width="2" />
    <text x="810" y="188" style="font-size:20px" fill="#263746" text-anchor="middle">今の時刻 ÷ 30 秒</text>
    <rect x="710" y="236" width="200" height="50" rx="8" fill="#eef5fb" stroke="#1f5f9e" stroke-width="2" />
    <text x="810" y="268" style="font-size:20px" font-weight="700" fill="#18334c" text-anchor="middle">HMAC で混ぜる</text>
    <path d="M810 290 V314 M803 306 L810 314 L817 306" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <text x="810" y="350" style="font-size:34px" font-weight="800" fill="#18334c" text-anchor="middle" letter-spacing="4">492 039</text>
  </g>
  <g v-click="7">
    <path class="draw" pathLength="1" d="M300 336 H660 M650 328 L660 336 L650 344" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <circle class="hiro-dot" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" path="M300 336 H648" /></circle>
    <text x="480" y="318" style="font-size:20px" font-weight="700" fill="#1f5f9e" text-anchor="middle">打ち込んだ 6 桁を送る</text>
    <text x="480" y="370" style="font-size:18px" fill="#5f6f7c" text-anchor="middle">サービスは自分で計算した 6 桁と比べる</text>
    <text x="480" y="150" style="font-size:20px" fill="#5f6f7c" text-anchor="middle">秘密そのものは</text>
    <text x="480" y="178" style="font-size:20px" fill="#5f6f7c" text-anchor="middle">ログインのたびには送らない</text>
    <path class="draw" pathLength="1" d="M330 200 H630" stroke="#c4ccd3" stroke-width="2" fill="none" />
  </g>
</svg>
</div>
<p class="caption">図：TOTP（時刻から作る使い捨てのパスワード）の流れ。見本のために描いた図。仕組みは RFC 6238 による</p>

<p class="takeaway">端末とサービスが、同じ秘密と同じ時刻から、同じ数を別々に計算している。</p>

<!--
認証アプリに出る 6 桁の数字は、どこから来るのでしょうか。図を順に組み立てます。
クリック。手元の端末です。クリック。登録のとき、サービスと一つの秘密を共有しています。
クリック。今の時刻を 30 秒ごとに区切った番号を使います。
クリック。この二つを HMAC という計算で混ぜます。クリック。6 桁に切り詰めると、画面の数字になります。
クリック。サービスの側も、同じ秘密と同じ時刻から、同じ計算をしています。
クリック。打ち込んだ 6 桁を送ると、サービスは自分で計算した数と比べます。秘密そのものは、ログインのたびには送りません。
-->

---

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

## 二段階認証のサービスは、何で作られているか？

<StackLayers :at="1" accent="認証" :layers="[
  { name: '画面', note: 'ブラウザで 6 桁を打つ', items: ['react', 'typescript'] },
  { name: 'サーバー', note: 'ログインの受け付け', items: ['nodejs'] },
  { name: '認証', note: 'HMAC と時刻で 6 桁を計算', items: [{ name: 'totp', label: 'TOTP（RFC 6238）' }] },
  { name: 'データ', note: '共有した秘密を保存', items: ['postgresql'] },
  { name: '基盤', note: '動かす場所', items: ['docker', 'cloudflare'] },
]" />

<p class="takeaway">6 桁の計算は、認証の層の数行だけ。<strong>難しいのは、データの層で秘密をどう守るか</strong>。</p>
<p class="source">構成は説明のための架空の一例。ロゴは各社・各プロジェクトの商標。</p>

<!--
二段階認証のサービスを、層に分けて見ます。クリックするたびに、下の層から一つずつ積み上がります。
いちばん下が基盤で、Docker と Cloudflare の上で動かします。その上に、共有した秘密を保存するデータの層、PostgreSQL です。
次が認証の層で、ここが 6 桁を計算する所です。HMAC と時刻があれば書けるので、ほんの数行です。黄色にしてあります。
その上に、ログインを受け付けるサーバー、Node.js。いちばん上が、ブラウザで 6 桁を打つ画面、React と TypeScript です。
6 桁の計算は、認証の層の数行だけです。難しいのは、データの層で秘密をどう守るかです。これは架空の構成の一例です。
-->

---
layout: ippon
tone: navy
---

**防げない**ものもある。

<!--
ここまでで、二段階認証の強さを見てきました。それでも、防げないものがあります。
-->

---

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

## SMS で届く 6 桁は、だれが見ているのか？

<div class="figure short">
  <img src="./img/arxiv-2306.14497-fig2.png" alt="使い捨ての電話番号サイトで公開された SMS の数（1 日あたり）、使われていた番号の数、サイトの数の推移。2021 年 4 月から 2022 年 4 月まで、多くの日で 1 日に 15〜29 万通の SMS が公開されていた" />
</div>
<p class="caption">図：Moreno et al.（2023）"Your Code is 0000: An Analysis of the Disposable Phone Numbers Ecosystem", Fig. 2 より（arXiv:2306.14497, CC BY 4.0）</p>

<p class="takeaway purple">だれでも見られる番号に、1 日 20 万通前後の SMS。約 8 割が確認コードかリンク。</p>
<p class="source">「約 8 割」は同じ論文の序論（Introduction）による。図は論文の Fig. 2 をそのまま使った（改変なし）。</p>

<!--
SMS で届く 6 桁は、本人だけが見ているとは限りません。
これは、だれでも受信した SMS を見られる「使い捨ての電話番号」のサイトを、1 年間見続けた研究の図です。青い線が 1 日に公開された SMS の数で、多い日は 25 万通を超えます。
論文によれば、その約 8 割が、確認コードやログイン用のリンクを含んでいました。SMS の番号を本人確認に使うサービスでは、こうした番号で作ったアカウントが紛れ込みます。
-->

---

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

## 数字で見ると

<Row height="330px">
  <Card title="コードが変わる間隔" caption="RFC 6238 が勧める時間の刻み" plain center>
    <BigNumber value="30" unit="秒" label="この間だけ、同じ 6 桁が使える" count />
  </Card>
  <Card title="6 桁の組み合わせ" caption="RFC 4226 は 6 桁以上を求める" plain center>
    <BigNumber value="1,000,000" unit="通り" label="当てずっぽうで 1 回で当たるのは、この分の 1" count />
  </Card>
</Row>

<p class="takeaway">短い時間と、当てにくい桁数。この二つで、数字そのものを当てるのは割に合わない。</p>
<p class="source">RFC 6238（時間の刻みの既定値 30 秒）・RFC 4226（6 桁以上）。試せる回数の上限はサービスごとに決めている。</p>

<!--
数字で見ると、こうなります。コードは 30 秒で変わり、桁数は 6 桁です。
当てずっぽうで当たるのは 100 万分の 1 です。そのうえ、ふつうのサービスは何回も間違えると止めます。
-->

---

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

---
layout: cover-image
---

::image::

<img src="./img/cover-pattern.svg" alt="" />

::default::

<p class="eyebrow">見本の発表 ・ 勉強会</p>

# 質問・感想を<br>お待ちしています

<p class="subtitle">写真を半分に敷く表紙（layout: cover-image）の見本</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">資料：このリポジトリの template/</p>

<!--
最後のスライドです。写真を左に敷く表紙（cover-image）の見本でもあります。質問や感想をお待ちしています。
-->

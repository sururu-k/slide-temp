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

<p class="subtitle">秘密ではなく、秘密から作った数だけを見せる</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">2026 年 ○月 ○日 ・ 会の名前</p>

<!--
本題との関係：全体（表紙）
これは slide-temp の見本です。中身は架空の勉強会の発表です。
今日の本題は一つです。二段階認証が安全なのは、秘密そのものではなく、秘密から作った数だけを相手に見せるからです。
-->

---

## <Morph id="lock" as="span"><Icon name="lock" :size="40" color="var(--hiro-blue)" /></Morph> 今日の話

<ol class="agenda">
  <li><b>パスワードは漏れる</b><span>漏れたら、本人と区別がつかない</span></li>
  <li><b>数字を作るルールを共有</b><span>登録のときに「タネ」を一度だけ渡す</span></li>
  <li><b>盗む物が二つに</b><span>パスワードと、タネ</span></li>
  <li><b>見えるのは出力だけ</b><span>タネは送らない。6 桁は 30 秒で変わる</span></li>
  <li><b>防げないこと</b><span>出力をその場で中継される</span></li>
</ol>

<!--
本題との関係：全体（目次）
目次です。この順で話します。パスワードは漏れる。だから、数字を作るルールを先に共有しておく。すると盗む物が二つになる。しかも相手に見えるのは出力だけ。最後に、それでも防げないことを話します。
-->

---
layout: ippon
---

パスワードは、**漏れる**

<!--
本題との関係：主張 1
最初の話です。パスワードは漏れます。自分が気をつけていても、サービスの側から漏れることがあります。
-->

---

## パスワードだけでは、なぜ足りないのか？

<ol class="hiro-vflow hiro-large hiro-middle">
  <li v-click="1" class="dim"><Icon name="password" :size="44" /><div><b>同じパスワードを、あちこちで使う</b></div></li>
  <li v-click="2" class="dim"><Icon name="warning" :size="44" /><div><b>どこか一か所で漏れる</b></div></li>
  <li v-click="3" class="is-key"><Icon name="lock_open" :size="44" /><div><b>ほかのサービスでも入られる</b></div></li>
</ol>

<p class="takeaway">パスワードは<strong>秘密そのものを毎回渡す</strong>。漏れたら、本人と区別がつかない。</p>
<p class="source">見本の図。流れの説明は一般的な話で、特定の事件の数字ではない。</p>

<!--
本題との関係：主張 1
まず、パスワードだけの何が弱いのかです。
クリックします。同じパスワードを、あちこちで使い回していると。
クリックします。どこか一か所で漏れたとき。
クリックします。ほかのサービスでも入られます。
パスワードは、ログインのたびに秘密そのものを相手に渡します。だから一度漏れると、正しいパスワードを打った人は本人と区別がつきません。
-->

---
layout: ippon
---

**タネ**を、先に共有する

<!--
本題との関係：主張 2
そこで二段階認証では、6 桁の数字を作るルールを先に共有しておきます。ルールの中身は「タネ」と呼ぶ秘密です。
-->

---

## 登録のとき、何を共有するのか？

<ol class="hiro-vflow hiro-large hiro-middle">
  <li v-click="1" class="dim"><Icon name="dns" :size="44" /><div><b>サービスが、利用者ごとにタネ（秘密の値）を作る</b></div></li>
  <li v-click="2" class="dim"><Icon name="smartphone" :size="44" /><div><b>タネを、端末の認証アプリに一度だけ渡す</b><span>多くのアプリは、画面の QR コードを読み取って受け取る</span></div></li>
  <li v-click="3" class="is-key"><Icon name="calculate" :size="44" /><div><b>あとは両側が、タネと時刻から同じ 6 桁を作る</b><span>ログインのたびに、タネをやりとりしない</span></div></li>
</ol>

<p class="source">タネ＝RFC 6238 の "shared secret"（端末とサービスが共有する秘密）。</p>

<!--
本題との関係：主張 2
登録のとき、何を共有するのかを見ます。
クリック。サービスが、利用者ごとにタネという秘密の値を作ります。
クリック。それを端末の認証アプリに一度だけ渡します。多くのアプリは、画面の QR コードを読み取ります。
クリック。あとは、端末とサービスの両方が、タネと今の時刻から同じ 6 桁を作ります。ログインのたびにタネをやりとりすることはありません。
-->

---
layout: ippon
tone: navy
size: xl
---

盗む物が、**二つ**になる

<!--
本題との関係：主張 3
これで、盗む側が手に入れなければならない物が二つになります。パスワードと、タネです。
-->

---
layout: ippon-image
image: ./img/two-factor.svg
fit: contain
caption: 図：本人はパスワードと端末（タネ）で入れる。盗んだ人はパスワードだけで、タネがないので入れない（自作の図）
---

<!--
本題との関係：主張 3
画像だけの 1 枚（ippon-image）の見本です。まず完成した図を見せます。端末の中にはタネが入っています。
次のスライドで、この図を 1 段ずつ組み立てながら説明します。
-->

---

## タネを足すと、何が変わるのか？

<Row height="400px">
  <Card compare title="パスワードだけ">

<img src="./img/password-only.svg" alt="本人も、パスワードを盗んだ人も、同じパスワードでサービスに入れる図" style="height:260px" />

  </Card>
  <FlowArrow v-click="1" />
  <Card compare v-click="2" highlight title="パスワード ＋ タネの入った端末">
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
        <rect x="104" y="42" width="112" height="30" rx="6" fill="#f4f6f8" stroke="#c9d1d9" /><text x="160" y="63">パスワード</text>
        <rect x="104" y="80" width="112" height="30" rx="6" fill="#f4f6f8" stroke="#c9d1d9" /><text x="160" y="101">タネ（端末）</text>
        <rect x="104" y="172" width="112" height="30" rx="6" fill="#f4f6f8" stroke="#c9d1d9" /><text x="160" y="193">パスワード</text>
        <rect x="104" y="210" width="112" height="30" rx="6" fill="#fff" stroke="#c4ccd3" stroke-dasharray="5 4" /><text x="160" y="231" fill="#8a97a3">タネがない</text>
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

<p v-click="5" class="takeaway">盗む側は、遠くのパスワードと、<strong>端末の中のタネ</strong>の両方が要る。</p>

<!--
本題との関係：主張 3
タネを足すと、何が変わるかです。左はパスワードだけ。盗んだ人も同じように入れます。
クリックで矢印が伸びて、右のカードが出ます。パスワードに加えて、タネの入った端末が要ります。
クリック。本人は、パスワードと端末で入れます。
クリック。盗んだ人もパスワードは持っています。
クリック。でもタネがないので、正しい 6 桁を作れず、入れません。
答えの側、右のカードだけを薄い黄色にしています。
-->

---
layout: section
no: 4
---

# 見えるのは、出力だけ

タネは送らない。送るのは、タネから作った 6 桁

<!--
本題との関係：主張 4
章の扉（layout: section）の見本です。ここからが今日の芯です。相手に見えるのは、タネから作った出力だけです。
-->

---
layout: ippon
---

相手に、**何が**届くのか

<!--
本題との関係：主張 4
では、ログインのとき、サービスには何が届くのでしょうか。タネでしょうか、それとも別の物でしょうか。
-->

---

## ログインで、クライアントとサーバーは何をやり取りする？

<div class="figure">
<svg viewBox="0 0 960 430" style="height:448px; display:block; margin:0 auto" font-family="M PLUS 2, Meiryo, Hiragino Sans, sans-serif" role="img" aria-label="クライアント（ブラウザと認証アプリ）とサーバーのやり取りの図。サーバーに届くのはパスワードと 6 桁だけで、タネはどこにも流れない">
  <text x="265" y="22" style="font-size:20px" font-weight="800" fill="#18334c" text-anchor="middle">クライアント（あなたの手元）</text>
  <path d="M60 34 H470" stroke="#c4ccd3" stroke-width="2" />
  <text x="810" y="22" style="font-size:20px" font-weight="800" fill="#18334c" text-anchor="middle">サーバー（サービス）</text>
  <path d="M690 34 H930" stroke="#c4ccd3" stroke-width="2" />
  <text x="150" y="64" style="font-size:19px" font-weight="700" fill="#263746" text-anchor="middle">ブラウザ</text>
  <text x="380" y="64" style="font-size:19px" font-weight="700" fill="#263746" text-anchor="middle">認証アプリ（スマホ）</text>
  <text x="810" y="64" style="font-size:19px" font-weight="700" fill="#263746" text-anchor="middle">サービス</text>
  <path d="M150 76 V420 M380 76 V420 M810 76 V420" stroke="#d5dbe0" stroke-width="2" stroke-dasharray="4 6" />
  <g v-click="1">
    <path d="M150 112 H800 M790 104 L800 112 L790 120" stroke="#18334c" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="480" y="100" style="font-size:18px" fill="#263746" text-anchor="middle">ID とパスワード</text>
  </g>
  <g v-click="2">
    <path d="M810 160 H160 M170 152 L160 160 L170 168" stroke="#18334c" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="480" y="148" style="font-size:18px" fill="#263746" text-anchor="middle">確認 1 OK（知っている）。次は、端末で作った 6 桁を</text>
  </g>
  <g v-click="3">
    <rect x="290" y="188" width="180" height="58" rx="8" fill="#f4f6f8" />
    <text x="380" y="212" style="font-size:16px" fill="#263746" text-anchor="middle">タネ ＋ 今の時刻</text>
    <text x="380" y="236" style="font-size:20px" font-weight="800" fill="#18334c" text-anchor="middle">→ 492 039</text>
    <path d="M290 268 H160 M170 260 L160 268 L170 276" stroke="#5f6f7c" stroke-width="2" fill="none" stroke-dasharray="6 5" />
    <text x="225" y="296" style="font-size:16px" fill="#5f6f7c" text-anchor="middle">人が読んで打つ</text>
  </g>
  <g v-click="4">
    <path d="M150 324 H800 M790 315 L800 324 L790 333" stroke="#1f5f9e" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="560" y="312" style="font-size:21px" font-weight="800" fill="#1f5f9e" text-anchor="middle">492 039（6 桁だけ）</text>
  </g>
  <g v-click="5">
    <rect x="690" y="340" width="240" height="40" rx="8" fill="#f4f6f8" />
    <text x="810" y="366" style="font-size:18px" font-weight="800" fill="#18334c" text-anchor="middle">確認 2：端末で作れたか</text>
  </g>
  <g v-click="6">
    <path d="M810 408 H160 M170 400 L160 408 L170 416" stroke="#18334c" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="480" y="398" style="font-size:18px" fill="#263746" text-anchor="middle">二つとも OK。入れる</text>
  </g>
</svg>
</div>

<p class="takeaway" v-click="7">確認 2 は「<strong>登録した端末で作れるか</strong>」。届くのは 6 桁だけ。</p>

<!--
本題との関係：主張 4
ログインのやり取りを、クライアントとサーバーに分けて見ます。左の二本がクライアント、つまりあなたの手元のブラウザと、スマホの認証アプリです。右がサーバー、ログインする先のサービスです。
クリック。まずブラウザから、ID とパスワードを送ります。
クリック。サーバーはまずパスワードを確かめます。これが確認 1、「知っているか」です。合っていたら、次は端末で作った 6 桁を求めます。
クリック。スマホの認証アプリが、登録のときに受け取ったタネと今の時刻から 6 桁を作ります。アプリはサーバーと通信しません。人が画面の数字を読んで、ブラウザに打ちます。
クリック。ブラウザからサーバーへ送るのは、この 6 桁だけです。
クリック。サーバーは、自分が持っている同じタネと同じ時刻で計算して、届いた 6 桁と比べます。これが確認 2、「登録した端末で作れるか」です。合えば、その 6 桁は登録した端末でしか作れない数なので、端末を持っていると分かります。
クリック。二つとも合ったときだけ、入れます。
クリック。二回確かめるのは、知っている物と持っている物を別々に確かめるためです。そして、サーバーに届いたのはパスワードと 6 桁だけで、タネはどこにも流れていません。次の枚で、6 桁を作る中身を見ます。
-->

---

## ログインで、線の上を流れるのは何か？

<div class="figure">
<svg viewBox="0 0 960 400" style="height:350px; display:block; margin:0 auto" font-family="Hiragino Sans, Noto Sans JP, sans-serif" role="img" aria-label="タネ（共有した秘密）は端末とサービスの中にあり、外の線の上を流れるのは 6 桁の数だけ、という図">
  <g v-click="1">
    <text x="150" y="40" style="font-size:22px" font-weight="700" fill="#18334c" text-anchor="middle">手元の端末</text>
    <rect x="20" y="60" width="260" height="320" rx="16" fill="#fafbfc" stroke="#e2e6ea" stroke-width="2" />
  </g>
  <g v-click="2">
    <rect x="50" y="86" width="200" height="50" rx="8" fill="#fff" stroke="#c9d1d9" stroke-width="2" />
    <text x="150" y="118" style="font-size:17px" fill="#263746" text-anchor="middle">タネ（共有した秘密）</text>
  </g>
  <g v-click="3">
    <rect x="50" y="156" width="200" height="50" rx="8" fill="#fff" stroke="#c9d1d9" stroke-width="2" />
    <text x="150" y="188" style="font-size:20px" fill="#263746" text-anchor="middle">今の時刻 ÷ 30 秒</text>
  </g>
  <g v-click="4">
    <path class="draw" pathLength="1" d="M250 111 H268 V261 H254 M250 181 H268 M260 255 L254 261 L260 267" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="50" y="236" width="200" height="50" rx="8" fill="#f4f6f8" stroke="#1f5f9e" stroke-width="2" />
    <text x="150" y="268" style="font-size:20px" font-weight="700" fill="#18334c" text-anchor="middle">HMAC で混ぜる</text>
  </g>
  <g v-click="5">
    <path class="draw" pathLength="1" d="M150 290 V314 M143 306 L150 314 L157 306" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <text x="150" y="350" style="font-size:34px" font-weight="800" fill="#18334c" text-anchor="middle" letter-spacing="4">492 039</text>
  </g>
  <g v-click="6">
    <text x="810" y="40" style="font-size:22px" font-weight="700" fill="#18334c" text-anchor="middle">サービス</text>
    <rect x="680" y="60" width="260" height="320" rx="16" fill="#fffbea" stroke="#f0e2a8" stroke-width="2" />
    <rect x="710" y="86" width="200" height="50" rx="8" fill="#fff" stroke="#c9d1d9" stroke-width="2" />
    <text x="810" y="118" style="font-size:17px" fill="#263746" text-anchor="middle">タネ（共有した秘密）</text>
    <rect x="710" y="156" width="200" height="50" rx="8" fill="#fff" stroke="#c9d1d9" stroke-width="2" />
    <text x="810" y="188" style="font-size:20px" fill="#263746" text-anchor="middle">今の時刻 ÷ 30 秒</text>
    <rect x="710" y="236" width="200" height="50" rx="8" fill="#f4f6f8" stroke="#1f5f9e" stroke-width="2" />
    <text x="810" y="268" style="font-size:20px" font-weight="700" fill="#18334c" text-anchor="middle">HMAC で混ぜる</text>
    <path d="M810 290 V314 M803 306 L810 314 L817 306" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <text x="810" y="350" style="font-size:34px" font-weight="800" fill="#18334c" text-anchor="middle" letter-spacing="4">492 039</text>
  </g>
  <g v-click="7">
    <path class="draw" pathLength="1" d="M300 336 H660 M650 328 L660 336 L650 344" fill="none" stroke="#1f5f9e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    <circle class="hiro-dot" r="6"><animateMotion dur="1.8s" repeatCount="indefinite" path="M300 336 H648" /></circle>
    <text x="480" y="318" style="font-size:20px" font-weight="700" fill="#1f5f9e" text-anchor="middle">打ち込んだ 6 桁を送る</text>
    <text x="480" y="370" style="font-size:18px" fill="#5f6f7c" text-anchor="middle">サービスは自分で計算した 6 桁と比べる</text>
    <text x="480" y="150" style="font-size:22px" font-weight="700" fill="#18334c" text-anchor="middle">タネは送らない</text>
    <text x="480" y="178" style="font-size:18px" fill="#5f6f7c" text-anchor="middle">（渡すのは登録のときの 1 回だけ）</text>
    <path class="draw" pathLength="1" d="M330 200 H630" stroke="#c4ccd3" stroke-width="2" fill="none" />
  </g>
</svg>
</div>
<p class="caption">図：TOTP（時刻から作る使い捨てのパスワード）の流れ。見本のために描いた図。仕組みは RFC 6238 による</p>

<p class="takeaway">線の上を流れるのは 6 桁だけ。<strong>タネは、端末とサービスの外に出ない</strong>。</p>

<!--
本題との関係：主張 4
ここが今日の芯です。ログインのとき、線の上を何が流れるのかを図で組み立てます。
クリック。手元の端末です。クリック。登録のときに受け取ったタネが入っています。
クリック。今の時刻を 30 秒ごとに区切った番号を使います。
クリック。この二つを HMAC という計算で混ぜます。クリック。6 桁に切り詰めると、画面の数字になります。
クリック。サービスの側も、同じタネと同じ時刻から、同じ計算をしています。
クリック。線の上を流れるのは、打ち込んだ 6 桁だけです。サービスは自分で計算した数と比べます。タネは送りません。
-->

---

## 6 桁を見られたら、何が分かるのか？

<div class="hiro-lead-pair hiro-middle">
  <BigNumber value="30" unit="秒" label="同じ 6 桁が使えるのは、この間だけ" count />
  <div class="hiro-aside">
    <p><b>100 万通り</b>6 桁の組み合わせ（10<sup>6</sup>）。当てずっぽうで当たるのは、この分の 1</p>
    <p><b>タネは戻せない</b>6 桁からタネを計算で戻すのは、現実的にはできない（HMAC の安全性に頼る）</p>
  </div>
</div>

<p class="takeaway">見えた 6 桁は、<strong>すぐに使えなくなり、タネも分からない</strong>。</p>
<p class="source">RFC 6238（時間の刻み 30 秒）・RFC 4226（6 桁以上、Appendix A の安全性の議論）。試せる回数の上限はサービスごとに決める。</p>

<!--
本題との関係：主張 4
では、6 桁を誰かに見られたら、何が分かるのでしょうか。
まず、その 6 桁は 30 秒で変わります。次に、6 桁の組み合わせは 100 万通りで、当てずっぽうではまず当たりません。
そして、6 桁から元のタネを計算で戻すことは、現実的にはできません。ここは HMAC という計算の安全性に頼っています。
言い過ぎないようにすると、ここまでです。外に出る情報は、パスワードをそのまま渡すときより、ずっと少なくなります。
-->

---

## コードでは、タネはどこで使われ、何が外に出るのか？

<p class="filename">totp.py</p>

```python {all|6|9}
import hmac, hashlib, struct, time

def totp(secret: bytes, step: int = 30, digits: int = 6) -> str:
    counter = int(time.time()) // step          # 30 秒ごとに 1 増える番号
    msg = struct.pack(">Q", counter)            # 8 バイトの数にする
    mac = hmac.new(secret, msg, hashlib.sha1).digest()
    offset = mac[-1] & 0x0F                     # 最後の 1 バイトで取り出す位置を決める
    code = struct.unpack(">I", mac[offset:offset + 4])[0] & 0x7FFFFFFF
    return str(code % 10 ** digits).zfill(digits)
```

<p class="source">RFC 4226（HOTP）・RFC 6238（TOTP）の手順を、説明のために短く書いたもの。本番では検証済みのライブラリを使う。</p>

<!--
本題との関係：主張 4
6 桁を作る計算を、コードにするとこれだけです。
クリックすると、まず 6 行目が光ります。タネ（secret）が使われるのは、ここで時刻と混ぜる 1 か所だけです。
次に 9 行目が光ります。関数の外に出るのは、10 の 6 乗で割った余り、つまり 6 桁だけです。タネも、混ぜた結果の 20 バイトも、外には出ません。
本番では検証済みのライブラリを使ってください。
-->

---

## 規格は、なぜ時刻を使ったのか？

<div class="hiro-large hiro-middle">

> A time-based variant of the OTP algorithm provides short-lived OTP values, which are desirable for enhanced security.

<p class="lead">時刻を使えば、OTP の値は<strong>短い時間しか使えない</strong>。安全のために、それが望ましい。</p>

</div>

<p class="source">D. M'Raihi et al., "TOTP: Time-Based One-Time Password Algorithm", RFC 6238, 2011, Abstract。訳は発表者。</p>

<!--
本題との関係：主張 4
規格そのものも、時刻を使う理由を書いています。英語のまま引用して、下に訳を付けました。
時刻を使うと、出力は短い時間しか使えません。見られても、使える時間が短いということです。
-->

---

## 6 桁の数字は、何を防ぎ、何を防がないか？

<div class="hiro-verdict">
  <div class="yes">
    <p class="k">防ぐ</p>
    <p class="v">パスワードが漏れても、<strong>端末がなければ 6 桁を作れない</strong></p>
  </div>
  <div class="no" v-click>
    <p class="k">防がない</p>
    <p class="v">偽の画面に打った 6 桁を、その場で本物に渡される</p>
  </div>
</div>

<p class="source">NIST SP 800-63B は、使い捨てのパスワード（OTP）を、なりすましのサイトに強い方式としては扱っていない。</p>

<!--
本題との関係：主張 5
では、この仕組みは何を防いで、何を防がないのか。
防ぐのは、よそで漏れたパスワードを試されることです。タネがなければ 6 桁が作れないからです。
クリックします。防がないのは、偽のサイトでの中継です。本人が偽の画面に 6 桁を打ち込めば、相手はその出力を 30 秒のうちに本物のサイトへ渡せます。
-->

---
layout: ippon
tone: navy
---

6 桁は、偽物を**見分けない**

<!--
本題との関係：主張 5
出力だけを見せる仕組みでも、その出力を本人が偽物に見せてしまえば使われます。数字を打つ方式は、サイトが本物かどうかを見分けてくれません。
そこはセキュリティキーのような方式の出番です。
-->

---

## 何が言えて、何がまだ言えないか

<p class="summary">秘密そのものではなく、秘密から作った<strong>出力だけ</strong>を見せる。だから漏れる情報が減り、盗む物が二つに増える。</p>

<Row height="300px" class="hiro-large">
  <Card compare title="言えたこと" highlight>

  - 盗む物は、パスワードとタネの二つ
  - 送るのは 6 桁だけ。タネは外に出ない

  </Card>
  <Card compare title="まだ言えないこと">

  - 偽のサイトでの中継は防げない
  - タネの守り方・端末をなくしたとき（今日は扱わない）

  </Card>
</Row>

<!--
本題との関係：本題（まとめ）
まとめです。二段階認証が安全なのは、秘密そのものではなく、秘密から作った出力だけを見せるからです。だから漏れる情報が減り、盗む物が二つに増えます。
一方で、偽のサイトでの中継は防げません。サービスの側でタネをどう守るか、端末をなくしたときの戻し方も、今日は話していません。
-->

---
layout: cover-image
---

::image::

<img src="./img/cover-pattern.svg" alt="" />

::default::

<p class="eyebrow">見本の発表 ・ 勉強会</p>

# 質問・感想を<br>お待ちしています

<p class="subtitle">このあとは付録（部品の見本）</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">資料：このリポジトリの template/</p>

<!--
本題との関係：全体（締め）
本編はここまでです。写真を左に敷く表紙（cover-image）の見本でもあります。質問や感想をお待ちしています。
-->

---
layout: section
no: 付録
---

# 付録

本題を直接は支えないが、部品の見本として残すスライド

<!--
本題との関係：付録
ここから付録です。本題を直接は支えませんが、質問が出たときや、部品の書き方の見本として残しています。
-->

---
transition: view-transition
---

## 「要素」には、どんな種類があるのか？

| 種類 | 例 | 弱いところ |
|---|---|---|
| <Morph id="f-know" as="span"><ph-key /> 知っている物</Morph> | パスワード、暗証番号 | 漏れる・推測される・使い回される |
| <Morph id="f-have" as="span"><ph-device-mobile /> 持っている物</Morph> | スマートフォン、セキュリティキー | なくす・壊れる |
| <Morph id="f-body" as="span"><ph-fingerprint /> 本人の体</Morph> | 指紋、顔 | 変えられない。ふつうは端末の鍵開けに使う |

<p class="note-line">二段階認証＝この中の<strong>ちがう種類</strong>を二つ組み合わせること。パスワードを二つ聞いても二段階にはならない。</p>

<p class="source">要素の分け方：NIST SP 800-63B "Digital Identity Guidelines: Authentication and Lifecycle Management"。</p>

<!--
本題との関係：付録（表と、変形の見本）
要素には三つの種類があります。知っている物、持っている物、本人の体です。タネの入った端末は「持っている物」です。
次のスライドへ進むと、表の一列目が一枚のカードに集まります（変形の見本）。
-->

---

## 二段階認証は、三つのうち何を使うのか？

<div class="hiro-morph-stage">
  <Card title="ログイン 1 回に、種類のちがう二つ" highlight>
    <div class="hiro-morph-chips">
      <Morph id="f-know" class="hiro-morph-chip"><Icon name="key" :size="44" /><span>知っている物</span></Morph>
      <Morph id="f-have" class="hiro-morph-chip"><Icon name="smartphone" :size="44" /><span>持っている物</span></Morph>
      <Morph id="f-body" class="hiro-morph-chip is-muted"><Icon name="fingerprint" :size="44" /><span>本人の体</span></Morph>
    </div>
  </Card>
</div>

<p class="source">要素の分け方：NIST SP 800-63B。体の特徴は、ふつう端末の鍵を開けるのに使う。</p>

<!--
本題との関係：付録（変形の見本）
表の一列目の三つが、一枚のカードに集まりました。二段階認証は、この中から種類のちがう二つを、1 回のログインで求めます。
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

<p class="takeaway">6 桁の計算は数行。<strong>難しいのは、データの層でタネをどう守るか</strong>。</p>
<p class="source">構成は説明のための架空の一例。ロゴは各社・各プロジェクトの商標。</p>

<!--
本題との関係：付録（技術スタックの見本）
二段階認証のサービスを、層に分けて見ます。クリックするたびに、下の層から一つずつ積み上がります。
6 桁の計算は、認証の層の数行だけです。難しいのは、サービスの側でタネをどう守るかです。これは架空の構成の一例です。
-->

---

## SMS で届く 6 桁は、だれが見ているのか？

<div class="figure short">
  <img src="./img/arxiv-2306.14497-fig2.png" alt="使い捨ての電話番号サイトで公開された SMS の数（1 日あたり）、使われていた番号の数、サイトの数の推移。2021 年 4 月から 2022 年 4 月まで、多くの日で 1 日に 15〜29 万通の SMS が公開されていた" />
</div>
<p class="caption">図：Moreno et al.（2023）"Your Code is 0000: An Analysis of the Disposable Phone Numbers Ecosystem", Fig. 2 より（arXiv:2306.14497, CC BY 4.0）</p>

<p class="takeaway purple">だれでも見られる番号に、1 日 20 万通前後の SMS。<strong>約 8 割が確認コードかリンク</strong>。</p>
<p class="source">「約 8 割」は同じ論文の序論（Introduction）による。図は論文の Fig. 2 をそのまま使った（改変なし）。</p>

<!--
本題との関係：付録（論文の図の見本）
SMS で 6 桁を送る方式は、タネを端末に置く方式とは別物です。出力そのものが、電話番号あてに送られます。
これは、だれでも受信した SMS を見られる「使い捨ての電話番号」のサイトを、1 年間見続けた研究の図です。青い線が 1 日に公開された SMS の数です。
論文によれば、その約 8 割が、確認コードやログイン用のリンクを含んでいました。
-->

---
theme: ../../theme
title: なぜ「いらない仕事」は増えるのか
info: |
  発展途上国の雇用と生徒会の「不要な仕事」をめぐる、発表者（俺）と Claude の対話をまとめたスライド。
author: 村上 大岳
htmlAttrs:
  lang: ja
font: mplus2
layout: cover
transition: view-transition
---

::panel::

<Morph id="group"><Icon name="group" :size="240" /></Morph>

::default::

<p class="eyebrow">Claude との対話から考える</p>

# 「いらない仕事」は<br>なぜ増えるのか

<p class="subtitle">発展途上国の雇用と生徒会——双方の主張を整理する</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">2026 年 12 月</p>

<!--
本題との関係：全体（表紙）
今日は、Claude との対話をもとに「なぜ『いらない仕事』は増えるのか」を話します。
きっかけは「発展途上国って実は先進国より仕事の数が多いよね」という話と、生徒会の無駄な仕事の話です。
私（発表者）の主張と Claude の主張の両方を並べながら、議論がどう深まったかをたどります。
-->

---

## <Morph id="group" as="span"><Icon name="group" :size="40" color="var(--hiro-blue)" /></Morph> 今日の話（対話の流れ）

<ol class="agenda">
  <li><b>途上国は仕事が多い？</b><span>発表者の仮説と、Claude による「量と質」の整理</span></li>
  <li><b>生徒会と途上国の比較</b><span>共通する構造と、Claude が引いた線引き</span></li>
  <li><b>具体例：30 人招集と堂々巡り</b><span>mp3 伝達と、学校・生徒会間の責任のたらい回し</span></li>
  <li><b>ドア係と過剰配置</b><span>雇用の金を超えた「そもそもの話」</span></li>
  <li><b>人がいるから仕事を作る</b><span>両者が一致した構造と、なお残る違い</span></li>
</ol>

<!--
本題との関係：全体（目次）
流れはこの五つです。
まず、発展途上国の「仕事の数」についての仮説と Claude の整理を見ます。
次に、それを生徒会に当てはめたときの食い違いと、mp3 提出の具体例を確認します。
そこから「そもそもの話」へ議論が切り替わり、最後に両者が一致した構造と、なお残る違いをまとめます。
-->

---
layout: ippon
---

途上国は、仕事が**多い**

<!--
本題との関係：主張 1
発端は、私のこの一言でした。「面白い話をすると、発展途上国って実は先進国よりも仕事の数が多いんだよね」。
これに対して、Claude は「当たっている面」と「注意が必要な面」の二つに分けて返してきました。
-->

---

## 途上国は本当に先進国より仕事が多いのか？

<Compare left="当たっている面（量・割合）" right="注意が必要な面（仕事の質）" highlight height="370px">
<template #left>

- **就業率が高い**：働かないと食べられない（ルワンダ等で労働参加率 80% 前後）
- **失業率が低く出る**：失業保険がなく、屋台や日雇いなど何でも始める
- **人手の仕事が多い**：機械化前なので荷物運び・靴磨き・水売りが街にあふれる

</template>
<template #right>

- **約 9 割がインフォーマル就業**：契約や社会保障がなく、収入が低く不安定
- **偽装失業・不完全就業**：数は多くても生産性の低い仕事で時間が埋まる
- **正規雇用と職種の多様性**：安定した企業雇用や専門職は先進国が圧倒的に上

</template>
</Compare>

<p class="takeaway">Claude の整理：<strong>「何かしら仕事がある」では途上国、「良い仕事」では先進国</strong>が上。</p>
<p class="source">数値の目安（労働参加率 80% 前後・インフォーマル就業約 9 割）は、対話内で Claude が提示した一般的知見による。</p>

<!--
本題との関係：主張 1
Claude の主張はこうです。
左が当たっている面です。貧しい国ほど働かないと食べていけないため就業率が高く、失業保険もないので統計上の失業率は低く出ます。機械化が進んでいないぶん、人手でやる仕事も街にあふれています。
一方で右が注意が必要な面です。低所得国では約 9 割が契約や社会保障のないインフォーマル就業と言われ、経済学では偽装失業や不完全就業と呼びます。
つまり量や割合では途上国が上回ることもあるが、良い仕事の数では先進国が上だ、というのが Claude の整理でした。
-->

---

## 生徒会の「無駄な仕事」は途上国と同じなのか？

| 観点 | 発表者（俺）の主張 | Claude の補足・留保 |
|---|---|---|
| 仕事の増え方 | 生徒会は途上国と同じで、不必要な仕事を抱え込んでいる | 人手に対し生産性の低い作業で埋まる（**パーキンソンの法則**） |
| 会議の意味 | 「mp3 で提出」を決めるためだけに人を集めていて意味がわからない | 生徒代表として手続きを重んじ、「聞いてない」不満を減らす面もある |
| 途上国との違い | 不要な仕事を増やす構造は、どちらも同じ | 途上国は生き延びるための仕事。生徒会は必要ないのに増える官僚制に近い |

<p class="takeaway">当初、Claude は<strong>「生活がかかっているか」</strong>で途上国と生徒会を分けて見ていた。</p>
<p class="source">パーキンソンの法則：仕事の量は、与えられた時間と人数を満たすまで膨らむという組織論の経験則（Parkinson, 1955）。</p>

<!--
本題との関係：主張 2
ここで私は話を生徒会につなげました。「生徒会の仕事は無駄な仕事を増やしているにすぎない。発展途上国と同じで、不必要な仕事を抱え込んでいる」と主張しました。
これに対して Claude は、人が余る組織ほど仕事を自分で作り出す「パーキンソンの法則」を挙げて一部同意しつつも、二つの留保をつけました。
一つは、生徒会は代表なので手続きを重んじる面があること。もう一つは、途上国は生き延びるための仕事だが、生徒会は必要ないのに増える官僚制の問題に近いという違いです。
-->

---

## 役員 5 人が決めて、部長 30 人を呼ぶ意味はあったか？

<div class="hiro-lead-pair hiro-middle">
  <BigNumber value="30" unit="人" label="「mp3 で提出」の一言を聞くために集められた部長" count />
  <div class="hiro-aside">
    <p><b>決定は 5 人で完了</b>提出形式を mp3 にすること自体は、役員 5 人で決めて足りる</p>
    <p><b>会議ではなく伝達</b>意見を聞く場のない一方的な説明。LINE なら 1 分で済む</p>
    <p><b>Claude の対処案</b>「無駄だ」と責めるより「みんなの時間を節約できる」と連絡手段の変更を提案する</p>
  </div>
</div>

<p class="takeaway">この具体例では両者が一致。<strong>集める価値があるのは意見調整や質問対応のとき</strong>だけ。</p>

<!--
本題との関係：主張 3
そこで私は具体例を出しました。「5 人くらいの役員が決めて、30 人の部長を呼び出して『mp3 です』と解説した」という話です。
これには Claude も「それは確かに無駄だ」と同意しました。
決めるのは 5 人で足りるのに、伝えるだけで延べ 30 人分の時間を使っている。意見を聞く場でもないので、それは会議ではなく伝達です。
集まる意味があるのは、複雑な質問対応や意見調整、全員の合意が本当に要るときだけ。Claude は「次から連絡だけは LINE にしませんか」と提案する対処案を出しました。
-->

---

## 「知らずに否定」なのか、構造の問題なのか？

<div class="figure">
<svg viewBox="0 0 960 360" style="height:350px; display:block; margin:0 auto" font-family="M PLUS 2, Hiragino Sans, Noto Sans JP, sans-serif" role="img" aria-label="学校側と生徒会側の間で起きる責任の堂々巡りの図。学校側は生徒会管轄と言い、生徒会側は先生に聞いてと言い、部活・生徒が板挟みになる">
  <g v-click="1">
    <rect x="40" y="14" width="880" height="58" rx="8" fill="#f4f6f8" />
    <text x="480" y="50" style="font-size:20px" font-weight="700" fill="#5f6f7c" text-anchor="middle">反論の声：「他人が何をしているかも知らずに、強気で否定している」</text>
  </g>
  <g v-click="2">
    <rect x="60" y="114" width="260" height="104" rx="8" fill="#f4f6f8" />
    <text x="190" y="156" style="font-size:22px" font-weight="800" fill="#18334c" text-anchor="middle">学校側</text>
    <text x="190" y="188" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">部活動の管轄なのに書類を丸投げ</text>
    <rect x="640" y="114" width="260" height="104" rx="8" fill="#fdf6dc" />
    <text x="770" y="156" style="font-size:22px" font-weight="800" fill="#18334c" text-anchor="middle">生徒会側</text>
    <text x="770" y="188" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">権限が曖昧で判断を返せない</text>
  </g>
  <g v-click="3">
    <path class="draw" pathLength="1" d="M336 142 H624 M612 134 L624 142 L612 150" stroke="#1f5f9e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="480" y="130" style="font-size:18px" font-weight="700" fill="#1f5f9e" text-anchor="middle">「それは生徒会管轄だから」</text>
    <path class="draw" pathLength="1" d="M624 192 H336 M348 184 L336 192 L348 200" stroke="#6541a5" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <text x="480" y="218" style="font-size:18px" font-weight="700" fill="#6541a5" text-anchor="middle">「追い込みたくないから先生に聞いて」</text>
  </g>
  <g v-click="4">
    <rect x="140" y="260" width="680" height="82" rx="8" fill="#f4f6f8" />
    <text x="480" y="294" style="font-size:21px" font-weight="800" fill="#18334c" text-anchor="middle">堂々巡りの結果：信用されず、プロジェクトも公約も進まない</text>
    <text x="480" y="324" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">生徒会主導の企画全般で同じ詰まりが起きている（発表者の指摘）</text>
  </g>
</svg>
</div>

<p v-click="4" class="takeaway">批判の矛先は個人の頑張りより、<strong>権限と責任が宙に浮いた構造</strong>にある。</p>

<!--
本題との関係：主張 3
こうした批判をすると、「他人が何をしているかも知らずに否定している」という反論が出ます。
クリックします。しかし発表者は、中身を知ったうえで「もう構造が終わっている」と返しました。
クリックします。学校管轄の部活動なのに、よくわからない書類を生徒会へ提出させる。
クリックします。すると学校側は「生徒会管轄だから」と流し、生徒会側は「不必要に追い込みたくないから先生に聞いて」と返す。完全な堂々巡りです。
クリックします。その結果、周囲から信用されず、生徒会主導のプロジェクトも去年からの公約も進まない。批判しているのは個人の努力ではなく、この構造そのものです。
-->

---
layout: ippon
tone: navy
---

そもそもの話が、**違う**

<!--
本題との関係：主張 4
しかしここで、私は Claude の整理に違和感を覚えました。
「違う、これ、そもそもの話があるんじゃないの」。
ここから対話の軸が大きく動きます。
-->

---

## 途上国の「ドア開け係・案内係」はなぜ置かれるのか？

<ol class="hiro-vflow hiro-large hiro-middle">
  <li v-click="1" class="dim"><Icon name="person" :size="44" /><div><b>発表者の具体例：ドアを開けるだけ・ホテルで案内するだけの係</b><span>自分で開けられるドアや、見ればわかる館内に、わざわざ人が立っている</span></div></li>
  <li v-click="2" class="dim"><Icon name="help" :size="44" /><div><b>Claude の最初の説明：生活がかかっているから生徒会とは別</b><span>人件費の安さや雇用創出・高級感のためであり、生徒会とは別物とした</span></div></li>
  <li v-click="3" class="is-key"><Icon name="lightbulb" :size="44" /><div><b>発表者の反論：「いらない場所に人がいる」構造が本質</b><span>雇用の金の話とは別に、不要な場所へ役目を作る仕組みを見るべき</span></div></li>
</ol>

<!--
本題との関係：主張 4
私は途上国の具体例として、ドアを開けるだけの係や、ホテルで案内するだけの係を挙げました。
クリックします。自分で開けられるドア、見ればわかる館内に、わざわざ人が配置されています。
クリックします。Claude は最初、人件費の安さや雇用創出、高級感のためだと説明し、「途上国のドアマンには生活がかかっているから生徒会とは違う」と分けました。
クリックします。それに対して私は、「雇用の金じゃなくて、いらないところに人が置かれている話だ」と指摘しました。
-->

---

## 「やり方の非効率」から「仕事を作る構造」へ

<Compare left="修正前：手段と生活の話" right="修正後：組織の構造の話" highlight height="350px" class="hiro-large">
<template #left>

- 途上国＝生活のためのお金（雇用対策）
- 生徒会＝集め方が非効率なだけ
- 対策＝LINE 連絡に変えれば済む

</template>
<template #right>

- 途上国＝不要な場所に案内係・ドア係を置く
- 生徒会＝LINE で済むのに 30 人呼ぶ役目を作る
- 本質＝**仕事がある状態そのものが目的化している**

</template>
</Compare>

<p class="takeaway">Claude も見立てを修正。問うべきは連絡手段より、<strong>仕事の存在理由</strong>。</p>

<!--
本題との関係：主張 4, 5
この指摘を受けて、Claude も見立てを修正しました。
左が修正前です。途上国は生活のためのお金、生徒会は集め方が非効率なだけ、だから LINE に変えれば済む、という捉え方でした。
右が修正後です。途上国のホテルでは案内しなくても困らないのに案内係を置き、生徒会では LINE で済むのに 30 人を呼んで解説する役目を作っています。
組織の側から見れば、どちらも「仕事がある状態そのものが目的化している」という点で、構造は同じです。
-->

---
layout: ippon
tone: navy
---

人がいるから、**仕事を作る**

<!--
本題との関係：主張 5
ここが、二人の対話がたどり着いた核心です。
「必要だから人を置く」のではなく、「人がいるから仕事を作る」。順番が逆になっています。
-->

---

## 「必要」と「人」の順番が、逆になっていないか？

<div class="figure">
<svg viewBox="0 0 960 360" style="height:360px; display:block; margin:0 auto" font-family="M PLUS 2, Hiragino Sans, Noto Sans JP, sans-serif" role="img" aria-label="本来の順番と逆転した構造の対比図。本来は必要な仕事から人を置くが、逆転すると人がいるから仕事を後付けで作る">
  <g v-click="1">
    <text x="40" y="42" style="font-size:20px" font-weight="800" fill="#5f6f7c">本来の順番</text>
    <rect x="40" y="58" width="240" height="72" rx="8" fill="#f4f6f8" />
    <text x="160" y="101" style="font-size:21px" font-weight="700" fill="#18334c" text-anchor="middle">必要な仕事がある</text>
    <path d="M294 94 H352 M342 86 L352 94 L342 102" stroke="#8a97a3" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="366" y="58" width="240" height="72" rx="8" fill="#f4f6f8" />
    <text x="486" y="101" style="font-size:21px" font-weight="700" fill="#18334c" text-anchor="middle">必要な人数を置く</text>
    <path d="M620 94 H678 M668 86 L678 94 L668 102" stroke="#8a97a3" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="692" y="58" width="228" height="72" rx="8" fill="#f4f6f8" />
    <text x="806" y="101" style="font-size:21px" font-weight="700" fill="#18334c" text-anchor="middle">成果が増える</text>
  </g>
  <g v-click="2">
    <text x="40" y="198" style="font-size:20px" font-weight="800" fill="#1f5f9e">逆転した構造（途上国の過剰配置・生徒会）</text>
    <rect x="40" y="214" width="240" height="80" rx="8" fill="#fdf6dc" />
    <text x="160" y="250" style="font-size:21px" font-weight="800" fill="#18334c" text-anchor="middle">人がすでにいる</text>
    <text x="160" y="278" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">役員・配置された人員</text>
  </g>
  <g v-click="3">
    <path class="draw" pathLength="1" d="M294 254 H352 M342 246 L352 254 L342 262" stroke="#1f5f9e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="366" y="214" width="240" height="80" rx="8" fill="#fdf6dc" />
    <text x="486" y="250" style="font-size:21px" font-weight="800" fill="#18334c" text-anchor="middle">仕事を後付けで作る</text>
    <text x="486" y="278" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">ドア係・30人呼び出し</text>
  </g>
  <g v-click="4">
    <path class="draw" pathLength="1" d="M620 254 H678 M668 246 L678 254 L668 262" stroke="#1f5f9e" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="692" y="214" width="228" height="80" rx="8" fill="#f4f6f8" />
    <text x="806" y="250" style="font-size:21px" font-weight="800" fill="#6541a5" text-anchor="middle">成果は増えない</text>
    <text x="806" y="278" style="font-size:17px" fill="#5f6f7c" text-anchor="middle">時間と手間だけ消える</text>
  </g>
</svg>
</div>

<p v-click="4" class="takeaway">LINE で効率化しても、<strong>「役員に仕事が足りない」</strong>という根っこの構造は残る。</p>

<!--
本題との関係：主張 5
図にすると、この違いがはっきりします。
クリックします。本来の順番は、必要な仕事が先にあって、そこに必要な人数を置き、成果が増える流れです。
クリックします。ところが逆転すると、まず人がすでにいます。生徒会の役員や、ホテルに配置された人員です。
クリックします。すると「何かやっている状態」を作るために、ドアを開けるだけ、30 人を呼んで解説するだけ、といった仕事が後付けで作られます。
クリックします。結果として成果はほとんど増えず、時間と手間だけが使われます。だから mp3 の連絡を LINE に変えても、役員に仕事が足りないという根っこの問題は残ります。
-->

---

## 対話から何が言えて、何が残るのか

<p class="summary">いらない仕事が増えるのは、手段が非効率だからではなく、<strong>人がいるから仕事を作る</strong>という逆転が起きているから。</p>

<Row height="340px" class="hiro-large">
  <Card compare title="両者が一致したこと" highlight>

  - 途上国の過剰配置と生徒会は「人→仕事」の逆転が共通
  - 30 人招集や責任の堂々巡りは、成果も信用も生まない
  - 連絡を効率化しても「仕事を作る構造」は消えない

  </Card>
  <Card compare title="Claude が残した視点・論点">

  - 途上国のインフォーマル就業全体は生活基盤でもあり、過剰配置とは分けて考える
  - 生徒会は手続きや代表性とのバランス、役員数の設計が課題

  </Card>
</Row>

<!--
本題との関係：本題（まとめ）
まとめです。いらない仕事が増えるのは、手段が非効率だからではなく、「人がいるから仕事を作る」という逆転が起きているからです。
左が、発表者と Claude の対話で一致した点です。途上国のホテルの過剰配置と生徒会は構造が共通しており、30 人を呼ぶ mp3 解説は伝達にすぎず、連絡手段を効率化するだけでは根っこの構造は消えません。
右が、違いと残る論点です。途上国のインフォーマル就業には生活を支える面があり、単純に切り捨てるわけにはいきません。一方、生徒会では手続きの納得感と、そもそも役員の人数や役割をどう設計するかが課題として残ります。
-->

---
layout: cover-image
---

::image::

<img src="./img/cover-pattern.svg" alt="" />

::default::

<p class="eyebrow">まとめ ・ Claude との対話</p>

# その仕事は、必要だから<br>あるのか？

<p class="subtitle">「人がいるから作っていないか」を問い直す</p>

<p class="author"><strong>村上 大岳</strong></p>
<p class="meta">資料：slides/unnecessary-jobs/</p>

<!--
本題との関係：全体（締め）
発表は以上です。「この仕事は、本当に必要だからあるのか、それとも人がいるから作っていないか」。身近な組織や社会の仕事を見るときの視点として、持ち帰ってもらえたらうれしいです。
-->

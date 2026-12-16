<!--
  ippon：文字だけの 1 枚。画面の真ん中に、大きな一言だけを置く。
    ---
    layout: ippon
    size: xl          # l（大、既定）・xl（特大）
    tone: navy        # light（白地に紺、既定）・navy（紺地に白）
    sub: 2 行目（任意。ふだんは使わない）。本文の 6〜7 割の大きさ・同じ色で出る
                      小さな灰色の注釈は付けない。言うなら sub で大きく、言わないなら消す
                      （caption: も同じ扱い。前の書き方の名残）
    ---

    パスワードは、**漏れる**。
  見出し・要点・ページ番号は出さない。一言は 20 字くらいまで。**太字** は差し色で、一段太く少し大きくなる。強調は 1 か所だけ。
-->
<script setup>
defineProps({
  size: { type: String, default: 'l' },
  tone: { type: String, default: 'light' },
  sub: { type: String, default: '' },
  caption: { type: String, default: '' },
})
</script>

<template>
  <div class="slidev-layout ippon" :class="[`size-${size}`, `tone-${tone}`]">
    <div class="ippon-main">
      <slot />
    </div>
    <p v-if="sub || caption" class="ippon-caption">{{ sub || caption }}</p>
  </div>
</template>

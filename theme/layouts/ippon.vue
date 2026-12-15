<!--
  ippon：文字だけの 1 枚。画面の真ん中に、大きな一言だけを置く。
    ---
    layout: ippon
    size: xl          # l（大、既定）・xl（特大）
    tone: navy        # light（白地に紺、既定）・navy（紺地に白）
    caption: 下に小さく 1 行（任意）
    ---

    パスワードは、**漏れる**。
  見出しの線・要点の帯・ページ番号は出さない。一言は 20 字くらいまで。**太字** は差し色になる。
-->
<script setup>
defineProps({
  size: { type: String, default: 'l' },
  tone: { type: String, default: 'light' },
  caption: { type: String, default: '' },
})
</script>

<template>
  <div class="slidev-layout ippon" :class="[`size-${size}`, `tone-${tone}`]">
    <div class="ippon-main">
      <slot />
    </div>
    <p v-if="caption" class="ippon-caption">{{ caption }}</p>
  </div>
</template>

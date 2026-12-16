<!--
  ippon-image：画像だけの 1 枚。写真・図・スクリーンショットを 1 つだけ大きく置き、下に小さな注釈を 1 行。
    ---
    layout: ippon-image
    image: ./img/two-factor.svg     # 発表フォルダの img/ の画像（http の URL も可）
    fit: contain                    # contain（中央に大きく、既定）・cover（画面いっぱい。端は切れる）
    caption: 図：自作。または「図：<著者>（<年>）<論文名>, Fig. N より」
    ---
  本文は書かなくてよい（書いたら画像の上に重ねず、注釈の上に小さく出る）。
  見出し・要点の帯・ページ番号は出さない。画像の出どころは caption に書く。
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  image: { type: String, default: '' },
  fit: { type: String, default: 'contain' },
  caption: { type: String, default: '' },
  alt: { type: String, default: '' },
})

// 発表フォルダの img/ を拾う（Slidev の root は slides.md のフォルダ）。frontmatter の './img/x.png' をビルド後の URL に直す
const local = import.meta.glob('/img/*.{png,jpg,jpeg,gif,webp,svg,avif}', { eager: true, query: '?url', import: 'default' })
const src = computed(() => {
  const p = props.image.trim()
  if (!p || /^(https?:|data:)/.test(p)) return p
  const key = '/' + p.replace(/^\.?\//, '')
  return local[key] ?? p
})
</script>

<template>
  <div class="slidev-layout ippon-image" :class="`fit-${fit}`">
    <div class="ippon-image-frame">
      <img v-if="src" :src="src" :alt="alt || caption" />
      <div v-else class="ippon-image-missing">image: に img/ の画像を書く</div>
    </div>
    <div v-if="$slots.default || caption" class="ippon-image-foot">
      <div v-if="$slots.default" class="ippon-image-text"><slot /></div>
      <p v-if="caption" class="ippon-image-caption">{{ caption }}</p>
    </div>
  </div>
</template>

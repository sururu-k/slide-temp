<!--
  全スライドの下：進み具合のバーとページ番号。表紙（cover・cover-image）・章の扉（section）・文字だけの 1 枚（ippon）では出さない。
  フォントの切り替え（headmatter の font:）もここで <html data-hiro-font> に入れる。
  data-page / data-total は scripts/check.cjs が枚数を知るのに使う。消さない。
-->
<script setup>
import { computed } from 'vue'
import { configs, useNav } from '@slidev/client'

// フォント：headmatter の font: mplus2 | noto | meiryo（既定 mplus2）。CSS の [data-hiro-font] で切り替える
const FONTS = ['mplus2', 'noto', 'meiryo']
if (typeof document !== 'undefined')
  document.documentElement.dataset.hiroFont = FONTS.includes(configs.font) ? configs.font : 'mplus2'

const { currentPage, total, currentLayout } = useNav()
const visible = computed(() => !['cover', 'cover-image', 'section', 'end', 'ippon', 'ippon-image'].includes(currentLayout.value))
const width = computed(() => `${total.value ? (currentPage.value / total.value) * 100 : 0}%`)
</script>

<template>
  <div class="hiro-bottom" :data-page="currentPage" :data-total="total">
    <template v-if="visible">
      <div class="hiro-progress-track" />
      <div class="hiro-progress" :style="{ width }" />
      <div class="hiro-pageno">{{ currentPage }} / {{ total }}</div>
    </template>
  </div>
</template>

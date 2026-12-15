<!--
  全スライドの下：進み具合のバーとページ番号。表紙（cover）・章の扉（section）・文字だけの 1 枚（ippon）では出さない。
  data-page / data-total は scripts/check.cjs が枚数を知るのに使う。消さない。
-->
<script setup>
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { currentPage, total, currentLayout } = useNav()
const visible = computed(() => !['cover', 'section', 'end', 'ippon'].includes(currentLayout.value))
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

<!--
  Compare：二つを比べる。左 → 右 の 2 枚のカードと、間の矢印をまとめて置く。
    <Compare left="これまで" left-caption="…" right="これから" right-caption="…" label="置き換える">
      <template #left>左の中身</template>
      <template #right>右の中身</template>
    </Compare>
  highlight：薄い黄色にする側。right（既定）・left・none。「答え」の側に付ける。
  height：カードの高さ（例 "360px"）。
-->
<script setup>
import Card from './Card.vue'
import FlowArrow from './FlowArrow.vue'

defineProps({
  left: { type: String, default: '' },
  leftCaption: { type: String, default: '' },
  right: { type: String, default: '' },
  rightCaption: { type: String, default: '' },
  label: { type: String, default: '' },
  highlight: { type: String, default: 'right' },
  height: { type: String, default: '' },
})
</script>

<template>
  <div class="hiro-row hiro-compare" :style="height ? { height } : undefined">
    <Card compare :title="left" :caption="leftCaption" :highlight="highlight === 'left'">
      <slot name="left" />
    </Card>
    <FlowArrow :label="label" />
    <Card compare :title="right" :caption="rightCaption" :highlight="highlight === 'right'">
      <slot name="right" />
    </Card>
  </div>
</template>

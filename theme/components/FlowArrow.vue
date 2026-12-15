<!--
  FlowArrow：カードの間の矢印。色は青（オレンジにしない）。
  名前を Arrow にしないこと：Slidev に同じ名前の部品（座標で描く矢印）があり、そちらが使われる。
    <FlowArrow />  <FlowArrow dir="down" />  <FlowArrow label="置き換える" />
  dir：right（既定）・left・down
  v-click を付けると、出るときに線が伸びる（<FlowArrow v-click />）。
-->
<script setup>
defineProps({
  dir: { type: String, default: 'right' },
  label: { type: String, default: '' },
})
</script>

<template>
  <div class="hiro-arrow" :class="dir" aria-hidden="true">
    <span v-if="label" class="hiro-arrow-label">{{ label }}</span>
    <svg v-if="dir === 'down'" class="v" viewBox="0 0 22 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <line x1="11" y1="3" x2="11" y2="46" pathLength="1" />
      <polyline points="3,37 11,47 19,37" pathLength="1" />
    </svg>
    <svg v-else viewBox="0 0 52 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <line x1="3" y1="11" x2="46" y2="11" pathLength="1" />
      <polyline points="37,3 47,11 37,19" pathLength="1" />
    </svg>
  </div>
</template>

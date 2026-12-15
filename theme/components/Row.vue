<!--
  Row：カードと矢印を横に並べる入れ物。カードは同じ幅・同じ高さになる。
    <Row>
      <Card title="A">…</Card>
      <FlowArrow />
      <Card title="B" highlight>…</Card>
    </Row>
  height：行の高さ（例 "380px"）。図を大きく見せたいときに決める。
-->
<script setup>
defineProps({
  height: { type: String, default: '' },
})
</script>

<template>
  <div class="hiro-row" :style="height ? { height } : undefined">
    <slot />
  </div>
</template>

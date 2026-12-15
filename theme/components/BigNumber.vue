<!--
  BigNumber：数字を大きく見せる。何を数えたかを label に必ず書く。
    <BigNumber value="30" unit="秒" label="コードが変わる間隔" />
-->
<script setup>
defineProps({
  value: { type: [String, Number], required: true },
  unit: { type: String, default: '' },
  label: { type: String, default: '' },
})
</script>

<template>
  <div class="hiro-big">
    <div><span class="value">{{ value }}</span><span v-if="unit" class="unit">{{ unit }}</span></div>
    <p v-if="label" class="label">{{ label }}</p>
  </div>
</template>

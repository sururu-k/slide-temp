<!--
  section：章の扉。紺の面に章番号を特大の数字で置き、白地の帯に章名を書く。
    ---
    layout: section
    no: 02
    ---
    # 章名
    一言（任意）
  章の切り替わりにだけ使う。短い発表では ippon で足りる。
-->
<script setup>
defineProps({ no: { type: [String, Number], default: '' } })
</script>

<template>
  <div class="slidev-layout section hiro-section">
    <p v-if="no !== ''" class="hiro-section-no">{{ String(no).padStart(2, '0') }}</p>
    <div class="hiro-section-band"><slot /></div>
  </div>
</template>

<!--
  Card：角の丸い薄い灰色の枠。上に太字の見出し、中に白い内側の枠、下に小さな灰色の説明。
    <Card title="見出し" caption="説明（1 行）" highlight>中身（図・短い文）</Card>
  highlight：対比の「答え」の側だけに付ける（薄い黄色の地）。1 枚に 1 つまで。
  plain：内側の白い枠を消す（中身が表や大きな数字のとき）。
  center：中身を中央に寄せる。
-->
<script setup>
defineProps({
  title: { type: String, default: '' },
  caption: { type: String, default: '' },
  highlight: { type: Boolean, default: false },
  plain: { type: Boolean, default: false },
  center: { type: Boolean, default: false },
})
</script>

<template>
  <div class="hiro-card" :class="{ 'is-highlight': highlight, plain }">
    <p v-if="title" class="hiro-card-title">{{ title }}</p>
    <div class="hiro-card-body" :class="{ 'center-body': center }">
      <slot />
    </div>
    <p v-if="caption" class="hiro-card-caption">{{ caption }}</p>
  </div>
</template>

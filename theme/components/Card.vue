<!--
  Card：まとまり 1 つ。既定は枠なし・塗りなしで、上に太字の見出し、下に小さな灰色の説明。余白で区切る。
    <Card title="見出し" caption="説明（1 行）" highlight>中身（図・短い文）</Card>
  compare：対比の見た目（薄い灰色の枠と、内側の白い面）。二つを比べるときだけ。Compare は自動でこれになる。
  highlight：「答え」の側だけに付ける（薄い黄色の地）。1 枚に 1 つまで。
  plain：compare のときに内側の白い面を消す（中身が表や大きな数字のとき）。
  center：中身を中央に寄せる。
-->
<script setup>
defineProps({
  title: { type: String, default: '' },
  caption: { type: String, default: '' },
  highlight: { type: Boolean, default: false },
  plain: { type: Boolean, default: false },
  compare: { type: Boolean, default: false },
  center: { type: Boolean, default: false },
})
</script>

<template>
  <div class="hiro-card" :class="{ 'is-highlight': highlight, plain, 'is-compare': compare }">
    <p v-if="title" class="hiro-card-title">{{ title }}</p>
    <div class="hiro-card-body" :class="{ 'center-body': center }">
      <slot />
    </div>
    <p v-if="caption" class="hiro-card-caption">{{ caption }}</p>
  </div>
</template>

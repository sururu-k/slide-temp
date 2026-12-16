<!--
  cover-image：表紙（写真）。左 6 割に写真を敷き、右に題名を置く。
    ---
    layout: cover-image
    ---
    ::image::
    <img src="./img/cover.jpg" alt="" />     ← img/ の画像（ビルドで一緒に出る）
    ::default::
    # 題名 …（cover と同じ）
  ::image:: を書かないとき、または frontmatter の image:（http の URL）もないときは、紺の面になる。
  写真は出どころとライセンスを img/README.md（論文の図なら img/figures.json）に書く。
-->
<script setup>
const props = defineProps({ image: { type: String, default: '' } })
</script>

<template>
  <div class="slidev-layout cover cover-image hiro-split">
    <div class="hiro-split-panel is-image" :style="props.image ? { backgroundImage: `url(${props.image})` } : {}">
      <slot name="image" />
    </div>
    <div class="hiro-split-main"><slot /></div>
  </div>
</template>

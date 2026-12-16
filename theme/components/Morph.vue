<!--
  Morph：次のスライドの同じ id の要素へ、位置・大きさを変えながら滑らかにつなぐ（PowerPoint の「変形」）。
    前のスライドの frontmatter に transition: view-transition を書き、
    前後のスライドに同じ id の <Morph> を 1 つずつ置く。
      <Morph id="lock"><Icon name="lock" :size="200" /></Morph>
      <Morph id="lock" as="span"><Icon name="lock" :size="40" /></Morph>
  1 枚の中で同じ id は 1 つだけ。view-transition に対応しないブラウザでは fade になる。
  動きを減らす設定（prefers-reduced-motion）では、動かさずに切り替える。
-->
<script setup>
const props = defineProps({
  id: { type: String, required: true },
  as: { type: String, default: 'div' },
})
const name = `hiro-morph-${props.id.replace(/[^A-Za-z0-9_-]/g, '-')}`
</script>

<template>
  <component :is="as" class="hiro-morph" :class="{ 'is-inline': as === 'span' }" :style="{ viewTransitionName: name }">
    <slot />
  </component>
</template>

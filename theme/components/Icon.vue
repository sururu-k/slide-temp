<!--
  Icon：theme/icons/ に同梱したアイコンを名前で出す（ネットにつながらなくても出る）。
    <Icon name="lock" />                    Material Symbols（色は文字の色。color で変える）
    <Icon name="logo:rust" size="48px" />   技術のロゴ（ロゴの色のまま）
  size：大きさ（既定 1.2em。数字なら px）
  color：Material Symbols の色（例 "var(--hiro-blue)"）
  label：意味のあるアイコンなら読み上げ用の名前。飾りなら省く
  同梱していない名前は、頭文字の丸で出す。足すときは theme/icons/LICENSES.md を見る。
  Slidev の <carbon-xxx /> <ph-xxx /> も使える（こちらは Slidev が持っているアイコン集）。
-->
<script setup>
import { computed } from 'vue'

const material = import.meta.glob('../icons/material/*.svg', { query: '?raw', import: 'default', eager: true })
const logos = import.meta.glob('../icons/logos/*.svg', { query: '?url', import: 'default', eager: true })

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [String, Number], default: '1.2em' },
  color: { type: String, default: '' },
  label: { type: String, default: '' },
})

const parsed = computed(() => {
  const i = props.name.indexOf(':')
  const set = i < 0 ? 'material' : props.name.slice(0, i)
  const id = i < 0 ? props.name : props.name.slice(i + 1)
  return { set: set === 'logo' || set === 'logos' ? 'logos' : 'material', id }
})
const svg = computed(() => parsed.value.set === 'material' ? material[`../icons/material/${parsed.value.id}.svg`] : null)
const url = computed(() => parsed.value.set === 'logos' ? logos[`../icons/logos/${parsed.value.id}.svg`] : null)
const sz = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <span
    class="hiro-icon"
    :style="{ width: sz, height: sz, color: color || undefined }"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <span v-if="svg" class="hiro-icon-svg" v-html="svg" />
    <img v-else-if="url" :src="url" alt="">
    <span v-else class="hiro-icon-missing">{{ parsed.id.slice(0, 1).toUpperCase() }}</span>
  </span>
</template>

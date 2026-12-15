<!--
  BigNumber：数字を大きく見せる。何を数えたかを label に必ず書く。
    <BigNumber value="30" unit="秒" label="コードが変わる間隔" />
    <BigNumber value="1,000,000" label="…" count />   ← 出たときに 0 から数え上がる
  count：数え上がる（0.9 秒）。v-click の中なら、出たときに始まる。PDF・check・動きを減らす設定では最後の数のまま
-->
<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import { isStill } from '../utils/motion.js'

const props = defineProps({
  value: { type: [String, Number], required: true },
  unit: { type: String, default: '' },
  label: { type: String, default: '' },
  count: { type: Boolean, default: false },
})

const { $renderContext } = useSlideContext()
const el = ref(null)
const target = computed(() => Number(String(props.value).replace(/,/g, '')))
const comma = computed(() => String(props.value).includes(','))
const shown = ref(null)
let raf = 0

function fmt(v) {
  return comma.value ? Math.round(v).toLocaleString('en-US') : String(Math.round(v))
}

onMounted(() => {
  if (!props.count || Number.isNaN(target.value) || isStill($renderContext.value)) return
  shown.value = fmt(0)
  let start = 0
  const tick = (t) => {
    const node = el.value
    const visible = node && !node.closest('.slidev-vclick-hidden') && node.closest('.slidev-page')?.classList.contains('slidev-page-active') !== false
    if (!start) {
      if (!visible) { shown.value = fmt(0); raf = requestAnimationFrame(tick); return }
      start = t
    }
    const p = Math.min(1, (t - start) / 900)
    shown.value = fmt(target.value * (1 - (1 - p) ** 3))
    if (p < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
})
onUnmounted(() => cancelAnimationFrame(raf))
</script>

<template>
  <div ref="el" class="hiro-big">
    <div><span class="value">{{ shown ?? value }}</span><span v-if="unit" class="unit">{{ unit }}</span></div>
    <p v-if="label" class="label">{{ label }}</p>
  </div>
</template>

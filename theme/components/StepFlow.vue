<!--
  StepFlow：手順を横に並べ、今の段だけを強調して 1 段ずつ進める。
  上の細い線の下に、今の段の説明（①②…）が出る。前の段はふつう、先の段は薄い。今の段へ点が流れる。
    <StepFlow :at="1" :steps="[
      { icon: 'password', title: 'パスワード', caption: '知っている物', note: 'まずパスワードを打つ' },
      { icon: 'smartphone', title: '6 桁', caption: '持っている物', note: '次に端末の 6 桁を打つ' },
    ]" />
  steps：{ icon, title, caption, note }。icon は Icon の name（logo:… も可）
  at：2 段目に進むクリックの番号（既定 1）。段の数 − 1 回クリックする。ほかの v-click と番号をずらす
  autoplay：ミリ秒。付けるとクリックを使わず、自動で 1 段ずつ回る（発表中だけ。PDF や check では最後の段）
-->
<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useSlideContext } from '@slidev/client'
import Icon from './Icon.vue'
import { isStill } from '../utils/motion.js'

const props = defineProps({
  steps: { type: Array, required: true },
  at: { type: Number, default: 1 },
  autoplay: { type: Number, default: 0 },
})

const { $clicks, $renderContext } = useSlideContext()
const n = computed(() => props.steps.length)
const playing = ref(false)
const auto = ref(0)
let timer = null

onMounted(() => {
  if (props.autoplay > 0 && !isStill($renderContext.value)) {
    playing.value = true
    timer = setInterval(() => { auto.value = (auto.value + 1) % n.value }, props.autoplay)
  }
})
onUnmounted(() => { if (timer) clearInterval(timer) })

const cur = computed(() => {
  if (props.autoplay > 0) return playing.value ? auto.value : n.value - 1
  const c = $clicks.value - props.at + 1
  return Math.max(0, Math.min(n.value - 1, c))
})
const mark = (i) => String.fromCharCode(0x2460 + i)
</script>

<template>
  <div class="hiro-steps">
    <div class="hiro-steps-note">
      <Transition name="hiro-note" mode="out-in">
        <p :key="cur"><b>{{ mark(cur) }}</b> {{ steps[cur].note || steps[cur].title }}</p>
      </Transition>
    </div>
    <div class="hiro-steps-row">
      <template v-for="(s, i) in steps" :key="i">
        <div v-if="i > 0" class="hiro-steps-link" :class="{ done: i <= cur, active: i === cur }">
          <svg viewBox="0 0 60 16" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="2" y1="8" x2="54" y2="8" /><polyline points="48,3 56,8 48,13" />
          </svg>
          <span v-if="i === cur" class="hiro-steps-dot" />
        </div>
        <div class="hiro-step" :class="{ current: i === cur, done: i < cur, todo: i > cur }">
          <Icon :name="s.icon" size="60px" color="var(--hiro-navy)" />
          <p class="t">{{ s.title }}</p>
          <p v-if="s.caption" class="c">{{ s.caption }}</p>
        </div>
      </template>
    </div>
    <template v-if="!autoplay">
      <span v-for="k in steps.length - 1" :key="`m${k}`" v-click="at + k - 1" class="hiro-steps-marker" />
    </template>
  </div>
</template>

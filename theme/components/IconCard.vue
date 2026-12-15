<!--
  IconCard：上に大きなアイコン、下に短い文のカード（Card と同じ枠）。
    <IconCard icon="key" title="知っている物" caption="パスワード・暗証番号" />
    <IconCard icon="logo:github" title="GitHub" highlight>中に短い文も書ける</IconCard>
  icon：Icon の name と同じ。icon-size：大きさ（既定 64px）。icon-color：色（既定 紺）
  v-click・class="dim" も付けられる（Card と同じ）。
-->
<script setup>
import Card from './Card.vue'
import Icon from './Icon.vue'

defineProps({
  icon: { type: String, required: true },
  iconSize: { type: [String, Number], default: '64px' },
  iconColor: { type: String, default: 'var(--hiro-navy)' },
  title: { type: String, default: '' },
  caption: { type: String, default: '' },
  highlight: { type: Boolean, default: false },
})
</script>

<template>
  <Card :title="title" :caption="caption" :highlight="highlight" center>
    <Icon :name="icon" :size="iconSize" :color="iconColor" class="hiro-iconcard-icon" />
    <div v-if="$slots.default" class="hiro-iconcard-text"><slot /></div>
  </Card>
</template>

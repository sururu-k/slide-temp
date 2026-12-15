<!--
  TechStack：技術のロゴと名前のチップを横に並べる。
    <TechStack :items="['python', 'typescript', 'rust']" />
    <TechStack :items="['docker', { name: 'lean', label: 'Lean 4' }]" :at="1" />
  items：名前（theme/icons/logos/ のファイル名）か { name, label }。ロゴがない名前は頭文字の丸で出す
  at：この番号のクリックから 1 つずつ出す（at、at+1、…）。省くと最初から全部出す
  size：m（既定）・l
  title：左に小さく付ける見出し（例「言語」）
-->
<script setup>
import { computed } from 'vue'
import Icon from './Icon.vue'

const LABELS = {
  rust: 'Rust', typescript: 'TypeScript', javascript: 'JavaScript', python: 'Python', go: 'Go',
  nodejs: 'Node.js', react: 'React', vue: 'Vue', docker: 'Docker', github: 'GitHub',
  ethereum: 'Ethereum', solidity: 'Solidity', webassembly: 'WebAssembly', cloudflare: 'Cloudflare',
  postgresql: 'PostgreSQL', lean: 'Lean',
}

const props = defineProps({
  items: { type: Array, required: true },
  at: { type: Number, default: null },
  size: { type: String, default: 'm' },
  title: { type: String, default: '' },
})

const list = computed(() => props.items.map((it) => {
  const name = typeof it === 'string' ? it : it.name
  const label = typeof it === 'string' ? (LABELS[it] || it) : (it.label || LABELS[it.name] || it.name)
  return { name, label }
}))
</script>

<template>
  <div class="hiro-stack" :class="`size-${size}`">
    <span v-if="title" class="hiro-stack-title">{{ title }}</span>
    <template v-if="at === null">
      <span v-for="it in list" :key="it.name" class="hiro-chip">
        <Icon :name="`logo:${it.name}`" size="1.5em" /><span>{{ it.label }}</span>
      </span>
    </template>
    <template v-else>
      <span v-for="(it, i) in list" :key="it.name" v-click="at + i" class="hiro-chip">
        <Icon :name="`logo:${it.name}`" size="1.5em" /><span>{{ it.label }}</span>
      </span>
    </template>
  </div>
</template>

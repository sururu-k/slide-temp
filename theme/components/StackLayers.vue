<!--
  StackLayers：技術スタックの図。層（画面・サーバー・データ・基盤など）ごとに、使う技術のロゴを並べる。
    <StackLayers :at="1" :layers="[
      { name: '画面', note: 'ブラウザで動く', items: ['react', 'typescript'] },
      { name: 'サーバー', note: 'API と認証', items: ['nodejs'] },
      { name: 'データ', items: ['postgresql'] },
      { name: '基盤', items: ['docker', 'cloudflare'] },
    ]" />
  layers：上から順に書く（上＝利用者に近い層）。items は TechStack と同じ（名前か { name, label }）
  at：この番号のクリックから、下の層（基盤）から 1 層ずつ積み上がる。省くと最初から全部出す
  accent：強調する層の名前（その層だけ薄い黄色。Week 6 風の「答え」の色）
-->
<script setup>
import TechStack from './TechStack.vue'

const props = defineProps({
  layers: { type: Array, required: true },
  at: { type: Number, default: null },
  accent: { type: String, default: '' },
})
const clickOf = (i) => (props.at === null ? undefined : props.at + (props.layers.length - 1 - i))
</script>

<template>
  <div class="hiro-layers">
    <template v-for="(l, i) in layers" :key="l.name">
      <div v-if="at === null" class="hiro-layer" :class="{ accent: l.name === accent }">
        <div class="hiro-layer-name"><strong>{{ l.name }}</strong><span v-if="l.note">{{ l.note }}</span></div>
        <TechStack :items="l.items" />
      </div>
      <div v-else v-click="clickOf(i)" class="hiro-layer" :class="{ accent: l.name === accent }">
        <div class="hiro-layer-name"><strong>{{ l.name }}</strong><span v-if="l.note">{{ l.note }}</span></div>
        <TechStack :items="l.items" />
      </div>
    </template>
  </div>
</template>

<style>
.hiro-layers { display: flex; flex-direction: column; gap: 10px; }
.hiro-layer {
  display: grid; grid-template-columns: 230px 1fr; align-items: center; gap: 18px;
  padding: 12px 20px; border: 0; border-bottom: 1px solid #e3e6ea; border-radius: 0; background: none;
}
.hiro-layer.accent { background: #fffbea; border-radius: 12px; border-bottom-color: transparent; }
.hiro-layer-name { display: flex; flex-direction: column; line-height: 1.3; }
.hiro-layer-name strong { color: var(--hiro-navy, #18334c); font-size: 22px; }
.hiro-layer-name span { color: #6b7785; font-size: 15px; }
.hiro-layer .hiro-stack { margin: 0; }
</style>

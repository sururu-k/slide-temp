<!--
  cover：表紙。左 6 割を紺の面にし、右に題名を置く（Office のスライドのテンプレートの形）。
    ---
    layout: cover
    ---
    ::panel::                    ← 紺の面に置く物（任意。アイコン・ロゴ・一言）
    <Icon name="lock" :size="220" />
    ::default::
    <p class="eyebrow">会の名前</p>
    # 題名
    <p class="subtitle">副題</p>
    <p class="author">名前</p>
    <p class="meta">日付・会場</p>
  ::panel:: を書かないときは、紺の面だけになる。
-->
<template>
  <div class="slidev-layout cover hiro-split">
    <div class="hiro-split-panel"><slot name="panel" /></div>
    <div class="hiro-split-main"><slot /></div>
  </div>
</template>

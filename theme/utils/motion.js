// 動きを止めるかどうか。止めるのは次のとき：
// - 動きを減らす設定（prefers-reduced-motion: reduce）
// - 印刷・書き出し・一覧など、スライドの再生でない描画（renderContext が 'slide' でない）
// - scripts/check.cjs と export-pdf.cjs が撮るとき（window.__hiroStill を立てる）
export function isStill(renderContext) {
  if (typeof window === 'undefined') return true
  if (window.__hiroStill) return true
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  if (renderContext && renderContext !== 'slide') return true
  return false
}

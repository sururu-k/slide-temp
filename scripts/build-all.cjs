#!/usr/bin/env node
/*
 * 全部の発表をビルドして、GitHub Pages に出す形（dist/）にまとめる。
 *   BASE=/slide-temp/ node scripts/build-all.cjs [--out dist] [--no-template]
 * - slides/<名前>/slides.md を dist/<名前>/ に（base は ${BASE}<名前>/）
 * - template/slides.md も見本として dist/template/ に（--no-template で出さない）
 * - dist/index.html に一覧を書く
 * BASE はリポジトリ名（GitHub Pages の URL の /<リポジトリ名>/）。手元で見るだけなら省略してよい（/）。
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const OUT = path.resolve(outIdx >= 0 ? args[outIdx + 1] : path.join(ROOT, 'dist'));
const withTemplate = !args.includes('--no-template');
let BASE = process.env.BASE || '/';
if (!BASE.startsWith('/')) BASE = '/' + BASE;
if (!BASE.endsWith('/')) BASE += '/';

const bin = process.env.SLIDEV_BIN || path.join(ROOT, 'node_modules', '.bin', process.platform === 'win32' ? 'slidev.cmd' : 'slidev');
if (!fs.existsSync(bin)) {
  console.error(`slidev が見つからない：${bin}\n先に npm install する（または SLIDEV_BIN に slidev の場所を入れる）。`);
  process.exit(2);
}

const decks = [];
const slidesDir = path.join(ROOT, 'slides');
if (fs.existsSync(slidesDir)) {
  for (const name of fs.readdirSync(slidesDir).sort()) {
    const md = path.join(slidesDir, name, 'slides.md');
    if (fs.existsSync(md)) decks.push({ name, md });
  }
}
if (withTemplate) decks.push({ name: 'template', md: path.join(ROOT, 'template', 'slides.md') });
if (!decks.length) { console.error('ビルドする発表がない。'); process.exit(1); }

function headmatter(md) {
  const s = fs.readFileSync(md, 'utf-8');
  const m = s.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const get = (k) => {
    const r = m && m[1].match(new RegExp(`^${k}:\\s*(.+)$`, 'm'));
    return r ? r[1].trim().replace(/^['"]|['"]$/g, '') : '';
  };
  return { title: get('title'), author: get('author') };
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const built = [];
for (const d of decks) {
  const out = path.join(OUT, d.name);
  const base = `${BASE}${d.name}/`;
  console.log(`\n== ${d.name}（base ${base}）`);
  const r = spawnSync(bin, ['build', d.md, '--base', base, '--out', out], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) { console.error(`ビルドに失敗：${d.name}`); process.exit(r.status || 1); }
  built.push({ ...d, ...headmatter(d.md) });
}

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const items = built.map(d => `      <li><a href="./${encodeURIComponent(d.name)}/"><b>${esc(d.title || d.name)}</b><span>${esc(d.name)}${d.name === 'template' ? '（テンプレートの見本）' : ''}</span></a></li>`).join('\n');
fs.writeFileSync(path.join(OUT, 'index.html'), `<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>スライド一覧</title>
  <style>
    body { margin: 0; font-family: "Noto Sans JP", "Hiragino Sans", sans-serif; color: #263746; background: #fff; }
    main { max-width: 860px; margin: 56px auto; padding: 0 24px; }
    h1 { color: #18334c; font-size: 32px; border-bottom: 3px solid #18334c; padding-bottom: 10px; }
    ul { list-style: none; padding: 0; display: grid; gap: 12px; }
    a { display: grid; gap: 4px; padding: 16px 20px; border: 1px solid #e2e6ea; border-radius: 12px; background: #fafbfc; text-decoration: none; color: inherit; }
    a:hover { border-color: #a9c8e3; background: #eef5fb; }
    b { color: #18334c; font-size: 20px; }
    span { color: #5f6f7c; font-size: 14px; }
  </style>
</head>
<body>
  <main>
    <h1>スライド一覧</h1>
    <ul>
${items}
    </ul>
  </main>
</body>
</html>
`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`\nまとめた：${OUT}（${built.length} 本）`);

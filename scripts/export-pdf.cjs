#!/usr/bin/env node
/*
 * ビルドした発表（dist）を PDF にする。1 ページ = 1 枚（1280×720、v-click は全部出した状態）。
 *   node scripts/export-pdf.cjs <dist のフォルダ> <出力.pdf> [--md slides.md] [--notes]
 *   --notes：各スライドの次のページに発表者メモを入れる（--md が要る）
 *
 * Slidev 自身の書き出し（npx slidev export slides/<名前>/slides.md --output x.pdf）でもよい。
 * こちらは、check.cjs と同じ画面をそのまま撮って並べるので、見た目がずれない。
 * Playwright は新しく入れない。PLAYWRIGHT_MODULE か、node_modules の playwright-chromium を使う。
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const W = 1280;
const H = 720;

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const pos = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--md');
const [distArg, outArg] = pos;
const mdFile = opt('--md');
const withNotes = args.includes('--notes');
if (!distArg || !outArg) {
  console.error('使い方：node scripts/export-pdf.cjs <dist のフォルダ> <出力.pdf> [--md slides.md] [--notes]');
  process.exit(2);
}
if (withNotes && !mdFile) { console.error('--notes には --md slides.md が要る。'); process.exit(2); }
const DIST = path.resolve(distArg);
const OUT = path.resolve(outArg);

function loadModule(name) {
  const paths = [process.cwd(), ROOT];
  if (process.env.NODE_PATH) paths.push(...process.env.NODE_PATH.split(path.delimiter));
  return require.resolve(name, { paths });
}
function loadPlaywright() {
  for (const c of [process.env.PLAYWRIGHT_MODULE, 'playwright-chromium', 'playwright'].filter(Boolean)) {
    try { return require(c.startsWith('/') ? c : loadModule(c)); } catch (_) { /* 次へ */ }
  }
  console.error('Playwright が見つからない。npm install 済みのフォルダで動かすか、PLAYWRIGHT_MODULE を指定する。');
  process.exit(2);
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.json': 'application/json',
  '.woff2': 'font/woff2', '.woff': 'font/woff' };
function serve(dir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let f = path.join(dir, u);
      if (!f.startsWith(dir)) { res.writeHead(403); return res.end(); }
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function readNotes(file) {
  const core = await import(pathToFileURL(loadModule('@slidev/parser/core')).href);
  const data = await core.parse(fs.readFileSync(file, 'utf-8'), path.resolve(file));
  return data.slides.map(s => (s.note || '').trim());
}

const esc = (s) => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

(async () => {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.error(`${DIST}/index.html がない。先に slidev build する。`); process.exit(2); }
  const notes = mdFile ? await readNotes(mdFile) : [];
  const server = await serve(DIST);
  const base = `http://127.0.0.1:${server.address().port}/`;
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
    await page.addInitScript(() => { window.__hiroStill = true; delete Document.prototype.startViewTransition; }); // 数え上がる数字などを最後の状態にし、変形（view-transition）は止めて普通の切り替えにする
    await page.goto(`${base}#/1`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForSelector('.slidev-page-1 .slidev-layout', { timeout: 30000 });
    // 操作ボタンを隠し、動き（切り替え・浮き上がり・線を描く）を止める。止まった状態を撮る
    await page.addStyleTag({ content: '.slidev-nav-controls, .slidev-icon-btn { display: none !important; } *:not(#__freeze), *:not(#__freeze)::before, *:not(#__freeze)::after { transition: none !important; animation: none !important; } ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*), ::view-transition-image-pair(*) { animation: none !important; }' });
    const total = await page.evaluate(() => {
      const el = document.querySelector('[data-total]');
      return el ? parseInt(el.getAttribute('data-total'), 10) : 0;
    });
    if (!total) throw new Error('枚数が分からない（theme の global-bottom.vue の data-total が要る）');

    const shots = [];
    for (let n = 1; n <= total; n++) {
      await page.goto(`${base}#/${n}?clicks=999`);
      await page.waitForSelector(`.slidev-page-${n} .slidev-layout`, { timeout: 15000 });
      await page.waitForFunction((n) => [...document.querySelectorAll(`.slidev-page-${n} img`)].every(i => i.complete), n, { timeout: 8000 }).catch(() => {});
      await page.evaluate(() => document.fonts && document.fonts.ready);
      await page.evaluate(() => document.querySelectorAll('svg').forEach(s => s.pauseAnimations && s.pauseAnimations()));
      await page.waitForTimeout(250);
      await page.mouse.move(0, 0);
      shots.push((await page.screenshot({ type: 'png' })).toString('base64'));
    }

    const pages = shots.map((b64, i) => {
      let html = `<section class="slide"><img src="data:image/png;base64,${b64}"></section>`;
      if (withNotes) html += `<section class="notes"><p class="label">発表者メモ ・ ${i + 1} / ${total}</p><div>${esc(notes[i] || '（メモなし）')}</div></section>`;
      return html;
    }).join('\n');
    const doc = await browser.newPage();
    await doc.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
      @page { size: ${W}px ${H}px; margin: 0; }
      html, body { margin: 0; padding: 0; }
      section { width: ${W}px; height: ${H}px; overflow: hidden; break-after: page; page-break-after: always; }
      section:last-child { break-after: auto; page-break-after: auto; }
      .slide img { width: ${W}px; height: ${H}px; display: block; }
      .notes { box-sizing: border-box; padding: 64px 88px; font: 24px/1.8 "Noto Sans JP", "Hiragino Sans", sans-serif; color: #263746; white-space: pre-wrap; }
      .notes .label { margin: 0 0 16px; font-size: 18px; font-weight: 700; letter-spacing: .08em; color: #1f5f9e; white-space: normal; }
    </style></head><body>${pages}</body></html>`, { waitUntil: 'load' });
    await doc.pdf({ path: OUT, width: `${W}px`, height: `${H}px`, printBackground: true, preferCSSPageSize: true });
    const mb = (fs.statSync(OUT).size / 1024 / 1024).toFixed(1);
    console.log(`書き出した：${OUT}（スライド ${total} 枚${withNotes ? '＋メモ' : ''}、${mb} MB）`);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error(e.message); process.exit(1); });

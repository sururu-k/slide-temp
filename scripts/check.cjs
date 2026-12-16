#!/usr/bin/env node
/*
 * 全スライドを撮って確かめる（Slidev のビルド後の dist 用）。
 *
 * 使い方：
 *   npx slidev build slides/<名前>/slides.md --out dist/<名前>
 *   node scripts/check.cjs dist/<名前> --md slides/<名前>/slides.md --out shots/<名前>
 *   （dist のフォルダを渡すと、この中で小さな http サーバーを立てて開き、終わったら止める）
 *   （http://… の URL を渡してもよい。例：python3 -m http.server で配った dist）
 *
 * 1 枚ずつ /#/<番号>?clicks=999 を開く（v-click を全部出した状態）。調べること：
 *   - はみ出し：スライドの枠（.slidev-layout）の scrollHeight / scrollWidth が枠より大きい、
 *     または中の要素の下端・右端が 1280×720 の外に出ている
 *   - 重なり：要点の帯（.takeaway）・出典（.source）が、すぐ上の部品に重なっている
 *   - 画像：読めたか（naturalWidth > 0）
 *   - 発表者メモの漏れ：画面の文字に「<!--」「-->」が出ていないか
 *   - v-click で隠れたままの要素が残っていないか
 *   - 読み込みの失敗（4xx/5xx）とコンソールのエラー
 *   - --md を渡したとき：発表者メモ（<!-- -->）のないスライド（Slidev の parser で読む）
 * --out に slide-001.png … と、12 枚ずつの一覧 sheet-01.png … を書く。
 *
 * オプション：
 *   --out DIR     撮った画像の置き場所（省略時は撮らない）
 *   --md FILE     slides.md（発表者メモの有無を調べる）
 *   --only 1,5,9  この番号だけ撮る（調べるのは全部）
 *   --clicks 0    v-click を出す数（既定 999＝全部）
 *   --steps 6,9   この番号のスライドは、クリックの段階ごと（?clicks=0,1,2…）にも撮る
 *                 （slide-006-c0.png …。組み上がる図が順に出ているかを目で見る）
 *   --json        結果を JSON で出す
 * Playwright は新しく入れない。PLAYWRIGHT_MODULE か、node_modules の playwright-chromium を使う。
 * 終了コード：問題なし 0、問題あり 1、開けない 2。
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const W = 1280;
const H = 720;

function loadModule(name) {
  const paths = [process.cwd(), ROOT];
  if (process.env.NODE_PATH) paths.push(...process.env.NODE_PATH.split(path.delimiter));
  return require.resolve(name, { paths });
}

function loadPlaywright() {
  const cands = [process.env.PLAYWRIGHT_MODULE, 'playwright-chromium', 'playwright'].filter(Boolean);
  for (const c of cands) {
    try { return require(c.startsWith('/') ? c : loadModule(c)); } catch (_) { /* 次へ */ }
  }
  console.error('Playwright が見つからない。npm install 済みのフォルダで動かすか、PLAYWRIGHT_MODULE に playwright-chromium の場所を入れる。');
  process.exit(2);
}

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const optKeys = new Set(['--out', '--md', '--only', '--clicks', '--steps']);
const target = args.find((a, i) => !a.startsWith('--') && !optKeys.has(args[i - 1]));
const outDir = opt('--out');
const mdFile = opt('--md');
const clicks = opt('--clicks') ?? '999';
const only = opt('--only') ? new Set(opt('--only').split(',').map(n => parseInt(n, 10))) : null;
const steps = opt('--steps') ? new Set(opt('--steps').split(',').map(n => parseInt(n, 10))) : null;
const wantJson = args.includes('--json');
if (!target) {
  console.error('使い方：node scripts/check.cjs <dist のフォルダ | http://…/> [--md slides.md] [--out DIR] [--only 1,2] [--json]');
  process.exit(2);
}

// dist のフォルダを配る小さなサーバー
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.gif': 'image/gif', '.json': 'application/json', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon' };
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

async function notesFromMarkdown(file) {
  try {
    const core = await import(pathToFileURL(loadModule('@slidev/parser/core')).href);
    const md = fs.readFileSync(file, 'utf-8');
    const data = await core.parse(md, path.resolve(file));
    return data.slides.map(s => !!(s.note && s.note.trim()));
  } catch (e) {
    console.error(`slides.md を読めなかった（メモの有無は調べない）：${e.message}`);
    return null;
  }
}

(async () => {
  let server = null;
  let base = target;
  if (!/^https?:\/\//.test(target)) {
    const dir = path.resolve(target);
    if (!fs.existsSync(path.join(dir, 'index.html'))) { console.error(`${dir}/index.html がない。先に slidev build する。`); process.exit(2); }
    server = await serve(dir);
    base = `http://127.0.0.1:${server.address().port}/`;
  }
  if (!base.endsWith('/')) base += '/';

  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const consoleErrors = [];
  const badResponses = [];
  let currentN = 0;
  // 見出しのない（ヘッドレスの）ブラウザだけで出る、害のないエラーは数えない
  const harmless = /Wake Lock/i;
  page.on('console', m => { if (m.type() === 'error' && !harmless.test(m.text())) consoleErrors.push(`#${currentN} ${m.text()}`); });
  page.on('pageerror', e => { if (!harmless.test(String(e))) consoleErrors.push(`#${currentN} ${e}`); });
  page.on('response', r => { if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`); });

  // 数え上がる数字・自動で進む手順を止めて、最後の状態にする（theme/utils/motion.js）
  await page.addInitScript(() => { window.__hiroStill = true; delete Document.prototype.startViewTransition; }); // 変形（view-transition）は止めて、普通の切り替えにする
  const finish = async (code) => { await browser.close(); if (server) server.close(); process.exit(code); };

  try {
    await page.goto(`${base}#/1`, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForSelector('.slidev-page-1 .slidev-layout', { timeout: 30000 });
  } catch (e) {
    console.error('開けなかった：', e.message);
    await finish(2);
  }
  // 操作ボタンなど、スライドでないものを隠す
  // 操作ボタンを隠し、動き（切り替え・浮き上がり・線を描く）を止めて、止まった状態を撮る
  const freeze = '.slidev-nav-controls, #slidev-goto-dialog, .slidev-icon-btn { display: none !important; } *:not(#__freeze), *:not(#__freeze)::before, *:not(#__freeze)::after { transition: none !important; animation: none !important; } ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*), ::view-transition-image-pair(*) { animation: none !important; }';
  await page.addStyleTag({ content: freeze });

  let total = await page.evaluate(() => {
    const el = document.querySelector('[data-total]');
    return el ? parseInt(el.getAttribute('data-total'), 10) : 0;
  });
  if (!total) {
    // global-bottom.vue がないとき：開けなくなるまで数える
    for (total = 1; total < 500; total++) {
      await page.goto(`${base}#/${total + 1}`);
      const ok = await page.waitForSelector(`.slidev-page-${total + 1}`, { timeout: 3000 }).then(() => true).catch(() => false);
      if (!ok) break;
    }
  }

  if (outDir) fs.mkdirSync(outDir, { recursive: true });
  const results = [];
  for (let n = 1; n <= total; n++) {
    currentN = n;
    await page.goto(`${base}#/${n}?clicks=${clicks}`);
    await page.waitForSelector(`.slidev-page-${n} .slidev-layout`, { timeout: 15000 }).catch(() => {});
    await page.waitForFunction((n) => {
      const s = document.querySelector(`.slidev-page-${n}`);
      return s && [...s.querySelectorAll('img')].every(im => im.complete);
    }, n, { timeout: 8000 }).catch(() => {});
    await page.evaluate(() => document.fonts && document.fonts.ready);
    // SVG の中の動き（animateMotion）を止める
    await page.evaluate(() => document.querySelectorAll('svg').forEach(s => s.pauseAnimations && s.pauseAnimations()));
    await page.waitForTimeout(250);

    const r = await page.evaluate(([n, W, H]) => {
      const pageEl = document.querySelector(`.slidev-page-${n}`);
      const lay = pageEl && pageEl.querySelector('.slidev-layout');
      if (!lay) return { missing: true };
      const lr = lay.getBoundingClientRect();
      const scale = lr.width / lay.offsetWidth || 1;
      let bottom = 0, right = 0;
      for (const el of lay.querySelectorAll('*')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') continue;
        const b = el.getBoundingClientRect();
        if (b.width === 0 && b.height === 0) continue;
        bottom = Math.max(bottom, (b.bottom - lr.top) / scale);
        right = Math.max(right, (b.right - lr.left) / scale);
      }
      // 要点・出典が上の部品に重なっていないか
      const overlaps = [];
      for (const el of lay.querySelectorAll(':scope > .takeaway, :scope > .source')) {
        const prev = el.previousElementSibling;
        if (!prev || prev.classList.contains('takeaway') || prev.classList.contains('source')) continue;
        const a = prev.getBoundingClientRect();
        const b = el.getBoundingClientRect();
        if (a.bottom - b.top > 1) overlaps.push(`${prev.className || prev.tagName} と ${el.className}`);
      }
      const text = (lay.innerText || '').replace(/\s+/g, ' ').trim();
      const h = lay.querySelector('h1, h2');
      const imgs = [...lay.querySelectorAll('img')].map(im => ({ src: im.getAttribute('src'), ok: im.complete && im.naturalWidth > 0 }));
      return {
        title: (h ? h.innerText : text).replace(/\s+/g, ' ').trim().slice(0, 50),
        layout: [...lay.classList].filter(c => c !== 'slidev-layout').join(' '),
        scrollH: lay.scrollHeight, clientH: lay.clientHeight,
        scrollW: lay.scrollWidth, clientW: lay.clientWidth,
        bottom: Math.round(bottom), right: Math.round(right),
        overflow: lay.scrollHeight > lay.clientHeight + 1 || lay.scrollWidth > lay.clientWidth + 1 || bottom > H + 1 || right > W + 1,
        overlaps,
        noteLeak: /<!--|-->/.test(text),
        hiddenClicks: pageEl.querySelectorAll('.slidev-vclick-hidden').length,
        imgs,
      };
    }, [n, W, H]);
    r.n = n;
    results.push(r);
    if (outDir && (!only || only.has(n))) {
      await page.mouse.move(0, 0);
      await page.screenshot({ path: path.join(outDir, `slide-${String(n).padStart(3, '0')}.png`) });
    }
    // クリックの段階ごとに撮る（隠れた要素がなくなるまで）
    if (outDir && steps && steps.has(n)) {
      for (let c = 0; c < 50; c++) {
        await page.goto(`${base}#/${n}?clicks=${c}`);
        await page.waitForSelector(`.slidev-page-${n} .slidev-layout`, { timeout: 15000 }).catch(() => {});
        await page.waitForTimeout(250);
        await page.mouse.move(0, 0);
        await page.screenshot({ path: path.join(outDir, `slide-${String(n).padStart(3, '0')}-c${c}.png`) });
        const left = await page.evaluate((n) => document.querySelectorAll(`.slidev-page-${n} .slidev-vclick-hidden`).length, n);
        if (!left) break;
      }
    }
  }

  // 一覧画像（12 枚ずつ）
  if (outDir && !only) {
    const files = results.map(r => `slide-${String(r.n).padStart(3, '0')}.png`);
    for (let p = 0; p * 12 < files.length; p++) {
      const cells = files.slice(p * 12, p * 12 + 12).map(f => {
        const b64 = fs.readFileSync(path.join(outDir, f)).toString('base64');
        return `<figure><img src="data:image/png;base64,${b64}"><figcaption>${f}</figcaption></figure>`;
      }).join('');
      const sheet = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
      await sheet.setContent(`<style>body{margin:8px;font:14px sans-serif;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}figure{margin:0}img{width:100%;border:1px solid #ccc}figcaption{text-align:center}</style>${cells}`);
      await sheet.screenshot({ path: path.join(outDir, `sheet-${String(p + 1).padStart(2, '0')}.png`), fullPage: true });
      await sheet.close();
    }
  }

  const notes = mdFile ? await notesFromMarkdown(mdFile) : null;
  const overflow = results.filter(r => r.overflow);
  const overlaps = results.filter(r => r.overlaps && r.overlaps.length);
  const leaks = results.filter(r => r.noteLeak);
  const missing = results.filter(r => r.missing).map(r => r.n);
  const hidden = clicks === '999' ? results.filter(r => r.hiddenClicks > 0) : [];
  const badImgs = results.flatMap(r => (r.imgs || []).filter(x => !x.ok).map(x => `#${r.n} ${x.src}`));
  const imgCount = results.reduce((a, r) => a + (r.imgs ? r.imgs.length : 0), 0);
  const noNote = notes ? notes.map((ok, i) => ok ? 0 : i + 1).filter(Boolean) : null;
  const summary = {
    url: base, total, overflow: overflow.length, overlaps: overlaps.length, noteLeaks: leaks.length,
    missing, hiddenClicks: hidden.map(r => r.n), images: imgCount, badImages: badImgs,
    badResponses: [...new Set(badResponses)], consoleErrors: [...new Set(consoleErrors)], slidesWithoutNote: noNote,
  };

  if (wantJson) {
    console.log(JSON.stringify({ summary, results }, null, 2));
  } else {
    console.log(`URL: ${base}`);
    console.log(`枚数: ${total}（${W}×${H}）${missing.length ? ' 開けない: ' + missing.join(' ') : ''}`);
    console.log(`はみ出し: ${overflow.length} 枚`);
    for (const r of overflow) console.log(`  #${r.n} 「${r.title}」 scrollHeight=${r.scrollH}/${r.clientH} 下端=${r.bottom} 右端=${r.right}`);
    console.log(`要点・出典の重なり: ${overlaps.length} 枚`);
    for (const r of overlaps) console.log(`  #${r.n} 「${r.title}」 ${r.overlaps.join(', ')}`);
    console.log(`メモの漏れ（<!-- が画面に出ている）: ${leaks.length} 枚${leaks.length ? '（' + leaks.map(r => '#' + r.n).join(' ') + '）' : ''}`);
    if (clicks === '999') console.log(`v-click が隠れたまま: ${hidden.length} 枚${hidden.length ? '（' + hidden.map(r => '#' + r.n).join(' ') + '）' : ''}`);
    console.log(`画像: ${imgCount} 枚中 読めない ${badImgs.length}${badImgs.length ? '\n  ' + badImgs.join('\n  ') : ''}`);
    console.log(`読み込み失敗: ${summary.badResponses.length}${summary.badResponses.length ? '\n  ' + summary.badResponses.join('\n  ') : ''}`);
    console.log(`コンソールのエラー: ${summary.consoleErrors.length}${summary.consoleErrors.length ? '\n  ' + summary.consoleErrors.slice(0, 10).join('\n  ') : ''}`);
    if (noNote) console.log(`発表者メモのないスライド: ${noNote.length} 枚${noNote.length ? '（' + noNote.join(' ') + '）' : ''}`);
    if (outDir) console.log(`画像の書き出し先: ${outDir}`);
  }
  const bad = overflow.length || overlaps.length || leaks.length || badImgs.length || missing.length || hidden.length || summary.badResponses.length;
  await finish(bad ? 1 : 0);
})();

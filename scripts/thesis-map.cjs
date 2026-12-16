#!/usr/bin/env node
/**
 * thesis-map：発表の「本題」と、各スライドがどの主張を支えるかを表にする（機械的なチェック）。
 *
 *   node scripts/thesis-map.cjs slides/<名前>          （フォルダ。slides.md と PRD.md を読む）
 *   node scripts/thesis-map.cjs slides/<名前>/slides.md --prd slides/<名前>/PRD.md
 *   オプション：--json（表の代わりに JSON）、--strict（問題があれば終了コード 1）
 *
 * 決まり：
 *   - PRD.md の「## 本題（1 文）」の下に本題、「## 本題を支える主張」の下に番号つきの主張（1. 2. …）
 *   - 各スライドの発表者メモ（<!-- -->）の 1 行目に「本題との関係：…」を書く。書き方は
 *       本題との関係：主張 2          主張 1, 3 のように複数でもよい
 *       本題との関係：本題（まとめ）   本題そのものを言うスライド
 *       本題との関係：全体（目次）     表紙・目次・締め
 *       本題との関係：付録（…）        本題を直接は支えない。「付録」の扉より後ろに置く
 *
 * 出すもの：スライドごとの表、関係の書かれていないスライド、どのスライドにも支えられていない主張、
 *           付録の扉より前にある「付録」のスライド・後ろにある「主張」のスライド、PRD にない主張の番号。
 */
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const target = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--prd');
if (!target) { console.error('使い方：node scripts/thesis-map.cjs slides/<名前> [--prd PRD.md] [--json] [--strict]'); process.exit(2); }

const mdFile = fs.statSync(target).isDirectory() ? path.join(target, 'slides.md') : target;
const prdFile = opt('--prd') || path.join(path.dirname(mdFile), 'PRD.md');

function loadModule(name) {
  const paths = [process.cwd(), ROOT];
  if (process.env.NODE_PATH) paths.push(...process.env.NODE_PATH.split(path.delimiter));
  return require.resolve(name, { paths });
}

function readPrd(file) {
  if (!fs.existsSync(file)) return { thesis: '', claims: new Map() };
  const text = fs.readFileSync(file, 'utf-8');
  const section = (name) => {
    const m = text.match(new RegExp(`^##\\s*${name}[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|$(?![\\s\\S]))`, 'm'));
    return m ? m[1].trim() : '';
  };
  const thesis = section('本題（1 文）').split('\n').find(l => l.trim() && !l.startsWith('>')) || '';
  const claims = new Map();
  for (const line of section('本題を支える主張').split('\n')) {
    const m = line.match(/^\s*(\d+)\.\s+(.+)/);
    if (m) claims.set(Number(m[1]), m[2].trim());
  }
  return { thesis: thesis.trim(), claims };
}

const firstLine = (s) => (s || '').split('\n').map(l => l.trim()).find(Boolean) || '';
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

function slideTitle(slide) {
  const content = slide.content || '';
  const h = content.match(/^#{1,3}\s+(.+)$/m);
  if (h) return plain(h[1]);
  const line = content.split('\n').map(l => l.trim()).find(l => l && !l.startsWith('<!--') && !l.startsWith('::') && !/^<(img|div|Morph)/.test(l));
  if (line) return plain(line);
  const fm = slide.frontmatter || {};
  return fm.caption ? `（${fm.layout || ''}）${plain(String(fm.caption))}` : `（${fm.layout || '見出しなし'}）`;
}

function relationOf(note) {
  const line = firstLine(note);
  const m = line.match(/^本題との関係[：:]\s*(.+)$/);
  if (!m) return null;
  const text = m[1].trim();
  let kind = 'other';
  if (/^付録/.test(text)) kind = 'appendix';
  else if (/^本題/.test(text)) kind = 'thesis';
  else if (/^全体/.test(text)) kind = 'whole';
  else if (/主張/.test(text)) kind = 'claim';
  const nums = kind === 'claim' ? [...text.matchAll(/\d+/g)].map(x => Number(x[0])) : [];
  return { text, kind, nums };
}

(async () => {
  let parse;
  try {
    ({ parse } = await import(pathToFileURL(loadModule('@slidev/parser/core')).href));
  } catch (e) {
    console.error(`@slidev/parser が見つからない（npm install 済みのフォルダで動かす）：${e.message}`);
    process.exit(2);
  }
  const data = await parse(fs.readFileSync(mdFile, 'utf-8'), path.resolve(mdFile));
  const { thesis, claims } = readPrd(prdFile);

  let appendixStart = null;
  const rows = data.slides.map((s, i) => {
    const no = i + 1;
    const fm = s.frontmatter || {};
    const rel = relationOf(s.note);
    if (appendixStart === null && fm.layout === 'section' && rel && rel.kind === 'appendix') appendixStart = no;
    return { no, title: slideTitle(s), layout: fm.layout || 'default', relation: rel };
  });

  const missing = rows.filter(r => !r.relation);
  const supported = new Map([...claims.keys()].map(k => [k, []]));
  const unknownClaims = [];
  const misplaced = [];
  for (const r of rows) {
    if (!r.relation) continue;
    for (const n of r.relation.nums) {
      if (supported.has(n)) supported.get(n).push(r.no); else unknownClaims.push({ no: r.no, claim: n });
    }
    const inAppendix = appendixStart !== null && r.no > appendixStart;
    if (r.relation.kind === 'appendix' && !inAppendix && r.no !== appendixStart) misplaced.push({ no: r.no, why: '「付録」なのに、付録の扉より前にある' });
    if (inAppendix && r.relation.kind !== 'appendix') misplaced.push({ no: r.no, why: '付録の扉より後ろにあるのに「付録」ではない' });
  }
  const unsupported = [...supported].filter(([, v]) => v.length === 0).map(([k]) => k);
  const hasThesisSlide = rows.some(r => r.relation && r.relation.kind === 'thesis');
  const problems = missing.length + unsupported.length + unknownClaims.length + misplaced.length + (claims.size && !hasThesisSlide ? 1 : 0);

  if (args.includes('--json')) {
    console.log(JSON.stringify({ thesis, claims: Object.fromEntries(claims), appendixStart, rows, missing: missing.map(r => r.no), unsupported, unknownClaims, misplaced, hasThesisSlide }, null, 2));
  } else {
    console.log(`本題：${thesis || '（PRD.md の「## 本題（1 文）」が見つからない）'}`);
    if (claims.size) for (const [k, v] of claims) console.log(`  主張 ${k}：${v}`);
    else console.log('  （PRD.md の「## 本題を支える主張」に番号つきの主張がない）');
    console.log('');
    console.log('| # | 見出し | レイアウト | 本題との関係 |');
    console.log('|---|---|---|---|');
    for (const r of rows) {
      const title = r.title.length > 34 ? r.title.slice(0, 33) + '…' : r.title;
      console.log(`| ${r.no} | ${title.replace(/\|/g, '｜')} | ${r.layout} | ${r.relation ? r.relation.text : '**（書いていない）**'} |`);
    }
    console.log('');
    console.log(`主張ごとの支え：${[...supported].map(([k, v]) => `主張 ${k} ← ${v.length ? v.join('・') : 'なし'}`).join('　')}`);
    console.log(`付録の扉：${appendixStart ? `${appendixStart} 枚目` : 'なし'}`);
    console.log(`関係の書かれていないスライド：${missing.length ? missing.map(r => r.no).join('・') : 'なし'}`);
    console.log(`どのスライドにも支えられていない主張：${unsupported.length ? unsupported.map(n => `主張 ${n}`).join('・') : 'なし'}`);
    if (unknownClaims.length) console.log(`PRD にない主張の番号：${unknownClaims.map(u => `${u.no} 枚目（主張 ${u.claim}）`).join('・')}`);
    if (misplaced.length) console.log(`置き場所：${misplaced.map(m => `${m.no} 枚目 ${m.why}`).join('・')}`);
    if (claims.size && !hasThesisSlide) console.log('本題そのものを言うスライド（本題との関係：本題）がない');
    console.log(problems ? `\n問題：${problems} 件` : '\n問題なし');
  }
  if (args.includes('--strict') && problems) process.exit(1);
})();

#!/usr/bin/env node
/*
 * 新しい発表フォルダを、template/ から作る。
 *   node scripts/new.cjs <フォルダ名> ["発表の題"]
 *   例：node scripts/new.cjs two-factor-auth "なぜ二段階認証は安全なのか"
 * slides/<フォルダ名>/ に template/ の中身を写し、slides.md の theme を ../../theme に直す。
 * フォルダ名は URL になるので、英小文字・数字・ハイフンだけにする。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const [name, title] = process.argv.slice(2);
if (!name || !/^[a-z0-9][a-z0-9-]*$/.test(name)) {
  console.error('使い方：node scripts/new.cjs <フォルダ名（英小文字・数字・ハイフン）> ["発表の題"]');
  process.exit(2);
}
const src = path.join(ROOT, 'template');
const dst = path.join(ROOT, 'slides', name);
if (fs.existsSync(dst)) {
  console.error(`もうある：${path.relative(ROOT, dst)}`);
  process.exit(1);
}
fs.cpSync(src, dst, { recursive: true });

const md = path.join(dst, 'slides.md');
let s = fs.readFileSync(md, 'utf-8');
s = s.replace(/^theme: \.\.\/theme$/m, 'theme: ../../theme');
if (title) s = s.replace(/^title: .*$/m, `title: ${title}`);
fs.writeFileSync(md, s);

const readme = path.join(dst, 'README.md');
if (title && fs.existsSync(readme)) {
  fs.writeFileSync(readme, fs.readFileSync(readme, 'utf-8').replace(/^# .*$/m, `# ${title}`));
}
console.log(`作った：slides/${name}/`);
console.log(`次に：npm run dev -- slides/${name}/slides.md`);

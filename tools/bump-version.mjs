#!/usr/bin/env node
// Sayt fayllari versiyasini avtomatik yangilaydi (kesh yangilanishi uchun).
// Muammo: index.html dagi `VER` va CSS `?v=` qiymatlari qo'lda o'zgartirilar edi; unutilsa, foydalanuvchi
// (va admin) yangilangan faylning eski nusxasini ko'rardi. Endi versiya fayl mazmunidan hisoblanadi.
//   node tools/bump-version.mjs          — index.html dagi versiyalarni yangilaydi
//   node tools/bump-version.mjs --check  — farq bo'lsa 1 bilan chiqadi (testlar shuni ishlatadi)
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const sha = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 10);

// Brauzer yuklaydigan JS fayllar: ildizdagi *.js (service worker'dan tashqari) va lib/*.js
export function scriptFiles() {
  const root = readdirSync(ROOT).filter((f) => f.endsWith('.js') && f !== 'sw.js');
  const lib = readdirSync(join(ROOT, 'lib')).filter((f) => f.endsWith('.js')).map((f) => 'lib/' + f);
  return [...root, ...lib].sort();
}

export function computeVer() {
  const h = createHash('sha1');
  for (const f of scriptFiles()) h.update(f + '\0').update(readFileSync(join(ROOT, f))).update('\0');
  return h.digest('hex').slice(0, 10);
}

const VER_RE = /const VER = '[^']*';/;
const CSS_RE = /(<link rel="stylesheet" href=")([\w./-]+\.css)\?v=[^"]*(")/g;

export function renderIndex(html) {
  return html
    .replace(VER_RE, `const VER = '${computeVer()}';`)
    .replace(CSS_RE, (m, a, file, c) => `${a}${file}?v=${sha(readFileSync(join(ROOT, file)))}${c}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = join(ROOT, 'index.html');
  const cur = readFileSync(path, 'utf8'), next = renderIndex(cur);
  if (process.argv.includes('--check')) {
    if (cur !== next) { console.error('index.html dagi versiyalar eskirgan. `node tools/bump-version.mjs` ni ishga tushiring.'); process.exit(1); }
    console.log('Versiyalar dolzarb.');
  } else if (cur === next) console.log('O‘zgarish yo‘q.');
  else { writeFileSync(path, next); console.log('index.html versiyalari yangilandi.'); }
}

// Zukko Akademiyasi — 12 ta uslub faylini bitta zukko.css ga birlashtiradi.
// Nega: sahifa 12 ta alohida so'rov o'rniga bitta fayl yuklaydi, kesh versiyasi ham bitta (?v=).
// Tartib index.html dagi eski <link> tartibi bilan aynan bir xil, shuning uchun uslublar ustunligi o'zgarmaydi.
// Uslubni o'zgartirish: manba faylni (masalan design-v5.css) tahrirlang, so'ng shu buyruqni ishga tushiring.
//
// Ishlatish:  node tools/build-css.mjs          → zukko.css ni qayta yozadi
//             node tools/build-css.mjs --check  → eskirgan bo'lsa xato (unit testda)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SOURCES = [
  'design-refresh.css', 'ptable-v2.css', 'visual-v3.css', 'mobile-admin.css', 'brand-entry.css', 'brand.css',
  'theme-dark.css', 'theme.css', 'kino.css', 'design-v4.css', 'diary.css', 'design-v5.css',
];
export const OUT = 'zukko.css';

// Har bir fayl o'zi yopiq bo'lishi kerak: alohida faylda ochiq qolgan { fayl oxirida yopiladi,
// birlashtirilganda esa keyingi faylni yutib yuboradi. Shu sababli izoh, satr va qavslarni tekshiramiz.
export function checkClosed(css, name) {
  let depth = 0, i = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); if (e < 0) throw new Error(`${name}: yopilmagan izoh`); i = e + 2; continue; }
    if (c === '"' || c === "'") { let j = i + 1; while (j < css.length && css[j] !== c) { if (css[j] === '\\') j++; if (css[j] === '\n') throw new Error(`${name}: yopilmagan satr`); j++; } if (j >= css.length) throw new Error(`${name}: yopilmagan satr`); i = j + 1; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth < 0) throw new Error(`${name}: ortiqcha }`); }
    i++;
  }
  if (depth !== 0) throw new Error(`${name}: ${depth} ta { yopilmagan`);
  if (/@import|@charset/i.test(css.replace(/\/\*[\s\S]*?\*\//g, ''))) throw new Error(`${name}: @import/@charset birlashtirishda ishlamaydi`);
}

// Izoh va bo'sh joylarsiz: fayl har kirishda yuklanadi, izohlar esa manba fayllarda qoladi.
// Qoidalar, tartib va satr ichidagi matn ("…", '…') o'zgarmaydi.
export function slim(css) {
  let out = '', i = 0;
  while (i < css.length) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { i = css.indexOf('*/', i + 2) + 2; continue; }
    if (c === '"' || c === "'") { let j = i + 1; while (css[j] !== c) j += css[j] === '\\' ? 2 : 1; out += css.slice(i, j + 1); i = j + 1; continue; }
    out += c; i++;
  }
  return out.split('\n').map((l) => l.trim()).filter(Boolean).join('\n') + '\n';
}

export function buildCss(root = ROOT) {
  let out = '/* AVTOMATIK YARATILGAN — qo\'lda o\'zgartirmang. Manba: ' + SOURCES.join(', ') + '. Yangilash: node tools/build-css.mjs */\n';
  for (const f of SOURCES) {
    const css = fs.readFileSync(path.join(root, f), 'utf8').replace(/^\uFEFF/, '');
    checkClosed(css, f);
    out += `/* ===== ${f} ===== */\n` + slim(css);
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const next = buildCss();
  const file = path.join(ROOT, OUT);
  if (process.argv.includes('--check')) {
    const cur = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    if (cur !== next) { console.error(`${OUT} eskirgan: node tools/build-css.mjs ni ishga tushiring`); process.exit(1); }
    console.log(`${OUT} yangi`);
  } else {
    fs.writeFileSync(file, next);
    console.log(`${OUT}: ${SOURCES.length} fayl, ${(next.length / 1024).toFixed(0)} KB`);
  }
}

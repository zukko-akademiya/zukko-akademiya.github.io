// zukko.css — 12 ta uslub faylining birlashmasi (tools/build-css.mjs). Manba o'zgarib, birlashma yangilanmasa — xato.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildCss, SOURCES, checkClosed, slim } from '../../tools/build-css.mjs';

const read = (p) => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');

test('zukko.css manba fayllar bilan bir xil (node tools/build-css.mjs)', () => {
  assert.equal(read('zukko.css'), buildCss(), 'zukko.css eskirgan: node tools/build-css.mjs ni ishga tushiring');
});

test('index.html faqat zukko.css ni yuklaydi, manbalarni alohida emas', () => {
  const html = read('index.html');
  assert.match(html, /<link rel="stylesheet" href="zukko\.css\?v=[^"]+"/);
  for (const f of SOURCES) assert.ok(!html.includes(`href="${f}`), `${f} index.html da alohida yuklanmasligi kerak`);
});

test('har bir manba fayl o\'zi yopiq: izoh, satr va qavslar', () => {
  for (const f of SOURCES) checkClosed(read(f), f);
  assert.throws(() => checkClosed('a{b:c', 'x'), /yopilmagan/);
  assert.throws(() => checkClosed('/* a', 'x'), /izoh/);
});

test('slim: izohlar olib tashlanadi, satr ichidagi matn va qoidalar qoladi', () => {
  assert.equal(slim('/* izoh */\n.a { content: "/* emas */ \\" x"; }\n\n  /* b */ .b{c:d}\n'), '.a { content: "/* emas */ \\" x"; }\n.b{c:d}\n');
});

test('ishlatilmaydigan shriftlar yuklanmaydi va uslublarda qolmagan', () => {
  const html = read('index.html');
  assert.ok(!/Unbounded|Manrope/.test(html), 'index.html');
  assert.ok(!/Unbounded|Manrope/.test(read('zukko.css')), 'zukko.css');
});

test('ilova ochilish foni yorug\' (qora emas)', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  assert.notEqual(m.background_color.toLowerCase(), '#03080a');
  const hex = m.background_color.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  assert.ok((r + g + b) / 3 > 150, 'fon yorug\' bo\'lishi kerak');
});

// 3D laboratoriya: bosh sahifadagi atom modeli ruscha ham to'liq (element nomlari, yorliqlar, bosqich matnlari).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync('lab-exps1.js', 'utf8');

test('atom modeli: 20 ta element uchun ruscha nom bor', () => {
  const el = src.match(/const EL = (\[\[.*?\]\]);/s), ru = src.match(/const ELRU = (\[.*?\]);/s);
  assert.ok(el && ru, 'EL va ELRU topilmadi');
  const EL = JSON.parse(el[1].replace(/'/g, '"')), RU = JSON.parse(ru[1].replace(/'/g, '"'));
  assert.equal(RU.length, EL.length);
  for (const n of RU) assert.match(n, /^[А-ЯЁ][а-яё]+$/);
});

test('atom modeli: yorliqlar va bosqich matnlarida ru bor, "Qavatlar" ruschada chiqmaydi', () => {
  const i = src.indexOf('const ELRU'), j = src.indexOf('loop(dt', i), atom = src.slice(i, j);
  assert.equal((atom.match(/\bcap: \{ uz:/g) || []).length, 4);
  assert.equal((atom.match(/\bcap: \{ uz: "[^"]*", ru: '/g) || []).length, 4);
  assert.match(atom, /ru: 'Ядро: p⁺ \+ n⁰'/);
  assert.match(atom, /ru: 'Электроны \(e⁻\)'/);
  assert.doesNotMatch(atom, /Lab\.lang !== 'en' \? 'Qavatlar'/);
});

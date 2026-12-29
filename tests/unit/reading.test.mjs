// O'qish tezligi matnlari: har daraja va tilda matn bor, savollar to'g'ri tuzilgan
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { T, get } = createRequire(import.meta.url)('../../read-texts.js');

test('har til va darajada kamida 2 ta matn, id takrorlanmaydi', () => {
  for (const l of ['uz', 'ru', 'en']) for (const g of [1, 2, 3, 5, 7, 9]) assert.ok(T.filter((x) => x.l === l && x.g === g).length >= 2, `${l} ${g}`);
  assert.equal(new Set(T.map((x) => x.id)).size, T.length);
  assert.equal(get('uz-1-1').t, 'Oppoq mushuk'); assert.equal(get('yoq'), null);
});
test('har matnda 3 ta savol, har birida 3 xil javob; daraja oshgan sari matn uzayadi', () => {
  for (const x of T) { assert.equal(x.q.length, 3, x.id); for (const q of x.q) { assert.equal(q.length, 4, x.id); assert.equal(new Set(q.slice(1)).size, 3, x.id); } }
  for (const l of ['uz', 'ru', 'en']) { const avg = [1, 2, 3, 5, 7, 9].map((g) => { const a = T.filter((x) => x.l === l && x.g === g); return a.reduce((s, x) => s + x.w, 0) / a.length; }); avg.slice(1).forEach((v, i) => assert.ok(v > avg[i], `${l}: ${avg}`)); }
});
test('so\'zlar soni: tire so\'z hisoblanmaydi', () => { const x = get('ru-5-1'); assert.ok(x.x.includes(' — ')); assert.equal(x.w, x.x.split(/\s+/).filter((w) => w !== '—').length); });

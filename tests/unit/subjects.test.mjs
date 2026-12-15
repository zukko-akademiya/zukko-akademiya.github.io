// Fanlar darsliklari mundarijasi (subjects.js) to'g'riligini tekshiradi: sahifalar, tarjimalar, qism raqamlari.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const S = createRequire(import.meta.url)('../../subjects.js');
const books = S.list.flatMap((sj) => (sj.books || []).map((b) => ({ sj, b, id: `${sj.id}-${b.grade}-${b.part}` })));

test('har bir darslik noyob (fan-sinf-qism)', () => {
  const ids = books.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length, 'takrorlangan darslik');
});

test('mavzularda nom, tarjima va sahifalar bor', () => {
  for (const { b, id } of books) {
    assert.ok(b.topics.length > 0, `${id}: mavzu yo‘q`);
    b.topics.forEach((t, i) => {
      for (const k of ['t', 'uz']) assert.ok(typeof t[k] === 'string' && t[k].trim(), `${id} #${i + 1}: ${k} bo‘sh`);
      assert.ok(Array.isArray(t.p) && t.p.length >= 1 && t.p.every(Number.isInteger), `${id} #${i + 1}: sahifalar`);
    });
  }
});

test('sahifalar takrorlanmaydi va PDF ichida (Firestore: p ≤ 400)', () => {
  for (const { b, id } of books) {
    const ps = b.topics.flatMap((t) => t.p);
    assert.equal(new Set(ps).size, ps.length, `${id}: bir sahifa ikki mavzuda`);
    for (const p of ps) {
      assert.ok(p - b.offset >= 1, `${id}: ${p}-sahifa PDF boshidan oldin`);
      assert.ok(p >= 0 && p <= 400, `${id}: ${p}-sahifa qoidalar chegarasidan tashqarida`);
    }
  }
});

test('bo‘limlar mavzular ichida boshlanadi', () => {
  for (const { b, id } of books) for (const u of b.units || []) assert.ok(u.from >= 1 && u.from <= b.topics.length, `${id}: bo‘lim ${u.t.orig}`);
});

test('Ingliz tili: 1–3-sinf qismlari', () => {
  const parts = (g) => S.books('eng', g).map((b) => b.part);
  assert.deepEqual(parts(1), [1, 2, 3, 4, 5]);
  assert.deepEqual(parts(2), [1, 2, 3, 4, 5]);
  assert.deepEqual(parts(3), [1, 2, 3, 4, 5]);
  for (const g of [2, 3]) S.books('eng', g).forEach((b) => {
    assert.equal(b.topics.length, 50, `eng-${g}-${b.part}`);
    assert.equal(b.first || 1, (b.part - 1) * 50 + 1, `eng-${g}-${b.part}: first`);
    b.topics.forEach((t) => assert.ok(t.ru && t.en, `eng-${g}-${b.part}: ${t.t} tarjimasi`));
  });
});

test('informatika: 1–8-sinf, har sinfda 66 dars, sahifalar 1–2 ta va o\'sib boradi', () => {
  for (let g = 1; g <= 8; g++) {
    const b = S.book('info', g, 1);
    assert.ok(b, `info ${g}-sinf kitobi yo'q`);
    assert.equal(b.topics.length, 66);
    assert.equal(b.units.length, 4);
    assert.equal(b.units[0].from, 1);
    let prev = 0;
    for (const t of b.topics) {
      assert.ok(t.p.length >= 1 && t.p.length <= 2, `${g}-sinf: ${t.uz}`);
      assert.ok(t.p[0] > prev, `${g}-sinf: sahifa tartibi buzilgan (${t.uz})`);
      prev = t.p[0];
    }
  }
});

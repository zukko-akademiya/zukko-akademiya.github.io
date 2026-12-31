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

test('5-sinf: Ingliz va Rus tili 7 qism × 40 mavzu, har mavzu 3 betdan', () => {
  for (const sj of ['eng', 'rus']) {
    const bs = S.books(sj, 5);
    assert.deepEqual(bs.map((b) => b.part), [1, 2, 3, 4, 5, 6, 7], `${sj}: qismlar`);
    bs.forEach((b) => {
      assert.equal(b.topics.length, 40, `${sj}-5-${b.part}`);
      assert.equal(b.offset, 2);
      assert.equal(b.first || 1, (b.part - 1) * 40 + 1, `${sj}-5-${b.part}: first`);
      assert.deepEqual(b.units.map((u) => u.from), [1, 11, 21, 31]);
      b.topics.forEach((t, i) => {
        assert.deepEqual(t.p, [5 + 3 * i, 6 + 3 * i, 7 + 3 * i], `${sj}-5-${b.part} #${i + 1}`);
        assert.ok(t.uz && t.ru && t.en, `${sj}-5-${b.part} #${i + 1}: tarjima`);
      });
    });
  }
});

test('5-sinf: San’at, Texnologiya, Sport, Moliyaviy savodxonlik — 40 dars × 2 bet, 4–5 bob', () => {
  const exp = { art: [4, -2, 1], tech: [4, -2, 1], fin: [4, -2, 1], sport: [5, 0, 3] };
  for (const [id, [units, offset, first]] of Object.entries(exp)) {
    const b = S.book(id, 5, 1);
    assert.ok(b, `${id} 5-sinf kitobi yo‘q`);
    assert.equal(b.topics.length, 40, id);
    assert.equal(b.units.length, units, id);
    assert.equal(b.offset, offset, id);
    assert.equal(b.topics[0].p[0], first, id);
    assert.equal(b.topics[39].p[1] - b.offset <= 84, true, `${id}: oxirgi sahifa PDF ichida`);
    b.topics.forEach((t, i) => { assert.equal(t.p.length, 2); assert.ok(t.ru && t.en, `${id} #${i + 1}: tarjima`); });
  }
  assert.equal(S.get('fin').tongue, 'uz');
  assert.ok(S.get('fin').grades.includes(5));
});

test('6-sinf: Ingliz va Rus tili Pathway 6 — 7 qism × 40 mavzu, har mavzu 3 bet', () => {
  for (const sj of ['eng', 'rus']) {
    const bs = S.books(sj, 6);
    assert.deepEqual(bs.map((b) => b.part), [1, 2, 3, 4, 5, 6, 7], `${sj}: qismlar`);
    bs.forEach((b) => {
      assert.equal(b.topics.length, 40, `${sj}-6-${b.part}`);
      assert.equal(b.offset, 2);
      assert.equal(b.first || 1, (b.part - 1) * 40 + 1, `${sj}-6-${b.part}: first`);
      assert.deepEqual(b.units.map((u) => u.from), [1, 11, 21, 31]);
      b.topics.forEach((t, i) => {
        assert.deepEqual(t.p, [5 + 3 * i, 6 + 3 * i, 7 + 3 * i], `${sj}-6-${b.part} #${i + 1}`);
        assert.ok(t.uz && t.ru && t.en, `${sj}-6-${b.part} #${i + 1}: tarjima`);
      });
    });
  }
});

test('6-sinf: San’at, Texnologiya, Sport, Moliyaviy savodxonlik — 40 dars × 2 bet', () => {
  const exp = { art: [4, -2, 1], tech: [4, -2, 1], fin: [4, -2, 1], sport: [5, 0, 3] };
  for (const [id, [units, offset, first]] of Object.entries(exp)) {
    const b = S.book(id, 6, 1);
    assert.ok(b, `${id} 6-sinf kitobi yo‘q`);
    assert.equal(b.topics.length, 40, id);
    assert.equal(b.units.length, units, id);
    assert.equal(b.offset, offset, id);
    assert.equal(b.topics[0].p[0], first, id);
    assert.equal(b.topics[39].p[1] - b.offset <= 84, true, `${id}: oxirgi sahifa PDF ichida`);
    b.topics.forEach((t, i) => { assert.equal(t.p.length, 2); assert.ok(t.ru && t.en, `${id} #${i + 1}: tarjima`); });
  }
});

test('fromFile: PDF nomidan darslik topiladi, noaniq nom rad etiladi', () => {
  const id = (n) => { const m = S.fromFile(n); return m && `${m.sj.id}-${m.b.grade}-${m.b.part}`; };
  for (const [n, want] of [
    ['6-sinf Ingliz tili 7-qism.pdf', 'eng-6-7'], ['6-sinf Rus tili 1-qism.PDF', 'rus-6-1'], ["6-sinf Tasviriy san'at.pdf", 'art-6-1'], ['6-sinf_Texnologiya.pdf', 'tech-6-1'],
    ['6-sinf Jismoniy tarbiya.pdf', 'sport-6-1'], ['6-sinf Moliyaviy savodxonlik (1).pdf', 'fin-6-1'], ['Grade 6 Russian part 3.pdf', 'rus-6-3'], ['6 класс Русский язык часть 3.pdf', 'rus-6-3'],
    ['6-sinf Rus tili.pdf', null], ['6-sinf Rus tili 9-qism.pdf', null], ['Rus tili 1-qism.pdf', null], ['6-sinf.pdf', null], ['', null],
  ]) assert.equal(id(n), want, n);
});

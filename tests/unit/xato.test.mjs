// Xatolar ustida ishlash (xato.js): takror jadvali, o'qituvchi testidan olish, hajm chegarasi, qurilmalar birlashishi
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL('../../' + f, import.meta.url), 'utf8');
const DAY = 864e5;
function world(user) {
  let now = new Date(2026, 11, 29, 15, 30).getTime();
  class D extends Date { constructor(...a) { if (a.length) super(...a); else super(now); } static now() { return now; } }
  const win = { Date: D, console, document: { documentElement: { lang: 'uz' } }, XP: { s: { M: {} }, saves: 0, save() { this.saves++; } } };
  if (user) win.ZKAuth = { user: { role: user }, isStaff: () => user !== 'student' };
  win.window = win; vm.runInNewContext(read('xato.js'), win);
  return { win, Z: win.ZKMist, recs: () => Object.values(win.XP.s.M), go: (d) => { now += d * DAY; }, now: () => now };
}
const Q = (i, extra) => ({ q: { uz: `Savol ${i}`, ru: `Вопрос ${i}` }, o: ['a', 'b', 'c'], a: 1, ttl: 'Rus tili', href: '#s/rus/3/1/1', ...extra });

test('xato 2 kundan keyin, keyin 7 kundan keyin chiqadi va o‘zlashtiriladi', () => {
  const w = world('student');
  w.Z.rec(Q(1), true); assert.equal(w.recs().length, 0, "to'g'ri javob yig'ilmaydi");
  w.Z.rec(Q(1), false); assert.equal(w.recs().length, 1); assert.equal(w.Z.due(), 0);
  w.Z.rec(Q(1), true); assert.equal(w.recs()[0].s, 0, "vaqti kelmasdan to'g'ri topish takrorni bekor qilmaydi");
  w.go(1); assert.equal(w.Z.due(), 0);
  w.go(1); assert.equal(w.Z.due(), 1);
  w.Z.rec(Q(1), true); assert.equal(w.Z.due(), 0); assert.equal(w.recs()[0].s, 1);
  w.go(6); assert.equal(w.Z.due(), 0); w.go(1); assert.equal(w.Z.due(), 1);
  w.Z.rec(Q(1), true); assert.equal(w.recs()[0].ok, 1); assert.equal(w.win.XP.s.Mn, 1);
  w.Z.rec(Q(1), false); assert.equal(w.recs()[0].s, 0, 'yana xato — boshidan'); w.go(2); assert.equal(w.Z.due(), 1);
});
test('takrorda xato bo‘lsa boshidan; bitta so‘zning turli savollari bitta yozuv', () => {
  const w = world('student');
  w.Z.rec(Q(1, { w: 'дом' }), false); w.Z.rec(Q(2, { w: 'Дом' }), false); assert.equal(w.recs().length, 1);
  w.go(2); w.Z.rec(Q(1, { w: 'дом' }), true); w.go(7); w.Z.rec(Q(1, { w: 'дом' }), false);
  assert.equal(w.recs()[0].s, 0); assert.equal(w.recs()[0].w, 3); assert.equal(w.Z.due(), 0);
});
test('xodimning xatolari yig‘ilmaydi, yaroqsiz va juda katta savol kirmaydi', () => {
  const t = world('teacher'); t.Z.rec(Q(1), false); assert.equal(t.recs().length, 0);
  const w = world('student');
  w.Z.rec({ q: 'x' }, false); w.Z.rec(Q(1, { a: 9 }), false); w.Z.rec(Q('x'.repeat(3000)), false); assert.equal(w.recs().length, 0);
  w.Z.rec(Q(1, { href: 'javascript:alert(1)' }), false); assert.equal(w.recs()[0].it.h, undefined);
});
test('o‘qituvchi testidagi xatolar bir marta va natija vaqti bilan qo‘shiladi', () => {
  const w = world('student'), at = w.now() - 3 * DAY;
  w.Z.importWrong([Q(1), { q: 'Yozing', t: ['uy'], ttl: 'HW' }], at); assert.equal(w.Z.due(), 2);
  w.Z.rec(Q(1), true); const n = w.win.XP.saves, s = JSON.stringify(w.win.XP.s.M);
  w.Z.importWrong([Q(1), { q: 'Yozing', t: ['uy'], ttl: 'HW' }], at); assert.equal(JSON.stringify(w.win.XP.s.M), s); assert.equal(w.win.XP.saves, n);
  w.Z.importWrong([Q(7)], w.now() - 20 * DAY); assert.equal(w.recs().length, 2, 'eski natija olinmaydi');
});
test('hajm chegarasi: progress hujjati (400 000 belgi) to‘lib ketmaydi', () => {
  const w = world('student');
  for (let i = 0; i < 200; i++) w.Z.rec(Q(i + 'я'.repeat(500)), false);
  assert.ok(w.recs().length <= 120 && w.recs().length > 30); assert.ok(JSON.stringify(w.win.XP.s.M).length <= 90000);
});
test('ikki qurilma: yozuvning yangisi butunligicha olinadi', () => {
  const src = read('auth.js').match(/function mergeProg\(a, b\) \{[\s\S]*?\n  \}/)[0];
  const merge = vm.runInNewContext(`(${src})`);
  const old = { _u: 1, s: 1, d: 900, w: 1, it: { q: 'a' } }, nw = { _u: 2, s: 0, d: 300, w: 2, it: { q: 'a' } };
  for (const m of [merge({ xp: 5, M: { k: old } }, { xp: 3, M: { k: nw } }), merge({ xp: 5, M: { k: nw } }, { xp: 3, M: { k: old } })]) { assert.equal(m.xp, 5); assert.equal(JSON.stringify(m.M.k), JSON.stringify(nw)); }
  assert.equal(JSON.stringify(merge({ k: { _u: 3, ok: 1 } }, { k: nw })), JSON.stringify({ k: { _u: 3, ok: 1 } }));
});

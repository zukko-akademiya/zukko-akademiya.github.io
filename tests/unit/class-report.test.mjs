// lib/class-report.js — sinf tahlili hisob-kitobi.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../../lib/class-report.js');
const NOW = 1e12, DAY = 864e5;
const students = ['a', 'b', 'c'].map((id) => ({ id, name: id.toUpperCase(), cls: '5-A' }));
const as = (id, topic, ago, x = {}) => ({ id, title: 'T ' + id, topic, subj: 'rus', uids: ['a', 'b', 'c'], start: NOW - (ago + 1) * DAY, end: NOW - ago * DAY, vars: [{ qs: [{ id: 'q1', t: 'Savol 1', o: ['w', 'x', 'y', 'z'] }, { id: 'q2', t: 'Savol 2', o: ['1', '2', '3', '4'] }] }], ...x });
const res = (aid, uid, ok1, ok2, n = 1) => { const c = +ok1 + +ok2; return { id: `${aid}_${uid}_${n}`, aid, uid, n, v: 0, correct: c, total: 2, pct: c * 50, detail: [{ id: 'q1', a: ok1 ? 0 : 2, ok: ok1 }, { id: 'q2', a: ok2 ? 0 : null, ok: ok2 }] }; };
const run = (assigns, results, attempts) => C.analyze({ students, assigns, results, attempts, now: NOW });

test('mavzular: eng ko\'p xato qilingani birinchi, bir mavzudagi ishlar birlashadi, eng yaxshi urinish olinadi', () => {
  const R = run([as('1', 'Padej', 9), as('2', ' padej ', 5), as('3', 'Fe\'l', 3)], [res('1', 'a', false, false), res('1', 'a', true, true, 2), res('1', 'b', false, true), res('2', 'a', false, false), res('3', 'a', true, true)]);
  assert.deepEqual(R.topics.map((t) => [t.name, t.err, t.wrong, t.total, t.works]), [['Padej', 50, 3, 6, 2], ["Fe'l", 0, 0, 2, 1]]);
  assert.deepEqual(R.topics[0].weak.map((w) => w.id).sort(), ['a', 'b']);
});
test('savollar: kamida ikki kishi xato qilgan; ko\'p tanlangan xato javob', () => {
  const R = run([as('1', 'M', 2)], [res('1', 'a', false, true), res('1', 'b', false, true), res('1', 'c', true, false)]);
  assert.equal(R.questions.length, 1);
  assert.deepEqual([R.questions[0].text, R.questions[0].bad, R.questions[0].n, R.questions[0].common], ['Savol 1', 2, 3, { text: 'y', n: 2 }]);
});
test('orqada: bajarmagan, past natija, pasayish; baholanmagan va jonli ish «bajarmagan» emas', () => {
  const four = [as('1', 'M', 9), as('2', 'M', 7), as('3', 'M', 5), as('4', 'M', 3), as('L', 'J', 2, { live: {} }), as('F', 'K', -2)];
  const R = run(four, [res('1', 'a', true, true), res('2', 'a', true, true), res('3', 'a', true, false), res('4', 'a', true, true), res('1', 'b', true, true), res('2', 'b', true, true)], { '3|b': true });
  const by = Object.fromEntries(R.rows.map((x) => [x.id, x]));
  assert.deepEqual(by.a.why, ['drop']); assert.equal(by.a.drop, 25);
  assert.equal(by.b.missed, 1); assert.deepEqual(by.b.why, []);
  assert.deepEqual([by.c.missed, by.c.avg, by.c.why], [4, null, ['none']]);
  assert.equal(R.behind[0].id, 'c');
});
test('pick: davr, fan, haftalik xulosa va boshqa sinf ishlari', () => {
  const ids = new Set(['a']), l = [as('1', 'M', 2), as('2', 'M', 40), as('3', 'M', 1, { subj: 'eng' }), as('4', '', 1, { wk: {} }), as('5', 'M', 1, { uids: ['z'] })];
  assert.deepEqual(C.pick(l, ids, { now: NOW, from: NOW - 30 * DAY, subj: 'rus' }).map((x) => x.id), ['1']);
  assert.deepEqual(C.pick(l, ids, { now: NOW, from: 0 }).map((x) => x.id), ['1', '2', '3']);
});
test('natija yo\'q: bo\'sh sinf ham hisobni yiqitmaydi', () => {
  const R = C.analyze({ students: [], assigns: [], results: [], now: NOW });
  assert.deepEqual([R.avg, R.done, R.topics.length, R.behind.length], [null, null, 0, 0]);
});

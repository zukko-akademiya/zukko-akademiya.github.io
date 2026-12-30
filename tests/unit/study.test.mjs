import test from 'node:test';
import assert from 'node:assert/strict';
import tools from '../../lib/study.js';
const { rank, nextIndex, round, shuffle } = tools;

test('Bilim xaritasi yopiq darsni tavsiya qilmaydi, past natijadan boshlaydi', () => {
  const topics = [null, 70, 50, 40].map((score,i) => ({score,open:i !== 2}));
  assert.equal(nextIndex(topics), 3);
  topics[3].score = 90;
  assert.equal(nextIndex(topics), 0);
  topics[0].score = 70;
  assert.equal(nextIndex(topics), -1);
  assert.equal(nextIndex([]), -1);
});

test('Qidiruv tutuq belgilarini, uch tildagi savollarni va bo‘sh natijani ajratadi', () => {
  const source = ['Matn uslublari', 'So‘z turkumlari', 'Text styles', 'Стили текста'];
  const hits = q => rank(q, source, x => x);
  assert.deepEqual(hits("So'z nima?"), [source[1]]);
  assert.equal(hits('What are text styles?')[0], source[2]);
  assert.equal(hits('Что такое стили?')[0], source[3]);
  assert.deepEqual(hits('noma’lum'), []);
  assert.deepEqual(hits('???'), []);
});

for (const mode of ['add','times','bits']) test('Arena · ' + mode + ' · to‘g‘ri yechim va 4 xil variant', () => {
  for (let i = 0; i < 100; i++) {
    const tasks = round(mode);
    assert.equal(new Set(tasks.map(x => x.q)).size, 5);
    for (const x of tasks) {
      const [a, op, b] = x.q.split(' ');
      const expected = mode === 'bits' ? parseInt(a,2) : op === '×' ? a*b : op === '+' ? +a + +b : a-b;
      assert.equal(x.value,expected);
      assert.equal(new Set(x.opts).size, 4);
      assert.equal(x.opts.length, 4);
      assert.ok(x.opts.includes(expected));
      assert.deepEqual(shuffle(x.opts).sort(), x.opts.slice().sort());
    }
  }
});

// Xatolar ustida ishlash: testdagi xato → 2 kundan keyin takror → to'g'ri topilguncha qaytadi
import { test, expect, MOCK, waitReady, pickLang } from './fixtures.mjs';

const DAY = 864e5;
const seed = () => {
  const auth = { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } };
  const users = { s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '3A' } };
  const W = (w, uz, emoji) => ({ w, uz, ru: w, en: uz, emoji });
  const now = Date.now(), L = { words: [W('дом', 'uy', '🏠'), W('мама', 'ona', '👩'), W('папа', 'ota', '👨'), W('кошка', 'mushuk', '🐱'), W('сад', "bog'", '🌳')],
    ex: [{ n: 4, pg: 9, type: 'fill', t: 'Yozing', i: { uz: 'Tushib qolgan harf', ru: 'Буква', en: 'Letter' }, items: [{ q: 'д_м', a: ['дом'] }, { q: 'с_д', a: ['сад'] }] },
      { n: 5, pg: 9, type: 'match', t: 'Moslang', i: { uz: 'Juftini toping', ru: 'Пара', en: 'Pair' }, left: ['дом', 'сад'], right: ['uy', "bog'"], a: [0, 1] }] };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users,
    lessons: { 'rus-3-1-1': { s: 'rus', g: 3, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'admin' } }, lessonIndex: { 'rus-3-1': { count: 50 } },
    examAssign: { hw1: { owner: 't2', title: 'Uy vazifasi 1', subj: 'rus', level: 'm', nq: 2, dur: 20, tries: 1, start: now - 6 * 864e5, end: now - 3 * 864e5, cls: '3A', uids: ['s1'], vmap: {}, vars: [{ qs: [{ id: 'q1', t: '2 + 2 <b>?', o: ['3', '4', '5', '6'] }, { id: 'q2', k: 'txt', t: 'Uy ruscha', o: [] }] }], reveal: true, board: { on: false }, hw: { th: [], tc: [], note: '' }, created: now - 6 * 864e5 } },
    examResults: { hw1_s1_1: { aid: 'hw1', uid: 's1', n: 1, v: 0, owner: 't2', title: 'Uy vazifasi 1', total: 2, reveal: true, at: now - 3 * 864e5, detail: [{ id: 'q1', a: 0, ok: false, c: 1 }, { id: 'q2', a: 'сад', ok: false, c: 'дом; домик' }] } },
  } }));
  localStorage.setItem('zk_mock_session', 's1'); localStorage.setItem('zk_subj', 'rus');
};
async function start(page, hash, strip) {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  if (strip) await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); delete d.col.examResults; const l = JSON.parse(d.col.lessons['rus-3-1-1'].j); delete l.ex; d.col.lessons['rus-3-1-1'].j = JSON.stringify(l); localStorage.setItem('zk_mock_db', JSON.stringify(d)); });
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}
const recs = (page) => page.evaluate(() => Object.values(XP.s.M));
// Vaqt o'tishi: yig'ilgan xatolarning takror vaqtini kunlarga yaqinlashtiramiz
const pass = (page, days) => page.evaluate((ms) => { Object.values(XP.s.M).forEach((r) => { if (r.d) r.d -= ms; }); XP.save(); }, days * DAY);

test('testdagi xato 2 kundan keyin takrorga chiqadi, to‘g‘ri topilguncha qaytadi', async ({ page }) => {
  await start(page, 's/rus/3/1/1', true);
  await page.locator('.tabs button[data-tab=quiz]').click();
  await expect(page.locator('.tr-opts button').first()).toBeVisible();
  // har savolga birinchi variant: bir qismi xato bo'ladi
  let wrong = 0;
  for (let i = 0; i < 10; i++) {
    await page.locator('.tr-opts button').first().click();
    if (await page.locator('.tr-fb.bad').count()) wrong++;
    await page.locator('#qn, #qf').click();
  }
  await expect(page.locator('.tr-res')).toBeVisible();
  test.skip(!wrong, 'tasodifan hammasi to‘g‘ri');
  await expect(page.locator('.zkm-note')).toContainText('2 kundan keyin');
  const n = (await recs(page)).length; expect(n).toBeGreaterThan(0); expect(n).toBeLessThanOrEqual(5); // so'z bittadan
  await page.goto(`${MOCK}#xatolar`);
  await expect(page.locator('h1')).toHaveText('Xatolar ustida ishlash');
  await expect(page.locator('.zkm-top')).toContainText('Bugun takrorlash yo‘q');
  await expect(page.locator('.zkm-l li')).toHaveCount(n); await expect(page.locator('.zkm-l li').first()).toContainText('2 kundan keyin');
  await page.evaluate(() => { location.hash = '#home'; }); await expect(page.locator('.zk-sj-sec')).toBeVisible(); await expect(page.locator('.zkm-card')).toHaveCount(0);
  await page.evaluate(() => Object.values(XP.s.M).forEach((r, i) => { r.it.q = 'Savol-' + i; delete r.it.say; })); // rasm va tinglash savollari matni bir xil bo'ladi — sinov uchun nomlaymiz
  await pass(page, 2);
  await page.evaluate(() => { location.hash = '#s/rus'; }); await expect(page.locator('.zkm-card')).toContainText(`${n} ta savol`);
  await page.evaluate(() => { location.hash = '#home'; }); await page.locator('.zkm-card .btn').click();
  await page.locator('#zkmGo').click();
  // birinchisiga xato: oxirida yana chiqadi; qolganlari to'g'ri
  const ans = async (right) => { const q = await page.locator('#trq').innerText(); const k = await page.evaluate((t) => Object.values(XP.s.M).find((y) => y.it && y.it.q === t.trim()).it.a, q); await page.locator(right ? `.tr-opts [data-k="${k}"]` : `.tr-opts button:not([data-k="${k}"])`).first().click(); };
  await ans(false); await expect(page.locator('.tr-fb')).toContainText('yana chiqadi'); await page.locator('#zkmN').click();
  for (let i = 0; i < n; i++) { await ans(true); await expect(page.locator('.tr-fb.ok')).toBeVisible(); await page.locator('#zkmN').click(); }
  await expect(page.locator('.zkm-top')).toContainText(`Birinchi urinishda ${n - 1} tasi`);
  const r = await recs(page); expect(r.filter((x) => x.s === 0)).toHaveLength(1); expect(r.filter((x) => x.s === 1)).toHaveLength(n - 1);
});

test('kitob mashqi va o‘qituvchi testidagi xatolar; yozma javob, til almashishi, profil kartasi', async ({ page }) => {
  await start(page, 's/rus/3/1/1');
  await expect.poll(async () => (await recs(page)).length).toBe(2); // uy vazifasi natijasidan
  const ex = page.locator('#sjEx');
  await ex.locator('[data-x="0"]').click();
  await ex.locator('input').nth(0).fill('дым'); await ex.locator('input').nth(1).fill('Сад'); await ex.locator('[data-chk]').click();
  await ex.locator('input').nth(0).fill('дом'); await ex.locator('[data-chk]').click();
  await expect.poll(async () => (await recs(page)).length).toBe(3);
  await ex.locator('[data-next]').click();
  await ex.locator('[data-l="0"]').click(); await ex.locator('[data-r="1"]').click();
  await expect.poll(async () => (await recs(page)).length).toBe(4);
  await page.evaluate(() => { location.hash = '#me'; });
  await expect(page.locator('.zkm-card')).toContainText('2 ta savol takrorlash vaqti keldi');
  await page.locator('.zkm-card .btn').click();
  await expect(page.locator('.zkm-l')).toContainText('2 + 2 <b>?'); // o'qituvchi matni HTML emas
  await page.locator('#zkmGo').click();
  for (let i = 0; i < 2; i++) {
    if (await page.locator('#zkmI').count()) {
      await pickLang(page, 'ru'); await expect(page.locator('h1')).toHaveText('Работа над ошибками'); await expect(page.locator('#zkmI')).toBeVisible();
      await page.locator('#zkmI').fill(' Домик. '); await page.locator('#zkmI').press('Enter');
    } else await page.locator('.tr-opts button', { hasText: '4' }).click();
    await expect(page.locator('.tr-fb.ok')).toBeVisible(); await page.locator('#zkmN').click();
  }
  await expect(page.locator('.zkm-top')).toContainText('всё верно');
  // Sahifa yangilansa, natija qayta qo'shilmaydi
  await page.reload(); await waitReady(page); await page.waitForTimeout(500);
  expect(await page.evaluate(() => ZKMist.due())).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});

// Kitobdagi mashqlar (zk-ex.js): dars mazmunida `ex` bo'lsa, «So'z o'yinlari» o'rnida shu mashqlar chiqadi va tekshiriladi.
// Matnlar — sinov uchun o'ylab topilgan (haqiqiy darslik matni repoda bo'lmaydi).
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = (withEx) => {
  const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
  const W = (w, uz) => ({ w, uz, ru: uz, en: `${w} (en)`, emoji: '⭐' });
  const i = { uz: 'Ko‘rsatma', ru: 'Инструкция', en: 'Do it' };
  const L = { words: [W('cat', 'mushuk'), W('run', 'yugurmoq'), W('park', 'bog')], quiz: [] };
  if (withEx) L.ex = [
    { n: 1, pg: 7, type: 'sort', t: 'Sort', i, cats: ['Animals', 'Actions', 'Places'], items: [{ w: 'cat', a: [0] }, { w: 'run', a: [1] }, { w: 'park', a: [2, 1] }] },
    { n: 2, pg: 7, type: 'match', t: 'Match', i, left: ['a **cat**', 'to run', 'to jog'], right: ['a pet', 'to go fast'], a: [0, 1, 1] },
    { n: 3, pg: 7, type: 'mc', t: 'Choose', i, qs: [{ q: 'Pick one', o: ['no', 'yes'], a: 1 }, { q: 'Pick two', o: ['x', 'good', 'fine'], a: [1, 2] }] },
    { n: 4, pg: 7, type: 'fill', t: 'Fill', i, items: [{ q: 'c_t', a: ['cat'] }, { q: 'r_n', a: ['run', 'ran'] }] },
    { n: 5, pg: 7, type: 'tick', t: 'Speak', i, items: ['Say <b>hi</b>', 'Say bye'] },
    { n: 8, pg: 7, type: 'match', t: 'Pictures', i, left: ['cat', 'dog'], right: [{ pic: [7, 0, 0.5, 0, 0.5] }, { pic: [7, 0.5, 1, 0, 0.5] }], a: [0, [1, 0]] },
    { n: 6, type: 'match', t: 'Buzuq', left: ['x'], right: ['y', 'z'], a: [9] }, // noto'g'ri mashq ko'rsatilmaydi
  ];
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } }, col: { users: { s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '5A' } }, lessons: { 'eng-5-1-1': { s: 'eng', g: 5, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'admin' } }, content: { 'eng-5-1-7': { s: 'eng', g: 5, part: 1, p: 7, n: 1, img: PNG, w: 10, h: 20 } } } }));
  localStorage.setItem('zk_mock_session', 's1'); localStorage.setItem('zk_subj', 'eng');
};
async function open(page, withEx) {
  await page.goto(MOCK + '#home'); await page.evaluate(seed, withEx);
  await page.goto(`${MOCK}#s/eng/5/1/1`); await page.reload(); await waitReady(page);
}

test('mashqlar o‘yinlar o‘rnida chiqadi, tekshiriladi va natija saqlanadi', async ({ page }) => {
  await open(page, true);
  const box = page.locator('#sjEx');
  await expect(box.locator('[data-x]')).toHaveCount(6);
  await expect(box).toContainText('7-bet');
  await expect(page.locator('#sjGames')).toHaveCount(0);
  const xp0 = await page.evaluate(() => XP.s.xp);
  // 1: ustunlarga ajratish — bitta xato bilan
  await box.locator('[data-x="0"]').click();
  const put = async (w, c) => { await box.locator('[data-w]', { hasText: w }).click(); await box.locator(`[data-c="${c}"]`).click(); };
  await put('cat', 2); await expect(box.locator('.zkx-msg')).toContainText('mos emas');
  await put('cat', 0); await put('run', 1); await put('park', 1);
  await expect(box.locator('.zkx-msg')).toContainText('3 tadan 2 tasi');
  // 2: bir javob ikki qatorga mos
  await box.locator('[data-next]').click();
  await expect(box.locator('mark')).toHaveText('cat');
  for (const [l, r] of [[1, 1], [0, 0], [2, 1]]) { await box.locator(`[data-l="${l}"]`).click(); await box.locator(`[data-r="${r}"]`).click(); }
  await expect(box.locator('.zkx-msg')).toContainText('3 tadan 3 tasi');
  // 3: bitta va bir nechta javobli savol
  await box.locator('[data-next]').click();
  await box.locator('[data-q="0"] [data-o="0"]').click();
  await expect(box.locator('[data-q="0"] [data-o="1"]')).toHaveClass(/ok/);
  await box.locator('[data-q="1"] [data-o="2"]').click(); await box.locator('[data-q="1"] [data-o="1"]').click();
  await expect(box.locator('.zkx-msg')).toContainText('2 tadan 1 tasi');
  // 4: yozma — katta harf xato emas, noto'g'risi tuzatiladi
  await box.locator('[data-next]').click();
  await box.locator('#zkxF0').fill(' CAT '); await box.locator('#zkxF1').fill('rxn'); await box.locator('[data-chk]').click();
  await expect(box.locator('.zkx-msg')).toContainText('1 ta xato');
  await box.locator('#zkxF1').fill('ran'); await box.locator('#zkxF1').press('Enter');
  await expect(box.locator('.zkx-msg')).toContainText('2 tadan 1 tasi');
  // 5: og'zaki — belgilash, baho va XP yo'q; matn HTML sifatida o'qilmaydi
  await box.locator('[data-next]').click();
  await expect(box.locator('.zkx-t')).toContainText('Say <b>hi</b>');
  for (const c of await box.locator('.zkx-t input').all()) await c.check();
  await expect(box.locator('.zkx-msg')).toContainText('bajarildi');
  await box.locator('[data-back]').click();
  await expect(box.locator('.zkg-card.done')).toHaveCount(5);
  await expect(box).toContainText('5/6');
  expect(await page.evaluate(() => XP.s.G['eng-5-1-1'].x)).toEqual({ 1: 67, 2: 100, 3: 50, 4: 50, 5: 100 });
  expect(await page.evaluate(() => XP.s.xp)).toBe(xp0 + 12);
  // Qayta yechish: XP takror berilmaydi
  await box.locator('[data-x="2"]').click();
  await box.locator('[data-q="0"] [data-o="1"]').click(); await box.locator('[data-q="1"] [data-o="1"]').click(); await box.locator('[data-q="1"] [data-o="2"]').click();
  expect(await page.evaluate(() => [XP.s.G['eng-5-1-1'].x[3], XP.s.xp])).toEqual([100, xp0 + 12]);
});

test('kitob sahifasidan kesilgan rasm bilan moslashtirish', async ({ page }) => {
  await open(page, true);
  const box = page.locator('#sjEx');
  await box.locator('[data-x="5"]').click();
  await expect(box.locator('[data-r="1"] .zkx-pic')).toHaveCSS('background-image', /data:image\/png/);
  await expect(box.locator('[data-r="1"] .zkx-pic')).toHaveCSS('background-size', '200% 200%');
  for (const [l, r] of [[1, 1], [0, 0]]) { await box.locator(`[data-l="${l}"]`).click(); await box.locator(`[data-r="${r}"]`).click(); }
  await expect(box.locator('.zkx-msg')).toContainText('2 tadan 2 tasi');
});

test('mashq kiritilmagan darsda «So‘z o‘yinlari» avvalgidek', async ({ page }) => {
  await open(page, false);
  await expect(page.locator('#sjGames [data-g="m"]')).toBeVisible();
  await expect(page.locator('#sjEx')).toHaveCount(0);
});

test('mashqlar ro‘yxati uslubi boshqa vidjetlarsiz ham yuklanadi', async ({ page }) => {
  await open(page, true);
  await expect(page.locator('#sjEx [data-x]')).toHaveCount(6);
  // zk-fx uslubini odatda karta yoki o'yin yuklaydi; ular ekranda bo'lmagan holatni takrorlaymiz
  await page.evaluate(() => {
    ['zkFxCss', 'zkxCss'].forEach((id) => { const s = document.getElementById(id); if (s) s.remove(); });
    const d = document.createElement('div'); d.id = 'exTest'; document.body.appendChild(d);
    ZKEx.mount(d, 'x-1-1-1', [{ n: 1, type: 'tick', t: 'A', items: ['a'] }], {});
  });
  await expect(page.locator('#exTest .zkg-pick')).toHaveCSS('display', 'grid');
});

// O'qish tezligi: matn → savollar → so'z/daqiqa va o'sish; tushunmasa yoki varaqlab o'tsa hisobga olinmaydi
import { test, expect, MOCK, waitReady, pickLang } from './fixtures.mjs';

const seed = (R) => {
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } }, col: { users: { s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '3A' } } } }));
  localStorage.setItem('zk_mock_session', 's1'); localStorage.setItem('zk_prog_owner', 's1');
  if (R) localStorage.setItem('zk_prog', JSON.stringify({ xp: 0, R }));
};
async function open(page, hash, R) { await page.goto(MOCK + '#home'); await page.evaluate(seed, R); await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page); }
// Soat oldinga suriladi — test haqiqiy vaqt kutmaydi
const skip = (page, ms) => page.evaluate((n) => { const o = performance.now.bind(performance); performance.now = () => o() + n; }, ms);
async function answer(page, id, right) {
  const qs = await page.evaluate((i) => ZKReadTexts.get(i).q, id);
  for (let i = 0; i < 3; i++) await page.locator('.rd-quiz fieldset').nth(i).locator('label').filter({ has: page.getByText(qs[i][i < right ? 1 : 2], { exact: true }) }).click();
  await page.locator('.rd-quiz [type=submit]').click();
}
const R = () => JSON.parse(localStorage.getItem('zk_prog') || '{}').R;

test('o\'qish: ro\'yxatdan natijagacha, saqlanadi va o\'sish ko\'rinadi', async ({ page }) => {
  await open(page, 'home', { h: { 1766000000000: { t: 'uz-3-2', l: 'uz', w: 50, q: 100 } }, b: { uz: 50 }, d: { 'uz-3-2': 50 } });
  await page.locator('.zk-readcard').click();
  await expect(page.locator('h1')).toHaveText('O‘qish tezligi');
  await expect(page.locator('.rd-pick [data-g="3"]')).toHaveAttribute('aria-pressed', 'true'); // 3A o'quvchi — 3–4-sinf matnlari
  await expect(page.locator('.rd-card')).toHaveCount(3);
  await page.locator('.rd-card').first().click();
  await expect(page.locator('.rd-text')).toHaveCount(0); // boshlanmaguncha matn ko'rinmaydi
  await page.locator('#rdGo').click();
  await expect(page.locator('.rd-text')).toContainText('Chumolilar juda mehnatkash');
  await skip(page, 60_000);
  await page.locator('#rdEnd').click();
  await expect(page.locator('.rd-text')).toHaveCount(0);
  await page.locator('.rd-quiz [type=submit]').click();
  await expect(page.locator('.rd-err')).toContainText('1-savolga');
  await answer(page, 'uz-3-1', 3);
  const w = Number(await page.locator('.rd-num b').innerText()); // 87 so'z, bir daqiqadan sal ko'proq
  expect(w).toBeGreaterThan(65); expect(w).toBeLessThanOrEqual(87);
  await expect(page.locator('.rd-msg')).toContainText('Yangi rekord');
  await expect(page.locator('.rd-res')).toContainText('3-sinf uchun taxminiy mo‘ljal: 65');
  await expect(page.locator('.rd-stats')).toContainText('+' + (w - 50));
  await expect(page.locator('.rd-chart circle')).toHaveCount(2);
  const r = await page.evaluate(R); expect(r.b.uz).toBe(w); expect(Object.keys(r.h)).toHaveLength(2);
  expect(await page.evaluate(() => XP.s.xp)).toBeGreaterThanOrEqual(15);
  await page.reload(); await waitReady(page); // yangilangach natija saqlanib qoladi, mashq boshidan
  await expect(page.locator('#rdGo')).toBeVisible(); expect((await page.evaluate(R)).b.uz).toBe(w);
});

test('varaqlab o\'tish va tushunmaslik hisobga olinmaydi', async ({ page }) => {
  await open(page, 'oqish-tezligi/uz-3-1');
  await page.locator('#rdGo').click(); await page.locator('#rdEnd').click();
  await answer(page, 'uz-3-1', 3);
  await expect(page.locator('.rd-msg')).toContainText('juda tez');
  await page.locator('#rdGo').click(); await skip(page, 60_000); await page.locator('#rdEnd').click();
  await answer(page, 'uz-3-1', 1);
  await expect(page.locator('.rd-msg')).toContainText('tushunish muhim');
  expect(await page.evaluate(R)).toBeFalsy();
  await expect(page.locator('.rd-grow')).toHaveCount(0);
});

test('boshqa oynada o\'tgan vaqt sanalmaydi; til almashsa mashq davom etadi', async ({ page }) => {
  await open(page, 'oqish-tezligi/en-3-1');
  await page.locator('#rdGo').click(); await skip(page, 60_000);
  const vis = (v) => page.evaluate((s) => { Object.defineProperty(document, 'visibilityState', { value: s, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, v);
  await vis('hidden'); await skip(page, 600_000); await vis('visible');
  await pickLang(page, 'ru');
  await expect(page.locator('.rd-text')).toContainText('Penguins are birds');
  await page.locator('#rdEnd').click();
  await answer(page, 'en-3-1', 2);
  expect(Number(await page.locator('.rd-num b').innerText())).toBeGreaterThan(80); // 116 so'z ≈ 1 daqiqa, 11 emas
  await expect(page.locator('.rd-wrong')).toContainText('The father');
});

test('fan sahifasidan shu tildagi matnlar ochiladi; profilda havola bor', async ({ page }) => {
  await open(page, 'oqish-tezligi/ru');
  await expect(page.locator('.rd-pick [data-l="ru"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.rd-card').first()).toContainText('Почему ёжик колючий');
  await page.locator('.rd-pick [data-g="9"]').click();
  await expect(page.locator('.rd-card').first()).toContainText('Язык и мышление');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto(MOCK + '#me');
  await expect(page.locator('.zk-quick-actions a[href="#oqish-tezligi"]')).toBeVisible();
});

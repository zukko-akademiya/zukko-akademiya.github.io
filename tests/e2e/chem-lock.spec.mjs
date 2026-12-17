// Kimyo 6–8-sinf darslari ochiq faylda emas: sayt data-g6/7/8.js so'ramaydi; darslar kirgandan keyin olinadi;
// administrator darslar faylini panel orqali yuklaydi (sinov rejimida — brauzer xotirasiga).
import { test, expect, gotoMock, bootstrapAdmin } from './fixtures.mjs';

test('kirish oynasida dars fayllari yuklanmaydi; kirgandan keyin darslar bor', async ({ page }) => {
  const asked = [];
  page.on('request', (r) => { if (/data-g[678]\.js|chem-sample/.test(r.url())) asked.push(r.url()); });
  await page.goto('/index.html?mock#home');
  await expect(page.locator('.zk-gate form')).toBeVisible();
  expect(asked).toEqual([]);
  expect(await page.evaluate(() => Object.keys(window.BOOKS || {}))).toEqual([]);
  await bootstrapAdmin(page);
  expect(asked.some((u) => /data-g[678]\.js/.test(u))).toBe(false);
  expect(await page.evaluate(() => ['g6', 'g7', 'g8'].map((g) => window.BOOKS[g].lessons.length))).toEqual([35, 72, 68]);
});

test('administrator kimyo darslari faylini yuklaydi', async ({ page }) => {
  await bootstrapAdmin(page);
  await gotoMock(page, 'admin');
  const box = page.locator('#adChem');
  await expect(box).toContainText('Kimyo darslari');
  const src = `window.BOOKS = window.BOOKS || {};\n(function () { BOOKS.g6 = { units: [{ from: 1, t: { uz: "Yangi bo'lim", en: 'New unit' } }], lessons: [{ t: { uz: 'Yangi dars', en: 'New lesson' }, pts: [], terms: [], quiz: [] }, { t: { uz: 'Ikkinchi dars', en: 'Second lesson' }, pts: [], terms: [], quiz: [] }] }; })();`;
  await page.setInputFiles('#adChemIn', { name: 'data-g6.js', mimeType: 'text/javascript', buffer: Buffer.from(src) });
  await expect(page.locator('#adChemMsg')).toContainText('Yuklandi');
  await expect(box.locator('.chem-st[data-g=g6]')).toContainText('2 ta dars');
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('zk_mock_db')).col.books);
  expect(saved.chem.v6).toBeGreaterThan(0);
  expect(JSON.parse(saved['chem-g6'].j).lessons[0].t.uz).toBe('Yangi dars');
  // noto'g'ri fayl rad etiladi
  await page.setInputFiles('#adChemIn', { name: 'boshqa.json', mimeType: 'application/json', buffer: Buffer.from('{"x":1}') });
  await expect(page.locator('#adChemMsg')).toContainText('topilmadi');
});

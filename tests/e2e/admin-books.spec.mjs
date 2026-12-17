// Admin → Darsliklar: fan filtri, qidiruv, bir nechta JSON'ni birdaniga yuklash va tushunarli xato matni.
import { test, expect, gotoMock, bootstrapAdmin, waitReady } from './fixtures.mjs';

const panel = (page) => page.locator('#adBooks');
const visibleRows = (page) => panel(page).locator('tr[data-bk]:not([hidden])');

async function openBooks(page) {
  await bootstrapAdmin(page);
  await gotoMock(page, 'admin');
  await expect(panel(page).locator('tr[data-bk]').first()).toBeAttached();
}
// tanlangan darslik uchun to'g'ri tuzilgan dars mazmuni fayli
const lessonsFile = (page, id) => page.evaluate((id) => {
  const [s, g, p] = id.split('-'); const b = ZKSubjects.book(s, +g, +p);
  return JSON.stringify({ book: id, lessons: b.topics.map((_, i) => ({ n: (b.first || 1) + i, title: { uz: 'x' }, quiz: [] })) });
}, id);

test('darsliklar jadvali: fan filtri va qidiruv qatorlarni yashiradi, soni yangilanadi', async ({ page }) => {
  await openBooks(page);
  const all = await panel(page).locator('tr[data-bk]').count();
  expect(all).toBeGreaterThan(20);
  await panel(page).locator('#bkSj').selectOption('info');
  await expect(visibleRows(page)).toHaveCount(8);
  await expect(panel(page).locator('#bkCnt')).toContainText('8 ta darslik');
  await panel(page).locator('#bkQ').fill('7-sinf');
  await expect(visibleRows(page)).toHaveCount(1);
  await panel(page).locator('#bkQ').fill('yo‘q-bunday-narsa');
  await expect(visibleRows(page)).toHaveCount(0);
  await expect(panel(page).locator('#bkCnt')).toContainText('Hech narsa topilmadi');
  await panel(page).locator('#bkSj').selectOption('');
  await panel(page).locator('#bkQ').fill('');
  await expect(visibleRows(page)).toHaveCount(all);
});

test('bir nechta JSON birdaniga: har biri o‘z darsligiga joylanadi, begona fayl rad etiladi', async ({ page }) => {
  await openBooks(page);
  const f1 = await lessonsFile(page, 'info-1-1'), f2 = await lessonsFile(page, 'info-2-1');
  await panel(page).locator('#bkBulk').setInputFiles([
    { name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(f1) },
    { name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(f2) },
    { name: 'c.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ book: 'yoq-1-1', lessons: [] })) },
  ]);
  const rep = panel(page).locator('#bkRep');
  await expect(rep).toContainText('a.json → info-1-1: 66 ta dars');
  await expect(rep).toContainText('b.json → info-2-1: 66 ta dars');
  await expect(rep).toContainText('c.json: mos darslik topilmadi');
  await expect(panel(page).locator('tr[data-bk="info-1-1"] .bk-ls')).toContainText('Yuklandi: 66 ta dars');
  await expect(panel(page).locator('tr[data-bk="info-3-1"] .bk-ls')).toContainText('Yuklanmagan');
});

test('ruxsat xatosi tushunarli matn bilan ko‘rsatiladi', async ({ page }) => {
  await openBooks(page);
  await page.evaluate(() => { ZKAuth.backend.set = async () => { throw Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' }); }; });
  const f = await lessonsFile(page, 'info-1-1');
  await panel(page).locator('tr[data-bk="info-1-1"] input[data-l]').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(f) });
  const out = panel(page).locator('tr[data-bk="info-1-1"] .bk-ls');
  await expect(out).toContainText('Firebase qoidalari yangilanmagan');
  await expect(out).not.toContainText('Missing or insufficient');
});

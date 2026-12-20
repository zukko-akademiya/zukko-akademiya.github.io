// Redizayn va tuzatishlar (2026-12-20, design-v4.css 15-bo'lim, app.js).
import { test, expect, bootstrapAdmin, waitReady } from './fixtures.mjs';

test('menyuning tanlangan bandi o‘qiladi: to‘q fon ustida to‘q yozuv emas, yorug‘ shisha kapsula', async ({ page }) => {
  test.skip(test.info().project.name === 'mobile', 'kompyuter menyusi');
  await page.emulateMedia({ colorScheme: 'light' });
  await bootstrapAdmin(page);
  await page.evaluate(() => { location.hash = 'tests'; });
  const a = page.locator('nav#nav > a.on');
  await expect(a).toHaveAttribute('href', '#tests');
  const s = await a.evaluate((e) => { const c = getComputedStyle(e); return { color: c.color, bg: c.backgroundColor, img: c.backgroundImage }; });
  expect(s.img).toContain('gradient'); // shisha
  expect(s.bg).not.toBe('rgb(0, 85, 90)'); // avvalgi to'q zumrad fon
  const [r, g, b] = s.color.match(/\d+/g).map(Number);
  expect(r + g + b).toBeLessThan(200); // yozuv to'q — yorug' kapsulada o'qiladi
});

test('XP xabari deyarli shaffof emas (telefonda ostidagi matn ko‘rinmaydi)', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => { location.hash = 'g7-2'; });
  const t = page.locator('#xpToasts .xpt').first();
  await expect(t).toBeVisible();
  const img = await t.evaluate((e) => getComputedStyle(e).backgroundImage);
  const alphas = (img.match(/rgba\([^)]*\)/g) || []).map((x) => parseFloat(x.split(',')[3]));
  expect(alphas.length).toBeGreaterThan(0);
  expect(Math.min(...alphas)).toBeGreaterThanOrEqual(0.85);
});

test('planshet kengligida (1024 px) qidiruv kapsulasi «Qidirish» yozuvi bilan to‘liq', async ({ page }) => {
  test.skip(test.info().project.name === 'mobile', 'planshet kengligi');
  await page.setViewportSize({ width: 1024, height: 800 });
  await page.goto('/index.html#home'); await waitReady(page);
  await bootstrapAdmin(page);
  const w = await page.locator('header.top .search').evaluate((e) => e.getBoundingClientRect().width);
  expect(w).toBeGreaterThanOrEqual(100);
});

test('sahifa o‘tganda sarlavhaga fokus baribir beriladi (kechiktirilgan) va panel aylantirishda qalinlashadi', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => { location.hash = 'g7'; });
  await expect.poll(() => page.evaluate(() => document.activeElement && document.activeElement.tagName)).toBe('H1');
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(page.locator('header.top')).toHaveClass(/zk-scrolled/);
  await page.evaluate(() => { location.hash = 'g7-1'; });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator('header.top')).not.toHaveClass(/zk-scrolled/);
});

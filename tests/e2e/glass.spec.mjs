// «Liquid glass» dizayn (2026-12-09, design-v4.css): sukut bo'yicha yoqiladi, ?dz=0 — eski ko'rinish;
// kunduzi sahifa fan rangida, tungi rejimda to'q shisha; telefonda yuqori menyu ekranga sig'adi.
import { test, expect, waitReady } from './fixtures.mjs';

test('liquid glass yoqilgan: shisha panellar, fan rangidagi fon; ?dz=0 eski ko‘rinishni qaytaradi', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/index.html#home'); await waitReady(page);
  await expect(page.locator('html')).toHaveClass(/zk-glass/);
  const s = await page.evaluate(() => {
    const h = document.querySelector('header.top .wrap');
    return { bf: getComputedStyle(h).backdropFilter, font: getComputedStyle(document.body).fontFamily, css: [...document.styleSheets].some((x) => /design-v4\.css/.test(x.href || '')) };
  });
  expect(s.css).toBe(true);
  expect(s.bf).toContain('blur');
  expect(s.font).toMatch(/Inter/);
  await page.goto('/index.html?dz=0#home'); await waitReady(page);
  await expect(page.locator('html')).not.toHaveClass(/zk-glass/);
});

test('telefonda yuqori menyu tugmalari ekrandan chiqib ketmaydi', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html#home'); await waitReady(page);
  const r = await page.evaluate(() => { const w = document.querySelector('header.top .wrap'); return { sw: w.scrollWidth, cw: w.clientWidth, right: Math.max(...[...w.children].filter((c) => getComputedStyle(c).display !== 'none').map((c) => c.getBoundingClientRect().right)) }; });
  expect(r.right).toBeLessThanOrEqual(390);
});

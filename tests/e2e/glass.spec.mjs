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

test('til tanlash pastga ochiladigan menyu; yuqori tugmalar bir xil o‘lchamda va yumaloq', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html#home'); await waitReady(page);
  const menu = page.locator('#langMenu');
  await expect(menu).toBeHidden();
  await expect(page.locator('#langCur')).toHaveText('UZ');
  await page.locator('#langBtn').click();
  await expect(menu).toBeVisible();
  await expect(page.locator('#langBtn')).toHaveAttribute('aria-expanded', 'true');
  const pos = await page.evaluate(() => ({ b: document.getElementById('langBtn').getBoundingClientRect().bottom, m: document.getElementById('langMenu').getBoundingClientRect().top }));
  expect(pos.m).toBeGreaterThan(pos.b); // pastga ochiladi
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await page.locator('#langBtn').click();
  await menu.locator('button[data-lang=ru]').click();
  await expect(menu).toBeHidden();
  await expect(page.locator('#langCur')).toHaveText('RU');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  // tashqariga bosilsa yopiladi
  await page.locator('#langBtn').click(); await expect(menu).toBeVisible();
  await page.mouse.click(200, 600); await expect(menu).toBeHidden();
  const s = await page.evaluate(() => ['.zk-lang-btn', '.zk-theme', '.burger', '.search input'].map((q) => { const e = document.querySelector('header.top ' + q), r = e.getBoundingClientRect(); return { h: Math.round(r.height), rad: getComputedStyle(e).borderTopLeftRadius }; }));
  for (const x of s) { expect(x.h).toBe(s[0].h); expect(x.rad).toBe('999px'); }
});

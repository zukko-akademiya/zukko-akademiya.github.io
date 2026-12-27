// Yangi dizaynni kuchaytirish (2026-12-26, design-v5.css)
import { test, expect, waitReady } from './fixtures.mjs';
const go = (page, h) => page.evaluate((h) => { location.hash = '#' + h; }, h);
const isMobile = (page) => page.evaluate(() => matchMedia('(max-width: 800px)').matches);

test('fan kartasi: sinflar oralig‘i va «Tayyor» alohida qatorda, kartalar bir xil balandlikda', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  const card = page.locator('.zk-sj-sec .zk-sjcard[href="#s/eng"]');
  await expect(card.locator('small')).toHaveCount(2);
  await expect(card.locator('.zk-sj-rd')).toContainText('Tayyor');
  await expect(page.locator('.zk-sj-sec .sec-h > a')).toHaveCSS('white-space', 'nowrap');
  if (!(await isMobile(page))) {
    // bir qatordagi kartalar balandligi teng (paydo bo'lish animatsiyasi tugagach o'lchanadi)
    await page.$$eval('.zk-sj-sec .zk-sjcard', (els) => Promise.all(els.flatMap((e) => e.getAnimations().map((a) => a.finished.catch(() => {})))));
    const hs = await page.locator('.zk-sj-sec .zk-sjcard').evaluateAll((els) => {
      const top = els[0].getBoundingClientRect().top;
      return els.filter((e) => Math.abs(e.getBoundingClientRect().top - top) < 2).map((e) => Math.round(e.getBoundingClientRect().height));
    });
    expect(new Set(hs).size).toBe(1);
  }
});

test('telefonda globus ustidagi takror brend yozuvi yashirin, kompyuterda ko‘rinadi', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  if (await isMobile(page)) await expect(page.locator('.za-sky .za-sign')).toBeHidden();
  else await expect(page.locator('.za-sky .za-sign')).toBeVisible();
});

test('sinf sahifasi: yo‘l ko‘rsatkich, sarlavha va kartalar orasida joy', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  await go(page, 'sinf/5');
  await expect(page.locator('.page-h.zk-gradeh .crumbs')).toContainText('5-sinf');
  await expect(page.locator('.page-h.zk-gradeh h1')).toHaveText('5-sinf fanlari');
  const gap = await page.evaluate(() => document.querySelector('.zk-sjgrid').getBoundingClientRect().top - document.querySelector('.page-h.zk-gradeh h1').getBoundingClientRect().bottom);
  expect(gap).toBeGreaterThan(24);
});

test('fan sarlavhasida «5-sinf» bo‘linmaydi', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  await go(page, 's/math/5');
  await expect(page.locator('.zk-sjhead h1')).toContainText('Matematika · 5-sinf');
  await expect(page.locator('.zk-sjhead h1 .zk-nw')).toHaveCSS('white-space', 'nowrap');
});

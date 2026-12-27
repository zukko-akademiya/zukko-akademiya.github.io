// Dizayn tahlili, 3-guruh (2026-12-27): tungi rejim ranglari va telefonda fanlar ikki ustunda.
import { test, expect, waitReady } from './fixtures.mjs';

async function open(page, hash) { await page.goto(`/index.html#${hash}`); await waitReady(page); }
const inside = (a, b) => a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.width <= b.x + b.width + 1 && a.y + a.height <= b.y + b.height + 1;

test('telefon: bosh sahifada fanlar ikki ustunda, matn karta ichida, yonga surilmaydi', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Telefon ekrani');
  for (const h of ['home', 'fanlar']) {
    await open(page, h);
    // paydo bo'lish animatsiyasi (zkPopIn) tugagach o'lchaymiz
    await page.$$eval('#app .zk-sjgrid .zk-sjcard', (els) => Promise.all(els.flatMap((e) => e.getAnimations().map((a) => a.finished.catch(() => {})))));
    const cards = await page.$$eval('#app .zk-sjgrid .zk-sjcard', (els) => els.map((c) => {
      const r = c.getBoundingClientRect(), t = c.querySelector('.zk-sj-t').getBoundingClientRect(), i = c.querySelector('.zk-sj-ic').getBoundingClientRect();
      const box = (x) => ({ x: x.x, y: x.y, width: x.width, height: x.height });
      return { card: box(r), text: box(t), icon: box(i) };
    }));
    expect(cards.length, `#${h}`).toBeGreaterThan(3);
    expect(Math.round(cards[0].card.y)).toBe(Math.round(cards[1].card.y));
    expect(cards[1].card.x).toBeGreaterThan(cards[0].card.x + cards[0].card.width - 1);
    for (const c of cards) {
      expect(inside(c.text, c.card), 'matn karta ichida').toBe(true);
      expect(inside(c.icon, c.card), 'ikonka karta ichida').toBe(true);
      expect(c.icon.y + c.icon.height, 'ikonka matnni to‘smaydi').toBeLessThanOrEqual(c.text.y + 1);
    }
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(over, 'no sideways scroll').toBeLessThanOrEqual(1);
  }
});

test('tungi rejim: fonda pushti dog‘ yo‘q, daraja halqasi ichi to‘q', async ({ page, context }) => {
  await context.addInitScript(() => { try { localStorage.setItem('zk_theme', 'dark'); } catch (e) { } });
  await open(page, 'home');
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
  const b4 = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--b4').trim().toLowerCase());
  expect(b4).toBe('#0e7490');
  const xl = page.locator('.xpw .xl');
  if (await xl.count()) {
    const bg = await xl.evaluate((e) => getComputedStyle(e, '::before').backgroundColor);
    expect(bg).toBe('rgb(16, 32, 42)');
  }
});

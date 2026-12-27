// Dizayn tahlili, 2-guruh (2026-12-27): fan kartalari, bo'lim ranglari, qo'lyozma shrift, 3D laboratoriya kartalari.
import { test, expect, waitReady } from './fixtures.mjs';

async function open(page, hash) { await page.goto(`/index.html#${hash}`); await waitReady(page); }
const inside = (a, b) => a.x >= b.x - 1 && a.y >= b.y - 1 && a.x + a.width <= b.x + b.width + 1 && a.y + a.height <= b.y + b.height + 1;

test('fan kartalari: bir qatordagi sarlavhalar bir balandlikda, matn karta ichida', async ({ page, isMobile }) => {
  await open(page, 'fanlar');
  const cards = await page.$$eval('#app .zk-sjcard', (els) => els.map((c) => {
    const r = c.getBoundingClientRect(), t = c.querySelector('.zk-sj-t b').getBoundingClientRect(), all = c.querySelector('.zk-sj-t').getBoundingClientRect();
    return { top: Math.round(r.top), card: { x: r.x, y: r.y, width: r.width, height: r.height }, title: Math.round(t.top - r.top), text: { x: all.x, y: all.y, width: all.width, height: all.height } };
  }));
  expect(cards.length).toBeGreaterThan(3);
  for (const c of cards) expect(inside(c.text, c.card), 'matn karta ichida').toBe(true);
  if (!isMobile) {
    const row = cards.filter((c) => c.top === cards[0].top);
    expect(row.length).toBeGreaterThan(1);
    const t = row.map((c) => c.title);
    expect(Math.max(...t) - Math.min(...t), 'sarlavhalar bir chiziqda').toBeLessThanOrEqual(2);
  }
});

test('bo‘lim ranglari maktab ranglari oilasida: to‘q sariq, binafsha, pushti yo‘q', async ({ page }) => {
  await open(page, 'g6');
  const cols = await page.$$eval('#app .unit-h span, #app .lcard .lnum', (els) => els.map((e) => getComputedStyle(e).backgroundColor));
  expect(cols.length).toBeGreaterThan(5);
  for (const c of cols) {
    const [r, g, b] = c.match(/\d+/g).map(Number);
    expect(r, `${c}: qizil/sariq tus emas`).toBeLessThan(Math.max(g, b));
  }
});

test('qo‘lyozma shrift ilova yorliqlarida emas: profil, davom ettirish, test bo‘limlari', async ({ page }) => {
  await open(page, 'me');
  expect(await page.locator('.zkp-id small.zk-hand').evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Inter/);
  await open(page, 'kimyo');
  const hc = page.locator('#app .zk-hc-t small').first();
  if (await hc.count()) expect(await hc.evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Inter/);
  await open(page, 'tests');
  await expect(page.locator('.tlist .tu-h').first()).toBeVisible();
  expect(await page.locator('.tlist .tu-h').first().evaluate((e) => getComputedStyle(e).fontFamily)).toMatch(/Inter/);
});

test('3D laboratoriya: ikonka bloki ixcham, dars belgilari «6-sinf, 4-dars» ko‘rinishida', async ({ page, isMobile }) => {
  await open(page, 'lab');
  const chip = page.locator('.xcard .tags .chip:not(.more)').first();
  await expect(chip).toHaveText(/^\d+-sinf, \d+-dars$/);
  const th = await page.locator('.xcard .th').first().boundingBox();
  expect(th.height).toBeLessThanOrEqual(isMobile ? 90 : 96);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(over).toBeLessThanOrEqual(1);
});

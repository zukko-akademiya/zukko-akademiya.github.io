// Dizayn tahlili, 1-guruh (2026-12-27): telefon menyulari, darsdagi pastki tugmalar, profil takrorlari, «Testni boshlash».
import { test, expect, waitReady } from './fixtures.mjs';

async function open(page, hash) { await page.goto(`/index.html#${hash}`); await waitReady(page); }

test('yuqori menyu: kapsula ortida so‘nib boruvchi xira qatlam bor, sahifa yonga surilmaydi', async ({ page }) => {
  await open(page, 'home');
  const s = await page.evaluate(() => {
    const cs = getComputedStyle(document.querySelector('header.top'), '::before');
    return { content: cs.content, blur: cs.backdropFilter || cs.webkitBackdropFilter, pos: cs.position, over: document.documentElement.scrollWidth - innerWidth };
  });
  expect(s.content).not.toBe('none');
  expect(s.pos).toBe('absolute');
  expect(s.blur).toMatch(/blur/);
  expect(s.over, 'no sideways scroll').toBeLessThanOrEqual(1);
});

test('telefon: pastki menyu har sahifada 5 band, foni quyuq; darsda suzuvchi «‹ 13 / 35 ›» yo‘q', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Telefon menyusi');
  for (const h of ['home', 'kimyo', 'g6', 'g6-2', 'tests']) {
    await open(page, h);
    const items = page.locator('#bnav > a:visible, #bnav > button:visible');
    await expect(items, `#${h}`).toHaveCount(5);
  }
  await expect(page.locator('#bnav a[href="#lab"]')).toHaveCount(0);
  const bg = await page.evaluate(() => getComputedStyle(document.getElementById('bnav')).backgroundImage);
  expect(bg).toMatch(/0\.92/);
  await open(page, 'g6-2');
  await expect(page.locator('.lesson-top h1')).toBeVisible();
  await expect(page.locator('.fnav')).toBeHidden();
  const nav = page.locator('.lesson-top .lhead .lnav');
  await expect(nav).toBeVisible();
  await expect(nav.locator('.lpos b')).toHaveText('2');
  const box = await nav.boundingBox();
  const w = await page.evaluate(() => innerWidth);
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(w + 1);
  await nav.locator('a.lnb').last().click();
  await expect(page).toHaveURL(/#g6-3$/);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(over, 'no sideways scroll').toBeLessThanOrEqual(1);
});

test('profil: nishonlar bir joyda va hammasi ko‘rinadi, seriya «Ketma-ket kun» takrorlanmaydi', async ({ page }) => {
  await open(page, 'me');
  const n = await page.evaluate(() => (window.XP.ACH || []).length);
  expect(n).toBeGreaterThan(0);
  await expect(page.locator('.zkp-med')).toHaveCount(n);
  await expect(page.locator('.achs')).toHaveCount(0);
  await expect(page.locator('#zkAch')).toHaveCount(0);
  await expect(page.locator('.zkp-chips')).not.toContainText('🎖');
  await expect(page.locator('.zk-dash-kpi')).toHaveCount(4);
  await expect(page.locator('.zk-dash-kpis')).not.toContainText('Ketma-ket kun');
  await expect(page.locator('.zk-dash-kpis')).toContainText('Olingan nishon');
  await expect(page.locator('.zkp-med').last().locator('small')).not.toBeEmpty();
});

test('testlar: past noutbuk ekranida ham «Testni boshlash» ko‘rinib turadi', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Kompyuter ekrani');
  await page.setViewportSize({ width: 1366, height: 640 });
  await open(page, 'tests');
  const go = page.locator('#tgo');
  await expect(go).toBeVisible();
  const bar = await page.locator('.ts-go').boundingBox();
  expect(bar.height, 'yopishqoq chiziq ixcham: sozlamalarni ko‘p to‘smaydi').toBeLessThanOrEqual(80);
  await expect(page.locator('.ts-go #tq')).toHaveCount(0);
  const b = await go.boundingBox();
  expect(b.y + b.height, '«Testni boshlash» ekranda').toBeLessThanOrEqual(640);
  await page.mouse.wheel(0, 400); await page.waitForTimeout(200);
  const b2 = await go.boundingBox();
  expect(b2.y + b2.height).toBeLessThanOrEqual(640);
  expect(b2.y).toBeGreaterThanOrEqual(0);
});

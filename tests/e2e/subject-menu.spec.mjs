import { test, expect, waitReady } from './fixtures.mjs';

for (const [width, height] of [[1366, 620], [768, 1024], [390, 700], [667, 320]]) {
  test(`Fanlar menyusi oxirigacha aylanadi — ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/index.html#s/math/1');
    await waitReady(page);
    const compact = width <= 1180;
    if (compact) await page.locator('#burger').click();
    await page.locator('#navSubjBtn').click();
    const menu = page.locator('#navSubjMenu');
    const links = menu.locator('a[data-nav="fanlar"]');
    await expect(links).toHaveCount(await page.evaluate(() => window.ZKSubjects.list.length));
    await expect(menu.locator('[aria-current="page"]')).toHaveCount(1);
    const panel = compact ? page.locator('#nav') : menu;
    await expect(panel).toBeInViewport({ ratio: 0.99 });
    await expect(panel).toHaveCSS('overflow-y', 'auto');
    const y = await page.evaluate(() => scrollY);
    // 2026-12-26: «Fanlar»dan keyin «Sinflar» va boshqa havolalar turadi — menyuning o'z oxirigacha aylantiramiz
    await panel.evaluate(el => {
      const last = el.querySelector('a[href="#pick"]');
      el.scrollTop += last.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom + 12;
    });
    await expect(menu.locator('a[href="#pick"]')).toBeInViewport({ ratio: 0.95 });
    expect(await page.evaluate(() => scrollY)).toBe(y);
    await links.last().click();
    await expect(menu).toBeHidden();
  });
}

test('Fanlar: g‘ildirak yoki barmoq bilan faqat menyu aylanadi', async ({ page, isMobile }) => {
  await page.setViewportSize(isMobile ? { width: 390, height: 700 } : { width: 1366, height: 620 });
  await page.goto('/index.html#s/math/1');
  await waitReady(page);
  if (isMobile) await page.locator('#burger').click();
  await page.locator('#navSubjBtn').click();
  const panel = page.locator(isMobile ? '#nav' : '#navSubjMenu');
  await expect(panel).toBeVisible();
  await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
  const box = await panel.boundingBox();
  const x = Math.round(box.x + box.width / 2);
  const y = Math.round(box.y + box.height * 0.75);
  const pageY = () => page.evaluate(() => window.scrollY);
  const start = await pageY();
  const top = () => panel.evaluate(el => el.scrollTop);
  const before = await top();
  const cdp = isMobile ? await page.context().newCDPSession(page) : null;
  async function scrollDown() {
    if (!cdp) {
      await page.mouse.move(x, y);
      await page.mouse.wheel(0, 250);
      return;
    }
    const touch = (type, dy) => cdp.send('Input.dispatchTouchEvent', {
      type, touchPoints: type === 'touchEnd' ? [] : [{ x, y: y - dy }]
    });
    await touch('touchStart', 0);
    for (let dy = 20; dy <= 160; dy += 20) await touch('touchMove', dy);
    await touch('touchEnd', 160);
  }
  await scrollDown();
  await expect.poll(top).toBeGreaterThan(before);
  expect(await pageY()).toBe(start);
  await panel.evaluate(el => { el.scrollTop = el.scrollHeight; });
  await scrollDown();
  // Chrome aylantirishni alohida oqimda bajaradi.
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  expect(await pageY()).toBe(start);
  await page.keyboard.press('Escape');
  await expect(page.locator('#navSubjMenu')).toBeHidden();
  await expect(page.locator('html')).not.toHaveCSS('overflow-y', 'hidden');
  if (isMobile) await page.keyboard.press('Escape');
  await scrollDown();
  await expect.poll(pageY).toBeGreaterThan(start);
});

// Yangi versiya xabari: ochiq sahifa index.html dagi yangiroq versiyani aniqlasa, «Yangilash» taklifi chiqadi.
import { test, expect, waitReady } from './fixtures.mjs';

const stub = (ver) => (route) => route.fulfill({ status: 200, contentType: 'text/html', body: `<script>const VER = '${ver}';</script>` });

test('serverda yangi versiya bo‘lsa — «Sayt yangilandi» xabari chiqadi va «Keyinroq» yopadi', async ({ page }) => {
  await page.goto('/index.html?sw=1#home'); await waitReady(page);
  const cur = await page.evaluate(() => window.ZK_VER);
  expect(cur).toMatch(/^[0-9a-f]{10}$/);
  await page.route('**/index.html*', stub('ffffffffff'));
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  const box = page.locator('.zk-upd-banner');
  await expect(box).toBeVisible();
  await expect(box).toContainText('Sayt yangilandi');
  await box.locator('[data-upd-later]').click();
  await expect(box).toBeHidden();
});

test('versiya bir xil bo‘lsa — xabar chiqmaydi', async ({ page }) => {
  await page.goto('/index.html?sw=1#home'); await waitReady(page);
  const cur = await page.evaluate(() => window.ZK_VER);
  await page.route('**/index.html*', stub(cur));
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await page.waitForTimeout(800);
  await expect(page.locator('.zk-upd-banner')).toHaveCount(0);
});

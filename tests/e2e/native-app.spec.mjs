// iPhone/Android ilovasi (Capacitor) ichida: Google tugmasi yashirin, o'rnatish taklifi yo'q, service worker yo'q
import { test, expect, MOCK } from './fixtures.mjs';

const fakeNative = (platform) => { window.Capacitor = { isNativePlatform: () => true, getPlatform: () => platform, Plugins: {} }; };

test('ilovada: kirish oynasida Google tugmasi yo‘q, sinflar qo‘yilgan', async ({ page }) => {
  await page.addInitScript(fakeNative, 'android');
  await page.goto(MOCK + '#home');
  await page.evaluate(() => { localStorage.removeItem('zk_mock_session'); });
  await page.reload();
  await expect(page.locator('.zk-gate form')).toBeVisible();
  const html = page.locator('html');
  await expect(html).toHaveClass(/zk-native/);
  await expect(html).toHaveClass(/zk-android/);
  await expect(page.locator('.zk-gate [data-google]')).toBeHidden();
  expect(await page.evaluate(() => window.ZKNative.platform)).toBe('android');
  expect(await page.evaluate(() => window.ZKPwa.state())).toBe('installed');
});

test('brauzerda: Google tugmasi ko‘rinadi, zk-native yo‘q', async ({ page }) => {
  await page.goto(MOCK + '#home');
  await page.evaluate(() => { localStorage.removeItem('zk_mock_session'); });
  await page.reload();
  await expect(page.locator('.zk-gate form')).toBeVisible();
  await expect(page.locator('html')).not.toHaveClass(/zk-native/);
  await expect(page.locator('.zk-gate [data-google]')).toBeVisible();
});

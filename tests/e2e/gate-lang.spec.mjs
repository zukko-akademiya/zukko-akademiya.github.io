// Kirish oynasida til almashganda: <html lang>, oyna nomi va tungi rejim tugmasi yorlig'i ham shu tilga o'tadi.
import { test, expect, gotoMock, MOCK } from './fixtures.mjs';

test('kirish oynasi: RU tanlansa html lang, oyna nomi va tungi rejim yorlig\'i ruscha', async ({ page }) => {
  await gotoMock(page, 'home');
  await page.locator('[data-reg]').click();
  await page.locator('.zk-gate .lng button[data-l=ru]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('.zk-gate')).toHaveAttribute('aria-label', 'Регистрация');
  await expect(page.locator('.zk-gate .zk-theme')).toHaveAttribute('aria-label', /тёмную|светлую/);
  await page.locator('.zk-gate .lng button[data-l=en]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.zk-gate')).toHaveAttribute('aria-label', 'Sign up');
});

test('saqlangan til sahifa ochilishi bilan html lang ga o\'tadi (kirish oynasida ham)', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.setItem('zk_lang', 'ru'); } catch (e) { } });
  await page.goto(`${MOCK}#home`);
  await expect(page.locator('.zk-gate')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('.zk-gate')).toHaveAttribute('aria-label', 'Вход');
});

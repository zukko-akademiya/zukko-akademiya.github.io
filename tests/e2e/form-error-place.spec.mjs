// Forma xatosi xato maydon ostida chiqadi va ekranda ko'rinadi (telefonda forma pastida yashirinib qolmasin).
import { test, expect, gotoMock } from './fixtures.mjs';

test('ro\'yxatdan o\'tishda ism xatosi ism maydoni ostida va ekranda', async ({ page }) => {
  await gotoMock(page, 'home');
  await page.locator('[data-reg]').click();
  await page.fill('#zkN', 'Aziz');
  await page.locator('.zk-gate .go').click();
  const E = page.locator('#zkE');
  await expect(E).toContainText('ismingizni');
  await expect(E).toBeInViewport();
  // xabar ism maydoni qutisidan keyin turadi va maydon belgilangan
  expect(await page.evaluate(() => document.querySelector('#zkN').closest('.in').nextElementSibling.id)).toBe('zkE');
  await expect(page.locator('#zkN')).toHaveAttribute('aria-invalid', 'true');
  // tuzatila boshlansa belgi olinadi
  await page.fill('#zkN', 'Karimov Aziz');
  await expect(page.locator('#zkN')).not.toHaveAttribute('aria-invalid', 'true');
  // keyingi xato (sinf kodi) o'z maydoni ostiga ko'chadi
  await page.locator('.zk-gate .go').click();
  await expect(E).toContainText('Sinf kodi');
  await expect(E).toBeInViewport();
  expect(await page.evaluate(() => document.querySelector('#zkC').closest('.in').nextElementSibling.id)).toBe('zkE');
});

test('kirishda bo\'sh parol xatosi parol maydoni ostida', async ({ page }) => {
  await gotoMock(page, 'home');
  await page.fill('#zkL', 'vali.a');
  await page.locator('.zk-gate .go').click();
  await expect(page.locator('#zkE')).toBeInViewport();
  await expect(page.locator('#zkP')).toHaveAttribute('aria-invalid', 'true');
});

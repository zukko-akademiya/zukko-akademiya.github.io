// Administrator paneli: ota-onalar uchun Telegram havolalari (bot javoblari soxta).
import { test, expect, gotoMock, bootstrapAdmin } from './fixtures.mjs';

test('ota-onalar bo‘limi: havola, namuna, yuborish', async ({ page }) => {
  const calls = [];
  await page.route('**/zukko-bot.*.workers.dev/**', async (r) => {
    const path = new URL(r.request().url()).pathname, b = JSON.parse(r.request().postData()); calls.push([path, b.do || (b.now ? 'now' : 'auto')]);
    const j = path === '/weekly' ? (b.cur ? { ok: true, sent: 1, failed: 0, next: null } : { ok: true, sent: 2, failed: 0, next: 'x' })
      : b.do === 'list' ? { ok: true, kids: [] } : b.do === 'code' ? { ok: true, urls: Object.fromEntries(b.uids.map((u) => [u, 'https://t.me/ZukkoAkademiyasi_bot?start=K' + u])) }
        : { ok: true, text: '📊 <b>Haftalik hisobot</b>\n👤 Ali &lt;b&gt;' };
    await r.fulfill({ json: j, headers: { 'access-control-allow-origin': '*' } });
  });
  await bootstrapAdmin(page);
  await gotoMock(page, 'teacher');
  await page.locator('.tc-tabs button[data-t=add]').click();
  await page.fill('#tcCls', '5A'); await page.fill('#tcNames', 'Aliyev Vali\nKarimova Malika'); await page.locator('#tcGo').click();
  await expect(page.locator('.tc-ok')).toBeVisible();
  await page.evaluate(() => { ZKAuth.backend.idToken = async () => 'tok'; location.hash = '#admin'; });
  const box = page.locator('#adParents');
  await expect(box.locator('tbody tr')).toHaveCount(2);
  await expect(box.locator('tbody')).toContainText('Ulanmagan');
  await box.locator('[data-a=code]').first().click();
  await expect(box.locator('tbody input')).toHaveValue(/start=K/);
  await box.locator('[data-a=preview]').first().click();
  await expect(box.locator('[data-pv]').first()).toHaveText(/Ali <b>/);
  await box.locator('[data-all]').click();
  await expect(box.locator('tbody input')).toHaveCount(2);
  await box.locator('[data-now]').click();
  await expect(box.locator('#prMsg')).toHaveText('Yuborildi: 3 ta');
  expect(calls.filter((c) => c[0] === '/weekly')).toHaveLength(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  if (process.env.SHOT) { await box.scrollIntoViewIfNeeded(); await box.screenshot({ path: process.env.SHOT + test.info().project.name + '.png' }); }
});

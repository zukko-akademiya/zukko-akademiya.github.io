// Dars sahifasi yo'lakchasi (breadcrumb): qism raqami har tilda to'g'ri yoziladi — «7-qism», «Часть 7», «Part 7».
import { test, expect, bootstrapAdmin, pickLang } from './fixtures.mjs';

test('dars yo\'lakchasida qism yozuvi uch tilda to\'g\'ri', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => { location.hash = '#s/rus/6/7/40'; });
  const crumbs = page.locator('.zk-sjlesson .crumbs');
  await expect(crumbs).toContainText('7-qism');
  await pickLang(page, 'ru');
  await expect(crumbs).toContainText('Часть 7');
  await expect(crumbs).not.toContainText('7-часть');
  await pickLang(page, 'en');
  await expect(crumbs).toContainText('Part 7');
  await expect(crumbs).not.toContainText('7-part');
  await pickLang(page, 'uz');
  await expect(crumbs).toContainText('7-qism');
});

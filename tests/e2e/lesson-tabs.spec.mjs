// Dars tablari: ustunlar soni tablar soniga teng bo'ladi (fan mavzusida 3 ta, kimyo darsida 4 ta) — bo'sh ustun qolmaydi.
import { test, expect, bootstrapAdmin } from './fixtures.mjs';
const go = (page, h) => page.evaluate((h) => { location.hash = '#' + h; }, h);
const cols = (page) => page.locator('.lesson-top .tabs').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);

test('fan mavzusi: 3 ta tab butun enni egallaydi, tanlov belgisi ham 1/3', async ({ page }) => {
  await bootstrapAdmin(page);
  await go(page, 's/eng/1/1/1');
  const tabs = page.locator('.lesson-top .tabs');
  await expect(tabs.locator('button[role=tab]')).toHaveCount(3);
  expect(await cols(page)).toBe(3);
  const [w, last, thumb] = await tabs.evaluate((el) => {
    const r = el.getBoundingClientRect(), b = [...el.querySelectorAll('button[role=tab]')].pop().getBoundingClientRect(), t = el.querySelector('.tthumb').getBoundingClientRect();
    return [r.width, r.right - b.right, t.width];
  });
  expect(last, "oxirgi tab o'ng chetgacha boradi").toBeLessThan(12);
  expect(thumb).toBeGreaterThan(w / 3 - 12);
});

test('kimyo darsi: 4 ta tab — 4 ustun', async ({ page }) => {
  await bootstrapAdmin(page);
  await go(page, 'g6-1');
  await expect(page.locator('.lesson-top .tabs button[role=tab]')).toHaveCount(4);
  expect(await cols(page)).toBe(4);
});

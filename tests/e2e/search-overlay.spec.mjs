// 1101–1600px kenglikda qidiruv belgisi bosilganda maydon chapga kengayib menyu bandlari ustiga chiqadi.
// Shaffof shisha foni tufayli ostidagi «3D laboratoriya», «Davriy jadval» yozuvlari maydon ichida ko'rinib qolardi
// (2026-12-18, Stephen videosi). Ochilgan maydon foni to'liq yopiq bo'lishi kerak — kunduzi ham, tunda ham.
import { test, expect, waitReady, bootstrapAdmin } from './fixtures.mjs';

for (const scheme of ['dark', 'light']) {
  test(`ochilgan qidiruv maydoni menyu yozuvlarini to'sadi (${scheme})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'kompyuter kengligi uchun');
    await page.setViewportSize({ width: 1300, height: 800 });
    await bootstrapAdmin(page);
    await page.evaluate((s) => localStorage.setItem('zk_theme', s), scheme);
    await page.reload(); await waitReady(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
    await page.locator('#q').click();
    await expect(page.locator('#q')).toBeFocused();
    await expect.poll(() => page.locator('#q').evaluate((q) => q.getBoundingClientRect().width)).toBeGreaterThan(250); // kengayish animatsiyasi tugaguncha
    await page.locator('#q').evaluate((q) => Promise.all([...q.getAnimations(), ...(q.closest('.search')?.getAnimations() || [])].map((x) => x.finished.catch(() => {})))); // 250px — hali yarmi: oxirigacha kutamiz
    const r = await page.evaluate(() => {
      const q = document.getElementById('q'), qb = q.getBoundingClientRect();
      const under = [...document.querySelectorAll('header.top nav.main a, header.top nav.main button')]
        .filter((a) => { const b = a.getBoundingClientRect(); return b.width && b.right > qb.left && b.left < qb.right; });
      const m = getComputedStyle(q).backgroundColor.match(/rgba?\(([^)]+)\)/)[1].split(',').map(Number);
      return { overlaps: under.length, alpha: m.length > 3 ? m[3] : 1 };
    });
    expect(r.overlaps).toBeGreaterThan(0); // maydon haqiqatan menyu ustida
    if (process.env.SHOT) await page.screenshot({ clip: { x: 0, y: 0, width: 1300, height: 100 }, path: `${process.env.SHOT}-${scheme}.png` });
    expect(r.alpha).toBe(1);
  });
}

// 2026-12-18: yopiq qidiruv — belgi + «Qidirish» yozuvli kapsula (Stephen namunasi: belgi va yozuv bir rangda).
// Yuqori panel hech qaysi tilda va kenglikda ekrandan chiqmaydi (ruscha menyu ilgari 1180–1480px da chiqib ketardi).
test('yopiq qidiruv kapsula tugma; yuqori panel hech qaysi tilda ekrandan chiqmaydi', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'kompyuter kengligi uchun');
  await page.setViewportSize({ width: 1300, height: 800 });
  await bootstrapAdmin(page);
  const q = page.locator('#q');
  await expect(q).toHaveAttribute('placeholder', 'Qidirish');
  await expect.poll(() => q.evaluate((e) => Math.round(e.getBoundingClientRect().width))).toBeGreaterThan(90);
  const c = await q.evaluate((e) => ({ ph: getComputedStyle(e, '::placeholder').color, ic: getComputedStyle(e.parentElement, '::before').backgroundColor }));
  expect(c.ph).not.toBe('rgba(0, 0, 0, 0)');
  expect(c.ic).toBe(c.ph); // belgi va yozuv bir rangda
  for (const lang of ['uz', 'ru', 'en']) {
    await page.evaluate((l) => localStorage.setItem('zk_lang', l), lang);
    await page.reload(); await waitReady(page);
    for (let w = 1181; w <= 1921; w += 30) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.waitForTimeout(100);
      const over = await page.evaluate(() => { const wr = document.querySelector('header.top .wrap'); return wr.scrollWidth - wr.clientWidth; });
      expect(over, `${lang} ${w}px`).toBeLessThanOrEqual(1);
    }
  }
});

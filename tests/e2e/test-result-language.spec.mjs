import { test, expect, bootstrapAdmin, pickLang, waitReady } from './fixtures.mjs';

const saved = (page) => page.evaluate(() => ({ history: localStorage.getItem('zk_hist'), xp: XP.s.xp }));
const duration = async (page) => (await page.locator('.res-mark').innerText()).match(/\d+:\d{2}/)[0];

test('Turk tili A2 — 3/10 natija va javoblar tahlili til bilan birga tarjima qilinadi', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(async () => {
    const quiz = Array.from({ length: 10 }, (_, i) => ({
      q: { uz: 'Savol ' + i, ru: 'Вопрос ' + i, en: 'Question ' + i },
      o: ['1', '2', '3', '4'], a: 0,
    }));
    await ZKAuth.backend.set('lessons', 'tur-2-1-1', { j: JSON.stringify({ quiz }) });
    location.hash = '#s/tur/2/test';
  });
  await expect(page.locator('#tgo')).toBeVisible();
  await pickLang(page, 'en');
  await expect(page.locator('#app h1')).toContainText('Turkish: test centre');
  await page.locator('#tgo').click();
  for (let i = 0; i < 10; i++) {
    await page.locator('.tr-opts button').filter({ hasText: i < 3 ? '1' : '2' }).click();
    await page.locator(i === 9 ? '#qf' : '#qn').click();
  }
  await expect(page.locator('.tr-res h3')).toHaveText('Result: 3 / 10');
  const before = await saved(page), elapsed = await duration(page);
  const order = await page.locator('.rev-q').allTextContents();
  expect(order).toHaveLength(10);
  // Natija vaqti sahifani qayta chizish paytida oshmasin.
  await page.clock.setFixedTime(new Date(Date.now() + 60_000));
  for (const [lang, title, prefix] of [['uz', 'Natija', 'Savol'], ['ru', 'Результат', 'Вопрос'], ['en', 'Result', 'Question']]) {
    await pickLang(page, lang);
    await expect(page.locator('.tr-res h3')).toHaveText(title + ': 3 / 10');
    await expect(page.locator('.rev-q')).toHaveText(order.map((q) => q.replace('Question', prefix)));
    await expect(page.locator('.rev-i.ok')).toHaveCount(3);
    await expect(page.locator('.rev-i.bad')).toHaveCount(7);
    await expect(page.locator('.tsetup, .tr-run')).toHaveCount(0);
    expect(await duration(page)).toBe(elapsed);
    expect(await saved(page)).toEqual(before);
  }
  await page.locator('#rw').click();
  await expect(page.locator('.tr-top')).toContainText('1 / 7');
  await page.locator('.tr-opts button').first().click();
  await pickLang(page, 'uz');
  await expect(page.locator('.tr-top')).toContainText('Savol 1 / 7');
  await expect(page.locator('.tr-opts [aria-checked=true]')).toHaveCount(1);
  await expect(page.locator('.tr-fb')).toBeVisible();
  await page.evaluate(() => { location.hash = '#s/tur/2'; });
  await expect(page.locator('#tRun')).toHaveCount(0);
  await page.evaluate(() => { location.hash = '#s/tur/2/test'; });
  await expect(page.locator('#tgo')).toBeVisible();
});

test('Kimyo — imtihon, natija, yangi test va sozlamalar', async ({ page }) => {
  await page.goto('/index.html#tests');
  await waitReady(page);
  await page.locator('input[name=md][value=exam]').check();
  await page.locator('#tgo').click();
  await page.locator('.tr-opts button').first().click();
  await pickLang(page, 'en');
  await expect(page.locator('.tr-top')).toContainText('Question 2 / 20');
  await expect(page.locator('.tr-pal .done')).toHaveCount(1);
  await expect(page.locator('.tm')).toHaveCount(1);
  await page.locator('.tr-pal button').last().click();
  await page.locator('#qf').click();
  await expect(page.locator('.tr-res h3')).toContainText('Result');
  const before = await saved(page);
  const score = await page.locator('.res-top small').textContent();
  await pickLang(page, 'ru');
  await expect(page.locator('.tr-res h3')).toContainText('Результат');
  await expect(page.locator('.res-top small')).toHaveText(score);
  expect(await saved(page)).toEqual(before);
  await page.locator('#rn').click();
  await expect(page.locator('.tr-top')).toContainText('1 / 20');
  await expect(page.locator('.tr-pal .done')).toHaveCount(0);
  await page.locator('.tr-pal button').last().click();
  await page.locator('#qf').click();
  await page.locator('#rb').click();
  await expect(page.locator('#tgo')).toBeVisible();
});

test('Dars ichidagi test natijasi ham til o‘zgarganda saqlanadi', async ({ page }) => {
  await page.goto('/index.html#g7-5');
  await waitReady(page);
  await page.locator('.tabs button[data-tab=quiz]').click();
  await page.locator('.tr-pal button').last().click();
  await page.locator('#qf').click();
  await expect(page.locator('#quiz h3')).toHaveText('Natija: 0 / 10');
  await pickLang(page, 'en');
  await expect(page.locator('#quiz h3')).toHaveText('Result: 0 / 10');
  await page.locator('#rn').click();
  await expect(page.locator('.tr-top')).toContainText('1 / 10');
});

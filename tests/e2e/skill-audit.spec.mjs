// Skillar bo'yicha tekshiruv (2026-12-27): yarim qolgan test, hisobdagi mavzu natijalari, telefondagi tuzatishlar.
import { test, expect, waitReady, bootstrapAdmin, logout } from './fixtures.mjs';

const startTest = async (page, exam) => {
  await page.goto('/index.html#tests'); await waitReady(page);
  if (exam) await page.locator('input[name=md][value="exam"]').check();
  await page.locator('#tgo').click();
  for (let i = 0; i < 3; i++) {
    await page.locator('.tr-opts button').first().click();
    if (!exam) await page.locator('#qn').click();
  }
};
const reopen = async (page) => { await page.reload(); await waitReady(page); await expect(page.locator('#tgo')).toBeVisible(); };

test('yarim qolgan test sahifa yangilangandan keyin o\'sha javoblar bilan davom etadi', async ({ page }) => {
  await startTest(page);
  const q1 = await page.evaluate(() => JSON.parse(localStorage.getItem('zk_run')).items[0].q);
  await reopen(page);
  await expect(page.locator('.zk-resume')).toContainText('20 ta savoldan 3 tasiga');
  await page.locator('#runGo').click();
  await expect(page.locator('.tr-pal button:is(.okk, .badd)')).toHaveCount(3);
  await page.locator('.tr-pal button').first().click();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('zk_run')).items[0].q)).toEqual(q1);
  // yakunlangach kartochka qolmaydi
  await page.locator('.tr-pal button').last().click();
  await page.locator('#qf').click();
  await expect(page.locator('.tr-res')).toBeVisible();
  await reopen(page);
  await expect(page.locator('.zk-resume')).toHaveCount(0);
});

test('yarim qolgan testni o\'chirish mumkin', async ({ page }) => {
  await startTest(page);
  await reopen(page);
  await page.locator('#runDel').click();
  await expect(page.locator('.zk-resume')).toHaveCount(0);
  await reopen(page);
  await expect(page.locator('.zk-resume')).toHaveCount(0);
});

test('imtihon rejimida vaqt to\'xtamaydi; vaqti o\'tgan yoki boshqa odamning testi taklif qilinmaydi', async ({ page }) => {
  await startTest(page, true);
  const edit = (f) => page.evaluate((src) => { const r = JSON.parse(localStorage.getItem('zk_run')); new Function('r', src)(r); localStorage.setItem('zk_run', JSON.stringify(r)); }, f);
  await edit('r.start -= 5 * 60e3');
  await reopen(page);
  await expect(page.locator('.zk-resume')).toContainText('15 daqiqa qoldi');
  await page.locator('#runGo').click();
  await expect(page.locator('.tm')).toHaveText(/^14:\d\d$/);
  await edit("r.uid = 'boshqa'");
  await reopen(page);
  await expect(page.locator('.zk-resume')).toHaveCount(0);
  await edit("r.uid = ''; r.start -= 60 * 60e3");
  await reopen(page);
  await expect(page.locator('.zk-resume')).toHaveCount(0);
});

test('fan mavzulari natijasi hisobdan ham olinadi (boshqa qurilma), chiqqanda esa qurilmada qolmaydi', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => { XP.sjQuiz('eng-1-1-2', 9, 10); localStorage.removeItem('zk_sjp'); location.hash = '#s/eng/1'; });
  await expect(page.locator('a.zk-sjtopic[href="#s/eng/1/1/2"]')).toHaveClass(/done/);
  await expect(page.locator('a.zk-sjtopic[href="#s/eng/1/1/3"]')).not.toHaveClass(/done/);
  await page.evaluate(() => { localStorage.setItem('zk_sjp', '{"eng-1-1-3":90}'); localStorage.setItem('zk_run', '{}'); });
  await logout(page);
  expect(await page.evaluate(() => [localStorage.getItem('zk_sjp'), localStorage.getItem('zk_run')])).toEqual([null, null]);
});

test('darsligi yo\'q sinf sahifasi tayyor sinflarga olib boradi', async ({ page }) => {
  await page.goto('/index.html#s/math/5'); await waitReady(page);
  const a = page.locator('.zk-ready a').first();
  await expect(a).toHaveText('1-sinf');
  await a.click();
  await expect(page.locator('.zk-sjtopic').first()).toBeVisible();
});

test('telefon 360px: test sinflari va fan sinflari bir qatorda, pastki menyu to\'g\'ri', async ({ page }) => {
  test.skip((page.viewportSize()?.width || 0) > 760, 'faqat telefon');
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto('/index.html#tests'); await waitReady(page);
  const hs = await page.locator('.ts-row .seg button').evaluateAll((b) => b.map((x) => { const r = document.createRange(); r.selectNodeContents(x); return new Set([...r.getClientRects()].map((c) => Math.round(c.top))).size; }));
  expect(hs).toEqual([1, 1, 1, 1]);
  await expect(page.locator('#mobilePanelIcon .zi-user')).toHaveCount(1);
  await page.goto('/index.html#s/math/5'); await waitReady(page);
  await expect(page.locator('.zk-stg').last()).toBeVisible();
  const tops = await page.locator('.zk-stg').last().locator('a').evaluateAll((b) => new Set(b.map((x) => Math.round(x.getBoundingClientRect().top))).size);
  expect(tops).toBe(1);
  await page.goto('/index.html#sinf/5'); await waitReady(page);
  await expect(page.locator('#mobileGradesToggle')).toHaveClass(/\bon\b/);
  await expect(page.locator('#bnav a[href="#home"]')).not.toHaveClass(/\bon\b/);
});

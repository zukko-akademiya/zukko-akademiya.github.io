// Google (Gmail) orqali o'zi ro'yxatdan o'tish: o'quvchi — darhol, o'qituvchi — admin tasdiqlagach
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { a1: { email: 'admin@zukko-kimyo.uz', pw: 'x' } }, col: { users: { a1: { login: 'admin', name: 'Admin', role: 'admin', cls: '' } } } }));
  localStorage.removeItem('zk_mock_session');
};
const google = (page, email, name) => page.evaluate(([e, n]) => localStorage.setItem('zk_mock_google', JSON.stringify({ email: e, name: n })), [email, name]);
const db = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('zk_mock_db')).col);
async function fresh(page) { await page.goto(MOCK + '#home'); await page.reload(); await expect(page.locator('.zk-gate form')).toBeVisible(); }

test('Google: o\'quvchi sinfini tanlaydi va darhol kiradi; keyingi safar anketasiz', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await fresh(page);
  await google(page, 'jasur.t@gmail.com', 'Jasur Toshmatov');
  await page.locator('[data-google]').click();
  const f = page.locator('.zk-prof');
  await expect(f).toContainText('jasur.t@gmail.com');
  await expect(f.locator('#zkN')).toHaveValue('Jasur Toshmatov');
  await f.locator('.go').click();
  await expect(page.locator('#zkE')).toContainText('tanlang');
  await f.locator('[name=role][value=student]').check();
  await page.locator('.zk-prof #zkCl').selectOption('5-SINF');
  await page.locator('.zk-prof .go').click();
  await expect(page.locator('.zk-gate')).toHaveCount(0);
  const u = Object.values((await db(page)).users).find((x) => x.email === 'jasur.t@gmail.com');
  expect(u).toMatchObject({ role: 'student', cls: '5-SINF', status: 'active', google: true, self: true, name: 'Jasur Toshmatov' });
  // chiqib, qayta kirish — anketasiz
  await page.evaluate(() => localStorage.removeItem('zk_mock_session'));
  await fresh(page);
  await page.locator('[data-google]').click();
  await expect(page.locator('.zk-gate')).toHaveCount(0);
  await waitReady(page);
});

test('Google: o\'qituvchi so\'rovi → admin fanlarni tasdiqlaydi → o\'qituvchi bo\'lib kiradi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await fresh(page);
  await google(page, 'nilufar.r@gmail.com', 'Nilufar Rahimova');
  await page.locator('[data-google]').click();
  await page.locator('.zk-prof [name=role][value=teacher]').check();
  await page.locator('.zk-prof .zk-sjs input[value="rus"]').check();
  await page.locator('.zk-prof .zk-sjs input[value="eng"]').check();
  await page.locator('.zk-prof .go').click();
  await expect(page.locator('.zk-gate h2')).toContainText('So‘rov yuborildi');
  let u = Object.values((await db(page)).users).find((x) => x.email === 'nilufar.r@gmail.com');
  expect(u).toMatchObject({ role: 'applicant', status: 'pending', want: 'teacher', wantSubj: ['eng', 'rus'] });
  // tasdiqlanmaguncha kira olmaydi
  await page.locator('[data-back]').click();
  await page.locator('[data-google]').click();
  await expect(page.locator('#zkE')).toContainText('tasdiqlashini kutmoqda');
  // admin: Arizalar → o'qituvchi so'rovi, ingliz tilini olib tashlab tasdiqlaydi
  await page.evaluate(() => localStorage.setItem('zk_mock_session', 'a1'));
  await page.goto(MOCK + '#teacher'); await page.reload(); await waitReady(page);
  await expect(page.locator('[data-t=req] .tc-badge')).toHaveText('1');
  await page.locator('[data-t=req]').click();
  const row = page.locator('[data-ap]');
  await expect(row).toContainText('nilufar.r@gmail.com');
  await row.locator('input[data-sj="eng"]').uncheck();
  await row.locator('[data-tok]').click();
  await expect(page.locator('[data-ap]')).toHaveCount(0);
  u = Object.values((await db(page)).users).find((x) => x.email === 'nilufar.r@gmail.com');
  expect(u).toMatchObject({ role: 'teacher', subjects: ['rus'], status: 'active' });
  // o'qituvchi Google bilan kiradi
  await page.evaluate(() => localStorage.removeItem('zk_mock_session'));
  await fresh(page);
  await page.locator('[data-google]').click();
  await expect(page.locator('.zk-gate')).toHaveCount(0);
  await waitReady(page);
  expect(await page.evaluate(() => [ZKAuth.user.role, ZKAuth.mySubjects()])).toEqual(['teacher', ['rus']]);
});

test('Google: Telegram ichida — Google oynasi o\'rniga «Brauzerda ochish» taklifi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.goto(MOCK + '#tgWebAppData=x&tgWebAppPlatform=android'); await page.reload();
  await expect(page.locator('.zk-gate form')).toBeVisible();
  await page.evaluate(() => { window.__tg = []; window.TelegramWebviewProxy = { postEvent: (t, d) => window.__tg.push([t, JSON.parse(d)]) }; });
  await google(page, 'tg.user@gmail.com', 'Tg User');
  await page.locator('[data-google]').click();
  const box = page.locator('.zk-inapp');
  await expect(box).toContainText('Telegram');
  await expect(page.locator('.zk-prof')).toHaveCount(0);
  await box.locator('[data-out]').click();
  const ev = await page.evaluate(() => window.__tg);
  expect(ev[0][0]).toBe('web_app_open_link');
  expect(ev[0][1].url).toMatch(/^http/);
});

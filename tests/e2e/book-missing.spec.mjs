// Darslik hali yuklanmagan bo'lsa: o'quvchiga tushunarli izoh va yo'l, administratorga yuklash havolasi (2026-12-28).
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

async function open(page, hash, { role = 'student', cls = '6A', idx = {}, lang } = {}) {
  await page.addInitScript(([role, cls, idx, lang]) => {
    if (localStorage.getItem('zk_mock_session')) return;
    if (lang) localStorage.setItem('zk_lang', lang);
    localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { u1: { email: 'test.user@zukko-kimyo.uz' } }, col: { users: { u1: { login: 'test.user', name: 'Test User', role, cls: role === 'student' ? cls : '' } }, ...idx } }));
    localStorage.setItem('zk_mock_session', 'u1');
  }, [role, cls, idx, lang]);
  await page.goto(MOCK + '#' + hash);
  await waitReady(page);
}
const up = (ids) => ({ contentIndex: Object.fromEntries(ids.map((i) => [i, { pages: 100, from: 5, to: 104 }])) });

test('o\'quvchi: darslik umuman yuklanmagan — izoh bor, bo\'sh darsga olib boruvchi «Boshlash» yo\'q', async ({ page }) => {
  await open(page, 's/eng/6');
  await expect(page.locator('.zk-soon')).toContainText('hali yuklanmagan');
  await expect(page.locator('.zk-sjgo, a.zkt-go, .zk-sjact a[href$="/test"]')).toHaveCount(0);
  await expect(page.locator('.zk-soon a[href="#admin"]')).toHaveCount(0);
  await page.evaluate(() => { location.hash = '#s/eng/6/1/1'; });
  await expect(page.locator('.zk-none')).toContainText('dars mazmuni hali yuklanmagan');
  await expect(page.locator('#sjBody')).not.toContainText('Admin panel');
  await expect(page.locator('.zk-none a[href="#fanlar"]')).toBeVisible();
});

test('faqat ayrim qismlar yuklanmagan bo\'lsa, ular aytiladi va «Boshlash» qoladi', async ({ page }) => {
  await open(page, 's/eng/6', { idx: up([1, 2, 3, 4, 5].map((p) => 'eng-6-' + p)) });
  await expect(page.locator('.zk-soon')).toContainText('6, 7-qism');
  await expect(page.locator('.zk-sjgo')).toBeVisible();
});

test('darslik to\'liq yuklangan bo\'lsa, izoh chiqmaydi', async ({ page }) => {
  await open(page, 's/art/6', { idx: up(['art-6-1']) });
  await expect(page.locator('.zk-sjgo')).toBeVisible();
  await page.waitForTimeout(400);
  await expect(page.locator('.zk-soon')).toHaveCount(0);
  // darsi yo'q, sahifasi bor: tugma darslikka olib boradi
  await page.evaluate(() => { location.hash = '#s/art/6/1/1'; });
  await page.locator('#ltab-content').click();
  await page.locator('.zk-none button').click();
  await expect(page.locator('#ltab-pages')).toHaveAttribute('aria-selected', 'true');
});

test('administrator yuklash havolasini ko\'radi', async ({ page }) => {
  await open(page, 's/rus/6', { role: 'admin' });
  await expect(page.locator('.zk-soon a[href="#admin"]')).toBeVisible();
});

test('ruscha: obuna oynasi va test qulfi rus tilida', async ({ page }) => {
  await open(page, 's/eng/5/1/9', { cls: '5A', lang: 'ru' });
  await expect(page.locator('.zk-pay')).toContainText('Как получить?');
  await expect(page.locator('.zk-pay')).not.toContainText(/obuna|Qanday/i);
  await page.evaluate(() => { location.hash = '#tests'; });
  await expect(page.locator('#app')).toContainText('Без подписки открыты');
});

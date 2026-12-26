// 2026-12-26 tekshiruvida topilgan xatolar qaytmasin
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const users = {
    a: { role: 'admin', login: 'admin', name: 'Rahbar' },
    s7: { role: 'student', login: 'ali', name: 'Ali', cls: '7-A' },
    s2: { role: 'student', login: 'vali', name: 'Vali', cls: '2-B' },
  };
  const auth = Object.fromEntries(Object.entries(users).map(([k, v]) => [k, { email: v.login + '@zukko-kimyo.uz', pw: 'x' }]));
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users } }));
};
async function as(page, uid, hash) {
  await page.goto(MOCK); await page.evaluate(seed);
  await page.evaluate((u) => localStorage.setItem('zk_mock_session', u), uid);
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}

test('Informatika: yorug‘ mavzuda sarlavhalar to‘q fonda o‘qiladi', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('zk_theme', 'light'));
  await as(page, 'a', 's/info/7');
  await expect(page.locator('.it h1')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.locator('.it .it-title h2').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.locator('.it .zk-sjtopic .tt').first()).toHaveCSS('background-image', 'none');
  await expect(page.locator('.it .zk-sjtopic .tt b').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.locator('[data-it="robot"]').click();
  await expect(page.locator('#it-body p').first()).toHaveCSS('color', 'rgb(172, 191, 223)');
});

test('7-sinf o‘quvchisiga kimyoda 7-sinf darsi taklif qilinadi', async ({ page }) => {
  await as(page, 's7', 'kimyo');
  await expect(page.locator('.zk-hero-cont')).toHaveAttribute('href', '#g7-1');
});

test('Boshqa sinf sahifasi o‘quvchini o‘z sinfiga qaytaradi; noma’lum fan — fanlar ro‘yxatiga', async ({ page }) => {
  await as(page, 's2', 'sinf/7');
  await expect(page).toHaveURL(/#sinf\/2$/);
  await expect(page.locator('.zk-sjcard').first()).toBeVisible();
  await page.evaluate(() => { location.hash = '#s/yoq'; });
  await expect(page).toHaveURL(/#fanlar$/);
});

test('Telefonda uzun fan nomi menyu tugmasini ekrandan chiqarmaydi', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'faqat telefon');
  await as(page, 'a', 's/oqish/2');
  for (const width of [320, 360, 412]) {
    await page.setViewportSize({ width, height: 740 });
    await expect(page.locator('#burger')).toBeInViewport({ ratio: 1 });
  }
});

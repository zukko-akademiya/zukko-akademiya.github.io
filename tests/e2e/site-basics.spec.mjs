// Sayt asoslari (2026-12-17): havola ko'rinishi (Open Graph), favicon, robots.txt, o'zbekcha 404, e'lon tarjimasi,
// kirish oynasida mazmun skriptlari oldindan yuklanmasligi, menyular shaffof emasligi.
import { test, expect, gotoMock, bootstrapAdmin } from './fixtures.mjs';

test('Open Graph teglari, favicon, robots.txt va 404 sahifa', async ({ page, request }) => {
  await page.goto('/index.html?mock#home');
  const og = (p) => page.locator(`meta[property="${p}"]`).getAttribute('content');
  expect(await og('og:title')).toContain('Zukko');
  expect(await og('og:image')).toMatch(/^https:\/\/.+zukko-og\.jpg$/);
  expect((await request.get('/assets/zukko-og.jpg')).ok()).toBe(true);
  expect((await request.get('/favicon.ico')).ok()).toBe(true);
  expect(await (await request.get('/robots.txt')).text()).toContain('User-agent');
  await page.goto('/404.html');
  await expect(page.locator('h1')).toHaveText('Sahifa topilmadi');
  await page.locator('.lng button[data-l=ru]').click();
  await expect(page.locator('h1')).toHaveText('Страница не найдена');
  await expect(page.locator('a.go')).toHaveAttribute('href', '/');
});

test('kirish oynasida dars va sayt skriptlari oldindan yuklanmaydi', async ({ page }) => {
  const asked = [];
  page.on('request', (r) => asked.push(new URL(r.url()).pathname));
  await page.goto('/index.html?mock#home');
  await expect(page.locator('.zk-gate form')).toBeVisible();
  await page.waitForTimeout(800);
  for (const f of ['/app.js', '/subjects.js', '/exams.js', '/progress.js']) expect(asked, f).not.toContain(f);
});

test('e\'lon tanlangan tilda; tarjima bo\'lmasa — o\'zbekchasi', async ({ page }) => {
  await page.goto('/index.html?mock#home');
  await page.evaluate(() => localStorage.setItem('zk_mock_db', JSON.stringify({ auth: {}, col: { settings: { site: { announceOn: true, announce: 'Obuna uchun administratorga murojaat qiling.', announceRu: 'По подписке обращайтесь к администратору.' } } } })));
  await page.reload();
  await expect(page.locator('.zk-gate .ann')).toContainText('administratorga');
  await page.locator('.zk-gate .lng button[data-l=ru]').click();
  await expect(page.locator('.zk-gate .ann')).toContainText('администратору');
  await page.locator('.zk-gate .lng button[data-l=en]').click();
  await expect(page.locator('.zk-gate .ann')).toContainText('administratorga');
});

test('ochiluvchi menyu foni deyarli shaffof emas', async ({ page, isMobile }) => {
  test.skip(isMobile, 'kompyuter menyusi');
  await bootstrapAdmin(page);
  await gotoMock(page, 'home');
  const bg = await page.evaluate(() => getComputedStyle(document.getElementById('navGradesMenu')).backgroundImage);
  const alphas = [...bg.matchAll(/rgba\([^)]*,\s*([\d.]+)\)/g)].map((m) => +m[1]);
  expect(alphas.length).toBeGreaterThan(0);
  expect(Math.min(...alphas)).toBeGreaterThanOrEqual(0.9);
});

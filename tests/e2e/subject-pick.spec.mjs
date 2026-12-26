// Fan tanlash (Kino daftar, 2026-12): fanlar 3D halqada; kartani bosish → sinf tanlanadi → sayt shu fanga moslashadi.
import { test, expect, waitReady } from './fixtures.mjs';
const go = (page, h) => page.evaluate((h) => { location.hash = '#' + h; }, h);

test('fan tanlanmagan: halqa → Matematika → sinf → bosh sahifa va menyu matematikaga moslashadi', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  await page.evaluate(() => localStorage.setItem('zk_subj', '-'));
  await page.reload(); await waitReady(page);
  await expect(page.locator('.zk-pick h1')).toBeVisible();
  await expect(page.locator('.zk-pcard')).toHaveCount(13); // + Turk tili, Ona tili, O'qish savodxonligi, Texnologiya, Informatika, Moliyaviy savodxonlik
  await expect(page.locator('header.top .zk-subject')).toBeHidden();
  await expect(page.locator('nav.main a[href="#lab"]')).toBeHidden();
  // kartada sinf va mavzular soni yozilmaydi — ular fan ochilgandan keyin
  await expect(page.locator('.zk-pcard small, .zk-pcard .zk-pc-gr')).toHaveCount(0);

  // halqadagi karta orqada bo'lishi mumkin — bosish hodisasi to'g'ridan-to'g'ri yuboriladi (halqa avval o'sha fanga buriladi)
  await page.locator('.zk-pcard', { hasText: 'Matematika' }).dispatchEvent('click');
  await expect(page.locator('.zk-gpick')).toBeVisible();
  await expect(page.locator('.zk-pick h1')).toHaveText('Qaysi sinf?');
  await expect(page.locator('.zk-gpick .zk-gp-sj')).toContainText('Matematika');
  // orqaga — halqa qaytadi
  await page.locator('.zk-gp-back').click();
  await expect(page.locator('.zk-gpick')).toBeHidden();
  await expect(page.locator('.zk-scene')).toBeVisible();
  await page.locator('.zk-pcard', { hasText: 'Matematika' }).dispatchEvent('click');
  const g = await page.locator('.zk-gp-g').first().getAttribute('data-g');
  await page.locator('.zk-gp-g').first().click();
  await expect(page).toHaveURL(new RegExp(`#s/math/${g}$`));
  await expect(page.locator('.zk-sjhead h1')).toContainText('Matematika');
  await expect(page.locator('header.top .zk-subject')).toHaveText('MATEMATIKA');
  expect(await page.evaluate(() => localStorage.getItem('zk_subj'))).toBe('math');
  // kimyo bo'limlari menyuda yashirin, «Fanlar» qoladi
  await expect(page.locator('nav.main a[href="#tests"]')).toBeHidden();
  if (await page.evaluate(() => matchMedia('(max-width: 900px)').matches)) {
    await expect(page.locator('#bnav a[href="#fanlar"]')).toBeVisible();
    await expect(page.locator('#bnav a[href="#lab"]')).toBeHidden();
  } else await expect(page.locator('#navSubj')).toBeVisible();

  // qayta yuklash — tanlov saqlanadi; logotip tanlangan fanga olib boradi
  await page.reload(); await waitReady(page);
  await expect(page.locator('.zk-sjhead h1')).toContainText('Matematika');

  // fanni almashtirish → Kimyo
  await page.locator('.zk-sjhead .zk-chg').click();
  await expect(page.locator('.zk-pcard.on')).toContainText('Matematika');
  await page.locator('.zk-pcard', { hasText: 'Kimyo' }).dispatchEvent('click');
  await expect(page.locator('.zk-gp-g')).toHaveCount(3); // 6, 7, 8-sinf
  await page.locator('.zk-gp-g[data-g="7"]').click();
  await expect(page).toHaveURL(/#g7$/);
  await go(page, 'home');
  await expect(page.locator('#app .zk-hero-v3')).toBeVisible();
  await expect(page.locator('header.top .zk-subject')).toHaveText('KIMYO');
  if (!(await page.evaluate(() => matchMedia('(max-width: 900px)').matches))) await expect(page.locator('nav.main a[href="#lab"]')).toBeVisible();

  // boshqa fanni ko'rib chiqish tanlovni o'zgartirmaydi
  await go(page, 's/eng');
  await expect(page.locator('header.top .zk-subject')).toHaveText('INGLIZ TILI');
  await go(page, 'home');
  await expect(page.locator('#app .zk-hero-v3')).toBeVisible();
});

test('kirish oynasi: fan nomi umumiy, faqat kimyo emas', async ({ page }) => {
  await page.goto('/index.html?mock#home'); await waitReady(page);
  await expect(page.locator('.zk-gate')).toContainText('matematika');
  await expect(page.locator('.zk-gate')).not.toContainText('6–8-sinf');
});

test('obuna oynasi xodimga chiqmaydi: biriktirilmagan fanda o\'qituvchiga izoh, tanlash oynasida faqat o\'z fani', async ({ page }) => {
  const { bootstrapAdmin, login, logout } = await import('./fixtures.mjs');
  await bootstrapAdmin(page);
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('zk_mock_db'));
    db.auth.tch1 = { email: 'olim.t@zukko-kimyo.uz', pw: 'secret1' };
    db.col.users.tch1 = { login: 'olim.t', name: 'Olim Toshev', role: 'teacher', cls: '', status: 'active', subjects: ['math', 'chem'] };
    localStorage.setItem('zk_mock_db', JSON.stringify(db));
  });
  await page.evaluate(() => { location.hash = '#fanlar'; });
  await logout(page);
  await login(page, 'olim.t', 'secret1'); await waitReady(page);
  await go(page, 's/eng/1/1/10');
  await expect(page.locator('#sjBody .zk-pay-staff h2')).toContainText('biriktirilmagan');
  await expect(page.locator('#sjBody .zk-plan')).toHaveCount(0);
  await go(page, 'pick');
  await expect(page.locator('.zk-pcard')).toHaveCount(2);
  await expect(page.locator('.zk-pick-k')).toContainText('Salom, Olim!');
});

test('Globus oddiy manzil va bosh sahifada har qanday fan tanlovida chiqadi', async ({page}) => {
  await page.goto('/');
  await waitReady(page);
  for (const subject of ['-', 'math', 'chem']) {
    await page.evaluate(id => localStorage.setItem('zk_subj', id), subject);
    await page.goto('/');
    await page.reload();
    await waitReady(page);
    for (const hash of ['', '#home']) {
      if (hash) await go(page, 'home');
      const globe = page.locator('.za-world img');
      await expect(globe).toHaveCount(1);
      await expect(globe).toBeInViewport();
      await expect.poll(() => globe.evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
      await expect(page.locator('.za-moon')).toHaveCount(4);
    }
  }
});

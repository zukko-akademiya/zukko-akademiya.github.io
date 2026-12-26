// Fan tanlash (Kino daftar, 2026-12): fanlar 3D halqada; kartani bosish → sinf tanlanadi → sayt shu fanga moslashadi.
import { test, expect, waitReady } from './fixtures.mjs';
const go = (page, h) => page.evaluate((h) => { location.hash = '#' + h; }, h);

test('fan tanlanmagan: halqa → Matematika → sinf → bosh sahifa va menyu matematikaga moslashadi', async ({ page }) => {
  await page.goto('/index.html#home'); await waitReady(page);
  await page.evaluate(() => localStorage.setItem('zk_subj', '-'));
  await page.reload(); await waitReady(page);
  await go(page, 'pick');
  await expect(page.locator('.zk-pick h1')).toBeVisible();
  await expect(page.locator('.za-world img')).toBeInViewport();
  await expect(page.locator('.zk-pcard')).toHaveCount(13); // + Turk tili, Ona tili, O'qish savodxonligi, Texnologiya, Informatika, Moliyaviy savodxonlik
  await expect(page.locator('header.top .zk-subject')).toBeHidden();
  await expect(page.locator('nav.main a[href="#lab"]')).toBeHidden();
  // kartada sinf va mavzular soni yozilmaydi — ular fan ochilgandan keyin
  await expect(page.locator('.zk-pcard small, .zk-pcard .zk-pc-gr')).toHaveCount(0);

  // halqadagi karta orqada bo'lishi mumkin — bosish hodisasi to'g'ridan-to'g'ri yuboriladi (halqa avval o'sha fanga buriladi)
  await page.locator('.zk-pcard', { hasText: 'Matematika' }).dispatchEvent('click');
  await expect(page.locator('.zk-gpick')).toBeVisible();
  await expect(page.locator('.za-world')).toBeHidden();
  await expect(page.locator('.zk-pick h1')).toHaveText('Qaysi sinf?');
  await expect(page.locator('.zk-gpick .zk-gp-sj')).toContainText('Matematika');
  // orqaga — halqa qaytadi
  await page.locator('.zk-gp-back').click();
  await expect(page.locator('.zk-gpick')).toBeHidden();
  await expect(page.locator('.zk-scene')).toBeVisible();
  await expect(page.locator('.za-world')).toBeVisible();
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
  await expect(page.locator('header.top .zk-subject')).toBeHidden();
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


test('Bosh sahifa → Fanlar → Sinflar → alohida fan oynasi', async ({page}) => {
  await page.goto('/');
  await waitReady(page);
  for (const id of ['-', 'chem', 'info']) {
    await page.evaluate(id => localStorage.setItem('zk_subj', id), id);
    await page.reload();
    await waitReady(page);
    await expect(page.locator('.top .zk-subject')).toBeHidden();
    await expect(page.locator('.za-world img')).toBeInViewport();
    await expect(page.locator('#navSubj + #navGrades')).toHaveCount(1);
    await expect(page.locator('.zk-grades2')).toHaveCount(0);
    await expect(page.locator('#navGradesMenu a[href="#sinf/7"]')).toHaveCount(1);
  }
  await page.locator('.zk-sjcard[href="#s/info"]').click();
  await expect(page.locator('.top .zk-subject')).toHaveText('INFORMATIKA');
  await expect(page.locator('.zk-sjhead h1')).toContainText('Informatika');
  await expect(page.locator('#navGradesMenu a[href="#s/info/7"]')).toHaveCount(1);
  await expect(page.locator('#zaTopics')).toHaveAttribute('href', /#s\/info\/\d+\/topics/);
  await go(page, 's/info/7/topics');
  await expect(page.locator('.zk-sjbook').first()).toBeVisible();
  await expect(page.locator('#nav .zk-sjtests')).toHaveAttribute('href', '#s/info/7/test');
  await expect(page.locator('.za-world')).toHaveCount(0);
  await go(page, 'home');
  await page.locator('.zk-sjcard[href="#kimyo"]').click();
  await expect(page.locator('.top .zk-subject')).toHaveText('KIMYO');
  await expect(page.locator('#navGradesMenu a')).toHaveCount(3);
  await expect(page.locator('.za-world')).toHaveCount(0);
  await go(page, 'sinf/7');
  await expect(page.locator('.zk-sjcard[href="#s/info/7"]')).toBeVisible();
  await expect(page.locator('.zk-sjcard[href="#g7"]')).toBeVisible();
});

test('Informatika — sinf, robot, qurilmalar va tezkor test', async ({page})=>{
  await page.goto('/index.html#s/info/7'); await waitReady(page);
  await expect(page.locator('.it-grade')).toHaveCount(8);
  await expect(page.locator('.it-counts')).toContainText('528');
  await page.click('[data-it=robot]');
  await page.fill('#it-lab textarea','o‘ng 2\npast 4\no‘ng 2');
  await page.click('#it-lab .it-go');
  await expect(page.locator('#it-body')).toContainText('Robot manzilga yetdi');
  await page.keyboard.press('Escape');
  await page.click('[data-it=pc]');
  await page.locator('.it-option',{hasText:'Klaviatura'}).click();
  await expect(page.locator('#it-body')).toContainText('To‘g‘ri!');
  await page.keyboard.press('Escape');
  await page.click('[data-it=quiz]');
  for (const answer of ['8','Ctrl + C','=','h1','Aniq amallar ketma-ketligi']){
    await page.locator('.it-option',{hasText:answer}).click();
    await page.click('#it-body .it-go');
  }
  await expect(page.locator('#it-body')).toContainText('100%');
  await page.keyboard.press('Escape');
  await page.click('.it-grade[href="#s/info/3"]');
  await expect(page.locator('.it-next')).toContainText('Atrofimizdagi axborot');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
});

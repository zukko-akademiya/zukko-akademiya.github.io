// Panel qidiruvi: o'quvchilar (Natijalar) va o'qituvchilar ro'yxatini ism, login, sinf yoki fan bo'yicha saralash.
import { test, expect, bootstrapAdmin, waitReady } from './fixtures.mjs';
const go = (page, h) => page.evaluate((h) => { location.hash = '#' + h; }, h);

test('panel qidiruvi: o\'quvchini ism/sinf bo\'yicha, o\'qituvchini fan bo\'yicha topadi; topilmasa xabar', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('zk_mock_db'));
    const S = [['s1', 'Aliyev Bekzod', 'bekzod.a', '7-A'], ['s2', 'Rahimova Zarina', 'zarina.r', '7-B'], ['s3', 'Tursunov Jasur', 'jasur.t', '8-A'], ['s4', 'Qodirova Sevinch', 'sevinch.q', '6-A']];
    for (const [id, n, l, c] of S) { db.auth[id] = { email: l + '@zukko-kimyo.uz', pw: 'x12345' }; db.col.users[id] = { login: l, name: n, role: 'student', cls: c, status: 'active' }; }
    db.auth.t1 = { email: 'malika.y@zukko-kimyo.uz', pw: 'x12345' }; db.col.users.t1 = { login: 'malika.y', name: 'Yusupova Malika', role: 'teacher', cls: '', subjects: ['math', 'eng'] };
    db.auth.t2 = { email: 'akmal.s@zukko-kimyo.uz', pw: 'x12345' }; db.col.users.t2 = { login: 'akmal.s', name: 'Sobirov Akmal', role: 'teacher', cls: '', subjects: ['chem'] };
    localStorage.setItem('zk_mock_db', JSON.stringify(db));
  });
  await page.reload(); await waitReady(page);
  await go(page, 'teacher');
  const rows = page.locator('#tcBody table.tc tbody tr');
  await expect(rows).toHaveCount(4);
  const q = page.locator('#tcQ');
  await q.fill('zarina');
  await expect(rows.filter({ visible: true })).toHaveCount(1);
  await expect(rows.filter({ visible: true })).toContainText('Rahimova Zarina');
  await expect(page.locator('.tc-qn')).toHaveText('1 ta topildi');
  await q.fill('7-'); // sinf bo'yicha
  await expect(rows.filter({ visible: true })).toHaveCount(2);
  await q.fill('qodirova sev'); // bir nechta so'z, katta-kichik harf farqsiz
  await expect(rows.filter({ visible: true })).toHaveCount(1);
  await q.fill('yoq-bunday');
  await expect(page.locator('.tc-qnone')).toBeVisible();
  await q.press('Escape');
  await expect(rows.filter({ visible: true })).toHaveCount(4);

  await page.locator('#tcTabs [data-t="tch"]').click();
  const cards = page.locator('.tc-tlist > .tc-tcard');
  await page.locator('#tcQ').fill('matematika'); // fan bo'yicha (faqat biriktirilgan fanlar)
  await expect(cards.filter({ visible: true })).toHaveCount(1);
  await expect(cards.filter({ visible: true })).toContainText('Yusupova Malika');
  await page.locator('#tcQ').fill('akmal');
  await expect(cards.filter({ visible: true })).toHaveCount(1);
  await expect(cards.filter({ visible: true })).toContainText('Sobirov Akmal');
});

test('bosqichlar: boshlang\'ich (1–4) va yuqori (5–11, A/B/C) — fan sahifasi, sinf tanlash va panel filtri', async ({ page }) => {
  await bootstrapAdmin(page);
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('zk_mock_db'));
    const S = [['s1', 'Aliyev Bekzod', 'bekzod.a', '2-A'], ['s2', 'Rahimova Zarina', 'zarina.r', '3-B'], ['s3', 'Tursunov Jasur', 'jasur.t', '7-A'], ['s4', 'Karimov Sardor', 'sardor.k', 'A1']];
    for (const [id, n, l, c] of S) { db.auth[id] = { email: l + '@zukko-kimyo.uz', pw: 'x12345' }; db.col.users[id] = { login: l, name: n, role: 'student', cls: c, status: 'active' }; }
    localStorage.setItem('zk_mock_db', JSON.stringify(db));
  });
  await page.reload(); await waitReady(page);
  // fan sahifasi: sinflar ikki guruhda
  await go(page, 's/math/1');
  await expect(page.locator('.zk-stg-l')).toHaveText(['Boshlang‘ich sinflar (1–4)', 'Yuqori sinflar (5–11)']);
  await expect(page.locator('.zk-stg').first().locator('.zk-sjpick a')).toHaveText(['1', '2', '3', '4']);
  await expect(page.locator('.zk-stg').last().locator('.zk-sjpick a').first()).toHaveText('5');
  // Turk tili darajalari (A1, A2) — yuqori sinflar qatorida
  await go(page, 'pick');
  await page.locator('.zk-pcard', { hasText: 'Turk tili' }).dispatchEvent('click');
  await expect(page.locator('.zk-gp-h')).toHaveText(['Yuqori sinflar (5–11)']);
  await expect(page.locator('.zk-gp-g b')).toHaveText(['A1', 'A2']);
  // panel: «Boshlang'ich» filtri — 2-A va 3-B; «Yuqori» — 7-A va A1
  await go(page, 'teacher');
  const rows = page.locator('#tcBody table.tc tbody tr');
  await expect(rows).toHaveCount(4);
  await page.locator('.tc-stgc', { hasText: 'Boshlang‘ich' }).click();
  await expect(rows).toHaveCount(2);
  await expect(page.locator('#tcBody table.tc')).toContainText('Rahimova Zarina');
  await page.locator('.tc-stgc', { hasText: 'Yuqori' }).click();
  await expect(rows).toHaveCount(2);
  await expect(page.locator('#tcBody table.tc')).toContainText('Karimov Sardor');
});

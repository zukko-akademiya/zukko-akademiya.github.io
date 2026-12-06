// Bosqichlar bo'yicha haftalik reyting: kichiklar (1–4) o'zaro, kattalar (5–11) o'zaro; haftaning eng faol o'quvchisi va sinfi
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const S = (login, name, cls) => ({ login, name, role: 'student', cls });
  const users = {
    t1: { login: 'dilnoza.k', name: 'Dilnoza Karimova', role: 'teacher', cls: '' },
    p1: S('ali.2a', 'Ali Valiyev', '2-A'), p2: S('zarina.2a', 'Zarina Qodirova', '2-A'), p3: S('bek.3b', 'Bek Karimov', '3-B'),
    u1: S('vali.7a', 'Vali Aliyev', '7-A'), u2: S('malika.7a', 'Malika Karimova', '7-A'), u3: S('olim.8b', 'Olim Saidov', '8-B'),
  };
  const auth = {}; Object.entries(users).forEach(([k, u]) => { auth[k] = { email: u.login + '@zukko-kimyo.uz', pw: 'x' }; });
  const now = Date.now(), old = now - 20 * 864e5;
  const R = (aid, uid, correct, at, n = 1) => [`${aid}_${uid}_${n}`, { aid, uid, n, correct, total: 10, pct: correct * 10, owner: 't1', at }];
  const examResults = Object.fromEntries([
    R('a1', 'p1', 6, now), R('a1', 'p1', 9, now, 2), // ikki urinish — eng yaxshisi (9)
    R('a2', 'p1', 5, now), R('a1', 'p2', 8, now), R('a1', 'p3', 10, now),
    R('b1', 'u1', 7, now), R('b1', 'u3', 9, now), R('b2', 'u3', 4, now),
    R('a0', 'p2', 10, old), // o'tgan oylar — hisoblanmaydi
  ]);
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, examResults } }));
};
async function as(page, uid, hash) {
  await page.evaluate((u) => { localStorage.setItem('zk_mock_session', u); }, uid);
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}

test('haftalik reyting: bosqichlar alohida, o\'quvchi faqat o\'z bosqichini ko\'radi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 't1', 'exams');
  await page.locator('.ex-tabs [data-t=wk]').click();
  const pri = page.locator('.wk-board.pri'), up = page.locator('.wk-board.up');
  await expect(pri).toContainText('Boshlang');
  // kichiklar: Ali 9+5=14, Bek 10, Zarina 8 (o'tgan oydagi 10 hisoblanmaydi)
  await expect(pri.locator('.wk-star').first()).toContainText('Ali Valiyev');
  await expect(pri.locator('.wk-star').first()).toContainText('14 ball');
  await expect(pri.locator('.wk-cols ol').first().locator('li')).toHaveCount(3);
  // sinflar: 2-A (14+8)/2 = 11, 3-B 10
  await expect(pri.locator('.wk-star.cls')).toContainText('2-A');
  await expect(pri.locator('.wk-star.cls')).toContainText("o'rtacha 11 ball");
  // kattalar: Olim 13, Vali 7; 8-B 13, 7-A 3.5
  await expect(up.locator('.wk-star').first()).toContainText('Olim Saidov');
  await expect(up.locator('.wk-star.cls')).toContainText('8-B');
  await expect(up).not.toContainText('Ali Valiyev');
  // o'quvchilar uchun xulosa e'lon qilindi (bosqich o'quvchilariga)
  await expect.poll(async () => page.evaluate(() => Object.values(JSON.parse(localStorage.getItem('zk_mock_db')).col.examAssign || {}).filter((x) => x.wk).map((x) => x.wk.st + ':' + x.uids.length).sort().join(','))).toBe('pri:3,up:3');
  // o'tgan hafta — bo'sh
  await page.locator('[data-wk="-1"]').click();
  await expect(pri).toContainText("Bu hafta hali ball yo'q");
  await expect(page.locator('[data-wk="1"]')).toBeVisible();

  // ---- O'quvchi (2-A): faqat boshlang'ich reyting, o'z o'rni ----
  await as(page, 'p2', 'exams');
  const mine = page.locator('#wkMine');
  await expect(mine).toContainText('Boshlang');
  await expect(mine).toContainText("Siz 3-o'rinda");
  await expect(mine.locator('.wk-star.cls')).toContainText('(sizning sinf)');
  await expect(mine).not.toContainText('Olim');
  // haftalik xulosa test sifatida ko'rinmaydi
  await expect(page.locator('.ex-tc')).toHaveCount(0);
  await expect(page.locator('#exBell .ex-badge')).toHaveCount(0);

  // ---- O'quvchi (8-B): yuqori sinflar ----
  await as(page, 'u3', 'exams');
  await expect(page.locator('#wkMine')).toContainText('Yuqori');
  await expect(page.locator('#wkMine')).toContainText("Siz 1-o'rinda");
});

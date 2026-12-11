// Qurilma soati server vaqtidan farq qilsa ham o'quvchi testni boshlay oladi (server «Date» sarlavhasi bo'yicha)
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = (o) => {
  const now = Date.now();
  const auth = { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } };
  const users = { t1: { login: 'diyora.u', name: 'Diyora', role: 'teacher', cls: '', subjects: ['rus'] }, s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '5A' } };
  const qs = [1, 2, 3].map((i) => ({ id: 'q' + i, t: `Savol ${i}`, img: '', o: ['A', 'B', 'C', 'D'], l: 'm' }));
  const examAssign = { a1: { owner: 't1', ownerName: 'Diyora', testId: '', title: 'Soat testi', subj: 'rus', topic: '', ref: '', level: 'm', nq: 3, dur: 10, start: now + o * 60000, end: now + 3 * 3600e3, tries: 1, cls: '5A', uids: ['s1'], vmap: {}, vars: [{ qs }], reveal: false, board: { on: false }, created: now } };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, examAssign } }));
  localStorage.setItem('zk_mock_session', 's1');
};

for (const ahead of [true, false]) {
  test(`server soati ${ahead ? '1 soat oldinda — test ochiq' : 'bir xil — test hali ochilmagan'}`, async ({ page }) => {
    // O'qituvchi soati 30 daqiqa oldinda bo'lgan: boshlanish o'quvchi qurilmasi bo'yicha 30 daqiqadan keyin
    await page.route(/manifest\.webmanifest\?clk=/, (r) => r.fulfill({ status: 200, headers: { date: new Date(Date.now() + (ahead ? 3600e3 : 0)).toUTCString() }, body: '' }));
    if (ahead) await page.addInitScript(() => { window.ZK_MOCK_SKEW = 3600e3; }); // sinov bazasining «server» vaqti ham 1 soat oldinda
    await page.goto(MOCK + '#home'); await page.evaluate(seed, 30);
    await page.goto(MOCK + '#exams'); await page.reload(); await waitReady(page);
    const card = page.locator('.ex-tc', { hasText: 'Soat testi' });
    if (!ahead) { await expect(card).toContainText('da ochiladi', { timeout: 15_000 }); return; }
    await card.locator('[data-open]').click({ timeout: 15_000 });
    await page.locator('.ex-card [data-start]').click();
    await expect(page).toHaveURL(/#exam\/a1$/);
    await expect(page.locator('.ex-run')).toBeVisible();
    // taymer server vaqti bo'yicha: 10 daqiqadan ko'p emas, deyarli to'liq
    const tm = await page.locator('#exTm').textContent();
    const m = +/(\d+):/.exec(tm)[1]; expect(m).toBeGreaterThanOrEqual(9); expect(m).toBeLessThanOrEqual(10);
  });
}

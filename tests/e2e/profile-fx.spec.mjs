// Profil (avatar, daraja, seriya, nishonlar), aylanadigan so'z kartochkalari va fan testi uchun XP
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const auth = { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } };
  const users = { s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '3A' } };
  const W = (w, uz, emoji) => ({ w, uz, ru: w, en: uz, emoji });
  const L = { words: [W('дом', 'uy', '🏠'), W('мама', 'ona', '👩'), W('папа', 'ota', '👨'), W('кошка', 'mushuk', '🐱'), W('сад', "bog'", '🌳')],
    quiz: Array.from({ length: 10 }, (_, i) => ({ q: { uz: `Savol ${i + 1}` }, o: ['To‘g‘ri', `B${i}`, `C${i}`, `D${i}`], a: 0, d: ['easy', 'medium', 'hard'][i % 3] })) };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, lessons: { 'rus-3-1-1': { s: 'rus', g: 3, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'admin' } } } }));
  localStorage.setItem('zk_mock_session', 's1');
  localStorage.setItem('zk_subj', 'rus');
};
async function open(page, hash) { await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page); }

test('profil: ism, daraja, seriya, nishonlar; avatar tanlanadi va saqlanadi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await open(page, 'me');
  const p = page.locator('.zkp');
  await expect(p.locator('h1')).toHaveText('Vali Aliyev');
  await expect(p.locator('.zkp-rank')).toContainText('Zukko 1-daraja');
  await expect(p.locator('.zkp-week li')).toHaveCount(7);
  await expect(p.locator('.zkp-med').first()).toBeVisible();
  await page.locator('#zkpAv').click();
  await page.locator('#zkpPick [data-av="🦉"]').click();
  await expect(page.locator('#zkpPick')).toBeHidden();
  await expect(p.locator('.zkp-emo')).toHaveText('🦉');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('zk_prog')).av)).toBe('🦉');
  await open(page, 'me');
  await expect(page.locator('.zkp-emo')).toHaveText('🦉');
});

test('so‘z kartochkasi aylanadi, «Hammasini aylantirish» va fan testi XP beradi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await open(page, 's/rus/3/1/1');
  const cards = page.locator('#sjBody .zk-flip');
  await expect(cards).toHaveCount(5);
  await cards.nth(0).locator('.zk-flipbtn').click();
  await expect(cards.nth(0)).toHaveClass(/on/);
  await expect(cards.nth(0).locator('.zk-flipbtn')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.zk-fcount')).toContainText('1/5');
  await page.locator('.zk-flipall').click();
  await expect(page.locator('.zk-fcount')).toContainText('5/5');
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('zk_prog')).cards['rus-3-1-1'])).toBe(5);
  // 🔊 tugmasi kartochkani aylantirmaydi
  await cards.nth(1).locator('.zk-flipbtn').click(); // orqaga
  await expect(cards.nth(1)).not.toHaveClass(/on/);
  // Test: hamma javob to'g'ri — XP qo'shiladi
  const xp0 = await page.evaluate(() => XP.s.xp);
  await page.locator('.tabs button[data-tab=quiz]').click();
  for (let i = 0; i < 10; i++) {
    const q = page.locator('.tr-q'); await expect(q).toBeVisible();
    const txt = await q.innerText(); const m = txt.match(/«(.+?)»/);
    const map = { 'дом': 'uy', 'мама': 'ona', 'папа': 'ota', 'кошка': 'mushuk', 'сад': "bog'", 'uy': 'дом', 'ona': 'мама', 'ota': 'папа', 'mushuk': 'кошка', "bog'": 'сад' };
    let btn = page.locator('.tr-opts button', { hasText: 'To‘g‘ri' });
    if (!(await btn.count()) && m && map[m[1]]) btn = page.locator('.tr-opts button').filter({ hasText: new RegExp(`^\\s*[A-D]?\\s*${map[m[1]]}\\s*$`) });
    if (!(await btn.count())) btn = page.locator('.tr-opts button');
    await btn.first().click();
    await page.locator(i < 9 ? '#qn' : '#qf').click();
  }
  await expect(page.locator('.tr-res')).toBeVisible();
  await expect.poll(() => page.evaluate(() => XP.s.xp)).toBeGreaterThan(xp0);
  expect(await page.evaluate(() => XP.s.S['rus-3-1-1'])).toBeGreaterThan(0);
});

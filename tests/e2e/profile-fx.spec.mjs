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

test('«Bugungi dars» kartasi, fan rangi va so‘z o‘yinlari', async ({ page }) => {
  await page.goto(MOCK + '#home');
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('zk_mock_db') || 'null');
    const now = Date.now(); const ws = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); })();
    window.__ex = { hw1: { owner: 't2', title: 'Uy vazifasi 1', subj: 'rus', level: 'm', nq: 4, dur: 20, tries: 2, start: now - 36e5, end: now + 30 * 36e5, cls: '3A', uids: ['s1'], vmap: {}, vars: [{ qs: [] }], reveal: true, board: { on: false }, hw: { th: [], tc: [], note: '' }, created: now },
      wk1: { owner: 't2', title: 'Haftalik reyting', subj: '', start: ws, end: ws + 7 * 864e5, cls: 'pri', uids: ['s1'], vmap: {}, vars: [{ qs: [] }], board: { on: false }, nq: 0, wk: { ws, st: 'pri', top: [{ u: 'x', n: 'Malika', cl: '3B', c: 30, k: 3 }, { u: 's1', n: 'Vali', cl: '3A', c: 12, k: 1 }], cls: [], upd: now }, created: now } };
  });
  await page.evaluate(seed);
  await page.evaluate(() => { const db = JSON.parse(localStorage.getItem('zk_mock_db')); db.col.examAssign = window.__ex; db.col.lessonIndex = { 'rus-3-1': { count: 50 } }; localStorage.setItem('zk_mock_db', JSON.stringify(db)); });
  await open(page, 's/rus/3/1/1'); // oxirgi mavzu yoziladi
  await expect(page.locator('html')).toHaveClass(/zk-sjtheme/);
  // So'z o'yinlari: juftini top
  const gm = page.locator('#sjGames');
  await gm.locator('[data-g="m"]').click();
  const tiles = gm.locator('.zkg-t'); await expect(tiles).toHaveCount(10);
  const pairs = { 'дом': 'uy', 'мама': 'ona', 'папа': 'ota', 'кошка': 'mushuk', 'сад': "bog'" };
  const txt = await tiles.evaluateAll((els) => els.map((e) => e.querySelector('.b > span:last-child').textContent));
  for (const [w, tr] of Object.entries(pairs)) { await tiles.nth(txt.indexOf(w)).click(); await tiles.nth(txt.indexOf(tr)).click(); }
  await expect(gm.locator('.zkg-res')).toContainText('5');
  expect(await page.evaluate(() => XP.s.G['rus-3-1-1'].m)).toBe(1);
  // Tezkor so'zlar: to'g'ri javob ball beradi
  await gm.locator('[data-back]').click(); await gm.locator('[data-g="s"]').click();
  await gm.locator('.zkg-opts [data-ok="1"]').click();
  await expect(gm.locator('[data-sc]')).toHaveText('1');
  // Fan sahifasi: «Bugungi dars»
  await open(page, 's/rus');
  const go = page.locator('.zkt-go');
  await expect(go).toHaveAttribute('href', '#s/rus/3/1/1');
  await expect(page.locator('[data-zkt="hw"]')).toContainText('Uy vazifasi 1');
  await expect(page.locator('[data-zkt="rk"]')).toContainText('2');
  await expect(page.locator('[data-zkt="rk"]')).toContainText('12 ball');
  // Fan rangi kimyo/profil sahifasida yo'q
  await open(page, 'me');
  await expect(page.locator('html')).not.toHaveClass(/zk-sjtheme/);
});

// Oylik sinflar bellashuvi: hisoblash, o'quvchiga ko'rinishi, oy oxirida g'olibni bir marta e'lon qilish
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const users = { t1: { login: 'dilnoza.k', name: 'Dilnoza Karimova', role: 'teacher', cls: '' }, t2: { login: 'aziz.k', name: 'Aziz Karimov', role: 'teacher', cls: '' } };
  const add = (cls, n) => { for (let i = 1; i <= n; i++) users[cls + i] = { login: `${cls}.${i}`, name: `O'quvchi ${cls} ${i}`, role: 'student', cls }; };
  add('7-A', 4); add('8-B', 3); add('9-C', 1); add('2-A', 3);
  users['7-A5'] = { login: 'off', name: 'Off', role: 'student', cls: '7-A', disabled: true };
  const auth = {}; Object.entries(users).forEach(([k, u]) => { auth[k] = { email: u.login + '@zukko-kimyo.uz', pw: 'x' }; });
  const R = (aid, uid, correct, at, n = 1) => [`${aid}_${uid}_${n}`, { aid, uid, n, correct, total: 10, pct: correct * 10, owner: 't1', at: Date.parse(at) }];
  const examResults = Object.fromEntries([
    // 7-A: 4 o'quvchi, jami 24 → 6; 8-B: 3 o'quvchi, jami 21 → 7 (jami kam, lekin o'quvchi boshiga ko'p)
    R('a', '7-A1', 5, '2026-12-05T08:00:00Z'), R('a', '7-A1', 9, '2026-12-06T08:00:00Z', 2), R('a', '7-A2', 8, '2026-12-06T08:00:00Z'), R('b', '7-A3', 7, '2026-12-20T08:00:00Z'),
    R('a', '8-B1', 10, '2026-12-05T08:00:00Z'), R('a', '8-B2', 6, '2026-12-05T08:00:00Z'),
    R('b', '8-B1', 5, '2026-12-31T18:59:00Z'), // Toshkentda 31-dekabr 23:59
    R('c', '7-A4', 10, '2026-12-31T19:01:00Z'), // Toshkentda 1-yanvar 00:01 — yanvarga
    R('z', '7-A2', 10, '2026-11-30T18:00:00Z'), // noyabr — hisoblanmaydi
    R('a', '9-C1', 10, '2026-12-05T08:00:00Z'), // bitta o'quvchili sinf — bellashuvdan tashqari
  ]);
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, examResults } }));
};
const at = (page, iso) => page.clock.setFixedTime(new Date(iso));
async function as(page, uid, hash) {
  await page.evaluate((u) => { localStorage.setItem('zk_mock_session', u); }, uid);
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}
const docs = (page) => page.evaluate(() => Object.entries(JSON.parse(localStorage.getItem('zk_mock_db')).col.examAssign || {}).filter(([, x]) => x.mo).map(([id, x]) => ({ id, ...x })));

test.beforeEach(async ({ page }) => {
  // Sayt soati serverdan tekshiriladi: sinovda server «Date» sarlavhasi bermasin, aks holda soqta sana tuzatilib ketadi
  await page.route(/manifest\.webmanifest\?clk=/, (r) => r.fulfill({ status: 200, body: '' }));
});

test('joriy oy: o\'quvchi boshiga ball bo\'yicha o\'rin, kichik sinf tashqarida, o\'quvchi o\'z hissasini ko\'radi', async ({ page }) => {
  await at(page, '2026-12-29T09:00:00Z');
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  // 31-dekabr 23:59 dagi natija hali yo'q
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); delete d.col.examResults['b_8-B1_1']; delete d.col.examResults['c_7-A4_1']; d.col.examResults['b_8-B3_1'] = { aid: 'b', uid: '8-B3', n: 1, correct: 5, at: Date.now() }; localStorage.setItem('zk_mock_db', JSON.stringify(d)); });
  await as(page, 't1', 'exams');
  await page.locator('.ex-tabs [data-t=cup]').click();
  const li = page.locator('.cup-up .cup-l li');
  await expect(li).toHaveCount(2);
  await expect(li.nth(0)).toContainText('8-B'); await expect(li.nth(0).locator('.cup-v')).toHaveText('7');
  await expect(li.nth(1)).toContainText('7-A'); await expect(li.nth(1).locator('.cup-v')).toHaveText('6');
  await expect(li.nth(1)).toContainText('jami 24 ball · 3/4');
  await expect(page.locator('.cup-up')).toContainText('bellashuvdan tashqari: 9-C');
  await expect(page.locator('.cup-win')).toHaveCount(0); // oy tugamagan — g'olib yo'q
  await expect(page.locator('[data-mo]')).toHaveCount(0); // dekabrdan oldin bellashuv bo'lmagan
  expect((await docs(page)).map((x) => x.id).sort()).toEqual(['mo_2026-12_pri_0_t1', 'mo_2026-12_up_0_t1']);

  await as(page, '7-A1', 'exams');
  const me = page.locator('#cupMine');
  await expect(me.locator('li.me')).toContainText('7-A');
  await expect(me).toContainText('hissangiz: 9 ball');
  await expect(page.locator('.ex-tc')).toHaveCount(0); // xulosa test bo'lib ko'rinmaydi
  await expect(page.locator('#exBell .ex-badge')).toHaveCount(0);
  await page.goto(`${MOCK}#home`); 
  await expect(page.locator('.cup-strip')).toContainText('7-A: 2-o‘rin');
  await as(page, '9-C1', 'exams');
  await expect(page.locator('#cupMine')).toContainText('bellashuvga kirmaydi');
});

test('yangi oy: g\'olib o\'zi e\'lon qilinadi, keyin o\'zgarmaydi, o\'quvchilar ko\'radi', async ({ page }) => {
  await at(page, '2026-12-29T09:00:00Z');
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 't1', 'exams'); await page.locator('.ex-tabs [data-t=cup]').click();
  await expect(page.locator('.cup-up li').first()).toBeVisible();
  await at(page, '2027-01-02T09:00:00Z');
  await as(page, 't1', 'exams');
  await page.locator('.ex-tabs [data-t=cup]').click();
  await expect(page.locator('.cup-up li').first()).toContainText('7-A'); // yanvar: 31-dekabrdan keyingi natija
  await page.locator('[data-mo="2026-12"]').click();
  await expect(page.locator('.cup-up .cup-win')).toContainText('8-B');
  await expect(page.locator('.cup-up li').first().locator('.cup-v')).toHaveText('7');
  await expect.poll(async () => (await docs(page)).map((x) => x.id).sort()).toEqual(['mo_2027-01_pri_0_t1', 'mo_2027-01_up_0_t1', 'mof_2026-12_up_0']);
  // yorliq
  await page.locator('[data-cert=up]').click();
  await expect(page.locator('.zk-cert')).toHaveCount(2);
  await expect(page.locator('.zk-cert').first()).toContainText('8-B');
  await expect(page.locator('.zk-cert').first()).toContainText('2026-yil dekabr oyidagi');
  await page.locator('.zk-cert-wrap [data-close]').click();

  // keyin natija o'zgarsa ham e'lon o'zgarmaydi (boshqa o'qituvchi, yangi brauzer)
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); d.col.examResults['q_7-A1_1'] = { aid: 'q', uid: '7-A1', n: 1, correct: 90, at: Date.parse('2026-12-10T08:00:00Z') }; localStorage.setItem('zk_mock_db', JSON.stringify(d)); localStorage.removeItem('zk_cup_fin_2026-12'); });
  await as(page, 't2', 'exams'); await page.locator('.ex-tabs [data-t=cup]').click(); await page.locator('[data-ref]').click();
  await page.locator('[data-mo="2026-12"]').click();
  await expect(page.locator('.cup-up .cup-win')).toContainText('8-B');
  expect((await docs(page)).filter((x) => x.wk.fin)).toHaveLength(1);

  await as(page, '8-B1', 'home');
  await expect(page.locator('.cup-strip.win')).toContainText('Tabriklaymiz');
  await expect(page.locator('#exBell .ex-badge')).toHaveText('1');
  await page.locator('#exBell').click();
  await expect(page.locator('.ex-modal .cup-win')).toContainText('Dekabr oyining g‘olib sinfi');
  await expect(page.locator('#exBell .ex-badge')).toHaveCount(0);
  await as(page, '7-A1', 'exams');
  await expect(page.locator('#cupMine .cup-win')).toContainText('8-B');
  await as(page, '2-A1', 'home'); // boshqa bosqich — g'olib yo'q
  await expect(page.locator('.cup-strip.win')).toHaveCount(0);
});

// O'qituvchi: «Sinf tahlili» — qiyin mavzular, orqada qolayotganlar, PDF varag'i
import { test, expect, MOCK, waitReady, pickLang } from './fixtures.mjs';

const seed = () => {
  const S = (login, name, cls) => ({ login, name, role: 'student', cls });
  const users = { t1: { login: 'dilnoza.k', name: 'Dilnoza Karimova', role: 'teacher', cls: '', subjects: ['rus', 'eng'] },
    s1: S('ali', 'Ali Valiyev', '5-A'), s2: S('zarina', 'Zarina Qodirova', '5-A'), s3: S('bek', 'Bek <b>Karimov</b>', '5-A'), s4: S('nodir', 'Nodir Saidov', '5-A'), x1: S('olim', 'Olim Begona', '8-B') };
  const auth = {}; Object.entries(users).forEach(([k, u]) => { auth[k] = { email: u.login + '@zukko-kimyo.uz', pw: 'x' }; });
  const D = 864e5, now = Date.now(), cls = ['s1', 's2', 's3', 's4'];
  const qs = (p, n) => Array.from({ length: n }, (_, i) => ({ id: p + i, t: `${p} savoli ${i + 1}`, img: '', o: ['тўғри', 'дома', 'в дом', 'домой'], l: 'm' }));
  const As = (title, topic, subj, ago, p, uids, o = {}) => ({ owner: o.owner || 't1', ownerName: 'D', title, topic, subj, level: 'm', nq: 5, dur: 20, tries: 1, cls: '', start: now - (ago + 1) * D, end: now - ago * D, uids, vmap: {}, vars: [{ qs: qs(p, 5) }], reveal: false, board: { on: false }, created: now - ago * D });
  const examAssign = {
    a1: As('5. Родительный падеж', '5. Родительный падеж', 'rus', 8, 'padej', cls), a2: As("6. Fe'l zamonlari", "6. Fe'l zamonlari", 'rus', 4, 'fel', cls),
    a3: As('Unit 3', '', 'eng', 2, 'unit', cls), old: As('Eski mavzu', 'Eski mavzu', 'rus', 60, 'eski', cls), z: As('Boshqa ustoz', 'Boshqa ustoz', 'rus', 1, 'b', cls, { owner: 't2' }), y: As('8-B testi', '8-B testi', 'rus', 9, 'y', ['x1']),
  };
  const examResults = {}, examAttempts = {}, examKeys = { a3: { owner: 't1', keys: [{ k: [0, 0, 0, 0, 0] }] } };
  const R = (aid, uid, ok) => { const q = examAssign[aid].vars[0].qs; examResults[`${aid}_${uid}_1`] = { aid, uid, n: 1, v: 0, owner: 't1', subj: examAssign[aid].subj, title: examAssign[aid].title, total: 5, correct: ok, wrong: 5 - ok, blank: 0, answered: 5, pct: ok * 20, spent: 60000, reveal: false, at: examAssign[aid].end, detail: q.map((x, i) => ({ id: x.id, a: i < ok ? 0 : 2, ok: i < ok })) }; };
  R('a1', 's1', 5); R('a1', 's2', 1); R('a1', 's3', 2); R('a2', 's1', 5); R('a2', 's2', 4); R('a2', 's3', 4); R('a3', 's1', 5); R('a3', 's2', 5); R('old', 's1', 0); R('y', 'x1', 5);
  // s3 a3 ni ishlagan, lekin o'qituvchi hali baholamagan — ochilganda baholanadi, «bajarmagan» bo'lmaydi
  examAttempts.a3_s3_1 = { aid: 'a3', uid: 's3', n: 1, v: 0, startedAt: examAssign.a3.start + 1000, ans: { unit0: 0, unit1: 0, unit2: 0, unit3: 0, unit4: 0 }, done: true, doneAt: examAssign.a3.start + 60000, saved: examAssign.a3.start + 60000 };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, examAssign, examResults, examAttempts, examKeys } }));
  localStorage.setItem('zk_mock_session', 't1');
};
async function open(page) {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.goto(MOCK + '#exams'); await page.reload(); await waitReady(page);
  await page.locator('.ex-tabs [data-t=cls]').click();
  await page.locator('#caCls').selectOption('5-A');
  await expect(page.locator('#caTopics')).toBeVisible();
}

test('sinf tahlili: qiyin mavzular, orqada qolayotganlar, filtrlar', async ({ page }) => {
  await open(page);
  const tp = page.locator('#caTopics .ca-l > li'), bh = page.locator('#caBehind .ca-l > li');
  // 15 javobdan 7 tasi xato → 46.7%; eski (60 kunlik) va boshqa ustozniki kirmaydi
  await expect(tp.first()).toContainText('Родительный падеж'); await expect(tp.first()).toContainText('46.7%');
  await expect(tp.first()).toContainText('Zarina Qodirova (20%)');
  await expect(page.locator('#caOut')).not.toContainText('Eski mavzu'); await expect(page.locator('#caOut')).not.toContainText('Boshqa ustoz');
  await expect(bh).toHaveCount(2);
  await expect(bh.first()).toContainText('Nodir Saidov'); await expect(bh.first()).toContainText('hech bir topshiriqni bajarmagan (3 ta)');
  await expect(bh.nth(1)).toContainText('Zarina Qodirova'); await expect(bh.nth(1)).toContainText("o'rtacha 66.7%");
  // baholanmagan urinish baholandi: Bek 3/3, ism HTML sifatida emas, matn sifatida
  await expect(page.locator('.ca-tbl tbody tr', { hasText: 'Bek <b>Karimov</b>' })).toContainText('3/3');
  await expect(page.locator('#caQs')).toContainText('«в дом»');
  await page.locator('#caPer').selectOption('0'); await expect(page.locator('#caTopics')).toContainText('Eski mavzu');
  await page.locator('#caSubj').selectOption('eng'); await expect(page.locator('#caTopics')).not.toContainText('падеж');
  await expect(page.locator('.ex-kpi').first()).toContainText('100%');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('PDF varag\'i: faqat hisobot chop etiladi, A4 tik; yopilganda hammasi joyiga qaytadi', async ({ page }) => {
  await open(page);
  const title = await page.title();
  await page.evaluate(() => { window.print = () => { window.__pr = (window.__pr || 0) + 1; }; });
  await page.locator('#caPdf').click();
  const sh = page.locator('.ca-sheet');
  await expect(sh).toContainText('Sinf tahlili: 5-A'); await expect(sh).toContainText('Dilnoza Karimova'); await expect(sh).toContainText('Родительный падеж');
  expect(await page.title()).toContain('Sinf tahlili 5-A');
  await page.locator('[data-print]').click(); expect(await page.evaluate(() => window.__pr)).toBe(1);
  // Tungi rejimda ham varaq oq, jadval sarlavhasi o'qiladi
  await page.evaluate(() => { document.documentElement.dataset.theme = 'dark'; });
  await expect(sh.locator('th').first()).toHaveCSS('color', 'rgb(77, 96, 98)'); await expect(sh.locator('td').first()).toHaveCSS('color', 'rgb(18, 40, 42)');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.ex-tabs')).toBeHidden(); await expect(page.locator('.zk-cert-bar')).toBeHidden(); await expect(sh).toBeVisible();
  const pdf = (await page.pdf({ preferCSSPageSize: true })).toString('latin1');
  const [, w, h] = pdf.match(/\/MediaBox\s*\[0 0 ([\d.]+) ([\d.]+)\]/); expect(+h).toBeGreaterThan(+w);
  await page.emulateMedia({ media: 'screen' });
  await page.keyboard.press('Escape'); await expect(sh).toHaveCount(0); expect(await page.title()).toBe(title);
  await pickLang(page, 'ru'); await expect(page.locator('#caTopics')).toContainText('Темы с наибольшим числом ошибок');
});

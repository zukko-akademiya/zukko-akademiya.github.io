// O'quvchi faqat o'z sinfiga tegishli fan va darsliklarni ko'radi (admin bergan daraja — istisno, saqlanadi)
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const auth = {}, users = {};
  const add = (id, login, role, cls, extra) => { auth[id] = { email: login + '@zukko-kimyo.uz', pw: 'x' }; users[id] = Object.assign({ login, name: login, role, cls, status: 'active' }, extra || {}); };
  add('s7', 'ali.7', 'student', '7A'); add('s1', 'bek.1', 'student', '1-A'); add('s5', 'uzuk.5', 'student', '5-SINF');
  add('t1', 'ustoz', 'teacher', '', { subjects: ['chem'] });
  const settings = { site: { levels: JSON.stringify({ '5-SINF': { rus: 3 } }) } };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, settings } }));
};
async function as(page, uid, hash) { await page.evaluate((u) => localStorage.setItem('zk_mock_session', u), uid); await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page); }
const pick = (page) => page.evaluate(() => [...document.querySelectorAll('.zk-pcard')].map((b) => b.dataset.id));

test('7-sinf o\'quvchisi: faqat 7-sinf kimyosi, boshqa sinflar yashirin va yo\'naltiriladi', async ({ page }) => {
  await page.goto(MOCK + '#kimyo'); await page.evaluate(seed);
  await as(page, 's7', 'kimyo');
  await expect(page.locator('.zk-grades2 .grades > *')).toHaveCount(1);
  await expect(page.locator('.zk-grades2 .grades')).toContainText('7-');
  await expect(page.locator('[data-hg]')).toHaveCount(1);
  await expect(page.locator('nav.main a[href="#g6"]')).toHaveCount(0);
  await expect(page.locator('nav.main a[href="#g8"]')).toHaveCount(0);
  await page.goto(MOCK + '#g6'); await waitReady(page);
  await expect(page).toHaveURL(/#g7$/);
  await page.goto(MOCK + '#g8-3'); await waitReady(page);
  await expect(page).toHaveURL(/#g7$/);
  await page.goto(MOCK + '#book-g6'); await waitReady(page);
  await expect(page).toHaveURL(/#book-g7$/);
  // fan tanlashda — faqat 7-sinfga darsligi bor fanlar: kimyo va informatika (boshqa fanlarda 7-sinf darsligi hali yo'q)
  await page.goto(MOCK + '#pick'); await waitReady(page);
  await expect(page.locator('.zk-pcard')).toHaveCount(2);
  expect((await pick(page)).sort()).toEqual(['chem', 'info']);
});

test('1-sinf o\'quvchisi kimyoni ko\'rmaydi; 5-sinfga admin bergan rus tili (3-sinf) saqlanadi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 's1', 'pick');
  const p1 = await pick(page);
  expect(p1).not.toContain('chem'); expect(p1).toContain('math'); expect(p1).toContain('rus');
  await as(page, 's5', 's/rus');
  await expect(page.locator('h1')).toContainText('3-sinf');
});

test('o\'qituvchi barcha sinflarni ko\'radi', async ({ page }) => {
  await page.goto(MOCK + '#kimyo'); await page.evaluate(seed);
  await as(page, 't1', 'kimyo');
  await expect(page.locator('.zk-grades2 .grades > *')).toHaveCount(3);
  await page.goto(MOCK + '#g6'); await waitReady(page);
  await expect(page).toHaveURL(/#g6$/);
});

test('Informatika — o‘quvchiga faqat o‘z sinfi va 66 mavzu',async({page})=>{
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page,'s7','s/info/1');
  await expect(page.locator('.it-grade')).toHaveCount(1);
  await expect(page.locator('.it-grade')).toHaveAttribute('href','#s/info/7');
  await expect(page.locator('.it-next')).toHaveAttribute('href',/^#s\/info\/7\//);
  await expect(page.locator('.zk-sjtopic')).toHaveCount(66);
});

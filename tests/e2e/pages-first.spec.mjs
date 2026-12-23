// Dars sahifasida avval darslik sahifalari, keyin dars mazmuni chiqadi (foydalanuvchi talabi, 2026-12-23).
import { test, expect, waitReady } from './fixtures.mjs';
const MOCK = '/index.html?mock';
const PX = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const seed = ([img, withPages]) => {
  const L = { goal: { uz: 'Maqsad', ru: 'Цель', en: 'Goal' }, words: [{ w: 'cat', uz: 'mushuk', ru: 'кот', en: 'cat' }], quiz: [] };
  const col = { users: { s1: { login: 'vali.a', name: 'Vali', role: 'student', cls: '5A', status: 'active' } }, lessons: { 'eng-5-1-1': { s: 'eng', g: 5, part: 1, n: 1, j: JSON.stringify(L) }, 'eng-5-1-2': { s: 'eng', g: 5, part: 1, n: 2, j: JSON.stringify(L) } } };
  if (withPages) {
    const b = window.ZKSubjects ? ZKSubjects.book('eng', 5, 1) : null; const ps = b ? b.topics.slice(0, 2).flatMap((t) => t.p) : [3, 4, 5, 6];
    col.contentIndex = { 'eng-5-1': { pages: 100 } }; col.content = Object.fromEntries(ps.map((p) => ['eng-5-1-' + p, { p, img, w: 1, h: 1 }]));
  }
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } }, col }));
  localStorage.setItem('zk_mock_session', 's1'); localStorage.setItem('zk_subj', 'eng');
};
async function open(page, withPages) {
  await page.goto(MOCK + '#home'); await waitReady(page); await page.evaluate(seed, [PX, withPages]);
  await page.goto(`${MOCK}#s/eng/5/1/1`); await page.reload(); await waitReady(page);
}
const on = (page, k) => expect(page.locator(`.tabs button[data-tab=${k}]`)).toHaveAttribute('aria-selected', 'true');

test('fan mavzusi darslik sahifalari bilan ochiladi, tugma dars mazmuniga olib boradi', async ({ page }) => {
  await open(page, true);
  expect(await page.locator('.tabs button').evaluateAll((b) => b.map((x) => x.dataset.tab))).toEqual(['pages', 'content', 'quiz']);
  await on(page, 'pages');
  await expect(page.locator('#sjPages .zk-sjimgs img')).toHaveCount(2);
  await page.locator('#sjGoLesson').click();
  await on(page, 'content');
  await expect(page.locator('#sjBody .zk-word').first()).toContainText('cat');
  await page.evaluate(() => { location.hash = '#s/eng/5/1/2'; }); // yangi mavzu yana darslikdan boshlanadi
  await expect(page.locator('.lpos b')).toHaveText('2');
  await on(page, 'pages');
});

test('darslik sahifasi yuklanmagan bo‘lsa, darrov dars mazmuni ochiladi', async ({ page }) => {
  await open(page, false);
  await on(page, 'content');
  await expect(page.locator('#sjBody .zk-word').first()).toContainText('cat');
  await page.locator('.tabs button[data-tab=pages]').click(); // o'zi bossa — xabar ko'rinadi, orqaga otmaydi
  await on(page, 'pages');
  await expect(page.locator('#sjPages')).toContainText('hali yuklanmagan');
});

test('kimyo darsi ham darslik sahifalari bilan ochiladi', async ({ page }) => {
  await page.goto('/index.html#g6-5'); await waitReady(page);
  expect(await page.locator('.lesson-top .tabs button').evaluateAll((b) => b.map((x) => x.dataset.tab))).toEqual(['pages', 'content', 'lab', 'quiz']);
  await on(page, 'pages');
  await expect(page.locator('#lpanel .pages img, #lpanel .trpages').first()).toBeVisible();
});

// Darsliklarni birdan yuklash: fayl nomidan topish, navbat, to'xtagan joyidan davom etish (2026-12-31).
import { test, expect, MOCK, waitReady } from './fixtures.mjs';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const S = createRequire(import.meta.url)('../../subjects.js');
const pdf = fs.readFileSync(fileURLToPath(new URL('./fixtures/book-104.pdf', import.meta.url)));
const short = fs.readFileSync(fileURLToPath(new URL('./fixtures/book-short.pdf', import.meta.url)));
const file = (name, buffer = pdf) => ({ name, mimeType: 'application/pdf', buffer });

// Fan-sinf-qism darsligining dastlabki n sahifasi avval yuklangan
async function open(page, { id, n = 0, col = {}, mark } = {}) {
  const content = {};
  if (id) { const [s, g, p] = id.split('-'); [...new Set(S.book(s, +g, +p).topics.flatMap((t) => t.p))].sort((a, b) => a - b).slice(0, n).forEach((x) => { content[`${id}-${x}`] = { p: x, img: 'eski' }; }); }
  await page.goto(MOCK + '#home'); await waitReady(page);
  await page.evaluate(([id, content, col, mark]) => {
    localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { a1: { email: 'admin@zukko-kimyo.uz' } }, col: { users: { a1: { login: 'admin', name: 'Admin', role: 'admin' } }, content, ...col } }));
    localStorage.setItem('zk_mock_session', 'a1'); if (mark) localStorage.setItem('zk_up_' + id, mark);
  }, [id, content, col, mark]);
  await page.goto(MOCK + '#admin'); await page.reload(); await waitReady(page);
  await expect(page.locator('#adBkMany')).toBeAttached({ timeout: 20_000 });
}
const db = (page) => page.evaluate(() => { const c = JSON.parse(localStorage.getItem('zk_mock_db')).col; const v = Object.entries(c.content || {}); return { ix: c.contentIndex || {}, old: v.filter(([, d]) => d.img === 'eski').length, all: v.length }; });
const st = (page, id) => page.locator(`tr[data-bk="${id}"] .bk-st`);

test('yarim qolgan darslik to\'xtagan sahifasidan davom etadi; tayyor va noma\'lum fayllar aytiladi', async ({ page }) => {
  test.slow();
  await open(page, { id: 'eng-1-1', n: 97, col: { contentIndex: { 'eng-1-2': { pages: 100, from: 5, to: 104, at: 1 } } } });
  await page.locator('#adBkMany').setInputFiles([file('1-sinf Ingliz tili 1-qism.pdf'), file('1-sinf Ingliz tili 2-qism.pdf'), file('nomsiz.pdf'), file('1-sinf Rus tili 1-qism.pdf', short)]);
  await expect(st(page, 'eng-1-1')).toContainText('Yuklandi: 100 sahifa', { timeout: 60_000 });
  await expect(st(page, 'rus-1-1')).toContainText('mos kelmaydi', { timeout: 30_000 });
  await expect(page.locator('#adBkMsg')).toContainText('Yuklandi: 1, avval yuklangani: 1, xato: 1.');
  await expect(page.locator('#adBkMsg')).toContainText('nomsiz.pdf');
  const d = await db(page);
  expect(d.old).toBe(97); expect(d.all).toBe(100); expect(d.ix['eng-1-1'].pages).toBe(100);
  expect(await page.evaluate(() => localStorage.getItem('zk_up_eng-1-1'))).toBeNull();
  await expect(page.locator('tr[data-bk="eng-1-1"] input[data-i]')).toBeEnabled();
});

test('boshqa fayl tanlansa, eski sahifalar ustidan boshidan yoziladi', async ({ page }) => {
  test.slow();
  await open(page, { id: 'eng-1-1', n: 97, mark: 'boshqa.pdf|5' });
  await page.locator('tr[data-bk="eng-1-1"] input[data-i]').setInputFiles(file('1.pdf'));
  await expect(st(page, 'eng-1-1')).toContainText('Yuklandi: 100 sahifa', { timeout: 90_000 });
  expect((await db(page)).old).toBe(0);
});

test('oyna yashirin bo\'lsa ham yuklanadi (requestAnimationFrame ishlamaydi)', async ({ page }) => {
  await open(page, { id: 'eng-1-1', n: 98 });
  await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await page.locator('#adBkMany').setInputFiles(file('1-sinf Ingliz tili 1-qism.pdf'));
  await expect(st(page, 'eng-1-1')).toContainText('Yuklandi: 100 sahifa', { timeout: 30_000 });
});

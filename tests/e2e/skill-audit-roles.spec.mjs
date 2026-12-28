// Skillar bo'yicha tekshiruv, 2-bosqich (2026-12-28): o'qituvchi, administrator va o'quvchi sahifalari.
import { test, expect, MOCK, waitReady, pickLang } from './fixtures.mjs';

// shift — testning boshlanish va tugash vaqti (ms, hozirga nisbatan)
async function open(page, hash, role = 'student', shift = [-10e3, 600e3]) {
  await page.addInitScript(([role, shift]) => {
    if (localStorage.getItem('zk_mock_session')) return;
    const now = Date.now(), qs = ['q1', 'q2'].map((id) => ({ id, t: 'Savol ' + id, img: '', o: ['A', 'B', 'C', 'D'], l: 'e' }));
    const kids = Object.fromEntries(['5A', '6A', '7A'].map((cls, i) => ['s' + i, { login: 'bola' + i, name: 'Bola ' + i, role: 'student', cls }]));
    localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { u1: { email: 'test.user@zukko-kimyo.uz' } }, col: {
      users: { ...kids, u1: { login: 'test.user', name: 'Test User', role, cls: role === 'student' ? '7A' : '', subjects: ['rus'] } },
      examAssign: { one: { owner: 't', ownerName: 'Dilnoza', title: 'Atomlar', subj: 'chem', level: 'e', nq: 2, dur: 10, start: now + shift[0], end: now + shift[1], created: now, tries: 1, cls: '7A', uids: ['u1'], vmap: { u1: 0 }, vars: [{ qs }] } },
    } }));
    localStorage.setItem('zk_mock_session', 'u1');
  }, [role, shift]);
  await page.goto(MOCK + '#' + hash);
  await waitReady(page);
}

test('test havolasi: boshlanmagan test shu sahifaning o\'zida boshlanadi', async ({ page }) => {
  await open(page, 'exam/one');
  await expect(page.locator('#app h1')).toHaveText('Atomlar');
  await expect(page.locator('.ex-start')).toContainText('Dilnoza');
  await pickLang(page, 'ru');
  await expect(page.locator('.ex-start')).toContainText('Мои тесты');
  // sahifani ochishning o'zi urinishni boshlamaydi
  expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('zk_mock_db')).col.examAttempts || {}))).toEqual([]);
  await page.locator('.ex-start [data-start]').click();
  await expect(page.locator('#exTm')).toHaveText(/\d+:\d+/);
  await expect(page.locator('.ex-qt')).toContainText('Savol');
});

for (const [name, shift, text] of [['ochilmagan', [3600e3, 7200e3], 'da ochiladi'], ['muddati o\'tgan', [-7200e3, -3600e3], 'Test muddati tugagan']]) {
  test(`test havolasi: ${name} testda sababi yoziladi, tugma yo'q`, async ({ page }) => {
    await open(page, 'exam/one', 'student', shift);
    await expect(page.locator('.ex-start')).toContainText(text);
    await expect(page.locator('.ex-start [data-start]')).toHaveCount(0);
  });
}

test('kundalik: sinfi yo\'q o\'qituvchiga izoh va havolalar', async ({ page }) => {
  await open(page, 'kundalik', 'teacher');
  await expect(page.locator('.zd-none h1')).toHaveText('Elektron kundalik');
  await page.locator('.zd-none a[href="#teacher"]').click();
  await expect(page.locator('#tcBody')).toBeVisible();
});

test('yuborilgan test bo\'lmasa, testlarga o\'tish tugmasi bor; bo\'limlar aria-pressed bilan', async ({ page }) => {
  await open(page, 'exams', 'teacher');
  await page.locator('.ex-tabs [data-t=sent]').click();
  await expect(page.locator('.ex-tabs [data-t=sent]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#exToTests').click();
  await expect(page.locator('.ex-tabs [data-t=tests]')).toHaveClass(/on/);
});

test('tungi rejim: tanlangan sinf tugmasi yozuvi o\'qiladi (4,5:1)', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('zk_theme', 'dark'));
  await open(page, 'teacher', 'admin');
  const chip = page.locator('#tcBody .tc-chips button.on[data-c]').first();
  await expect(chip).toBeVisible();
  await expect.poll(() => chip.evaluate((el) => {
    const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).map(Number).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const s = getComputedStyle(el), [hi, lo] = [lum(s.color), lum(s.backgroundColor)].sort((a, b) => b - a);
    return (hi + 0.05) / (lo + 0.05);
  })).toBeGreaterThan(4.5);
});

test('telefon: ikki tugmali tanlov ekranga sig\'adi', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await open(page, 'teacher', 'teacher');
  const box = await page.locator('#tcBody [data-sa="1"]').boundingBox();
  expect(box.x + box.width).toBeLessThanOrEqual(360);
});

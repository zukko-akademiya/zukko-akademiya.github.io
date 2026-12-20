// Sinf → fan → darslik darajasi: admin belgilaydi, o'quvchi o'sha darslikni ko'radi
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const M = Date.now() + 30 * 864e5;
  const auth = { a1: { email: 'admin@zukko-kimyo.uz', pw: 'x' }, s1: { email: 'uzuk.s@zukko-kimyo.uz', pw: 'x' } };
  const users = { a1: { login: 'admin', name: 'Admin', role: 'admin', cls: '' }, s1: { login: 'uzuk.s', name: 'Uzukjamol Shamsiddinova', role: 'student', cls: '7-SINF', subs: { rus: { plan: 'month', until: M } } } };
  const W = (w, uz) => ({ w, uz, ru: w, en: w });
  const lessons = { 'rus-3-1-1': { s: 'rus', g: 3, part: 1, n: 1, j: JSON.stringify({ n: 1, words: [W('семья', 'oila'), W('мама', 'ona'), W('папа', 'ota'), W('дом', 'uy')], phrases: [], quiz: [] }), at: 1, by: 'a1' } };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, lessons } }));
};
async function as(page, uid, hash) { await page.evaluate((u) => localStorage.setItem('zk_mock_session', u), uid); await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page); }

test('admin 7-SINF uchun rus tilida 3-sinf darsligini belgilaydi — o\'quvchiga darslar ochiladi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  // avval: o'z sinfi (7) — darslik yo'q
  await as(page, 's1', 's/rus');
  await expect(page.locator('.zk-sjsoon')).toBeVisible();
  // admin belgilaydi
  await as(page, 'a1', 'admin');
  const sel = page.locator('#adLevels select[data-lc="7-SINF"][data-ls="rus"]');
  await expect(sel.locator('option').first()).toContainText("darslik yo‘q");
  await sel.selectOption('3');
  await page.locator('#adLvSave').click();
  await expect(page.locator('#adLvMsg')).toHaveClass(/ok/);
  const lv = await page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('zk_mock_db')).col.settings.site.levels));
  expect(lv).toEqual({ '7-SINF': { rus: 3 } });
  // o'quvchi: 3-sinf darsligi, mavzu ochiladi
  await as(page, 's1', 's/rus');
  await expect(page.locator('h1')).toContainText('3-sinf');
  await expect(page.locator('.zk-sjtopic').first()).toBeVisible();
  await expect(page.locator('.zk-sjtopic.locked')).toHaveCount(0);
  await page.locator('.zk-sjtopic').first().click();
  await expect(page).toHaveURL(/#s\/rus\/3\/1\/1/);
  await expect(page.locator('#app')).toContainText('семья');
  // boshqa sinf manziliga kirsa — belgilangan darslikka qaytadi
  await page.goto(MOCK + '#s/rus/1'); await waitReady(page);
  await expect(page.locator('h1')).toContainText('3-sinf');
});

test('o\'quvchiga faqat obuna berilgan fanlar ko\'rinadi; obunasiz o\'quvchi — hamma fanlar', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); d.auth.s2 = { email: 'madina@zukko-kimyo.uz', pw: 'x' }; d.col.users.s2 = { login: 'madina', name: 'Madinaxon', role: 'student', cls: '9-SINF' }; localStorage.setItem('zk_mock_db', JSON.stringify(d)); }); // 9-sinfga darslik yo'q — hamma fanlar ko'rinadi (5-sinfga informatika bor, u faqat shuni ko'radi)
  await as(page, 's1', 'home');
  await expect(page.locator('#navSubjMenu a[data-nav="fanlar"]')).toHaveCount(1);
  await expect(page.locator('#navSubjMenu a[data-nav="fanlar"]')).toContainText('Rus tili');
  await page.goto(MOCK + '#s/eng/1'); await waitReady(page);
  await expect(page).toHaveURL(/#s\/rus/);
  await page.goto(MOCK + '#fanlar'); await waitReady(page);
  await expect(page.locator('.zk-sjcard')).toHaveCount(1);
  await as(page, 's2', 'home');
  expect(await page.locator('#navSubjMenu a[data-nav="fanlar"]').count()).toBeGreaterThan(3);
});

test('Turk tili: A1/A2 darajalari, admin ALEVEL uchun A2 belgilaydi — o\'quvchiga A2 ochiladi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); d.auth.s3 = { email: 'al@zukko-kimyo.uz', pw: 'x' }; d.col.users.s3 = { login: 'al', name: 'Ali Valiyev', role: 'student', cls: 'ALEVEL', subs: { tur: { plan: 'month', until: Date.now() + 9e8 } } }; localStorage.setItem('zk_mock_db', JSON.stringify(d)); });
  // admin: fan sahifasida A1/A2 tanlovi, darajalar sozlamasida «A2 darsligi»
  await as(page, 'a1', 's/tur');
  await expect(page.locator('.zk-sjpick a')).toHaveText(['A1', 'A2']);
  await expect(page.locator('h1')).toContainText('Turk tili · A1');
  await expect(page.locator('.zk-sjunit').first()).toContainText('Başlangıç');
  await expect(page.locator('.zk-sjtopic')).toHaveCount(25);
  await page.locator('.zk-sjpick a', { hasText: 'A2' }).click();
  await expect(page.locator('h1')).toContainText('Turk tili · A2');
  await expect(page.locator('.zk-sjtopic')).toHaveCount(24);
  await page.goto(MOCK + '#admin'); await waitReady(page);
  const sel = page.locator('#adLevels select[data-lc="ALEVEL"][data-ls="tur"]');
  await expect(sel.locator('option')).toContainText(['', 'A1 darsligi', 'A2 darsligi']);
  await sel.selectOption('2'); await page.locator('#adLvSave').click();
  await expect(page.locator('#adLvMsg')).toHaveClass(/ok/);
  // o'quvchi: faqat Turk tili, A2, tanlovsiz
  await as(page, 's3', 's/tur');
  await expect(page.locator('h1')).toContainText('Turk tili · A2');
  await expect(page.locator('.zk-sjpick')).toHaveCount(0);
  await expect(page.locator('#navSubjMenu a[data-nav="fanlar"]')).toHaveCount(1);
  await page.locator('.zk-sjtopic').first().click();
  await expect(page).toHaveURL(/#s\/tur\/2\/1\/1/);
  await expect(page.locator('#app')).toContainText('Mutfakta');
});

test('Turk tili: dars mazmunidagi so\'zlar turkcha (lang=tr) va turk ovozi bilan o\'qiladi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('zk_mock_db'));
    const L = { n: 1, goal: { uz: 'Maqsad', ru: 'Цель', en: 'Goal' }, words: [{ w: 'soğan', uz: 'piyoz', ru: 'лук', en: 'onion' }, { w: 'hamur', uz: 'xamir', ru: 'тесто', en: 'dough' }], phrases: [{ t: 'Afiyet olsun!', uz: 'Yoqimli ishtaha!', ru: 'Приятного аппетита!', en: 'Enjoy your meal!' }], quiz: [] };
    (d.col.lessons = d.col.lessons || {})['tur-2-1-1'] = { s: 'tur', g: 2, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'a1' };
    localStorage.setItem('zk_mock_db', JSON.stringify(d));
  });
  await page.addInitScript(() => { window.__said = []; const S = window.speechSynthesis; if (S) { S.speak = (u) => window.__said.push(u.lang + ':' + u.text); S.cancel = () => {}; } });
  await as(page, 'a1', 's/tur/2/1/1');
  await expect(page.locator('#sjBody .zk-word')).toHaveCount(2);
  await expect(page.locator('#sjBody .zk-word b').first()).toHaveAttribute('lang', 'tr');
  const btn = page.locator('#sjBody .zk-word .zk-say').first();
  if (await btn.count()) { await btn.click(); expect(await page.evaluate(() => window.__said)).toContain('tr-TR:soğan'); }
});

test('Ovoz yozish: admin so\'zni yozib saqlaydi; o\'quvchi turkcha ovozsiz qurilmada ham shu yozuvni eshitadi', async ({ page }) => {
  test.slow();
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('zk_mock_db'));
    const L = { n: 1, words: [{ w: 'soğan', uz: 'piyoz', ru: 'лук', en: 'onion' }, { w: 'hamur', uz: 'xamir', ru: 'тесто', en: 'dough' }], phrases: [{ t: 'Afiyet olsun!', uz: 'Yoqimli ishtaha!', ru: 'Приятного аппетита!', en: 'Enjoy your meal!' }], quiz: [] };
    (d.col.lessons = d.col.lessons || {})['tur-2-1-1'] = { s: 'tur', g: 2, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'a1' };
    d.col.settings = { site: { levels: JSON.stringify({ ALEVEL: { tur: 2 } }) } };
    d.auth.s3 = { email: 'al@zukko-kimyo.uz', pw: 'x' };
    d.col.users.s3 = { login: 'al', name: 'Ali Valiyev', role: 'student', cls: 'ALEVEL', subs: { tur: { plan: 'month', until: Date.now() + 9e8 } } };
    localStorage.setItem('zk_mock_db', JSON.stringify(d));
  });
  // qurilmada faqat inglizcha ovoz bor; mikrofon va audio — taqlid
  await page.addInitScript(() => {
    window.__played = [];
    window.Audio = class { constructor(src) { this.src = src; } play() { window.__played.push(String(this.src).slice(0, 15)); return Promise.resolve(); } pause() {} };
    if (window.speechSynthesis) { speechSynthesis.getVoices = () => [{ lang: 'en-US', name: 'English' }]; speechSynthesis.speak = () => window.__played.push('tts'); }
    const gum = async () => ({ getTracks: () => [{ stop() {} }] });
    try { Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia: gum }, configurable: true }); } catch (e) { navigator.mediaDevices.getUserMedia = gum; }
    window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; } static isTypeSupported(m) { return m.startsWith('audio/webm'); }
      start() { this.state = 'recording'; } stop() { this.state = 'inactive'; this.ondataavailable({ data: new Blob([new Uint8Array(3000)], { type: 'audio/webm' }) }); this.onstop(); } };
  });
  await as(page, 'a1', 's/tur/2/1/1');
  await expect(page.locator('#sjRecNote')).toContainText('Yozilgan: 0 / 3');
  await expect(page.locator('#sjBody .zk-say:visible')).toHaveCount(0); // turkcha ovoz yo'q — noto'g'ri talaffuz berilmaydi
  const rec = page.locator('#sjBody .zk-word .zk-rec').first();
  await rec.click();
  await expect(page.locator('#sjBody .zk-word .zk-recbar').first()).toContainText('Yozilmoqda');
  await rec.click();
  await page.locator('#sjBody .zk-recbar [data-r=save]').click();
  await expect(page.locator('#sjBody .zk-recbar')).toHaveCount(0);
  await expect(page.locator('#sjRecNote')).toContainText('Yozilgan: 1 / 3');
  await expect(page.locator('#sjBody .zk-word .zk-say').first()).toBeVisible();
  const doc = await page.evaluate(() => JSON.parse(localStorage.getItem('zk_mock_db')).col.audio['tur-2-1-1']);
  expect(doc).toMatchObject({ s: 'tur', g: 2, part: 1, n: 1, by: 'a1' });
  expect(Object.values(doc.c)[0]).toMatch(/^data:audio\/webm;base64,/);

  // o'quvchi: yozilgan so'zda 🔊 bor va yozuv ijro etiladi; qolganlarida yo'q, ogohlantirish ko'rinadi; yozish tugmasi yo'q
  await as(page, 's3', 's/tur/2/1/1');
  await expect(page.locator('#sjBody .zk-rec')).toHaveCount(0);
  await expect(page.locator('#sjBody .zk-say:visible')).toHaveCount(1);
  await expect(page.locator('#sjNoVoice')).toBeVisible();
  await page.locator('#sjBody .zk-say:visible').click();
  expect(await page.evaluate(() => window.__played)).toEqual(['data:audio/webm']);
});

test('2-sinf: Ona tili (13–20-mavzular) va O\'qish savodxonligi (27 mavzu) 3-qism kitoblari', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 'a1', 's/ona');
  const S = await page.evaluate(() => { const Z = window.ZKSubjects; return ['ona', 'oqish'].map((id) => { const b = Z.book(id, 2, 3); return [id, b.topics.length, b.first || 1, b.topics[0].p[0], Z.get(id).tongue]; }); });
  expect(S).toEqual([['ona', 8, 13, 6, 'uz'], ['oqish', 27, 1, 4, 'uz']]);
  await as(page, 'a1', 's/ona/2/3/1');
  await expect(page.locator('h1')).toContainText('13-mavzu');
  await expect(page.locator('h1')).toContainText('Men sevgan fan');
  await as(page, 'a1', 's/oqish/2/3/12');
  await expect(page.locator('h1')).toContainText('Mirzo Ulug‘bek');
});

test('2-sinf: San’at olami, Hayot saboqlari va Texnologiya ustaxonasi (har biri 40 mavzu)', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  // fanlar ro'yxati kirish oynasida oldindan yuklanmaydi (2026-12-17) — tekshiruv uchun alohida yuklanadi
  await page.addScriptTag({ url: '/subjects.js' }); await page.waitForFunction(() => window.ZKSubjects);
  const S = await page.evaluate(() => { const Z = window.ZKSubjects; return ['art', 'life', 'tech'].map((id) => { const b = Z.book(id, 2, 1); return [id, b.topics.length, b.units.length, b.offset, b.topics[0].p, b.topics[2].p, b.topics[39].p, Z.get(id).tongue]; }); });
  expect(S).toEqual([
    ['art', 40, 4, -2, [1, 2], [5, 7], [79, 80], 'uz'],
    ['life', 40, 4, -2, [1, 2], [5, 6], [79, 80], 'uz'],
    ['tech', 40, 4, -2, [1, 2], [5, 6], [79, 80], 'uz'],
  ]);
  await as(page, 'a1', 's/tech/2/1/31');
  await expect(page.locator('h1')).toContainText('Robot nima');
  await as(page, 'a1', 's/life/2/1/1');
  await expect(page.locator('h1')).toContainText('Mening mahallam');
});

test('B-LEVEL: admin kimyo 7-sinf va Turk tili «Barcha darsliklar» belgilaydi — o\'quvchiga faqat shu fanlar, turk tilida A1/A2 tanlovi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('zk_mock_db')); d.auth.s4 = { email: 'bl@zukko-kimyo.uz', pw: 'x' }; d.col.users.s4 = { login: 'bl', name: 'Abdulloh Ahmadjonov', role: 'student', cls: 'B-LEVEL' }; localStorage.setItem('zk_mock_db', JSON.stringify(d)); });
  await as(page, 'a1', 'admin');
  const ch = page.locator('#adLevels select[data-lc="B-LEVEL"][data-ls="chem"]');
  const tu = page.locator('#adLevels select[data-lc="B-LEVEL"][data-ls="tur"]');
  await ch.selectOption('7'); await tu.selectOption('all');
  await page.locator('#adLvSave').click();
  await expect(page.locator('#adLvMsg')).toHaveClass(/ok/);
  const lv = await page.evaluate(() => JSON.parse(JSON.parse(localStorage.getItem('zk_mock_db')).col.settings.site.levels));
  expect(lv['B-LEVEL']).toEqual({ chem: 7, tur: 'all' });
  await as(page, 's4', 's/tur');
  await expect(page.locator('#navSubjMenu a[data-nav="fanlar"]')).toHaveCount(2);
  await expect(page.locator('.zk-sjpick a')).toHaveText(['A1', 'A2']);
  await page.locator('.zk-sjpick a', { hasText: 'A2' }).click();
  await expect(page.locator('h1')).toContainText('Turk tili · A2');
  await page.goto(MOCK + '#g6'); await waitReady(page);
  await expect(page).toHaveURL(/#g7/);
});

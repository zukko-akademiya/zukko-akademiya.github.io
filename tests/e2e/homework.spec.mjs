// Uy vazifasi: mavzu sahifasidan → darslik topshiriqlari darsda/uyga (6 → 4 + 2) → avtomatik mashqlar → «Vazifalarim» → baholash
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const auth = { t2: { email: 'diyora.u@zukko-kimyo.uz', pw: 'x' }, s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' }, s2: { email: 'malika.k@zukko-kimyo.uz', pw: 'x' } };
  const users = {
    t2: { login: 'diyora.u', name: 'Diyora Usmonova', role: 'teacher', cls: '', subjects: ['rus'] },
    s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '5A' },
    s2: { login: 'malika.k', name: 'Malika Karimova', role: 'student', cls: '5A' },
  };
  const W = (w, uz) => ({ w, uz, ru: w, en: w });
  const P = (t, uz) => ({ t, uz, ru: t, en: uz });
  const T = (ru, uz) => ({ ru, uz, en: uz });
  const lv = ['easy', 'medium', 'hard'];
  const L = {
    words: [W('дом', 'uy'), W('мама', 'ona'), W('папа', 'ota'), W('кошка', 'mushuk'), W('сад', "bog'"), W('лес', "o'rmon"), W('школа', 'maktab'), W('книга', 'kitob')],
    phrases: [P('Это мой дом', 'Bu mening uyim'), P('Моя мама дома', 'Onam uyda'), P('Я люблю мою школу', 'Men maktabimni yaxshi ko‘raman')],
    quiz: Array.from({ length: 8 }, (_, i) => ({ q: { uz: `Savol ${i + 1}` }, o: [`A${i}`, `B${i}`, `C${i}`, `D${i}`], a: i % 4, d: lv[i % 3] })),
    tasks: [T('Упр. 1. Прочитай слова', "1-mashq. So'zlarni o'qing"), T('Упр. 2. Ответь на вопросы', '2-mashq. Savollarga javob bering'), T('Упр. 3. Найди картинку', '3-mashq. Rasmni toping'),
      T('Упр. 4. Составь диалог', '4-mashq. Dialog tuzing'), T('Упр. 5. Спиши предложения', '5-mashq. Gaplarni ko‘chiring'), T('Упр. 6. Нарисуй свой дом', '6-mashq. Uyingizni chizing')],
  };
  const lessons = { 'rus-3-1-1': { s: 'rus', g: 3, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'admin' } };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, lessons } }));
};
async function as(page, uid, hash) {
  await page.evaluate((u) => { localStorage.setItem('zk_mock_session', u); }, uid);
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}
const db = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('zk_mock_db')).col);

test('uy vazifasi: darslik topshiriqlari 4 darsda + 2 uyga, avtomatik mashqlar, o\'quvchi bajaradi, o\'qituvchi jadvalda ko\'radi', async ({ page }) => {
  test.slow();
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  // ---- O'qituvchi: mavzu sahifasidan «Uy vazifasi berish» ----
  await as(page, 't2', 's/rus/3/1/1');
  await page.locator('#sjHw').click();
  await expect(page).toHaveURL(/#exams$/);
  const m = page.locator('.ex-card');
  await expect(m.locator('h3')).toContainText('Uy vazifasi', { timeout: 15_000 });
  await expect(m.locator('.hw-tl li')).toHaveCount(6);
  // odatiy taqsimot: oxirgi 2 tasi uyga
  for (let i = 0; i < 6; i++) await expect(m.locator(`[name=tk${i}][value=${i >= 4 ? 'h' : 'c'}]`)).toBeChecked();
  await expect(m.locator('#hwCnt')).toHaveText('Darsda: 4 ta · Uyga: 2 ta');
  // o'qituvchi 3-topshiriqni ham uyga o'tkazadi, keyin qaytaradi
  await m.locator('.hw-tl li').nth(2).getByText('Uyga').click();
  await expect(m.locator('#hwCnt')).toHaveText('Darsda: 3 ta · Uyga: 3 ta');
  await m.locator('.hw-tl li').nth(2).getByText('Darsda').click();
  await expect(m.locator('.hw-sec').first()).toContainText('Tushib qolgan harf');
  await expect(m.locator('.hw-sec').first()).toContainText('Gap tuzish');
  await m.locator('[name=note]').fill('Daftarga yozing');
  await m.locator('[name=cls]').selectOption('5A');
  await expect(m.locator('.ex-stl input')).toHaveCount(2);
  await m.locator('[type=submit]').click();
  await expect(page.locator('.ex-tabs [data-t=hw]')).toHaveClass(/on/);
  await expect(page.locator('a.ex-tc')).toContainText('uyga 2 ta topshiriq');
  let col = await db(page);
  const aid = Object.keys(col.examAssign)[0], as0 = col.examAssign[aid];
  expect(as0.hw.tc).toHaveLength(4);
  expect(as0.hw.th.map((x) => x.o)).toEqual(['Упр. 5. Спиши предложения', 'Упр. 6. Нарисуй свой дом']);
  expect(as0.vars[0].qs).toHaveLength(10);
  const kinds = as0.vars[0].qs.map((q) => q.k);
  expect(kinds.filter((k) => k === 'miss')).toHaveLength(2);
  expect(kinds.filter((k) => k === 'order')).toHaveLength(2);
  expect(JSON.stringify(as0.vars)).not.toContain('"a":'); // javob kaliti o'quvchi nusxasida yo'q
  const key = col.examKeys[aid].keys[0].k;
  // «Yuborilganlar» tabida uy vazifasi chiqmaydi
  await page.locator('.ex-tabs [data-t=sent]').click();
  await expect(page.locator('.ex-empty')).toContainText('Hali test yuborilmagan');

  // ---- O'quvchi: «Vazifalarim» ----
  await as(page, 's1', 'exams');
  await expect(page.locator('#hwMine')).toContainText('Vazifalarim');
  const card = page.locator('.hw-card');
  await expect(card).toHaveCount(1);
  await expect(card.locator('.hw-home li')).toHaveCount(2);
  await expect(card.locator('.hw-home')).toContainText('Gaplarni ko‘chiring');
  await expect(card).toContainText('Daftarga yozing');
  await expect(card.locator('.hw-ref')).toHaveAttribute('href', '#s/rus/3/1/1');
  await card.locator('[data-open]').click();
  await page.locator('.ex-card [data-start]').click();
  await expect(page.locator('#exTm')).toBeVisible();
  // 9 tasini to'g'ri, oxirgisini noto'g'ri
  for (let i = 0; i < 10; i++) {
    const qid = await page.locator('.ex-qv').getAttribute('data-q');
    const qi = as0.vars[0].qs.findIndex((q) => q.id === qid), right = key[qi];
    const j = i < 9 ? right : (right + 1) % as0.vars[0].qs[qi].o.length;
    await page.locator(`.ex-cb[data-j="${j}"]`).click();
    if (i < 9) await page.locator('#exNext').click();
  }
  await page.locator('#exFin').click();
  await page.locator('#exFinOk').click();
  await expect(page.locator('.ex-done')).toBeVisible();

  // ---- O'qituvchi: jadval, avtomatik baholash ----
  await as(page, 't2', `exams/a/${aid}`);
  await expect(page.locator('.hw-panel')).toContainText('Uy vazifasi');
  await expect(page.locator('.hw-panel .hw-home li')).toHaveCount(2);
  await expect(page.locator('.ex-tbl tbody tr', { hasText: 'Vali' })).toContainText('90%', { timeout: 20_000 });
  await expect(page.locator('.ex-tbl tbody tr', { hasText: 'Malika' })).toContainText('Boshlamagan');

  // ---- O'quvchi natijani ko'radi ----
  await as(page, 's1', 'exams');
  await expect(page.locator('.hw-card')).toContainText('Bajarildi: 9/10');
});

test('uy vazifasi: «Yangi uy vazifasi» tugmasi orqali fan va mavzu tanlanadi', async ({ page }) => {
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 't2', 'exams');
  await page.locator('.ex-tabs [data-t=hw]').click();
  await page.locator('#hwNew').click();
  const m = page.locator('.ex-card');
  await expect(m.locator('[name=subj] option')).toHaveCount(1);
  await m.locator('[name=bk]').selectOption('3/1');
  await m.locator('[name=tp]').selectOption('1');
  await m.locator('[type=submit]').click();
  await expect(page.locator('.ex-card h3')).toContainText('Uy vazifasi:', { timeout: 15_000 });
  await expect(page.locator('.ex-card .hw-tl li')).toHaveCount(6);
});

test('uy vazifasi: darslik mashqiga javob yoziladi, o‘quvchi saytda javob beradi va avtomatik tekshiriladi', async ({ page }) => {
  test.slow();
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  await as(page, 't2', 's/rus/3/1/1');
  await page.locator('#sjHw').click();
  const m = page.locator('.ex-card');
  await expect(m.locator('.hw-tl li')).toHaveCount(6, { timeout: 15_000 });
  // «Darsda» topshiriqda javob maydoni yashirin, «Uyga» da ko'rinadi
  await expect(m.locator('[name=ak0]')).toBeHidden();
  await expect(m.locator('[name=ak4]')).toBeVisible();
  await m.locator('[name=ak4]').fill('Это мой дом; это мой дом.');
  await m.locator('[data-hwadd]').click();
  await m.locator('.hw-xr textarea').fill('Gapni to‘ldiring: Моя ___ дома (ona)');
  await m.locator('.hw-xr input').fill('мама');
  await m.locator('[name=cls]').selectOption('5A');
  await m.locator('[type=submit]').click();
  await expect(page.locator('.ex-tabs [data-t=hw]')).toHaveClass(/on/);
  await expect(page.locator('a.ex-tc')).toContainText('12 mashq');
  const col = await db(page);
  const aid = Object.keys(col.examAssign)[0], as0 = col.examAssign[aid];
  const qs = as0.vars[0].qs, key = col.examKeys[aid].keys[0].k;
  expect(qs).toHaveLength(12);
  expect(qs.filter((q) => q.k === 'txt')).toHaveLength(2);
  expect(JSON.stringify(as0.vars)).not.toContain('"a":'); // javob o'quvchi nusxasida yo'q
  expect(key.filter((k) => typeof k === 'string')).toEqual(['Это мой дом; это мой дом.', 'мама']);
  expect(as0.hw.th.find((x) => x.on)).toBeTruthy();

  // ---- O'quvchi ----
  await as(page, 's1', 'exams');
  await expect(page.locator('.hw-card .hw-on')).toContainText('saytda');
  await page.locator('.hw-card [data-open]').click();
  await page.locator('.ex-card [data-start]').click();
  await expect(page.locator('#exTm')).toBeVisible();
  for (let i = 0; i < 12; i++) {
    const qid = await page.locator('.ex-qv').getAttribute('data-q');
    const qi = qs.findIndex((q) => q.id === qid), q = qs[qi];
    if (q.k === 'txt') {
      // katta harf, ё emas е, tinish belgisi — baribir to'g'ri
      await page.locator('.ex-ti').fill(q.t.includes('ona') ? ' Мама! ' : 'ЭТО МОЙ ДОМ');
      await page.locator('.ex-ti').blur();
    } else await page.locator(`.ex-cb[data-j="${key[qi]}"]`).click();
    if (i < 11) await page.locator('#exNext').click();
  }
  await page.locator('#exFin').click();
  await page.locator('#exFinOk').click();
  await expect(page.locator('.ex-done')).toContainText('12/12');

  // ---- O'qituvchi: avtomatik baholash ----
  await as(page, 't2', `exams/a/${aid}`);
  await expect(page.locator('.ex-tbl tbody tr', { hasText: 'Vali' })).toContainText('100%', { timeout: 20_000 });
});

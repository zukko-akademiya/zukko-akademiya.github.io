import { test, expect, MOCK, waitReady, pickLang } from './fixtures.mjs';

async function openTests(page, role = 'student') {
  await page.addInitScript(role => {
    if (localStorage.getItem('zk_mock_session')) return;
    localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { u1: { email: 'test.user@zukko-kimyo.uz' } }, col: { users: {
      u1: { login: 'test.user', name: 'Test User', role, cls: role === 'student' ? '7A' : '' }
    } } }));
    localStorage.setItem('zk_mock_session', 'u1');
  }, role);
  await page.goto(MOCK + '#exams');
  await waitReady(page);
}

for (const width of [390, 768, 1366]) {
  test('Mening testlarim — til sahifaning hamma qismida almashadi, ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 768 ? 1024 : 780 });
    await openTests(page);
    const title = page.locator('#exStuPage h1');
    await expect(title).toContainText('Mening testlarim');
    for (const [lang, label, home, desc, avg, empty, ranking, bell] of [
      ['ru', 'Мои тесты', 'Главная', 'задания от учителя', 'Средний результат', 'Новых тестов нет.', 'Рейтинг за неделю', 'Уведомления'],
      ['en', 'My tests', 'Home', 'homework from your teacher', 'Average score', 'No new tests.', 'Weekly leaderboard', 'Notifications'],
      ['uz', 'Mening testlarim', 'Bosh sahifa', 'uy vazifalari', "O\'rtacha natija", "Yangi test yo\'q.", 'Haftalik reyting', 'Bildirishnomalar'],
    ]) {
      await pickLang(page, lang);
      await expect(title).toContainText(label);
      await expect(page.locator('#navExams')).toContainText(label);
      await expect(page.locator('#exStuPage .crumbs')).toContainText(home);
      await expect(page.locator('#exStuPage .sub')).toContainText(desc);
      await expect(page.locator('#app .ex-cards')).toContainText(avg);
      await expect(page.locator('#app')).toContainText(empty);
      await expect(page.locator('#wkMine')).toContainText(ranking);
      await expect(page.locator('#exBell')).toHaveAttribute('aria-label', bell);
      await expect(page).toHaveTitle(new RegExp(label));
      if (lang !== 'uz') await expect(page.locator('#app')).not.toContainText(/Jarayonda|Yakunlangan|Mening testlarim|Yangi test/);
      if (lang === 'en') {
        await page.reload(); await waitReady(page);
        await expect(title).toContainText(label);
        await page.locator('#exBell').click();
        await expect(page.locator('.ex-modal')).toContainText('No new tests.');
        await page.keyboard.press('Escape');
      }
    }
  });
}

test('Test muharririda til o‘zgarsa qoralama saqlanadi', async ({ page }) => {
  await openTests(page, 'teacher');
  await page.locator('.ex-tabs [data-t=new]').click();
  await page.locator('.ex-form [name=title]').fill('Atomlar');
  await page.locator('.ex-q textarea').first().fill('Yangi');
  await pickLang(page, 'en');
  await expect(page.locator('#app h1')).toContainText('Tests and homework');
  await expect(page.locator('.ex-form [name=title]')).toHaveValue('Atomlar');
  await expect(page.locator('.ex-q textarea').first()).toHaveValue('Yangi');
});

test('Test davomida til almashsa savol, javob va urinish saqlanadi', async ({ page }) => {
  await openTests(page);
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('zk_mock_db'));
    const now = Date.now();
    const qs = ['q1', 'q2'].map(id => ({ id, t: 'Yangi', img: '', o: ['A', 'B', 'C', 'D'], l: 'e' }));
    db.col.examAssign = { one: { owner: 't', ownerName: 'Dilnoza', title: 'Matn', subj: 'chem',
      level: 'e', nq: 2, dur: 10, start: now - 10000, end: now + 600000, created: now,
      tries: 1, cls: '7A', uids: ['u1'], vmap: { u1: 0 }, vars: [{ qs }] } };
    db.col.examAttempts = { one_u1_1: { aid:'one', uid:'u1', v:0, n:1, startedAt:now, done:false, ans:{} } };
    localStorage.setItem('zk_mock_db', JSON.stringify(db));
  });
  await page.goto(MOCK + '#exam/one');
  await page.reload();
  await page.locator('#exNext').click();
  await page.locator('.ex-cb').first().click();
  const q = await page.locator('.ex-qv').getAttribute('data-q');
  await pickLang(page, 'ru');
  await expect(page.locator('#exFin')).toContainText('Завершить тест');
  await expect(page.locator('.ex-qv')).toHaveAttribute('data-q', q);
  await expect(page.locator('.ex-qt')).toHaveText('Yangi');
  await expect(page.locator('.ex-cb.on')).toHaveCount(1);
  await expect(page.locator('#exTm')).toHaveText(/\d+:\d+/);
  expect(await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('zk_mock_db')).col.examAttempts))).toEqual(['one_u1_1']);
});

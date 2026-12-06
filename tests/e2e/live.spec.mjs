// Jonli test: o'qituvchi ekranida savol, o'quvchilar telefondan javob beradi, tez va to'g'ri javob ko'proq ball
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

const seed = () => {
  const auth = { t1: { email: 'dilnoza.k@zukko-kimyo.uz', pw: 'x' }, s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' }, s2: { email: 'malika.k@zukko-kimyo.uz', pw: 'x' } };
  const users = { t1: { login: 'dilnoza.k', name: 'Dilnoza Karimova', role: 'teacher', cls: '' }, s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '7A' }, s2: { login: 'malika.k', name: 'Malika Karimova', role: 'student', cls: '7A' } };
  const examTests = { T1: { owner: 't1', title: 'Atom', subj: 'chem', topic: '', level: 'm', vars: [{ qs: [
    { id: 'q1', t: 'Suv formulasi?', img: '', o: ['H2O', 'CO2', 'O2', 'NaCl'], a: 0, l: 'e' },
    { id: 'q2', t: 'Uglerod belgisi?', img: '', o: ['O', 'C', 'N', 'H'], a: 1, l: 'm' },
  ] }], created: 1, updated: 1 } };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth, col: { users, examTests } }));
};
async function open(page, uid, hash) {
  await page.goto(MOCK + '#home');
  await page.evaluate((u) => sessionStorage.setItem('zk_mock_session', u), uid);
  await page.goto(`${MOCK}#${hash}`); await page.reload(); await waitReady(page);
}

test('jonli test: qo\'shilish, savollar, ball va reyting, natijalar saqlanadi', async ({ page, context }, ti) => {
  test.slow();
  if (ti.project.name === 'mobile') test.skip(); // bir nechta oyna — desktopda yetarli
  await page.goto(MOCK + '#home'); await page.evaluate(seed);
  const T = page; await open(T, 't1', 'exams');
  await T.locator('.ex-tc [data-a=live]').click();
  await T.locator('.ex-card [name=cls]').selectOption('7A');
  await T.locator('.ex-card [name=lim]').selectOption('30');
  await T.locator('.ex-card [type=submit]').click();
  await expect(T).toHaveURL(/#live\//);
  await expect(T.locator('.lv-lobby')).toContainText("Hali hech kim qo'shilmadi");
  await expect(T.locator('#lvGo')).toBeDisabled();

  const S1 = await context.newPage(), S2 = await context.newPage();
  await open(S1, 's1', 'home');
  await expect(S1.locator('#exLive')).toContainText('Jonli test');
  await S1.locator('#exLive').click();
  await expect(S1.locator('.lv-me')).toContainText("qo'shildingiz");
  await open(S2, 's2', 'exams');
  await S2.locator('#exLive').click();
  await expect(S2.locator('.lv-me')).toContainText("qo'shildingiz");
  await expect(T.locator('.lv-ppl span')).toHaveCount(2);
  await T.locator('#lvGo').click();
  // 1-savol
  await expect(T.locator('.lv-qt')).toContainText('Suv formulasi');
  await expect(S1.locator('.lv-pb')).toHaveCount(4);
  await S1.locator('.lv-pb', { hasText: 'H2O' }).click();
  await expect(S1.locator('.lv-me')).toContainText('Javob qabul qilindi');
  await S2.locator('.lv-pb', { hasText: 'CO2' }).click();
  // hamma javob berdi → avtomatik ochiladi
  await expect(T.locator('.lv-bar.ok')).toContainText('H2O');
  await expect(T.locator('.lv-top5 li').first()).toContainText('Vali Aliyev');
  await expect(S1.locator('.lv-me.ok')).toContainText("To'g'ri");
  await expect(S1.locator('.lv-plus')).toContainText(/\+([5-9]\d\d|1000) ball/);
  await expect(S2.locator('.lv-me.no')).toContainText('H2O');
  // 2-savol: ikkalasi to'g'ri
  await T.locator('#lvNext').click();
  await expect(T.locator('.lv-qt')).toContainText('Uglerod');
  await S2.locator('.lv-pb', { hasText: /^.?C$/ }).click();
  await S1.locator('.lv-pb').nth(1).click();
  await expect(T.locator('#lvEnd')).toBeVisible();
  await T.locator('#lvEnd').click();
  await expect(T.locator('.ex-pod.p1')).toContainText('Vali Aliyev');
  await expect(T.locator('.ex-pod.p2')).toContainText('Malika Karimova');
  await expect(S1.locator('.lv-me')).toContainText('yakunlandi');
  await expect(S1.locator('.lv-plus')).toContainText("1-o'rin");
  const col = await T.evaluate(() => JSON.parse(localStorage.getItem('zk_mock_db')).col);
  const rs = Object.values(col.examResults);
  expect(rs.map((r) => r.uid + ':' + r.correct).sort()).toEqual(['s1:2', 's2:1']);
  // o'qituvchi «Yuborilganlar»da jonli test ko'rinadi va ekraniga qaytadi
  await open(T, 't1', 'exams');
  await T.locator('.ex-tabs [data-t=sent]').click();
  await expect(T.locator('a.ex-tc')).toHaveAttribute('href', /#live\//);
  // tasma test tugagach ko'rinmaydi
  await open(S1, 's1', 'home');
  await expect(S1.locator('#exLive')).toHaveCount(0);
});

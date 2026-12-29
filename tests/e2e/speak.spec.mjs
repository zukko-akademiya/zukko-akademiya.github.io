// Talaffuz mashqi (zk-speak.js). Nutqni aniqlash xizmati sinovda soxta: window.__say navbatidagi javoblarni beradi.
import { test, expect, MOCK, waitReady } from './fixtures.mjs';

test.use({ launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] } });

const fakeSR = () => {
  window.__say = [];
  class SR {
    start() {
      const x = window.__say.shift();
      this.t = setTimeout(() => {
        if (x && x.err) this.onerror({ error: x.err });
        else if (x) this.onresult({ results: [Object.assign(x.map((transcript) => ({ transcript })), { isFinal: true })] });
        this.onend();
      }, 60);
    }
    stop() { } abort() { }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = SR;
};
const noSR = () => { delete window.SpeechRecognition; delete window.webkitSpeechRecognition; Object.defineProperty(window, 'webkitSpeechRecognition', { value: undefined }); };
const seed = (subj) => {
  const W = (w, uz) => ({ w, uz, ru: uz, en: `${w} (en)`, emoji: '⭐' });
  const L = { words: subj === 'rus' ? [W('ёлка', 'archa'), W('пять', 'besh')] : [W('sun', 'quyosh'), W('elephant', 'fil'), W('five', 'besh')], quiz: [] };
  localStorage.setItem('zk_mock_db', JSON.stringify({ auth: { s1: { email: 'vali.a@zukko-kimyo.uz', pw: 'x' } }, col: { users: { s1: { login: 'vali.a', name: 'Vali Aliyev', role: 'student', cls: '5A' } }, lessons: { [`${subj}-5-1-1`]: { s: subj, g: 5, part: 1, n: 1, j: JSON.stringify(L), at: 1, by: 'admin' } } } }));
  localStorage.setItem('zk_mock_session', 's1'); localStorage.setItem('zk_subj', subj);
};
async function open(page, subj = 'eng') {
  await page.goto(MOCK + '#home'); await page.evaluate(seed, subj);
  await page.goto(`${MOCK}#s/${subj}/5/1/1`); await page.reload(); await waitReady(page);
  return page.locator('#sjSpeak');
}
const speak = async (page, box, x) => { await page.evaluate((v) => window.__say.push(v), x); await box.locator('[data-mic]').click(); };

test('so‘z aytiladi, tekshiriladi, natija va XP saqlanadi', async ({ page }) => {
  await page.addInitScript(fakeSR);
  const box = await open(page), msg = box.locator('.zks-msg');
  const xp0 = await page.evaluate(() => XP.s.xp);
  await box.locator('[data-go]').click();
  await speak(page, box, ['son']); // bir xil talaffuz
  await expect(msg).toHaveClass(/ok/); await box.locator('[data-next]').click();
  await speak(page, box, ['elegant']); await expect(msg).toHaveClass(/near/); await expect(msg).toContainText('elegant');
  await speak(page, box, ['banana']); await expect(msg).toHaveClass(/no/);
  await speak(page, box, ['<img src=x>']); await expect(msg).toContainText('qiyin'); await expect(msg.locator('img')).toHaveCount(0);
  await box.locator('[data-next]').click();
  await speak(page, box, ['5']); await expect(msg).toHaveClass(/ok/); await box.locator('[data-next]').click();
  await expect(box.locator('.zkg-res')).toContainText('2 / 3');
  await expect(box.locator('.zks-hard')).toContainText('elephant');
  expect(await page.evaluate(() => [XP.s.G['eng-5-1-1'].pr, XP.s.xp])).toEqual([67, xp0 + 5]);
  // Qiyin so'z takrori umumiy natija va XP'ni o'zgartirmaydi
  await box.locator('[data-hard]').click(); await speak(page, box, ['an elephant']); await expect(msg).toHaveClass(/ok/);
  await box.locator('[data-next]').click(); await box.locator('[data-back]').click();
  await expect(box).toContainText('67%');
  expect(await page.evaluate(() => [XP.s.G['eng-5-1-1'].pr, XP.s.xp])).toEqual([67, xp0 + 5]);
});

test('hamma so‘z o‘tkazib yuborilsa natija yozilmaydi; mikrofon xatosi tushuntiriladi', async ({ page }) => {
  await page.addInitScript(fakeSR);
  const box = await open(page); await box.locator('[data-go]').click();
  await speak(page, box, { err: 'no-speech' }); await expect(box.locator('.zks-msg')).toContainText('eshitilmadi');
  await speak(page, box, { err: 'audio-capture' }); await expect(box.locator('.zks-msg')).toContainText('topilmadi');
  for (let i = 0; i < 3; i++) await box.locator('[data-next]').click();
  await expect(box.locator('.zkg-res')).toContainText('0 / 3');
  expect(await page.evaluate(() => (XP.s.G['eng-5-1-1'] || {}).pr)).toBeUndefined();
});

test('rus tili: ё va raqam', async ({ page }) => {
  await page.addInitScript(fakeSR);
  const box = await open(page, 'rus'); await box.locator('[data-go]').click();
  for (const x of [['Елка'], ['5']]) { await speak(page, box, x); await expect(box.locator('.zks-msg')).toHaveClass(/ok/); await box.locator('[data-next]').click(); }
  await expect(box.locator('.zkg-res')).toContainText('2 / 2');
});

test('nutqni aniqlash yopiq bo‘lsa — yozib olib solishtirish', async ({ page }) => {
  await page.addInitScript(fakeSR);
  const box = await open(page); await box.locator('[data-go]').click();
  await speak(page, box, { err: 'service-not-allowed' }); await expect(box.locator('.zks-msg')).toContainText('solishtirasiz');
  await box.locator('[data-mic]').click(); await expect(box.locator('[data-mic]')).toHaveClass(/on/);
  await page.waitForTimeout(700); await box.locator('[data-mic]').click();
  await expect(box.locator('[data-mine]')).toBeVisible(); await box.locator('[data-yes]').click();
  await expect(box.locator('.zkg-top')).toContainText('2 / 3');
});

test('nutqni aniqlamaydigan brauzer: o‘zi baholaydi, foiz yozilmaydi', async ({ page }) => {
  await page.addInitScript(noSR);
  const box = await open(page); await expect(box).toContainText('namuna bilan solishtirasiz'); await box.locator('[data-go]').click();
  for (let i = 0; i < 3; i++) {
    await box.locator('[data-mic]').click(); await expect(box.locator('[data-mic]')).toHaveClass(/on/); await page.waitForTimeout(700); await box.locator('[data-mic]').click();
    await box.locator('[data-yes]').click();
  }
  await expect(box.locator('.zkg-res')).toContainText('3 / 3');
  expect(await page.evaluate(() => { const g = XP.s.G['eng-5-1-1']; return [g.pd, g.pr]; })).toEqual([1, undefined]);
});

test('javobni solishtirish qoidalari', async ({ page }) => {
  await page.addInitScript(fakeSR); await expect(await open(page)).toBeVisible();
  const r = await page.evaluate(() => [['ice-cream', 'icecream'], ['to run', 'run'], ['big / large', 'large'], ['cat', 'this is a cat'], ['cat', 'dog'], ['colour', 'color'], ['the', 'cat']].map(([w, h]) => ZKSpeak.judge(w, [h], 'en')).concat(ZKSpeak.judge('молоко́', ['молоко'], 'ru'), ZKSpeak.judge('йогурт', ['йогурт'], 'ru')));
  expect(r).toEqual(['ok', 'ok', 'ok', 'ok', 'no', 'ok', 'no', 'ok', 'ok']);
});

test('boshqa fanlarda talaffuz mashqi yo‘q va fayli yuklanmaydi', async ({ page }) => {
  await page.addInitScript(fakeSR); await open(page, 'info');
  await page.locator('#ltab-content').click(); await expect(page.locator('.zk-words')).toBeVisible();
  await expect(page.locator('#sjSpeak')).toHaveCount(0);
  expect(await page.evaluate(() => !!window.ZKSpeak)).toBe(false);
});

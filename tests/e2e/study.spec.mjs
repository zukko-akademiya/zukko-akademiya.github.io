import { test, expect, MOCK, waitReady } from './fixtures.mjs';

test.beforeEach(async ({page}) => {
  await page.addInitScript(() => {
    localStorage.setItem('zk_mock_session','s');
    localStorage.setItem('zk_mock_db', JSON.stringify({
      auth:{s:{email:'ali@zukko-kimyo.uz',pw:'x'}},
      col:{users:{s:{login:'ali',name:'Ali',role:'student',cls:'7A',status:'active'}},
        settings:{site:{freeN:3}}}
    }));
  });
  await page.goto(MOCK + '#home');
  await waitReady(page);
});

test('Xarita sinfni va obunani hurmat qiladi, yordamchi ochiq darsga qaytaradi', async ({page}) => {
  await page.locator('.zstud-nav [href="#xarita"]').click();
  await expect(page.locator('#zs-tools option')).toHaveCount(2);
  const chem = page.locator('#zs-tools option').filter({hasText:'Kimyo'});
  await page.locator('#zs-tools select').selectOption(await chem.getAttribute('value'));
  await expect(page.locator('.zs-path a')).toHaveCount(3);
  await expect(page.locator('.zs-row.closed')).toHaveCount(5);
  await expect(page.locator('.zs-path a').first()).toHaveAttribute('href','#g7-1');
  await page.locator('.zs-summary [href^="#ustoz"]').click();
  await expect(page.locator('#zs-topic option')).toHaveCount(3);
  await page.locator('.zs-prompts button').first().click();
  await expect(page.locator('.zs-answer a').first()).toHaveAttribute('href','#g7-1');
  await page.locator('.zs-tutor input').fill('Kundalik qayerda?');
  await page.locator('.zs-tutor form button').click();
  await expect(page.locator('.zs-answer a')).toHaveAttribute('href','#kundalik');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy();
});

test('Arena 10 javobdan keyin durangni ko‘rsatadi, XP o‘zgarmaydi', async ({page}) => {
  const xp = await page.evaluate(() => XP.s.xp);
  await page.locator('.zstud-nav [href="#arena"]').click();
  await page.locator('.zs-duel select').selectOption('bits');
  await page.locator('.zs-duel .zs-go').click();
  for (let i = 0; i < 10; i++) {
    const n = parseInt(await page.locator('.zs-question').innerText(), 2);
    await page.locator('.zs-options').getByRole('button',{name:String(n),exact:true}).click();
    if (i < 9) await page.locator('.zs-duel .zs-go').click();
  }
  await expect(page.locator('.zs-duel h2')).toHaveText('Durang');
  await expect(page.locator('.zs-question')).toHaveText('5 : 5');
  await expect(page.locator('.zs-duel tbody tr')).toHaveCount(5);
  expect(await page.evaluate(() => XP.s.xp)).toEqual(xp);
});

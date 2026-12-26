import { test, expect, MOCK, waitReady } from './fixtures.mjs';
test('Kundalik — sinfni biriktirish, baho, davomat va shaxsiy ko‘rinish', async ({ page }) => {
  await page.goto(MOCK);
  await waitReady(page);
  await page.evaluate(() => {
    const users = {
      a: { role: 'admin', login: 'admin', name: 'Rahbar' },
      t: { role: 'teacher', login: 'ustoz', name: 'Ustoz', subjects: ['chem'] },
      s: { role: 'student', login: 'ali', name: 'Ali', cls: '7-A' },
      x: { role: 'student', login: 'vali', name: 'Vali', cls: '8-A' },
    };
    const auth = Object.fromEntries(
      Object.entries(users).map(([k, v]) => [k, { email: v.login + '@zukko-kimyo.uz', pw: 'demo-only' }]),
    );
    localStorage.zk_mock_db = JSON.stringify({ auth, col: { users } });
  });
  async function role(id) {
    await page.evaluate((id) => {
      localStorage.zk_mock_session = id;
      history.replaceState(null, '', '#kundalik');
    }, id);
    await page.reload();
    await waitReady(page);
  }
  await role('t');
  await expect(page.locator('.zd')).toContainText('sinf biriktirishi kerak');
  await role('a');
  await page.selectOption('#zd-class', '8-A');
  await expect(page.locator('#zd-record')).toBeHidden();
  await page.selectOption('#zd-user', 'x');
  await expect(page.locator('.zd-owner')).toContainText('@vali');
  await page.click('#zd-clear');
  await page.fill('#zd-search', '@ALI');
  await page.selectOption('#zd-user', 's');
  await expect(page.locator('.zd-owner')).toContainText('@ali');
  await page.fill('#zd-search', 'missing');
  await expect(page.locator('#zd-record')).toBeHidden();
  await page.click('#zd-clear');
  await page.locator('.zd-grants summary').click();
  await page.locator('#zd-classes [value="7-A"]').check();
  await page.locator('#zd-grant').click();
  await expect(page.locator('#zd-msg')).toHaveText('Saqlandi');
  await page.evaluate(async () => {
    const date = new Date(Date.now() + 18000000).toISOString().slice(0, 10);
    await ZKAuth.backend.saveAttendance(
      date + '_7-A',
      { date, cls: '7-A', entries: { s: 'late' }, updated: Date.now(), by: 'a' },
      ['s'],
    );
  });
  await role('t');
  await expect(page.locator('#zd-user option')).toHaveCount(1);
  await page.locator('#zd-add').click();
  await expect(page.locator('.zd-target')).toContainText('@ali');
  await page.fill('#zd-form [name=note]', 'Suv formulasi');
  await page.locator('#zd-form button').click();
  await expect(page.locator('.zd-week')).toContainText('Suv formulasi');
  await role('s');
  await expect(page.locator('.zd-week')).toContainText('Suv formulasi');
  await expect(page.locator('.zd-week')).toContainText('Kechikdi');
  await expect(page.locator('#zd-add')).toHaveCount(0);
  await page.locator('#zd-prev').click();
  await expect(page.locator('.zd-week')).not.toContainText('Suv formulasi');
  await role('x');
  await expect(page.locator('.zd-week')).toBeVisible();
  await expect(page.locator('.zd-week')).not.toContainText('Suv formulasi');
});

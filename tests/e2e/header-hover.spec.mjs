import { test, expect, MOCK, waitReady } from './fixtures.mjs';

for (const theme of ['light', 'dark']) {
  test('Qidiruv, qo‘ng‘iroq va profil — kursor va teginish, ' + theme, async ({ page, isMobile }) => {
    await page.addInitScript((theme) => {
      localStorage.setItem('zk_theme', theme);
      localStorage.setItem('zk_mock_session', 'u1');
      localStorage.setItem('zk_mock_db', JSON.stringify({
        auth: { u1: { email: 'student@zukko-kimyo.uz' } },
        col: { users: { u1: { login: 'student', name: 'Student', role: 'student', cls: '7A' } } },
      }));
    }, theme);
    await page.goto(MOCK + '#exams');
    await waitReady(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(page.locator('#exBell')).toBeVisible();
    if (isMobile) {
      const profile = page.locator('#bnav #uchip > button');
      await profile.tap();
      await expect(profile).toHaveAttribute('aria-expanded', 'true');
      await expect(profile).toHaveCSS('translate', 'none');
      return;
    }

    const bg = (el) => el.evaluate((e) => getComputedStyle(e).backgroundColor);
    for (const selector of ['#q', '#exBell', '#uchip > button']) {
      const button = page.locator('header.top ' + selector);
      const target = selector === '#q' ? page.locator('header.top .search') : button;
      const initial = await bg(button);
      await button.hover();
      await expect.poll(() => bg(button)).not.toBe(initial);
      await expect(target).toHaveCSS('translate', '0px -1px');
      await page.mouse.move(5, 500);
      await expect(button).toHaveCSS('background-color', initial);
      await expect(target).toHaveCSS('translate', 'none');
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    const bell = page.locator('#exBell'), initial = await bg(bell);
    await bell.hover();
    await expect.poll(() => bg(bell)).not.toBe(initial);
    await expect(bell).toHaveCSS('translate', 'none');
    await page.locator('#q').click();
    await expect(page.locator('#q')).toBeFocused();
  });
}

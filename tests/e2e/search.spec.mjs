import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Isolate the actual search handlers from authentication and changing lesson data.
const app = readFileSync(new URL('../../app.js', import.meta.url), 'utf8');
const handlers = app.slice(app.indexOf('/* ---------- search ---------- */'), app.indexOf('// «Xatolar ustida ishlash»', app.indexOf('/* ---------- search ---------- */')));
test.beforeEach(async ({ page }) => {
  await page.setContent('<input id="q"><div id="sres"></div>');
  await page.addScriptTag({ content: `(() => {
    const tr = v => v.uz, esc = String, t = String, GN = {g7:7}, visG = () => ['g7'];
    const B = {g7:{lessons:[{t:{uz:'Ko‘mir',ru:'Уголь'}},{t:{uz:'Suv',ru:'Вода'}}]}};
    const Lab = {list:[{id:'water',title:{uz:'Suv',ru:'Вода'},desc:{en:'Water'},icon:'💧'}]};
    ${handlers}
  })()` });
});

test('Search across languages and apostrophe variants', async ({ page }) => {
  const input = page.locator('#q');
  for (const query of ["ko'mir", 'koʻmir', 'komir', 'УГОЛЬ', '7 класс урок 1', '7-sinf 1']) {
    await input.fill(query);
    await expect(page.locator('#sres a')).toHaveAttribute('href', '#g7-1');
  }
  await input.fill('вода');
  await expect(page.locator('#sres a')).toHaveCount(2);
  await input.press('ArrowUp');
  await expect(input).toHaveAttribute('aria-activedescendant', 'sr1');
  await input.press('Enter');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  expect(page.url()).toContain('#lab-water');
});

test('Escape dismisses empty results and clears selection', async ({ page }) => {
  const input = page.locator('#q');
  await input.fill('1');
  await expect(input).toHaveAttribute('aria-activedescendant', 'sr0');
  await input.fill('x');
  await expect(input).not.toHaveAttribute('aria-activedescendant');
  await input.fill('xyz');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await input.press('Escape');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
});

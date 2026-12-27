// Asosiy sahifalar yorug' va tungi mavzuda. Natija: screens/<SHOT_LABEL>/<qurilma>-<sahifa>-<mavzu>.jpg
import { test } from '@playwright/test';

const LABEL = process.env.SHOT_LABEL || 'keyin';
const PAGES = [
  ['kirish', '/index.html?mock'],
  ['bosh', '/index.html#home'],
  ['fanlar', '/index.html#fanlar'],
  ['matematika-5', '/index.html#s/math/5'],
  ['sinf-5', '/index.html#sinf/5'],
  ['informatika-5', '/index.html#s/info/5'],
  ['kimyo-7', '/index.html#g7'],
  ['dars-6', '/index.html#g6-2'],
  ['profil', '/index.html#me'],
  ['testlar', '/index.html#tests'],
];

for (const theme of ['light', 'dark']) {
  for (const [name, url] of PAGES) {
    test(`${name} ${theme}`, async ({ page, context }, info) => {
      await context.route(/firebase-config\.js/, (r) => r.fulfill({ contentType: 'application/javascript', body: "window.ZK_CONFIG={firebase:{},loginDomain:'zukko-kimyo.uz'};" }));
      await context.addInitScript((th) => { try { localStorage.setItem('zk_theme', th); if (localStorage.getItem('zk_subj') === null) localStorage.setItem('zk_subj', 'chem'); } catch (e) { } }, theme);
      await page.goto(url);
      await page.waitForFunction(() => document.querySelector('.zk-gate form') || (window.ZKBooted && document.querySelector('#app')?.children.length), null, { timeout: 30_000 }).catch(() => {});
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `screens/${LABEL}/${info.project.name}-${name}-${theme}.jpg`, type: 'jpeg', quality: 70, fullPage: true, animations: 'disabled' });
    });
  }
}

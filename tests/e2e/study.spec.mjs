import { test, expect } from '@playwright/test';
import { fileURLToPath } from 'node:url';

async function render(page, count = 1) {
  await page.addScriptTag({path:fileURLToPath(new URL('../../student-dashboard.js',import.meta.url))});
  await page.evaluate(n => {
    window.XP = {s:{L:{},days:{today:{quizAttempts:['g7-1']}}},level:()=>({L:1})};
    const lessons = Array.from({length:12}, (_,i) => {
      XP.s.L['g7-'+(i+1)] = {best:i > 0 && i <= n ? 10 : 0, done:i > 0 && i <= n};
      return {t:'Lesson '+(i+1),pts:[i===11?'Secret':'Water is a liquid.']};
    });
    document.body.innerHTML = ZKDashboard.render({B:{g7:{lessons}},tr:x=>x,lang:'en',grades:['g7'],lessonOk:i=>i<12});
  },count);
}
test('Zero counts, visits do not, locked content stays excluded',async ({page})=>{
  await render(page);
  const panel = page.locator('.zk-study');
  await expect(panel).toContainText('50%');
  await expect(panel).toContainText('Bronze');
  await expect(panel.locator('a')).toHaveAttribute('href','#g7-1');
  await panel.locator('input').fill('Secret');
  await panel.locator('button').click();
  await expect(panel.locator('output')).toContainText('Try another');
  expect(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
});
test('Gold and cited tutor response with local model stub',async ({page})=>{
  await render(page,10);
  await page.evaluate(()=>Object.defineProperty(window,'LanguageModel',{value:{
    availability:async()=> 'available',create:async()=>({prompt:async()=> 'Practice question',destroy(){}})
  }}));
  await expect(page.locator('.zk-study h3').first()).toContainText('Gold');
  await page.locator('input').fill('Water');
  await page.locator('button').click();
  await expect(page.locator('output')).toContainText('Water is a liquid.');
  await expect(page.locator('output')).toContainText('Practice question');
});

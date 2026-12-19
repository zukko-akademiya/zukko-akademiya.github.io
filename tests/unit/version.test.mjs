// Kesh versiyasi fayl mazmuniga mos ekanini tekshiradi: JS/CSS o'zgarib, index.html dagi versiya yangilanmasa,
// foydalanuvchi eski nusxani ko'radi (2026-12-15: Informatika admin panelda faqat keshni tozalagandan keyin chiqdi).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderIndex, computeVer, scriptFiles } from '../../tools/bump-version.mjs';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('index.html dagi VER va CSS versiyalari fayl mazmuniga mos (yangilash: node tools/bump-version.mjs)', () => {
  assert.equal(renderIndex(html), html);
});

test('versiya hisoblash barqaror va barcha yuklanadigan skriptlarni qamraydi', () => {
  assert.equal(computeVer(), computeVer());
  const files = scriptFiles();
  for (const f of ['app.js', 'admin.js', 'subjects.js', 'auth.js', 'lib/sub.js']) assert.ok(files.includes(f), f);
  assert.ok(!files.includes('sw.js'));
  assert.match(html, new RegExp(`const VER = '${computeVer()}';`));
});

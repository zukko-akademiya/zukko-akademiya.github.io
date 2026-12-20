// iPhone/Android ilovasi (Capacitor qobig'i): fayl tanlash, sozlama va native.js xatti-harakati.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { isWebFile, pickRoot } from '../../app/scripts/sync-web.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

test('sync-web: faqat ochiq sayt fayllari tanlanadi', () => {
  for (const ok of ['index.html', 'app.js', 'theme.css', 'manifest.webmanifest', 'favicon.ico', 'icon-192.png', 'native.js']) assert.ok(isWebFile(ok), ok);
  for (const no of ['sw.js', '404.html', 'offline.html', 'package.json', 'firestore.rules', 'firebase.json', 'README.md', 'CHANGELOG.md', 'playwright.config.mjs', '.env', '.gitignore', 'robots.txt']) assert.ok(!isWebFile(no), no);
});

test('sync-web: papkalar va pages/ ni o‘tkazib yuborish', () => {
  const names = ['index.html', 'app.js', 'assets', 'lib', 'pages', 'tests', 'docs', 'app', 'node_modules', 'telegram-bot', 'tools', '.github', 'sw.js'];
  const all = pickRoot(names);
  assert.deepEqual(all.filter((n) => !/\./.test(n)).sort(), ['assets', 'lib', 'pages']);
  assert.ok(!all.includes('tests') && !all.includes('node_modules') && !all.includes('telegram-bot') && !all.includes('app'));
  assert.ok(!pickRoot(names, { skipPages: true }).includes('pages'));
});

test('capacitor.config.json: to‘g‘ri papka va identifikator', () => {
  const c = JSON.parse(read('app/capacitor.config.json'));
  assert.equal(c.webDir, 'www');
  assert.match(c.appId, /^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/);
  assert.equal(c.appName, 'Zukko Akademiyasi');
  assert.ok(!c.server, 'ilova sayt faylarini ichiga joylaydi, server.url ishlatilmaydi');
});

test('Android va iOS loyihalari bir xil identifikatorda', () => {
  const id = JSON.parse(read('app/capacitor.config.json')).appId;
  assert.ok(read('app/android/app/build.gradle').includes(`applicationId "${id}"`));
  assert.ok(read('app/ios/App/App.xcodeproj/project.pbxproj').includes(`PRODUCT_BUNDLE_IDENTIFIER = ${id};`));
});

function run(cap) {
  const classes = new Set(), listeners = {}, appListeners = {};
  const opened = [];
  const win = {
    Capacitor: cap && {
      isNativePlatform: () => cap.native, getPlatform: () => cap.platform,
      Plugins: { App: { addListener: (n, f) => { appListeners[n] = f; }, exitApp: () => { opened.push('exit'); } }, Browser: { open: (o) => opened.push(o.url) } },
    },
  };
  const document = {
    documentElement: { classList: { add: (...c) => c.forEach((x) => classes.add(x)) } },
    head: { appendChild: () => { } }, createElement: () => ({}),
    addEventListener: (n, f) => { listeners[n] = f; },
  };
  const loc = { hash: '#s/eng', origin: 'https://localhost', href: 'https://localhost/' };
  const hist = { length: 3, back: () => opened.push('back') };
  vm.runInNewContext(read('native.js'), { window: win, document, location: loc, history: hist, URL });
  return { win, classes, listeners, appListeners, opened, loc };
}

test('native.js: brauzerda hech narsa o‘zgartirmaydi', () => {
  const r = run(null);
  assert.equal(r.win.ZKNative.isNative, false);
  assert.equal(r.classes.size, 0);
  const r2 = run({ native: false, platform: 'web' });
  assert.equal(r2.classes.size, 0);
  assert.equal(Object.keys(r2.listeners).length, 0);
});

test('native.js: ilovada sinflar, orqaga tugmasi va tashqi havola', () => {
  const r = run({ native: true, platform: 'android' });
  assert.ok(r.classes.has('zk-native') && r.classes.has('zk-android'));
  assert.equal(r.win.ZKNative.platform, 'android');
  r.appListeners.backButton();
  assert.deepEqual(r.opened, ['back']);
  r.loc.hash = '#home'; r.appListeners.backButton();
  assert.equal(r.opened.at(-1), 'exit');
  const ev = (href) => ({ target: { closest: () => ({ href }) }, preventDefault() { this.stopped = true; } });
  const ext = ev('https://example.com/x'); r.listeners.click(ext);
  assert.equal(ext.stopped, true); assert.equal(r.opened.at(-1), 'https://example.com/x');
  const own = ev('https://localhost/#home'); r.listeners.click(own);
  assert.ok(!own.stopped);
});

test('pwa.js va index.html: ilovada service worker va o‘rnatish taklifi o‘chiq, native.js ulangan', () => {
  assert.match(read('pwa.js'), /swOk = !isNative\(\)/);
  assert.match(read('pwa.js'), /standalone = function \(\) \{ return isNative\(\)/);
  assert.match(read('index.html'), /load\('native\.js'\)/);
});

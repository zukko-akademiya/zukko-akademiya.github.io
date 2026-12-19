/* Zukko Akademiyasi — service worker (ilova sifatida o'rnatish va internetsiz ishlash).
   - Sahifa (index.html): avval tarmoq, internet bo'lmasa — saqlangan nusxa.
   - O'z fayllarimiz (skriptlar, uslublar, rasmlar) — keshdan darhol, orqada yangilanadi (keyingi ochilishda yangisi).
   - Versiyali CDN fayllari (Firebase SDK, three.js, shrift fayllari) — keshdan (manzili versiya bilan o'zgaradi).
   - Firebase so'rovlari (Firestore, kirish) bu yerdan o'tmaydi: darslar ma'lumoti Firestore'ning o'z
     oflayn keshida (IndexedDB) saqlanadi. */
const V = 'zk-sw-2026-12-19b'; // 2026-12-19: 5-sinf kitoblari va Moliyaviy savodxonlik fani (subjects.js)
const SHELL = V + '-shell', RUN = V + '-run';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'assets/zukko-mark.svg', 'assets/zukko-logo.svg', 'assets/zukko-school-app-icon.svg', 'assets/zukko-app-192.png', 'assets/zukko-app-512.png', 'offline.html'];
const MAX_RUN = 260; // ish keshidagi eng ko'p fayl soni (eskilari o'chiriladi)

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('zk-sw-') && !k.startsWith(V)).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) { try { await self.registration.navigationPreload.enable(); } catch (err) { } }
    await self.clients.claim();
  })());
});

const SKIP = /(^|\.)(firestore|identitytoolkit|securetoken|firebaseinstallations|firebaselogging|firebase)\.googleapis\.com$|(^|\.)google-analytics\.com$|(^|\.)googletagmanager\.com$|(^|\.)firebaseapp\.com$|^apis\.google\.com$|^accounts\.google\.com$/;
const CDN = /^(www\.gstatic\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|unpkg\.com|esm\.sh)$/;

async function trim() {
  const c = await caches.open(RUN); const keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_RUN; i++) await c.delete(keys[i]);
}
async function put(req, res) {
  if (!res || !(res.ok || res.type === 'opaque')) return;
  const c = await caches.open(RUN); await c.put(req, res); trim().catch(() => {});
}
async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req); put(req, res.clone()).catch(() => {}); return res;
}
async function staleWhileRevalidate(e, req) {
  const hit = await caches.match(req);
  const net = fetch(req).then((res) => { put(req, res.clone()).catch(() => {}); return res; });
  if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
  return net;
}
async function networkFirst(req) {
  try { const res = await fetch(req); put(req, res.clone()).catch(() => {}); return res; }
  catch (err) { const hit = await caches.match(req, { ignoreSearch: true }); if (hit) return hit; throw err; }
}
async function page(e) {
  try {
    const pre = e.preloadResponse ? await e.preloadResponse : null;
    const res = pre || await fetch(e.request);
    const u = new URL(e.request.url), main = /\/(index\.html)?$/.test(u.pathname);
    if (res && res.ok) { const c = await caches.open(SHELL); c.put(main ? 'index.html' : u.origin + u.pathname, res.clone()).catch(() => {}); }
    return res;
  } catch (err) {
    const u = new URL(e.request.url), main = /\/(index\.html)?$/.test(u.pathname);
    return (main ? null : await caches.match(u.origin + u.pathname)) || (main ? (await caches.match('index.html')) || (await caches.match('./')) : null) || (await caches.match('offline.html')) || Response.error();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') return;
  if (SKIP.test(url.hostname)) return;
  if (req.cache === 'no-store' || req.cache === 'reload') return; // keshsiz so'rov (yangi versiyani tekshirish) — to'g'ridan-to'g'ri tarmoqdan
  if (req.mode === 'navigate') { if (url.origin === location.origin) e.respondWith(page(e)); return; }
  if (url.origin === location.origin) {
    if (url.pathname.endsWith('/sw.js')) return;
    if (url.pathname.endsWith('firebase-config.js')) { e.respondWith(networkFirst(req)); return; } // sozlama — avval tarmoqdan
    // keshdan darhol, orqada yangilanadi — versiya raqami yangilanmay qolsa ham keyingi ochilishda yangi fayl keladi
    e.respondWith(staleWhileRevalidate(e, req));
    return;
  }
  if (CDN.test(url.hostname)) { e.respondWith(cacheFirst(req)); return; }
  if (url.hostname === 'fonts.googleapis.com') { e.respondWith(staleWhileRevalidate(e, req)); return; }
});

self.addEventListener('message', (e) => { if (e.data === 'skipWaiting') self.skipWaiting(); });

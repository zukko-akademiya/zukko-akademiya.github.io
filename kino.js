/* Zukko Akademiyasi — «Kino daftar» foni (2026-12-01).
   Orqa fonda nurli aurora (fan rangiga moslashadi), katak daftar chiziqlari va hoshiya chizig'i.
   Resursni tejash:
   - kanvas ekranning 1/6 o'lchamida chiziladi va CSS bilan kattalashtiriladi (nur xira bo'lgani uchun farqi ko'rinmaydi);
   - animatsiya faqat yuklanish/kirish oynasi va fan tanlash halqasida, soniyasiga ~30 kadr; boshqa sahifalarda fon bir marta chiziladi;
   - sahifa ko'rinmay qolsa (boshqa ilova, ekran o'chgan) — to'xtaydi;
   - kuchsiz qurilmada, «trafikni tejash» yoki «harakatni kamaytirish» yoqilganda — yengil rejim (html.zk-lite): fon harakatsiz,
     shisha xiralashtirish va aylanuvchi nurlar o'chadi. Majburlash: ?gfx=lite yoki ?gfx=hq (localStorage 'zk_gfx'). */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('zk-kino')) return;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lite() {
    var forced = null;
    try { var q = (location.search.match(/[?&]gfx=(hq|lite)\b/) || [])[1]; if (q) localStorage.setItem('zk_gfx', q); forced = q || localStorage.getItem('zk_gfx'); } catch (e) { }
    if (forced === 'hq') return false;
    if (forced === 'lite') return true;
    try { if (localStorage.getItem('zk_gfx_auto') === 'lite') return true; } catch (e) { }
    var c = navigator.connection || {};
    return !!(calm || c.saveData || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
  }
  var LITE = lite();
  root.classList.toggle('zk-lite', LITE);

  var wrap = document.createElement('div'); wrap.className = 'zk-kbg'; wrap.setAttribute('aria-hidden', 'true');
  var cv = document.createElement('canvas'); wrap.appendChild(cv);
  var grid = document.createElement('div'); grid.className = 'zk-kgrid'; wrap.appendChild(grid);
  var line = document.createElement('div'); line.className = 'zk-kline'; wrap.appendChild(line);
  var g = cv.getContext('2d', { alpha: false });
  var SCALE = 6, W = 0, H = 0;
  function fit() { W = Math.max(48, Math.round(innerWidth / SCALE)); H = Math.max(48, Math.round(innerHeight / SCALE)); cv.width = W; cv.height = H; draw(last); }
  function hex(h) { h = String(h || '').trim(); if (!/^#[0-9a-f]{6}$/i.test(h)) h = '#7ef5da'; return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  var tint = '#7ef5da', cur = hex(tint), animate = false, last = 0, raf = 0, prev = 0;
  var stars = []; for (var i = 0; i < 60; i++) stars.push({ x: Math.random(), y: Math.random(), t: Math.random() * 6 });
  function draw(t) {
    if (!W) return;
    var light = root.dataset.theme !== 'dark', T = (LITE || calm) ? 0 : t / 1000, tg = hex(tint);
    cur = cur.map(function (v, k) { return v + (tg[k] - v) * 0.06; });
    g.globalCompositeOperation = 'source-over'; g.fillStyle = light ? '#eef6f4' : '#03080a'; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = light ? 'source-over' : 'lighter';
    var blobs = [[0.2, 0.25, 0.55, [0, 130, 120]], [0.8, 0.2, 0.5, cur], [0.55, 0.9, 0.6, cur.map(function (v) { return v * 0.55; })]];
    for (var k = 0; k < blobs.length; k++) {
      var b = blobs[k], cx = W * (b[0] + Math.sin(T * 0.22 + k * 2) * 0.08), cy = H * (b[1] + Math.cos(T * 0.18 + k) * 0.07), R = Math.max(W, H) * b[2];
      var rgb = (light ? b[3].map(function (v) { return Math.round(255 - (255 - v) * 0.3); }) : b[3].map(Math.round)).join(',');
      var gr = g.createRadialGradient(cx, cy, 0, cx, cy, R); gr.addColorStop(0, 'rgba(' + rgb + ',' + (light ? 0.55 : 0.34) + ')'); gr.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
    }
    if (!light) { g.globalCompositeOperation = 'source-over'; for (var s = 0; s < stars.length; s++) { var st = stars[s]; g.fillStyle = 'rgba(255,255,255,' + (0.25 + 0.35 * Math.pow(Math.sin(T * 1.4 + st.t), 2)) + ')'; g.fillRect(st.x * W, st.y * H, 0.5, 0.5); } }
  }
  function converged() { var tg = hex(tint); return cur.every(function (v, k) { return Math.abs(v - tg[k]) < 1; }); }
  function loop(t) {
    raf = 0; if (document.hidden) return;
    if (t - prev >= 33) { prev = t; last = t; draw(t); }   // ~30 kadr/soniya
    if ((animate && !LITE && !calm) || !converged()) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(loop); }
  // Sahifa holati: animatsiya faqat kirish/yuklanish oynasi va fan tanlash halqasida; rang — sahifadagi [data-kino-tint]
  function sync() {
    var el = document.querySelector('[data-kino-tint]');
    tint = (el && el.getAttribute('data-kino-tint')) || '#7ef5da';
    animate = !!document.querySelector('.zk-gate, .zk-ring');
    kick();
  }
  // Kadr tezligi nazorati: majburlanmagan bo'lsa, birinchi soniyalarda ekran 40 kadr/soniyadan sekin yangilansa
  // (o'rtacha telefon, ko'p ilova ochiq) — yengil rejimga o'tiladi va shu qurilma uchun eslab qolinadi.
  function watchFps() {
    var forced = null; try { forced = localStorage.getItem('zk_gfx'); } catch (e) { }
    if (LITE || forced === 'hq' || !window.requestAnimationFrame) return;
    var n = 0, t0 = 0, slow = 0;
    function tick(t) {
      if (document.hidden) { t0 = 0; n = 0; return requestAnimationFrame(tick); }
      if (!t0) t0 = t; n++;
      if (t - t0 >= 1500) {
        var fps = n * 1000 / (t - t0); n = 0; t0 = t;
        if (fps < 40) slow++; else slow = 0;
        if (slow >= 2) { LITE = true; root.classList.add('zk-lite'); try { localStorage.setItem('zk_gfx_auto', 'lite'); } catch (e) { } draw(last); return; }
        if (performance.now() > 20000) return; // 20 soniyadan keyin kuzatish to'xtaydi
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  window.ZKKino = { sync: sync, lite: function () { return LITE; } };
  function start() {
    document.body.insertBefore(wrap, document.body.firstChild);
    fit(); sync(); watchFps();
    addEventListener('resize', fit, { passive: true });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
    addEventListener('zk:theme', function () { draw(last); kick(); });
    // kirish oynasi paydo bo'lganda/yo'qolganda va sahifa almashganda
    new MutationObserver(function () { sync(); }).observe(document.body, { childList: true });
    var app = document.getElementById('app'); if (app) new MutationObserver(function () { sync(); }).observe(app, { childList: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

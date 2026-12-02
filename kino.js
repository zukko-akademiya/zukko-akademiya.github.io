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
    raf = 0; if (document.hidden) { fT0 = 0; return; }
    if (animate) measure(t); else fT0 = 0;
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
  // Kadr tezligi nazorati (alohida sikl yo'q — fon harakatlanayotganda shu siklning o'zida o'lchanadi):
  // majburlanmagan bo'lsa va ekran 45 kadr/soniyadan sekin yangilansa (o'rtacha telefon, ko'p ilova ochiq) —
  // yengil rejimga o'tiladi va shu qurilma uchun eslab qolinadi.
  var fpsOff = false, fN = 0, fT0 = 0, fSlow = 0;
  try { fpsOff = localStorage.getItem('zk_gfx') === 'hq'; } catch (e) { }
  function measure(t) {
    if (fpsOff || LITE) return;
    if (!fT0) { fT0 = t; fN = 0; return; }
    fN++;
    if (t - fT0 < 1500) return;
    var fps = fN * 1000 / (t - fT0); fT0 = t; fN = 0;
    fSlow = fps < 45 ? fSlow + 1 : 0;
    if (fSlow >= 2) { LITE = true; root.classList.add('zk-lite'); try { localStorage.setItem('zk_gfx_auto', 'lite'); } catch (e) { } }
    else if (performance.now() > 30000) fpsOff = true; // dastlabki yarim daqiqadan keyin o'lchash to'xtaydi
  }
  // Yaxshi natijada qisqa uchqunlar (1,4 soniya, ~70 bo'lakcha); yengil rejim va «harakatni kamaytirish»da chiqmaydi
  function burst(host) {
    if (LITE || calm || !host) return;
    var c = document.createElement('canvas'); c.className = 'zk-burst'; c.setAttribute('aria-hidden', 'true'); host.appendChild(c);
    var r = host.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); c.width = r.width * dpr; c.height = r.height * dpr;
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var cols = ['#7ef5da', '#ffd166', '#ff8fab', '#9ad0ff', '#c4f27a'], P = [];
    for (var i = 0; i < 70; i++) { var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = 5 + Math.random() * 6; P.push({ x: 90, y: r.height / 2, vx: Math.cos(a) * v * (1.2 + Math.random()), vy: Math.sin(a) * v, s: 4 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[i % cols.length] }); }
    var t0 = 0;
    function f(t) {
      if (!t0) t0 = t; var k = (t - t0) / 1400; x.clearRect(0, 0, r.width, r.height);
      if (k >= 1 || !c.isConnected) { c.remove(); return; }
      for (var j = 0; j < P.length; j++) { var p = P[j]; p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.vx *= 0.985; p.r += p.vr;
        x.save(); x.globalAlpha = 1 - k; x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }
      requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  window.ZKKino = { sync: sync, lite: function () { return LITE; }, burst: burst };
  function start() {
    document.body.insertBefore(wrap, document.body.firstChild);
    fit(); sync();
    addEventListener('resize', fit, { passive: true });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) kick(); });
    addEventListener('zk:theme', function () { draw(last); kick(); });
    // kirish oynasi paydo bo'lganda/yo'qolganda va sahifa almashganda
    new MutationObserver(function () { sync(); }).observe(document.body, { childList: true });
    var app = document.getElementById('app'); if (app) new MutationObserver(function () { sync(); }).observe(app, { childList: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

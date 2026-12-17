/* Ilova sifatida o'rnatish (PWA): service worker'ni ro'yxatdan o'tkazish, «O'rnatish» taklifi, iPhone uchun ko'rsatma.
   window.ZKPwa = { state(), install(), card() } — profil sahifasidagi karta shu yerdan chiziladi. */
(function () {
  'use strict';
  var root = document.documentElement, qs = location.search, LS = window.localStorage;
  var get = function (k) { try { return LS.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { LS.setItem(k, v); } catch (e) { } };
  var lang = function () { return (root.lang || get('zk_lang') || 'uz').slice(0, 2); };
  var L3 = function (uz, ru, en) { var l = lang(); return l === 'ru' ? ru : l === 'en' ? en : uz; };

  var standalone = function () { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; };
  var ua = navigator.userAgent || '';
  var ios = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var deferred = null, installed = standalone();

  // 1) Service worker — faqat haqiqiy saytda (https yoki localhost), avtomatlashtirilgan testlarda emas
  var force = /[?&]sw=1\b/.test(qs); // tekshiruv uchun: sinov rejimida ham yoqish
  var swOk = 'serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) && !/[?&]nosw\b/.test(qs) && (force || (!navigator.webdriver && !/[?&]mock\b/.test(qs)));
  if (swOk) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { }); });
  }

  // 2) O'rnatish taklifi
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; refresh(); maybeBanner(); });
  window.addEventListener('appinstalled', function () { installed = true; deferred = null; set('zk_pwa_done', '1'); hideBanner(); refresh(); });

  function state() { return installed ? 'installed' : deferred ? 'prompt' : ios ? 'ios' : 'manual'; }
  function install() {
    if (!deferred) return Promise.resolve(false);
    var d = deferred; deferred = null;
    d.prompt();
    return d.userChoice.then(function (r) { if (r && r.outcome === 'accepted') { set('zk_pwa_done', '1'); hideBanner(); } refresh(); return r && r.outcome === 'accepted'; }).catch(function () { return false; });
  }

  var ICON = '<img src="assets/zukko-app-192.png" alt="" width="44" height="44">';
  var SHARE = '<svg class="zk-pwa-share" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
  function iosSteps() {
    return '<ol class="zk-pwa-steps"><li>' + L3('Safari pastidagi «Ulashish» tugmasini bosing', 'Нажмите «Поделиться» внизу Safari', 'Tap «Share» at the bottom of Safari') + ' ' + SHARE + '</li><li>' +
      L3('«Bosh ekranga qo‘shish» ni tanlang', 'Выберите «На экран „Домой“»', 'Choose «Add to Home Screen»') + '</li></ol>';
  }
  function benefits() { return L3('Bosh ekrandan bir bosishda ochiladi, ochilgan darslar internetsiz ham ko‘rinadi.', 'Открывается одним касанием с главного экрана, открытые уроки доступны без интернета.', 'Opens with one tap from your home screen; lessons you opened work offline.'); }

  // Profil sahifasidagi karta
  function card() {
    var s = state();
    if (s === 'installed') return '';
    var act = s === 'prompt' ? '<button type="button" class="btn pri" data-pwa-install>' + L3('Ilovani o‘rnatish', 'Установить приложение', 'Install the app') + '</button>'
      : s === 'ios' ? iosSteps()
        : '<p class="zk-pwa-note">' + L3('Brauzer menyusidan (⋮) «Ilovani o‘rnatish» yoki «Bosh ekranga qo‘shish» ni tanlang.', 'В меню браузера (⋮) выберите «Установить приложение» или «Добавить на главный экран».', 'In the browser menu (⋮) choose «Install app» or «Add to Home screen».') + '</p>';
    return '<section class="panel zk-pwa-card" data-pwa-card><div class="zk-pwa-ic">' + ICON + '</div><div class="zk-pwa-tx"><h3>' + L3('Telefonga ilova qilib o‘rnating', 'Установите как приложение', 'Install as an app') + '</h3><p>' + benefits() + '</p>' + act + '</div></section>';
  }
  function wire(rootEl) {
    (rootEl || document).querySelectorAll('[data-pwa-install]').forEach(function (b) { b.onclick = function () { install(); }; });
    (rootEl || document).querySelectorAll('[data-pwa-later]').forEach(function (b) { b.onclick = function () { set('zk_pwa_later', String(Date.now())); hideBanner(); }; });
  }
  function refresh() {
    document.querySelectorAll('[data-pwa-card]').forEach(function (c) { var h = card(); if (!h) { c.remove(); return; } var t = document.createElement('div'); t.innerHTML = h; var n = t.firstChild; c.replaceWith(n); wire(n); });
  }

  // 3) Pastki taklif oynachasi: telefon/planshetda, kirgandan keyin, ikkinchi tashrifdan boshlab; «Keyinroq» — 14 kun
  var visits = (+get('zk_visits') || 0) + 1; set('zk_visits', String(visits));
  var banner = null;
  function hideBanner() { if (banner) { banner.remove(); banner = null; } }
  function maybeBanner() {
    if (banner || installed || get('zk_pwa_done')) return;
    if (/[?&]nopwa\b/.test(qs) || (!force && (/[?&]mock\b/.test(qs) || navigator.webdriver))) return;
    var later = +get('zk_pwa_later') || 0; if (Date.now() - later < 14 * 864e5) return;
    var touch = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!touch && !deferred) return;
    if (!deferred && !ios) return;
    if (visits < 2) return;
    if (document.querySelector('.zk-gate') || !document.querySelector('#app > *')) return; // kirish oynasida emas
    banner = document.createElement('div');
    banner.className = 'zk-pwa-banner'; banner.setAttribute('role', 'dialog'); banner.setAttribute('aria-label', L3('Ilovani o‘rnatish', 'Установка приложения', 'Install the app'));
    banner.innerHTML = '<div class="zk-pwa-ic">' + ICON + '</div><div class="zk-pwa-tx"><b>' + L3('Zukko Akademiyasini telefonga o‘rnating', 'Установите Zukko Akademiyasi на телефон', 'Install Zukko Akademiyasi on your phone') + '</b><span>' + benefits() + '</span>' +
      (deferred ? '' : iosSteps()) + '<div class="zk-pwa-btns">' + (deferred ? '<button type="button" class="btn pri" data-pwa-install>' + L3('O‘rnatish', 'Установить', 'Install') + '</button>' : '') +
      '<button type="button" class="btn" data-pwa-later>' + L3('Keyinroq', 'Позже', 'Later') + '</button></div></div>';
    document.body.appendChild(banner); wire(banner);
  }
  // Ilova ichki sahifalari almashganda (kirgandan keyin) bir marta tekshiriladi
  var tries = 0;
  function tick() { if (banner || installed || tries++ > 20) return; maybeBanner(); if (!banner) setTimeout(tick, 4000); }
  setTimeout(tick, 6000);

  // 4) Yangi versiya xabari: ochiq turgan sahifa (ayniqsa o'rnatilgan ilova) eski kodda qolib ketmasin.
  // index.html ni keshsiz olib, undagi versiyani (VER) ishlayotgan versiya (window.ZK_VER) bilan solishtiradi.
  var updBox = null, lastCheck = 0;
  function showUpdate() {
    if (updBox) return;
    updBox = document.createElement('div');
    updBox.className = 'zk-pwa-banner zk-upd-banner'; updBox.setAttribute('role', 'status');
    updBox.innerHTML = '<div class="zk-pwa-tx"><b>' + L3('Sayt yangilandi', 'Сайт обновлён', 'The site was updated') + '</b><span>' + L3('Yangi versiya tayyor. Yangilash uchun sahifani qayta yuklang.', 'Новая версия готова. Перезагрузите страницу, чтобы обновить.', 'A new version is ready. Reload the page to update.') + '</span>' +
      '<div class="zk-pwa-btns"><button type="button" class="btn pri" data-upd-go>' + L3('Yangilash', 'Обновить', 'Update') + '</button><button type="button" class="btn" data-upd-later>' + L3('Keyinroq', 'Позже', 'Later') + '</button></div></div>';
    document.body.appendChild(updBox);
    updBox.querySelector('[data-upd-go]').onclick = function () { location.reload(); };
    updBox.querySelector('[data-upd-later]').onclick = function () { updBox.remove(); };
  }
  function checkUpdate() {
    if (!window.ZK_VER || document.hidden || (updBox && updBox.isConnected)) return;
    if (!force && (navigator.webdriver || /[?&]mock\b/.test(qs))) return;
    if (Date.now() - lastCheck < 3 * 60e3) return; lastCheck = Date.now();
    fetch(location.pathname, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var m = /const VER = '([^']+)'/.exec(t);
      if (m && m[1] !== window.ZK_VER) showUpdate();
    }).catch(function () { });
  }
  document.addEventListener('visibilitychange', checkUpdate);
  window.addEventListener('focus', checkUpdate);
  setInterval(checkUpdate, 10 * 60e3);

  window.ZKPwa = { state: state, install: install, card: card, wire: wire, standalone: standalone };
})();

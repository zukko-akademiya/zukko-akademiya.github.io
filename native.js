/* Zukko Akademiyasi — iPhone/Android ilovasi (Capacitor qobig'i) uchun moslashtirish.
   Oddiy brauzerda hech narsa qilmaydi. Ilova ichida (window.Capacitor.isNativePlatform()):
   - <html> ga zk-native va zk-android / zk-ios sinflarini qo'shadi;
   - Google bilan kirish tugmasini yashiradi (Google ilova ichidagi oynada kirishni taqiqlaydi);
   - Android «orqaga» tugmasi: avval sahifa tarixi, bosh sahifada — ilovadan chiqish;
   - tashqi havolalarni (boshqa sayt) tizim brauzerida ochadi;
   - window.ZKNative = { platform, isNative } beradi. */
(function () {
  'use strict';
  var C = window.Capacitor;
  var native = false;
  try { native = !!(C && C.isNativePlatform && C.isNativePlatform()); } catch (e) { }
  window.ZKNative = { isNative: native, platform: native && C.getPlatform ? C.getPlatform() : 'web' };
  if (!native) return;

  var root = document.documentElement;
  root.classList.add('zk-native', 'zk-' + window.ZKNative.platform);

  var st = document.createElement('style');
  st.textContent = '.zk-native .zk-gate .zk-or,.zk-native .zk-gate .zk-gbtn,.zk-native [data-pwa-card],.zk-native .zk-pwa-banner{display:none!important}' +
    '.zk-native body{-webkit-touch-callout:none;overscroll-behavior-y:none}' +
    '.zk-native input,.zk-native textarea,.zk-native [contenteditable]{-webkit-user-select:text;user-select:text}';
  document.head.appendChild(st);

  var P = function (n) { try { return C.Plugins && C.Plugins[n]; } catch (e) { return null; } };

  // Android «orqaga» tugmasi
  var App = P('App');
  if (App && App.addListener) {
    App.addListener('backButton', function () {
      var h = location.hash || '';
      if (h && h !== '#' && h !== '#home' && history.length > 1) history.back();
      else if (App.exitApp) App.exitApp();
    });
  }

  // Tashqi havolalar — tizim brauzerida
  var Browser = P('Browser');
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || !Browser || !Browser.open) return;
    var u;
    try { u = new URL(a.href, location.href); } catch (er) { return; }
    if (!/^https?:$/.test(u.protocol) || u.origin === location.origin) return;
    e.preventDefault();
    Browser.open({ url: u.href });
  }, true);
})();

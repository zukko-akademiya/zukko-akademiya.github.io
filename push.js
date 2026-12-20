/* Zukko Akademiyasi — push-xabarlar (faqat iPhone/Android ilovasida; brauzerda hech narsa qilmaydi).
   Kirgan foydalanuvchining qurilma tokenini Firestore'ga yozadi: pushTokens/{token}.
   Xabarni hozircha Firebase konsolidan (Messaging → Kampaniya) yuborish mumkin; token ro'yxatini admin ko'radi.
   Rad etilgan ruxsat yoki xato — jim o'tadi: ilova odatdagidek ishlayveradi. */
(function () {
  'use strict';
  var N = window.ZKNative, C = window.Capacitor;
  if (!N || !N.isNative || !C) return;
  var PN = null;
  try { PN = C.Plugins && C.Plugins.PushNotifications; } catch (e) { }
  if (!PN || !window.ZKAuth || !ZKAuth.ready) return;

  var KEY = 'zk-push-asked';
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }

  function save(token, me) {
    var B = ZKAuth.backend;
    if (!B || !B.set || !token || !me || !me.uid) return;
    var doc = { uid: me.uid, role: me.role, cls: String(me.cls || '').slice(0, 40), platform: N.platform, updated: Date.now() };
    B.set('pushTokens', token, doc).catch(function () { });
  }

  function start(me) {
    if (!me || !me.uid) return;
    PN.addListener('registration', function (t) { if (t && t.value) save(t.value, ZKAuth.user || me); });
    PN.addListener('registrationError', function () { });
    // Ilova ochiq paytda kelgan xabar — ekran tepasida ko'rsatiladi
    PN.addListener('pushNotificationReceived', function (n) {
      var txt = n && (n.title || n.body) ? [n.title, n.body].filter(Boolean).join(': ') : '';
      if (txt && window.XP && XP.toast) XP.toast('🔔 ' + txt);
    });
    PN.checkPermissions().then(function (p) {
      var st = p && p.receive;
      if (st === 'granted') return PN.register();
      // Ruxsatni bir marta so'raymiz; rad etilsa qayta bezovta qilmaymiz
      if ((st === 'prompt' || st === 'prompt-with-rationale') && !store(KEY)) {
        store(KEY, '1');
        return PN.requestPermissions().then(function (r) { if (r && r.receive === 'granted') return PN.register(); });
      }
    }).catch(function () { });
  }

  ZKAuth.ready().then(start).catch(function () { });
})();

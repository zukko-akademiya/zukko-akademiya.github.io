/* Zukko Akademiyasi — Telegram bot bilan bog'lanish (telegram-bot/worker.mjs).
   window.ZKTg = { notify(aid), mount(appEl), post(path, body), weekly(now, onStep) }
   - notify: o'qituvchi uy vazifasi / test / jonli test yuborgach, bot o'quvchilarga xabar beradi.
     Bot hujjatni Firestore'dan o'qituvchining o'z tokeni bilan o'qiydi, shuning uchun soxta xabar yuborib bo'lmaydi.
   - mount: «Mening sahifam»da o'quvchi uchun «Telegram'ni ulash» kartasi.
   - weekly: ota-onalarga o'tgan haftaning hisoboti. Bot hisobotni xodimning tokeni bilan o'qiydi, shuning uchun
     yuborishni saytni ochgan administrator (yoki kimyo o'qituvchisi) brauzeri boshlab beradi — dushanba 12:00 dan.
   Xato bo'lsa jim o'tadi: bot ishlamasa ham sayt odatdagidek ishlayveradi. */
(function () {
  var API = 'https://zukko-bot.murtazayev0001.workers.dev';
  function L3(uz, ru, en) { var l = (window.Lab && Lab.lang) || 'uz'; return l === 'ru' ? ru : l === 'en' ? en : uz; }
  function backend() { return window.ZKAuth && ZKAuth.backend; }
  async function token() { var B = backend(); return B && B.idToken ? B.idToken() : null; }
  async function post(path, body) {
    var t = await token(); if (!t) throw new Error('auth');
    var r = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ token: t }, body || {})) });
    return r.json();
  }
  function notify(aid) { if (aid) post('/notify', { aid: aid }).catch(function () { }); }

  var linked = null; // shu sessiyada bir marta so'raladi
  var TG_ICON = '<svg viewBox="0 0 24 24" width="52" height="52" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#229ED9"/><path d="M5.5 11.6l11-4.3c.5-.2 1 .1.8.9l-1.9 8.8c-.1.6-.5.8-1 .5l-2.8-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.3-4.8c.2-.2 0-.3-.3-.1l-6.6 4.1-2.8-.9c-.6-.2-.6-.6.1-.8z" fill="#fff"/></svg>';
  function html(state) {
    var on = state === true;
    return '<section class="panel zk-pwa-card zk-tg-card" data-tg-card><div class="zk-pwa-ic zk-keep-emoji">' + TG_ICON + '</div><div class="zk-pwa-tx"><h3>' +
      (on ? L3('Telegram ulangan ✅', 'Telegram подключён ✅', 'Telegram connected ✅') : L3('Telegram orqali xabar oling', 'Получайте уведомления в Telegram', 'Get notifications in Telegram')) + '</h3><p>' +
      (on ? L3('Yangi uy vazifasi, test va jonli test haqida xabarlar @ZukkoAkademiyasi_bot ga keladi. O‘chirish: botga /stop yozing.', 'Уведомления о новых домашних заданиях, тестах и live-тестах приходят в @ZukkoAkademiyasi_bot. Отключить: /stop в боте.', 'New homework, tests and live tests are announced in @ZukkoAkademiyasi_bot. To stop, send /stop to the bot.')
        : L3('Yangi uy vazifasi, test berilganda va muddat tugashiga oz qolganda bot sizga yozadi.', 'Бот напишет, когда появится новое задание или тест и когда срок подходит к концу.', 'The bot will message you about new homework and tests, and before deadlines.')) + '</p>' +
      '<button type="button" class="btn ' + (on ? 'sec' : 'pri') + '" data-tg-link>' + (on ? L3('Qayta ulash', 'Подключить заново', 'Reconnect') : L3('Telegram’ni ulash', 'Подключить Telegram', 'Connect Telegram')) + '</button>' +
      '<p class="zk-pwa-note" data-tg-err hidden></p></div></section>';
  }
  function wire(el) {
    var b = el.querySelector('[data-tg-link]'), er = el.querySelector('[data-tg-err]');
    b.onclick = async function () {
      b.disabled = true; er.hidden = true;
      var w = null; try { w = window.open('', '_blank'); } catch (e) { } // bosish paytida ochamiz (aks holda brauzer bloklaydi)
      try {
        var j = await post('/link');
        if (!j.ok || !j.url) throw new Error(j.error || 'err');
        if (w && !w.closed) w.location.href = j.url; else location.href = j.url;
        b.textContent = L3('Botda «Start» ni bosing', 'Нажмите «Start» в боте', 'Press «Start» in the bot');
        linked = null;
      } catch (e) {
        if (w) try { w.close(); } catch (x) { }
        er.textContent = L3('Ulab bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.', 'Не удалось подключить. Проверьте интернет и попробуйте снова.', 'Could not connect. Check the internet and try again.');
        er.hidden = false;
      }
      b.disabled = false;
    };
  }
  async function mount(app) {
    var u = window.ZKAuth && ZKAuth.user, B = backend();
    if (!app || !u || u.role !== 'student' || !B || !B.idToken) return;
    var host = document.createElement('div'); host.className = 'wrap zk-tg-wrap';
    host.innerHTML = html(linked); wire(host); app.appendChild(host);
    if (linked === null) {
      try { linked = !!(await post('/status')).linked; } catch (e) { return; }
      if (!host.isConnected) return;
      host.innerHTML = html(linked); wire(host);
    }
  }
  // Bot har chaqiruvda bir necha bolaga yuboradi va davomini (next) qaytaradi
  async function weekly(now, onStep) {
    var cur = '', sum = { sent: 0, failed: 0 };
    for (var i = 0; i < 200; i++) {
      var j = await post('/weekly', { cur: cur, now: !!now });
      if (!j.ok) throw Object.assign(new Error(j.error || 'err'), { code: j.error });
      if (j.wait) return { wait: true };
      sum.sent += j.sent || 0; sum.failed += j.failed || 0; if (onStep) onStep(sum);
      if (!j.next) return sum;
      cur = j.next;
    }
    return sum;
  }
  var DAY = 864e5, TZ = 5 * 36e5, HALF = 30 * 6e4;
  function nextMonday(now) { var d = Math.floor((now + TZ) / DAY); return (d - ((d + 3) % 7) + 7) * DAY - TZ + 12 * 36e5; }
  var busy = false;
  async function autoWeekly() {
    var a = window.ZKAuth, u = a && a.user, B = backend();
    if (busy || !u || !a.isStaff || !a.isStaff() || !B || !B.idToken) return;
    var key = 'zk_wr_' + u.uid, now = Date.now(), next = now + HALF;
    try { if (+localStorage.getItem(key) > now) return; } catch (e) { return; }
    busy = true;
    try { var r = await weekly(false); if (!r.wait && !r.failed) next = nextMonday(now); }
    catch (e) { if (e.code === 'forbidden') next = now + DAY; } // bu o'qituvchi natijalarni o'qiy olmaydi
    busy = false;
    try { localStorage.setItem(key, String(next)); } catch (e) { }
  }
  setTimeout(autoWeekly, 45000); setInterval(autoWeekly, HALF);

  window.ZKTg = { notify: notify, mount: mount, post: post, weekly: weekly, auto: autoWeekly };
})();

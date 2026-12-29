/* Zukko Akademiyasi — «Xatolar ustida ishlash» (2026-12-29).
   O'quvchi testda, so'z o'yinida, kitob mashqida yoki o'qituvchi testida xato qilgan savol va so'zlar shu yerga yig'iladi:
     xato → 2 kundan keyin takror → to'g'ri bo'lsa 7 kundan keyin yana bir marta → to'g'ri bo'lsa «o'zlashtirildi»;
     istalgan takrorda xato bo'lsa — boshidan. Bitta mashg'ulot ichida xato savol to'g'ri topilguncha qaytib chiqadi.
   Holat zk_prog.M ichida (natijalar bilan birga serverga sinxronlanadi, qoidalar o'zgarmaydi):
     M[kalit] = { _u: oxirgi o'zgarish, s: bosqich, d: takror vaqti, w: xatolar soni, it: savol }  yoki  { _u, ok: 1 } (o'zlashtirilgan).
   Ikki qurilma birlashganda _u si kattasi butunligicha olinadi (auth.js mergeProg).
   it: { q, o, a } — variantli, { q, t: [javoblar] } — yozma; q, o — tayyor HTML (matn yoki { uz, ru, en }). */
(function () {
  'use strict';
  const GAP = [2, 7];                    // takrorlar oralig'i, kun
  const MAX_N = 120, MAX_LEN = 90000;    // jami savol soni va hajmi: progress hujjati 400 000 belgidan oshmasin
  const MAX_IT = 1800, KEEP_OK = 60;     // bitta savol hajmi; «o'zlashtirildi» belgisi necha kun turadi
  const IMPORT_DAYS = 14, SESSION = 15;  // o'qituvchi testi natijasi necha kunlik bo'lsa olinadi; bitta mashg'ulotdagi savollar
  const DAY = 864e5;
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'uz'; };
  const L3 = (uz, ru, en) => ({ uz, ru, en })[lang()];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tr = (o) => (o == null ? '' : typeof o === 'object' ? o[lang()] || o.uz || o.en || o.ru || '' : String(o));
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let h = 0x811c9dc5, g = 5381; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = Math.imul(h ^ c, 16777619) >>> 0; g = (Math.imul(g, 33) + c) >>> 0; } return h.toString(36) + g.toString(36); };
  const norm = (x) => String(x == null ? '' : x).toLowerCase().replace(/ё/g, 'е').replace(/[‘’ʻʼ`´]/g, "'").replace(/[.,!?;:«»"“”()\-–—]/g, ' ').replace(/\s+/g, ' ').trim();
  // n kundan keyingi kunning boshi: takror ertalabdan ochiladi
  const dayAt = (ms, n) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); };

  // Xodim testni sinab ko'rganda xatolar yig'ilmaydi
  const on = () => !!(window.XP && XP.s && XP.save) && !(window.ZKAuth && ZKAuth.isStaff && ZKAuth.user && ZKAuth.isStaff());
  const M = () => XP.s.M || (XP.s.M = {});
  const act = () => Object.entries(M()).filter(([, r]) => r && r.it && !r.ok);
  const due = (now) => act().filter(([, r]) => r.d <= (now || Date.now())).sort((a, b) => a[1].d - b[1].d);

  // { uz, ru, en } bir xil bo'lsa bitta matn saqlanadi
  const slim = (o) => { if (!o || typeof o !== 'object') return o == null ? '' : String(o); const v = ['uz', 'ru', 'en'].map((l) => o[l]).filter(Boolean); if (!v.length || v.every((x) => x === v[0])) return String(v[0] || ''); const r = {}; ['uz', 'ru', 'en'].forEach((l) => { if (o[l]) r[l] = String(o[l]); }); return r; };
  function pack(x) {
    const it = { q: slim(x.q) };
    if (Array.isArray(x.o)) { if (x.o.length < 2 || !(x.a >= 0 && x.a < x.o.length)) return null; it.o = x.o.map(slim); it.a = x.a; if (it.o.some((v) => !tr(v))) return null; }
    else if (Array.isArray(x.t) && x.t.length) it.t = x.t.slice(0, 8).map((v) => String(v).slice(0, 200));
    else return null;
    if (!tr(it.q)) return null;
    if (x.i) it.i = slim(x.i);                                          // mashq ko'rsatmasi
    if (x.tf) it.tf = 1;
    if (x.say) { it.say = String(x.say); it.sl = x.sayLang || ''; }     // tinglash savoli (ovoz yozuvi saqlanmaydi, takrorda darsdan olinadi)
    if (/^g[678]$/.test(x.g || '')) { it.g = x.g; it.n = x.n; } else { it.tt = String(x.ttl || '').slice(0, 160); if (/^#[\w/-]+$/.test(x.href || '')) it.h = x.href; }
    if (x.e) { const e = slim(x.e); if (JSON.stringify(e).length < 700) it.e = e; }
    return JSON.stringify(it).length <= MAX_IT ? it : null;
  }
  const J = (v) => JSON.stringify(v);
  // Bitta so'zning turli ko'rinishdagi savollari (so'z → ma'no, ma'no → so'z, tinglash) — bitta yozuv
  const keyOf = (x, it) => hash(x.w ? 'w|' + norm(x.w) : [J(it.q), it.i ? J(it.i) : '', it.say || '', it.t ? it.t[0] : J(it.o[it.a]), it.g ? it.g + it.n : it.h || it.tt].join('|'));

  function trim() {
    const m = M(), old = Date.now() - KEEP_OK * DAY;
    Object.keys(m).forEach((k) => { const r = m[k]; if (!r || (r.ok ? r._u < old : !r.it)) delete m[k]; });
    const l = act().sort((a, b) => a[1]._u - b[1]._u); let len = J(m).length;
    while (l.length > MAX_N || (len > MAX_LEN && l.length)) { const [k, r] = l.shift(); len -= J(r).length + k.length + 4; delete m[k]; }
  }
  function miss(k, it, at) { const o = M()[k]; M()[k] = { _u: at, s: 0, d: dayAt(at, GAP[0]), w: ((o && o.w) || 0) + 1, it }; }
  function pass(k, now) {
    const r = M()[k], s = (r.s || 0) + 1;
    if (s < GAP.length) { M()[k] = Object.assign({}, r, { _u: now, s, d: dayAt(now, GAP[s]) }); return false; }
    M()[k] = { _u: now, ok: 1 }; XP.s.Mn = (Number(XP.s.Mn) || 0) + 1; return true;
  }
  // Test, o'yin yoki mashqdagi javob. To'g'ri javob faqat takror vaqti kelgan savolni oldinga suradi
  // (shu zahoti qayta ishlab, takrorni chetlab o'tib bo'lmaydi).
  function rec(x, ok) {
    try {
      if (!x || !on()) return;
      const it = pack(x); if (!it) return;
      const k = keyOf(x, it), now = Date.now(), r = M()[k];
      if (!ok) miss(k, it, now); else if (r && r.it && r.d <= now) pass(k, now); else return;
      trim(); XP.save();
    } catch (e) { console.warn('xato', e); }
  }
  // O'qituvchi testi: javoblar ochilgan natijadagi xatolar. Qayta chaqirilsa ham bir marta qo'shiladi (_u = natija vaqti).
  function importWrong(list, at) {
    if (!on() || !(at > Date.now() - IMPORT_DAYS * DAY)) return;
    let n = 0; at = Math.min(at, Date.now());
    list.forEach((x) => { const it = pack(x); if (!it) return; const k = keyOf(x, it), r = M()[k]; if (r && r._u >= at) return; miss(k, it, at); n++; });
    if (n) { trim(); XP.save(); }
  }

  const CSS = `
.zkm-top{display:flex;align-items:center;gap:20px 26px;flex-wrap:wrap}
.zkm-top>div:nth-child(2){flex:1 1 260px;min-width:0}
.zkm-n{flex:0 0 auto;display:grid;place-items:center;min-width:92px;height:92px;padding:0 14px;box-sizing:border-box;border-radius:26px;font:700 44px/1 var(--fh);color:#fff;background:linear-gradient(145deg,#c2410c,#9a3412)}
.zkm-n.ok{background:linear-gradient(145deg,#0f766e,#115e59)}
.zkm-top h2{margin:0 0 4px;font:700 clamp(20px,2.4vw,26px)/1.2 var(--fh);color:var(--zk-ink)}
#zkmB{scroll-margin-top:110px}.zkm-top h2:focus{outline:none!important}
.zkm-note{margin:16px 0 0;font-weight:600;color:var(--zk-ink)}
.zkm-top p{margin:0;color:var(--zk-muted);font-weight:600}
.zkm-st{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:16px 0}
.zkm-st .panel{margin:0;text-align:center;padding:16px 10px}
.zkm-st b{display:block;font:700 30px/1.1 var(--fh);color:var(--zk-ink)}
.zkm-st small{color:var(--zk-muted);font-weight:600}
.zkm-l{list-style:none;margin:0;padding:0}
.zkm-l li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:12px 0;border-top:1px solid var(--k-line)}
.zkm-l li:first-child{border-top:0}
.zkm-l b{font-weight:700;color:var(--zk-ink);overflow-wrap:anywhere}
.zkm-l small{display:block;color:var(--zk-muted);font-weight:600}
.zkm-l .when{font-weight:700;font-size:14px;color:var(--zk-muted);white-space:nowrap}
.zkm-l .when.now{color:#c2410c}html[data-theme="dark"] .zkm-l .when.now{color:#fdba74}
.zkm-i{margin:0 0 6px;color:var(--zk-muted);font-weight:600}
.zkm-in{display:flex;gap:10px;flex-wrap:wrap}
.zkm-in input{flex:1 1 220px;min-width:0;min-height:50px;box-sizing:border-box;padding:8px 16px;border-radius:14px;border:1.5px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.05);color:var(--zk-ink);font:700 18px var(--f)}
.zkm-in input:focus-visible{outline:3px solid var(--k-mint,#7ef5da);outline-offset:2px}
.zkm-in input.ok{border-color:#22c55e}.zkm-in input.bad{border-color:#ef4444}
.zkm-card{margin:0 0 18px}
.zkm-card .btn{flex:0 0 auto}
.zkm-card .zkm-n{min-width:60px;height:60px;border-radius:18px;font-size:28px}
.zkm-card h2{font-size:19px}
@media (max-width:560px){.zkm-st{gap:8px}.zkm-st b{font-size:24px}.zkm-top .btn{width:100%;justify-content:center}.zkm-l li{grid-template-columns:1fr}
.zkm-top{gap:14px 16px}.zkm-top>div:nth-child(2){flex-basis:180px}.zkm-n{min-width:72px;height:72px;font-size:34px;border-radius:20px}}`;
  function css() { if (window.ZKFx && ZKFx.css) ZKFx.css(); if (document.getElementById('zkmCss')) return; const s = document.createElement('style'); s.id = 'zkmCss'; s.textContent = CSS; document.head.appendChild(s); }

  const N = (n) => L3(`${n} ta savol`, `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'вопрос' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'вопроса' : 'вопросов'}`, `${n} question${n === 1 ? '' : 's'}`);
  function when(d) {
    const n = Math.round((dayAt(d, 0) - dayAt(Date.now(), 0)) / DAY);
    return n <= 0 ? L3('Bugun', 'Сегодня', 'Today') : n === 1 ? L3('Ertaga', 'Завтра', 'Tomorrow') : L3(`${n} kundan keyin`, `Через ${n} дн.`, `In ${n} days`);
  }
  const title = () => L3('Xatolar ustida ishlash', 'Работа над ошибками', 'Learn from mistakes');
  // Bosh sahifa, fan sahifasi va profildagi karta. Profilda doim, boshqa joyda faqat takror kutayotgan bo'lsa.
  function card(always) {
    if (!on()) return '';
    const d = due().length, w = act(); if (!d && !always) return ''; css();
    const next = w.length ? Math.min(...w.map(([, r]) => r.d)) : 0;
    return `<section class="wrap zkm-wrap" aria-label="${title()}"><div class="panel zkm-card zkm-top"><span class="zkm-n${d ? '' : ' ok'}" aria-hidden="true">${d || w.length || '✓'}</span>
      <div><h2>${title()}</h2><p>${d ? L3(`${N(d)} takrorlash vaqti keldi`, `Пора повторить: ${N(d)}`, `${N(d)} ready to review`) : w.length ? L3(`${N(w.length)} navbatda. Keyingi takror: ${when(next).toLowerCase()}`, `В очереди: ${N(w.length)}. Следующее повторение: ${when(next).toLowerCase()}`, `${N(w.length)} waiting. Next review: ${when(next).toLowerCase()}`) : L3('Testda xato qilgan savollaringiz shu yerga yig‘iladi', 'Здесь соберутся вопросы, в которых вы ошиблись', 'Questions you get wrong will be collected here')}</p></div>
      <a class="btn ${d ? 'pri' : 'sec'}" href="#xatolar">${d ? L3('Takrorlash', 'Повторить', 'Review') : L3('Ko‘rish', 'Открыть', 'Open')}</a></div></section>`;
  }
  // Sahifa chizilgach kartani joyiga qo'yadi
  function place(app, h) {
    if (!/^(home|me|kimyo|sinf\/\d+|s\/[a-z]+(\/\d+)?(\/topics)?|g[678])?$/.test(h)) return;
    if (app.querySelector('.zkm-card')) return;
    const html = card(h === 'me'); if (!html) return;
    const a = app.querySelector('.zkp, #sjSoon, .zk-home-row, .zk-sj-sec') || app.querySelector('.page-h'); if (!a) return;
    a.insertAdjacentHTML(a.matches('.zk-home-row, .zk-sj-sec') ? 'beforebegin' : 'afterend', html);
  }
  // Test natijasi ostidagi izoh
  const note = (n) => (n && on() ? `<p class="zkm-note">🔁 ${L3('Xato qilgan savollaringiz 2 kundan keyin takrorlash uchun chiqadi.', 'Вопросы с ошибками вернутся на повторение через 2 дня.', 'The questions you missed will come back for review in 2 days.')} <a href="#xatolar">${title()}</a></p>` : '');

  let sess = null; // { q: navbat, cur, fixed, wrong, done, total, view }
  // ctx: { title(it), prep(items), play(it), canPlay(it), home }
  function page(app, ctx, keep) {
    css(); if (!on()) { location.replace('#home'); return; }
    if (!keep) sess = null;
    app.innerHTML = `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${L3('Bosh sahifa', 'Главная', 'Home')}</a> / <a href="#me">${L3('Yutuqlarim', 'Мои успехи', 'My progress')}</a></div><h1>${title()}</h1><p>${L3('Xato qilgan so‘z va savollaringiz 2 kundan keyin, so‘ng yana bir haftadan keyin takrorlanadi.', 'Слова и вопросы с ошибками повторяются через 2 дня, а затем ещё раз через неделю.', 'Words and questions you missed come back after 2 days, then once more a week later.')}</p></div></div><div class="wrap" id="zkmB" style="padding-bottom:64px"></div>`;
    const host = app.querySelector('#zkmB');
    if (sess) draw(host, ctx); else overview(host, ctx);
  }
  const topic = (it, ctx) => (it.g ? ctx.title(it) : esc(it.tt));
  const link = (it) => (it.g ? `#${it.g}-${it.n}` : it.h || '');

  function overview(host, ctx) {
    const d = due(), all = act().sort((a, b) => a[1].d - b[1].d), okN = Number(XP.s.Mn) || 0;
    const head = d.length ? `<span class="zkm-n" aria-hidden="true">${d.length}</span><div><h2>${L3(`Bugun ${N(d.length)}ni takrorlaymiz`, `Сегодня повторим: ${N(d.length)}`, `${N(d.length)} to review today`)}</h2><p>${d.length > SESSION ? L3(`Bitta mashg‘ulotda ${SESSION} tadan`, `По ${SESSION} за одно занятие`, `${SESSION} at a time`) : L3('Har bir savol to‘g‘ri topilguncha qaytadi', 'Каждый вопрос вернётся, пока ответ не будет верным', 'Each question returns until you get it right')}</p></div><button type="button" class="btn pri" id="zkmGo">${L3('Boshlash', 'Начать', 'Start')}</button>`
      : all.length ? `<span class="zkm-n ok" aria-hidden="true">✓</span><div><h2>${L3('Bugun takrorlash yo‘q', 'На сегодня повторений нет', 'Nothing to review today')}</h2><p>${L3('Keyingi takror', 'Следующее повторение', 'Next review')}: ${when(all[0][1].d).toLowerCase()}</p></div>`
        : `<span class="zkm-n ok" aria-hidden="true">✓</span><div><h2>${L3('Takrorlanadigan xato yo‘q', 'Ошибок для повторения нет', 'No mistakes to review')}</h2><p>${L3('Test yoki mashqda xato qilsangiz, savol shu yerga tushadi.', 'Если ошибётесь в тесте или упражнении, вопрос появится здесь.', 'If you miss a question in a quiz or exercise, it will appear here.')}</p></div><a class="btn pri" href="#home">${L3('Fanlarga o‘tish', 'К предметам', 'Go to subjects')}</a>`;
    host.innerHTML = `<div class="panel zkm-top">${head}</div>
      <div class="zkm-st"><div class="panel"><b>${d.length}</b><small>${L3('bugun', 'сегодня', 'today')}</small></div><div class="panel"><b>${all.length - d.length}</b><small>${L3('navbatda', 'в очереди', 'waiting')}</small></div><div class="panel"><b>${okN}</b><small>${L3('o‘zlashtirildi', 'усвоено', 'mastered')}</small></div></div>
      ${all.length ? `<div class="panel"><h3 aria-level="2">${L3('Yig‘ilgan xatolar', 'Собранные ошибки', 'Collected mistakes')}</h3><ul class="zkm-l">${all.slice(0, 30).map(([, r]) => `<li><div><b>${r.it.say ? '🔊 ' : ''}${tr(r.it.q)}</b><small>${topic(r.it, ctx)}</small></div><span class="when${r.d <= Date.now() ? ' now' : ''}">${when(r.d)}</span></li>`).join('')}</ul>${all.length > 30 ? `<p class="zkm-i">${L3(`va yana ${all.length - 30} ta`, `и ещё ${all.length - 30}`, `and ${all.length - 30} more`)}</p>` : ''}</div>` : ''}`;
    const go = host.querySelector('#zkmGo'); if (go) go.onclick = () => { go.disabled = true; start(host, ctx); };
  }

  async function start(host, ctx) {
    let l = due().map(([k, r]) => ({ k, it: Object.assign({}, r.it) }));
    try { await ctx.prep(l.map((x) => x.it)); } catch (e) { }
    if (!host.isConnected) return;
    const mute = l.filter((x) => x.it.say && !ctx.canPlay(x.it)).length; // bu qurilmada ovozi yo'q — keyingi safarga qoladi
    l = l.filter((x) => !x.it.say || ctx.canPlay(x.it)).slice(0, SESSION);
    if (!l.length) { const p = host.querySelector('.zkm-top p'); if (p && mute) p.textContent = L3('Qolgan savollar tinglash uchun, bu qurilmada esa ovoz yo‘q. Boshqa qurilmadan kiring.', 'Остались вопросы на слух, но на этом устройстве нет голоса. Войдите с другого устройства.', 'Only listening questions are left, and this device has no voice. Try another device.'); return; }
    sess = { q: shuf(l), cur: null, right: 0, back: 0, mastered: 0, done: 0, total: l.length, xp: 0 };
    next(host, ctx);
  }
  function next(host, ctx) {
    const c = sess.q.shift(); sess.cur = c || null;
    if (c) { c.ans = null; c.ord = c.it.o ? (c.it.tf ? c.it.o.map((_, i) => i) : shuf(c.it.o.map((_, i) => i))) : null; c.spoken = false; }
    draw(host, ctx); const f = host.querySelector(c && c.it.t ? '#zkmI' : c ? '#trq' : 'h2'); if (f) { if (!c) { f.tabIndex = -1; f.style.setProperty('outline', 'none', 'important'); } f.focus({ preventScroll: true }); }
    host.scrollIntoView({ block: 'nearest' }); if (host.getBoundingClientRect().top < 0) window.scrollTo({ top: Math.max(0, host.getBoundingClientRect().top + scrollY - 110) });
  }
  function answer(host, ctx, val) {
    const c = sess.cur, ok = c.it.o ? val === c.it.a : c.it.t.some((v) => norm(v) === norm(val));
    c.ans = val; c.ok = ok;
    if (!c.tried) { // jadvalga faqat birinchi urinish ta'sir qiladi
      c.tried = true; const now = Date.now();
      if (M()[c.k] && M()[c.k].it) {
        if (ok) { if (pass(c.k, now)) sess.mastered++; } else miss(c.k, M()[c.k].it, now);
        XP.save();
      }
      if (ok) { sess.right++; sess.xp += 2; XP.add(2, title(), { silent: true }); } else sess.back++;
    }
    if (ok) sess.done++; else sess.q.push(c); // to'g'ri topilguncha navbat oxiriga qaytadi
    draw(host, ctx);
    const el = host.querySelector('.tr-run'); if (window.ZKFx && el) ZKFx.answer(el, ok);
    const an = document.getElementById('zkAnnounce'), fb = host.querySelector('.tr-fb'); if (an && fb) { an.textContent = ''; setTimeout(() => (an.textContent = fb.textContent), 40); }
    const n = host.querySelector('#zkmN'); if (n) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }
  }
  function draw(host, ctx) {
    const c = sess.cur; if (!c) return finish(host, ctx);
    const it = c.it, rv = c.ans != null, href = link(it);
    host.innerHTML = `<div class="panel tr-panel"><div class="tr-run">
      <div class="tr-top"><div class="tr-prog"><div style="width:${(100 * sess.done) / sess.total}%"></div></div><span>${sess.done} / ${sess.total}</span></div>
      <div class="tr-meta">${href ? `<a href="${href}" class="tr-topic">${topic(it, ctx)}</a>` : `<span class="tr-topic">${topic(it, ctx)}</span>`}</div>
      ${it.i ? `<p class="zkm-i">${tr(it.i)}</p>` : ''}
      <div class="tr-q" id="trq" tabindex="-1">${it.tf ? `<small>${L3('Ha yoki yo‘q?', 'Да или нет?', 'True or false?')}</small>` : ''}${tr(it.q)}${it.say ? ` <button type="button" class="zk-say tr-say" aria-label="${L3('Qayta tinglash', 'Прослушать ещё раз', 'Listen again')}"><span aria-hidden="true">🔊</span></button>` : ''}</div>
      ${it.o ? `<div class="tr-opts ${it.tf ? 'tf' : ''}" role="group" aria-labelledby="trq">${c.ord.map((k, j) => `<button type="button" data-k="${k}" class="${rv ? (k === it.a ? 'ok' : k === c.ans ? 'bad' : '') : ''}" ${rv ? 'aria-disabled="true"' : ''}><i>${it.tf ? (k ? '✗' : '✓') : 'ABCDEFGH'[j] || ''}</i><span>${tr(it.o[k])}</span></button>`).join('')}</div>`
        : `<form class="zkm-in"><input id="zkmI" class="${rv ? (c.ok ? 'ok' : 'bad') : ''}" aria-labelledby="trq" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="200" value="${esc(rv ? c.ans : '')}" ${rv ? 'readonly' : ''}>${rv ? '' : `<button class="btn pri">${L3('Tekshirish', 'Проверить', 'Check')}</button>`}</form>`}
      ${rv ? `<div class="tr-fb ${c.ok ? 'ok' : 'bad'}">${c.ok ? L3('To‘g‘ri!', 'Верно!', 'Correct!') : `${L3('Noto‘g‘ri. To‘g‘ri javob: ', 'Неверно. Правильный ответ: ', 'Not right. Correct answer: ')}<b>${it.o ? tr(it.o[it.a]) : esc(it.t[0])}</b>. ${L3('Bu savol birozdan keyin yana chiqadi.', 'Этот вопрос скоро появится снова.', 'This question will come back shortly.')}`}${it.e ? '<br>' + tr(it.e) : ''}</div>` : ''}
      <div class="tr-nav"><span></span>${rv ? `<button type="button" class="btn pri" id="zkmN">${sess.q.length ? L3('Keyingi savol', 'Следующий вопрос', 'Next question') : L3('Yakunlash', 'Завершить', 'Finish')}</button>` : ''}</div>
    </div></div>`;
    const sb = host.querySelector('.tr-say'); if (sb) { sb.onclick = () => ctx.play(it); if (!c.spoken) { c.spoken = true; setTimeout(() => { if (sb.isConnected) ctx.play(it); }, 250); } }
    if (!rv) {
      host.querySelectorAll('.tr-opts button').forEach((b) => (b.onclick = () => answer(host, ctx, +b.dataset.k)));
      const f = host.querySelector('.zkm-in'); if (f) f.onsubmit = (e) => { e.preventDefault(); const v = f.querySelector('input').value.trim(); if (v) answer(host, ctx, v); };
    }
    const n = host.querySelector('#zkmN'); if (n) n.onclick = () => next(host, ctx);
  }
  function finish(host, ctx) {
    const s = sess, left = due().length;
    host.innerHTML = `<div class="panel zkm-top"><span class="zkm-n ok" aria-hidden="true">${s.right}/${s.total}</span><div><h2>${s.back ? L3('Takrorlash tugadi', 'Повторение завершено', 'Review finished') : L3('Barakalla, hammasi to‘g‘ri!', 'Молодец, всё верно!', 'Well done, all correct!')}</h2>
      <p>${L3(`Birinchi urinishda ${s.right} tasi to‘g‘ri`, `С первой попытки верно: ${s.right}`, `${s.right} right on the first try`)}${s.xp ? ` · ⚡ +${s.xp} XP` : ''}${s.mastered ? ` · ${L3(`${s.mastered} tasi o‘zlashtirildi`, `усвоено: ${s.mastered}`, `${s.mastered} mastered`)}` : ''}</p>
      ${s.back ? `<p>${L3(`${N(s.back)} 2 kundan keyin yana chiqadi.`, `Через 2 дня вернётся: ${N(s.back)}.`, `${N(s.back)} will come back in 2 days.`)}</p>` : ''}</div>
      ${left ? `<button type="button" class="btn pri" id="zkmM">${L3(`Davom etish (${left})`, `Продолжить (${left})`, `Continue (${left})`)}</button>` : `<a class="btn pri" href="#home">${L3('Bosh sahifa', 'Главная', 'Home')}</a>`}</div>`;
    const m = host.querySelector('#zkmM'); if (m) m.onclick = () => { m.disabled = true; start(host, ctx); };
    if (!s.party) { s.party = true; if (!s.back && XP.confetti) XP.confetti(110); }
  }
  window.ZKMist = { rec, importWrong, due: () => (on() ? due().length : 0), card, place, page, note };
  try { window.dispatchEvent(new Event('zk:mist')); } catch (e) { } // app.js va exams.js shu paytda ulanadi
})();

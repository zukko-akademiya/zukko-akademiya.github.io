/* Zukko Akademiyasi — SINFLAR BELLASHUVI (oylik).
   Sinf birgalikda ball yig'adi: ball — shu oyda baholangan o'qituvchi testlari, uy vazifalari va jonli testlardagi
   to'g'ri javoblar (har bir testdan eng yaxshi urinish) — haftalik reyting bilan bir xil. Katta va kichik sinflar teng
   bo'lishi uchun o'rin o'quvchi boshiga to'g'ri keladigan ball bo'yicha; 1–4 va 5–11-sinflar alohida bellashadi.

   Hisoblash — xodim brauzerida (natijalarni faqat xodim o'qiy oladi), o'quvchilarga xulosa examAssign hujjati orqali
   boradi: yuqori darajadagi `mo` ('2026-12') va wk { ws: 0, st, mo, fin, cls, small, upd }. `wk` borligi uchun test ro'yxatlari,
   qo'ng'iroqcha, baholash va Telegram bot bu hujjatni test deb olmaydi; Firestore qoidalari o'zgarmaydi.
     mo_<oy>_<bosqich>_<bo'lak>_<xodim>  — joriy oy, har 6 soatda (o'qishlar soni tejaladi), eng yangisi ko'rsatiladi;
     mof_<oy>_<bosqich>_<bo'lak>         — yakuniy natija: yangi oyda saytni birinchi ochgan xodim yozadi, keyin o'zgarmaydi. */
(function () {
  'use strict';
  const FIRST = '2026-12'; // bellashuv shu oydan boshlanadi — undan oldingi oylar uchun g'olib e'lon qilinmaydi
  const MIN = 3; // bundan kam o'quvchili sinf bellashuvga kirmaydi (bitta o'quvchi «sinf» bo'lib yutib qo'ymasin)
  const HOUR = 36e5, TZ = 5 * HOUR; // oy chegarasi — Toshkent vaqti
  const K = () => window.ZKExam && ZKExam.kit;
  const L3 = (uz, ru, en) => K().l3(uz, ru, en);
  const esc = (s) => K().esc(s);
  const ST = ['pri', 'up'];

  /* ---------- Oy ---------- */
  const monthOf = (t) => new Date(t + TZ).toISOString().slice(0, 7);
  const startOf = (mo) => { const [y, m] = mo.split('-').map(Number); return Date.UTC(y, m - 1, 1) - TZ; };
  const shift = (mo, d) => { const [y, m] = mo.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + d, 1)).toISOString().slice(0, 7); };
  const NAMES = {
    uz: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
    ru: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  };
  const mName = (mo) => (NAMES[K().lang()] || NAMES.uz)[+mo.slice(5) - 1];
  const now = () => K().srvNow();
  const daysLeft = () => Math.max(1, Math.ceil((startOf(shift(monthOf(now()), 1)) - now()) / 864e5));

  /* ---------- Hisoblash ---------- */
  // O'quvchi balli: har bir testdan eng yaxshi urinish
  function points(results, mo) {
    const a = startOf(mo), b = startOf(shift(mo, 1)), best = {}, pts = {};
    results.forEach((r) => { if (!r || !(r.at >= a && r.at < b)) return; const k = r.aid + '|' + r.uid; if (!best[k] || (r.correct || 0) > (best[k].correct || 0)) best[k] = r; });
    Object.values(best).forEach((r) => { pts[r.uid] = (pts[r.uid] || 0) + (r.correct || 0); });
    return pts;
  }
  function board(users, results, mo, stageOf) {
    const pts = points(results, mo), by = {}, out = { pri: { cls: [], small: [] }, up: { cls: [], small: [] } };
    users.forEach((u) => {
      if ((u.role && u.role !== 'student') || u.status === 'pending' || u.disabled) return;
      const st = stageOf(u.cls); if (!st) return;
      const c = (by[st + '|' + u.cls] = by[st + '|' + u.cls] || { st, cl: u.cls, n: 0, a: 0, s: 0 }), p = pts[u.id] || 0;
      c.n++; c.s += p; if (p > 0) c.a++;
    });
    Object.values(by).forEach((c) => { if (c.n < MIN) out[c.st].small.push(c.cl); else out[c.st].cls.push({ cl: c.cl, n: c.n, a: c.a, s: c.s }); });
    ST.forEach((s) => {
      const l = out[s].cls, cmp = (x, y) => y.s / y.n - x.s / x.n || y.a / y.n - x.a / x.n;
      l.sort((x, y) => cmp(x, y) || String(x.cl).localeCompare(String(y.cl), undefined, { numeric: true }));
      // Ball ham, faollik ham teng bo'lsa — bir xil o'rin (ikki g'olib bo'lishi mumkin). Ball yo'q sinfda o'rin yo'q (0).
      l.forEach((c, i) => { c.avg = Math.round((c.s / c.n) * 10) / 10; c.r = !c.s ? 0 : i && !cmp(l[i - 1], c) ? l[i - 1].r : i + 1; });
      out[s].cls = l.slice(0, 60);
    });
    return out;
  }

  /* ---------- E'lon (xodim brauzeri) ---------- */
  let last = Date.now() - 9 * 60000; // birinchi tekshiruv — sayt ochilgandan ~1 daqiqa keyin
  const flag = (mo) => 'zk_cup_fin_' + mo;
  async function publish(force) {
    const k = K(), a = k.A(); if (!a || !a.user || !a.isStaff()) return;
    if (!force && Date.now() - last < 10 * 60000) return; last = Date.now();
    const b = k.B(), me = a.user, t = now(), cur = monthOf(t), prev = shift(cur, -1);
    const docs = await b.list('examAssign', 'mo', cur);
    const stale = force || !docs.length || t - Math.max(...docs.map((d) => (d.wk && d.wk.upd) || 0)) > 6 * HOUR;
    let done = true; try { done = prev < FIRST || localStorage.getItem(flag(prev)) === '1'; } catch (e) { }
    const old = done ? [] : await b.list('examAssign', 'mo', prev);
    const need = done ? [] : ST.filter((s) => !old.some((d) => d.wk && d.wk.fin && d.wk.st === s));
    if (stale || need.length) {
      const users = (await b.list('users', 'role', 'student')).filter((u) => u.status !== 'pending' && !u.disabled);
      const res = await b.query('examResults', 'at', '>=', startOf(need.length ? prev : cur));
      const write = async (mo, st, fin, bd) => {
        const ids = users.filter((u) => k.stageOf(u.cls) === st).map((u) => u.id);
        for (let c = 0; c * 300 < ids.length; c++) {
          const id = fin ? `mof_${mo}_${st}_${c}` : `mo_${mo}_${st}_${c}_${me.uid}`;
          await b.put('examAssign', id, { owner: me.uid, ownerName: me.name || me.login || '', title: 'Sinflar bellashuvi', subj: '', topic: '', level: 'm', nq: 0, dur: 1, tries: 1, start: new Date(startOf(mo)), end: new Date(startOf(shift(mo, 1))), cls: st, uids: ids.slice(c * 300, c * 300 + 300), vmap: {}, vars: [{ qs: [] }], reveal: false, board: { on: false }, mo, wk: { ws: 0, st, mo, fin, cls: bd[st].cls, small: bd[st].small, upd: t }, created: b.NOW });
        }
      };
      if (need.length) {
        const bd = board(users, res, prev, k.stageOf);
        for (const s of need) if (bd[s].cls.some((c) => c.r === 1)) {
          // Ikki xodim bir vaqtda yozsa, ikkinchisiga qoidalar ruxsat bermaydi — birinchi e'lon qoladi
          try { await write(prev, s, true, bd); } catch (e) { if (!e || e.code !== 'permission-denied') throw e; }
        }
      }
      if (stale) { const bd = board(users, res, cur, k.stageOf); for (const s of ST) await write(cur, s, false, bd); }
    }
    if (!done) {
      try { localStorage.setItem(flag(prev), '1'); } catch (e) { }
      for (const d of old) if (d.owner === me.uid && !(d.wk && d.wk.fin)) await b.del('examAssign', d.id).catch(() => { }); // oraliq nusxa endi kerak emas
    }
  }
  const tick = () => publish(false).catch((e) => console.warn('cup', e));

  /* ---------- Ko'rinish ---------- */
  function css() {
    if (document.getElementById('cupCss')) return;
    const s = document.createElement('style'); s.id = 'cupCss';
    s.textContent = `
.cup-win{display:flex;align-items:center;gap:16px;padding:14px 18px;border-radius:20px;margin:10px 0;border:1px solid rgba(202,138,4,.4);background:linear-gradient(120deg,rgba(250,204,21,.26),rgba(250,204,21,.07))}
.cup-win img,.cup-strip img{width:56px;height:56px;object-fit:contain;flex:none}.cup-win>div{min-width:0}.cup-win small{display:block;color:var(--zk-muted,#5b6472);font-weight:600}.cup-win b{display:block;font-size:1.35rem;line-height:1.25;overflow-wrap:anywhere}.cup-win span{font-size:.92rem}
.cup-l{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}
.cup-l li{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:2px 10px;align-items:center;padding:9px 12px;border-radius:14px;background:var(--soft,rgba(120,130,150,.09))}
.cup-l li.me{outline:2px solid var(--sjc,var(--brand,#0f766e));outline-offset:-2px}
.cup-r{text-align:center;font-weight:800}.cup-c{font-weight:700;overflow-wrap:anywhere}.cup-c small{font-weight:600;color:var(--zk-muted,#5b6472)}.cup-v{text-align:right;font-weight:800;white-space:nowrap}
.cup-b{grid-column:2/-1;height:8px;border-radius:99px;background:var(--zk-track,rgba(120,130,150,.2));overflow:hidden}.cup-b i{display:block;height:100%;border-radius:99px;background:var(--sjc,#0f9f8f)}.cup-l li.first .cup-b i{background:#e0a80d}
.cup-m{grid-column:2/-1;font-size:.86rem;color:var(--zk-muted,#5b6472)}
.cup-me{font-weight:600;margin:10px 0 0}.cup-old{margin:12px 0 0;font-size:.92rem}.cup-old summary{cursor:pointer;font-weight:600;padding:6px 0}.cup-old ul{margin:4px 0;padding-left:20px}
.cup-strip{display:flex;align-items:center;gap:14px;padding:14px 18px;margin:0 0 16px;border-radius:24px;border:1px solid var(--zk-hair,rgba(120,130,150,.25));background:var(--zk-surface-2,#fff);color:var(--zk-ink,inherit);text-decoration:none;box-shadow:var(--zk-lift,none)}
.cup-strip.win{border-color:rgba(202,138,4,.45);background:linear-gradient(120deg,rgba(250,204,21,.24),rgba(250,204,21,.05)),var(--zk-surface-2,#fff)}
.cup-strip>span{flex:1;min-width:0}.cup-strip small{display:block;font-weight:600;color:var(--zk-muted,#5b6472)}.cup-strip b{display:block;font-size:1.1rem;line-height:1.3;overflow-wrap:anywhere}.cup-strip svg{width:20px;height:20px;flex:none}
@media(max-width:640px){.cup-win img,.cup-strip img{width:44px;height:44px}.cup-win{padding:12px 14px;gap:12px}.cup-strip{border-radius:20px;padding:12px 14px}}`;
    document.head.appendChild(s);
  }
  const TROPHY = '<img src="assets/ikonkalar/trophy.webp" width="56" height="56" alt="" decoding="async">';
  const winners = (w) => (w && w.cls ? w.cls.filter((c) => c.r === 1) : []);
  const wNames = (w) => winners(w).map((c) => c.cl).join(', ');
  const perPupil = (c) => L3(`o‘quvchi boshiga ${c.avg} ball`, `в среднем ${c.avg} на ученика`, `${c.avg} points per student`);
  const place = (r) => L3(`${r}-o‘rin`, `${r}-е место`, `place ${r}`);
  const winTitle = (mo) => L3(`${mName(mo)} oyining g‘olib sinfi`, `Класс-победитель, ${mName(mo).toLowerCase()}`, `Winning class of ${mName(mo)}`);
  function winHtml(w, mo, my) {
    const l = winners(w); if (!l.length) return '';
    return `<div class="cup-win">${TROPHY}<div><small>${winTitle(mo)}</small><b>${esc(wNames(w))}${l.some((c) => c.cl === my) ? ` ${L3('— sizning sinfingiz!', '— ваш класс!', '— your class!')}` : ''}</b><span>${perPupil(l[0])} · ${L3('jami', 'всего', 'total')} ${l[0].s}</span></div></div>`;
  }
  function listHtml(w, my) {
    if (!w || !w.cls || !w.cls.length) return `<p class="ex-mut">${L3('Hali ma’lumot yo‘q.', 'Пока нет данных.', 'No data yet.')}</p>`;
    const mx = Math.max(0.1, ...w.cls.map((c) => c.avg));
    return `<ol class="cup-l">${w.cls.map((c) => `<li class="${c.cl === my ? 'me' : ''} ${c.r === 1 ? 'first' : ''}"><span class="cup-r">${c.r ? K().MEDAL[c.r - 1] || c.r : '–'}</span><span class="cup-c">${esc(c.cl)}${c.cl === my ? ` <small>${L3('(sizning sinf)', '(ваш класс)', '(your class)')}</small>` : ''}</span><span class="cup-v">${c.avg}</span><span class="cup-b" aria-hidden="true"><i style="width:${Math.round((100 * c.avg) / mx)}%"></i></span><span class="cup-m">${L3(`jami ${c.s} ball · ${c.a}/${c.n} o‘quvchi qatnashdi`, `всего ${c.s} · участвовали ${c.a} из ${c.n}`, `${c.s} points in total · ${c.a}/${c.n} took part`)}</span></li>`).join('')}</ol>`;
  }
  const NOTE = () => L3('Ball — shu oyda baholangan o‘qituvchi testlari va uy vazifalaridagi to‘g‘ri javoblar (har biridan eng yaxshi urinish). O‘rin o‘quvchi boshiga ball bo‘yicha, shuning uchun katta va kichik sinflar teng sharoitda.',
    'Баллы — верные ответы в тестах учителя и домашних заданиях, проверенных в этом месяце (лучшая попытка в каждом). Место определяется по баллам на одного ученика, поэтому большие и маленькие классы в равных условиях.',
    'Points are correct answers in teacher tests and homework graded this month (best attempt for each). Places go by points per student, so large and small classes compete on equal terms.');
  const updated = (w) => (w && w.upd ? L3(`Yangilangan: ${K().fmtD(w.upd)}`, `Обновлено: ${K().fmtD(w.upd)}`, `Updated: ${K().fmtD(w.upd)}`) : '');

  /* ---------- O'quvchi ---------- */
  function mine() {
    const k = K(), a = k && k.A(); if (!a || !a.user || a.isStaff()) return null;
    const my = a.user.cls, st = k.stageOf(my); if (!st) return null;
    const cur = monthOf(now()), all = k.S2.wk.map((x) => x.wk).filter((w) => w.mo && w.st === st);
    const live = all.filter((w) => w.mo === cur && !w.fin).sort((x, y) => (y.upd || 0) - (x.upd || 0))[0] || null;
    const seen = {}, past = all.filter((w) => w.fin && w.mo < cur && !seen[w.mo] && (seen[w.mo] = 1)).sort((x, y) => (x.mo < y.mo ? 1 : -1));
    const win = past[0] && past[0].mo === shift(cur, -1) && winners(past[0]).length ? past[0] : null;
    return { my, st, cur, live, past, win, me: live && live.cls.find((c) => c.cl === my), pts: points(Object.values(k.S2.res), cur)[a.user.uid] || 0 };
  }
  function student() {
    const m = mine(); if (!m) return ''; css();
    const small = m.live && (m.live.small || []).includes(m.my);
    const old = m.past.filter((w) => w !== m.win);
    return `<section class="ex-board" id="cupMine"><h3>${L3('🏫 Sinflar bellashuvi', '🏫 Соревнование классов', '🏫 Class competition')} — ${mName(m.cur)}</h3>
      <p class="ex-mut">${esc(ZKSubjects.stageName(m.st, K().lang()))} · ${L3(`oy tugashiga ${daysLeft()} kun`, `до конца месяца, дней: ${daysLeft()}`, `days left this month: ${daysLeft()}`)}</p>
      ${m.win ? winHtml(m.win, m.win.mo, m.my) : ''}
      ${small ? `<p class="cup-me">${L3(`Sinfingizda ${MIN} tadan kam o‘quvchi bor, shuning uchun u bellashuvga kirmaydi.`, `В вашем классе меньше ${MIN} учеников, поэтому он не участвует.`, `Your class has fewer than ${MIN} students, so it is not in the competition.`)}</p>`
        : `<p class="cup-me">${L3(`Sinfingizga qo‘shgan hissangiz: ${m.pts} ball`, `Ваш вклад в класс, баллов: ${m.pts}`, `Your points for the class: ${m.pts}`)}</p>`}
      ${m.live ? listHtml(m.live, m.my) : `<p class="ex-mut">${L3('Bu oy reytingi hali hisoblanmagan. O‘qituvchi saytga kirgach chiqadi.', 'Рейтинг этого месяца ещё не посчитан. Он появится, когда учитель зайдёт на сайт.', 'This month’s ranking is not ready yet. It appears once a teacher opens the site.')}</p>`}
      <p class="ex-mut">${NOTE()} ${updated(m.live)}</p>
      ${old.length ? `<details class="cup-old"><summary>${L3('Oldingi oylar g‘oliblari', 'Победители прошлых месяцев', 'Previous winners')}</summary><ul>${old.map((w) => `<li>${mName(w.mo)} ${w.mo.slice(0, 4)}: <b>${esc(wNames(w))}</b></li>`).join('')}</ul></details>` : ''}</section>`;
  }
  // Bosh sahifa va fan sahifasidagi tasma: yangi e'lon qilingan g'olib (10 kun) yoki sinfning hozirgi o'rni
  function fill() {
    const els = document.querySelectorAll('[data-zk-cup]'); if (!els.length) return;
    let h = ''; const m = K() ? mine() : null;
    if (m) {
      const box = (cls, small, b) => `<a class="cup-strip ${cls}" href="#exams">${TROPHY}<span><small>${small}</small><b>${b}</b></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>`;
      const own = m.win && winners(m.win).some((c) => c.cl === m.my);
      if (m.win && now() - m.win.upd < 10 * 864e5) h = box('win', winTitle(m.win.mo), own ? L3(`Tabriklaymiz! Sizning sinfingiz, ${esc(m.my)}`, `Поздравляем! Ваш класс, ${esc(m.my)}`, `Congratulations! Your class, ${esc(m.my)}`) : esc(wNames(m.win)));
      else if (m.me) h = box('', `${L3('Sinflar bellashuvi', 'Соревнование классов', 'Class competition')} · ${mName(m.cur)}`, m.me.r ? `${esc(m.my)}: ${place(m.me.r)}, ${perPupil(m.me)}` : L3(`${esc(m.my)}: birinchi ballni siz olib keling`, `${esc(m.my)}: принесите классу первые баллы`, `${esc(m.my)}: score the first points for your class`));
    }
    if (h) css();
    els.forEach((e) => { if (e._h !== h) { e._h = h; e.innerHTML = h; } });
  }
  // Qo'ng'iroqcha: g'olib e'lon qilinganda bir marta
  const notice = () => { const m = K() ? mine() : null; if (!m || !m.win) return null; css(); return { key: 'cup_' + m.win.mo, html: winHtml(m.win, m.win.mo, m.my) }; };

  /* ---------- O'qituvchi ---------- */
  async function teacher(body, mo0, force) {
    css();
    const k = K(), b = k.B(), cur = monthOf(now()), prev = shift(cur, -1), mo = mo0 || cur, isCur = mo === cur;
    const get = async () => { const l = (await b.list('examAssign', 'mo', mo)).filter((d) => d.wk && !!d.wk.fin === !isCur).sort((x, y) => (y.wk.upd || 0) - (x.wk.upd || 0)); return { pri: l.find((d) => d.wk.st === 'pri'), up: l.find((d) => d.wk.st === 'up') }; };
    let d;
    try {
      if (force) await publish(true);
      d = await get(); const x = d.pri || d.up;
      if (!force && (isCur ? !x || now() - x.wk.upd > HOUR : !x && mo === prev)) { await publish(true); d = await get(); }
    } catch (e) { if (body.isConnected) body.innerHTML = `<p class="ex-err">${L3('Yuklanmadi:', 'Не загрузилось:', 'Could not load:')} ${esc(e.code || e.message)}</p>`; return; }
    if (!body.isConnected) return;
    const w = { pri: d.pri && d.pri.wk, up: d.up && d.up.wk }, any = w.pri || w.up;
    const sec = (s) => { const x = w[s], ok = x && x.cls.some((c) => c.r);
      return `<section class="ex-board cup-${s}"><h3>${esc(ZKSubjects.stageName(s, k.lang()))}</h3>${!isCur && x ? winHtml(x, mo) : ''}${x && x.cls.length ? listHtml(x) : `<p class="ex-mut">${isCur ? L3('Bu bosqichda bellashadigan sinf yo‘q.', 'На этой ступени нет участвующих классов.', 'No competing classes at this stage.') : L3('Bu oyda natija yo‘q.', 'В этом месяце результатов нет.', 'No results for this month.')}</p>`}${x && x.small && x.small.length ? `<p class="ex-mut">${L3(`${MIN} tadan kam o‘quvchi, bellashuvdan tashqari:`, `Меньше ${MIN} учеников, вне конкурса:`, `Fewer than ${MIN} students, not competing:`)} ${esc(x.small.join(', '))}</p>` : ''}${!isCur && ok ? `<button class="btn sec sm" data-cert="${s}">${L3('🎖 Sinf yorliqlari (1–3-o‘rin)', '🎖 Грамоты классам (1–3 места)', '🎖 Class certificates (places 1–3)')}</button>` : ''}</section>`; };
    body.innerHTML = `<div class="ex-acts wk-nav">${mo > FIRST ? `<button class="btn sec sm" data-mo="${shift(mo, -1)}">← ${mName(shift(mo, -1))}</button>` : ''}<b>${mName(mo)} ${mo.slice(0, 4)}</b>${isCur ? `<span class="ex-st on">${L3(`${daysLeft()} kun qoldi`, `осталось дней: ${daysLeft()}`, `days left: ${daysLeft()}`)}</span><button class="btn sec sm" data-ref>${L3('↻ Hozir yangilash', '↻ Обновить', '↻ Refresh now')}</button>` : `<button class="btn sec sm" data-mo="${shift(mo, 1)}">${mName(shift(mo, 1))} →</button>`}</div>
      <p class="ex-mut">${NOTE()} ${L3('G‘olib keyingi oyning boshida o‘zi e’lon qilinadi va o‘quvchilarga ko‘rinadi.', 'Победитель объявляется автоматически в начале следующего месяца, ученики это увидят.', 'The winner is announced to students automatically at the start of the next month.')} ${updated(any)}</p>
      <div class="wk-two">${ST.map(sec).join('')}</div>`;
    body.querySelectorAll('[data-mo]').forEach((x) => { x.onclick = () => teacher(body, x.dataset.mo); });
    const rf = body.querySelector('[data-ref]'); if (rf) rf.onclick = () => { rf.disabled = true; teacher(body, mo, true); };
    body.querySelectorAll('[data-cert]').forEach((x) => { x.onclick = () => {
      const y = mo.slice(0, 4), when = L3(`${y}-yil ${mName(mo).toLowerCase()} oyidagi`, `(${mName(mo).toLowerCase()} ${y})`, `(${mName(mo)} ${y})`);
      k.certSheets({ ownerName: (k.A().user || {}).name || '' }, w[x.dataset.cert].cls.filter((c) => c.r >= 1 && c.r <= 3).map((c) => ({ n: c.cl, i: c.r - 1, tx: L3(`${when} «Sinflar bellashuvi»da ${perPupil(c)} to‘plab`, `В «Соревновании классов» ${when}: ${perPupil(c)}.`, `In the Class competition ${when}, with ${perPupil(c)},`) })));
    }; });
  }

  window.addEventListener('zk:exam', fill);
  window.ZKCup = { tick, teacher, student, fill, notice, _board: board, _monthOf: monthOf, _startOf: startOf, _shift: shift };
  if (K()) { K().refresh(); fill(); } // bu fayl sahifadan keyin yuklanadi — ochiq sahifani to'ldiramiz
})();

/* Zukko — o'qituvchi uchun sinf tahlili («Testlar va uy vazifalari» → «📈 Sinf tahlili»).
 * Qaysi mavzuda ko'p xato qilingan, kim orqada qolayotgani, eng qiyin savollar; chop etish / PDF.
 * Manba — o'qituvchi yuborgan testlar, uy vazifalari va jonli testlar (administrator — hammaniki).
 * Hisob-kitob: lib/class-report.js. Yangi kolleksiya yoki qoida yo'q. Fayl faqat shu bo'lim ochilganda yuklanadi. */
(function () {
  const C = window.ZKClassCalc, X = window.ZKExam._kit, { esc, fx, l3, subjName } = X;
  const A = () => window.ZKAuth, B = () => ZKAuth.backend;
  const DAY = 864e5;
  const st = { uid: '', cls: null, subj: '', days: 30, data: null, res: {}, att: {} };
  const L = () => ({
    cls: l3('Sinf', 'Класс', 'Class'), subj: l3('Fan', 'Предмет', 'Subject'), all: l3('Barcha fanlar', 'Все предметы', 'All subjects'), per: l3('Davr', 'Период', 'Period'),
    d7: l3('Oxirgi 7 kun', 'Последние 7 дней', 'Last 7 days'), d30: l3('Oxirgi 30 kun', 'Последние 30 дней', 'Last 30 days'), d90: l3('Oxirgi 90 kun', 'Последние 90 дней', 'Last 90 days'), d0: l3('Butun davr', 'За всё время', 'All time'),
    pdf: l3('🖨 PDF / chop etish', '🖨 PDF / печать', '🖨 PDF / print'), re: l3('↻ Yangilash', '↻ Обновить', '↻ Refresh'), load: l3('Yuklanmoqda…', 'Загрузка…', 'Loading…'),
    kAvg: l3("O'rtacha natija", 'Средний результат', 'Average result'), kDone: l3('Bajarilgan topshiriqlar', 'Выполнено заданий', 'Work completed'), kBeh: l3('Orqada qolayotganlar', 'Отстают', 'Falling behind'), kWorks: l3('Yuborilgan topshiriqlar', 'Отправлено заданий', 'Work assigned'),
    tH: l3("Ko'p xato qilingan mavzular", 'Темы с наибольшим числом ошибок', 'Topics with the most mistakes'), tP: l3("Foiz — shu mavzudagi savollarning qancha qismi xato yechilgan yoki javobsiz qolgan.", 'Процент — доля вопросов темы с неверным ответом или без ответа.', 'The percentage is the share of questions answered wrongly or left blank.'),
    err: l3('xato', 'ошибок', 'wrong'), weak: l3('Natijasi past:', 'Низкий результат:', 'Low result:'), more: l3('Barcha mavzular', 'Все темы', 'All topics'),
    bH: l3("Orqada qolayotgan o'quvchilar", 'Отстающие ученики', 'Students falling behind'), bP: l3(`Natijasi ${C.LOW}% dan past, ${C.MISSED} va undan ko'p topshiriqni bajarmagan yoki natijasi ${C.DROP}% dan ko'p tushgan o'quvchilar.`, `Ученики с результатом ниже ${C.LOW}%, с ${C.MISSED} и более невыполненными заданиями или с падением результата более чем на ${C.DROP}%.`, `Students averaging below ${C.LOW}%, with ${C.MISSED} or more missed tasks, or whose results dropped by more than ${C.DROP}%.`),
    bNone: l3("Orqada qolayotgan o'quvchi yo'q.", 'Отстающих нет.', 'Nobody is falling behind.'), wt: l3('Qiyin mavzulari:', 'Трудные темы:', 'Weak topics:'),
    qH: l3('Eng qiyin savollar', 'Самые трудные вопросы', 'Hardest questions'), qC: l3("Ko'p tanlangan xato javob:", 'Частый неверный ответ:', 'Most common wrong answer:'), qI: l3('(rasmli savol)', '(вопрос с картинкой)', '(picture question)'),
    aH: l3("Barcha o'quvchilar", 'Все ученики', 'All students'), nm: l3("O'quvchi", 'Ученик', 'Student'), av: l3("O'rtacha", 'Средний', 'Average'), dn: l3('Bajardi', 'Выполнено', 'Completed'), ms: l3('Bajarmadi', 'Не выполнено', 'Missed'), wk: l3('Eng qiyin mavzusi', 'Самая трудная тема', 'Weakest topic'),
    none: l3("Bu davrda sinfga test yoki uy vazifasi yuborilmagan.", 'За этот период классу не отправляли тестов и домашних заданий.', 'No tests or homework were sent to this class in this period.'), noRes: l3('Topshiriq yuborilgan, lekin hali hech kim yakunlamagan.', 'Задания отправлены, но пока никто не завершил.', 'Work has been assigned, but nobody has finished yet.'),
    never: l3("Hali test yoki uy vazifasi yuborilmagan. Birinchi natijalar kelgach, sinf tahlili shu yerda chiqadi.", 'Тесты и домашние задания ещё не отправлены. Анализ появится здесь после первых результатов.', 'No tests or homework have been sent yet. The analysis appears here once the first results arrive.'),
    rep: l3('Sinf tahlili', 'Анализ класса', 'Class analysis'), tch: l3("O'qituvchi", 'Учитель', 'Teacher'), date: l3('Sana', 'Дата', 'Date'), hint: l3("Chop etish oynasida «PDF sifatida saqlash»ni tanlang.", 'В окне печати выберите «Сохранить как PDF».', 'Choose “Save as PDF” in the print window.'), close: l3('Yopish', 'Закрыть', 'Close'),
  });
  const people = (n) => l3(`${n} o'quvchi`, `${n} уч.`, n === 1 ? '1 student' : `${n} students`);
  const why = (x) => x.why.map((w) => ({
    none: [l3(`hech bir topshiriqni bajarmagan (${x.missed} ta)`, `не выполнил(а) ни одного задания (${x.missed})`, `completed none of ${x.missed} tasks`), 'r'],
    low: [l3(`o'rtacha ${x.avg}%`, `средний ${x.avg}%`, `average ${x.avg}%`), x.avg < 50 ? 'r' : 'y'],
    missed: [l3(`${x.missed} ta topshiriq bajarilmagan`, `не выполнено заданий: ${x.missed}`, `${x.missed} tasks missed`), 'y'],
    drop: [l3(`natijasi ${x.drop}% tushgan`, `результат упал на ${x.drop}%`, `result down ${x.drop}%`), 'y'],
  }[w]));
  const chips = (x) => why(x).map(([t, c]) => `<span class="ex-pct ex-${c}">${esc(t)}</span>`).join(' ');
  // Uzun ro'yxat: eng past 8 kishi, qolganlari soni bilan
  const few = (a, f) => a.slice(0, 8).map(f).join(', ') + (a.length > 8 ? l3(` va yana ${a.length - 8} kishi`, ` и ещё ${a.length - 8}`, ` and ${a.length - 8} more`) : '');
  const cut = (s, n) => (String(s).length > n ? String(s).slice(0, n - 1).trimEnd() + '…' : String(s));

  function css() {
    if (document.getElementById('caCss')) return; const s = document.createElement('style'); s.id = 'caCss';
    s.textContent = `.ca-f{align-items:flex-end}.ca-f label{max-width:260px}.ca-f .ex-acts{margin:0}
.ca-two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}@media(max-width:900px){.ca-two{grid-template-columns:minmax(0,1fr)}}.ca-two>*{min-width:0;margin:0!important}
.ca-l{list-style:none;margin:10px 0 0;padding:0}.ca-l>li{padding:11px 0;border-top:1px solid var(--line,#e5e7eb)}.ca-l>li:first-child{border-top:0}
.ca-h{display:flex;gap:10px;justify-content:space-between;align-items:baseline}.ca-h b{min-width:0;overflow-wrap:anywhere}.ca-h span{flex:none;font-weight:700;font-variant-numeric:tabular-nums}
.ca-bar{display:block;height:8px;border-radius:8px;background:var(--line,#e5e7eb);overflow:hidden;margin:7px 0 5px}.ca-bar i{display:block;height:100%;border-radius:8px;background:var(--ex-r)}
.ca-l p{margin:3px 0;overflow-wrap:anywhere}.ca-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.ca-chips .ex-pct{white-space:normal}.ca-more summary{cursor:pointer;padding:12px 0;font-weight:700}
.ca-sec{margin-top:16px}.ca-tbl td:first-child{white-space:normal;min-width:130px}.ca-tbl td:last-child{white-space:normal;min-width:160px}
.ca-sheet{box-sizing:border-box;width:min(794px,100%);background:#fff;color:#12282a;padding:34px 38px;border-radius:6px;font:400 13px/1.45 Inter,system-ui,sans-serif}
.ca-sheet *{color:inherit}.ca-top{display:flex;gap:14px;align-items:center;border-bottom:2px solid #00555a;padding-bottom:12px}.ca-top img{height:46px;width:auto}.ca-top h1{font:700 22px/1.2 Inter,system-ui,sans-serif;margin:0;-webkit-text-fill-color:#12282a}.ca-top p{margin:2px 0 0}
.ca-k{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}.ca-k div{border:1px solid #cfdcda;border-radius:8px;padding:8px 10px}.ca-k b{display:block;font-size:18px}.ca-k span{font-size:11.5px;color:#4d6062}
.ca-sheet h2{font:700 15px/1.3 Inter,system-ui,sans-serif;margin:18px 0 6px;-webkit-text-fill-color:#12282a;break-after:avoid}.ca-sheet table{width:100%;border-collapse:collapse}.ca-sheet th,.ca-sheet td{text-align:left;vertical-align:top;padding:5px 6px;border-bottom:1px solid #d9e3e1;overflow-wrap:anywhere}.ca-sheet th{font-size:11.5px;color:#4d6062!important;background:#f1f6f5!important;border-bottom-color:#8fa5a3}.ca-sheet td{color:#12282a!important;background:none!important}.ca-tp td:first-child{width:38%}.ca-sheet .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.ca-sheet tr{break-inside:avoid}.ca-sheet thead{display:table-header-group}.ca-sheet small{color:#4d6062;font-size:11.5px}
@media(max-width:640px){.ca-sheet{padding:20px 14px}.ca-k{grid-template-columns:1fr 1fr}.ca-f label{max-width:none}}
@media print{.ca-sheet{width:auto;padding:0;border-radius:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.ca-k{grid-template-columns:repeat(4,1fr)}}`;
    document.head.appendChild(s);
  }

  /* ---------- Ma'lumot ---------- */
  async function loadBase() {
    const a = A(), [users, assigns] = await Promise.all([B().list('users', 'role', 'student'), a.isAdmin() ? B().list('examAssign') : B().list('examAssign', 'owner', a.user.uid)]);
    st.data = { users: users.filter((u) => u.status !== 'pending' && !u.disabled), assigns: assigns.filter((x) => !x.wk) };
    st.res = {}; st.att = {};
  }
  // Faqat kerakli topshiriqlarning natijalari o'qiladi va xotirada qoladi (bepul tarifdagi o'qishlar tejaladi)
  async function loadResults(list, ids) {
    await Promise.all(list.map(async (as) => {
      if (st.res[as.id]) return;
      let rs = await B().list('examResults', 'aid', as.id);
      const has = new Set(rs.map((r) => r.id)), whoDone = new Set(rs.map((r) => r.uid));
      // Natijasi yo'q o'quvchi bor: ishlagan-u hali baholanmagan bo'lishi mumkin — «bajarmagan» deb yozilmasin
      if (!as.live && (as.uids || []).some((u) => ids.has(u) && !whoDone.has(u))) {
        const atts = (await B().list('examAttempts', 'aid', as.id)).filter((t) => !has.has(t.id));
        atts.forEach((t) => { st.att[as.id + '|' + t.uid] = true; });
        if (atts.length) { try { if (await X.gradeAll(as, atts, {})) rs = await B().list('examResults', 'aid', as.id); } catch (e) { console.warn('class-report grade', e); } }
      }
      st.res[as.id] = rs;
    }));
  }

  /* ---------- Sahifa ---------- */
  const topicLi = (t, names, T, multi) => `<li><div class="ca-h"><b>${esc(t.name)}</b><span>${t.err}% ${T.err}</span></div><span class="ca-bar" aria-hidden="true"><i style="width:${t.err}%"></i></span><p class="ex-mut">${multi ? esc(subjName(t.subj)) + ' · ' : ''}${l3(`${t.total} javobdan ${t.wrong} tasi xato`, `${t.wrong} из ${t.total} ответов неверны`, `${t.wrong} of ${t.total} answers wrong`)} · ${people(t.students)}</p>${t.weak.length ? `<p class="ex-mut">${T.weak} ${few(t.weak, (w) => `${esc(names[w.id])} (${w.pct}%)`)}</p>` : ''}</li>`;
  const qHtml = (q, T) => `${q.text ? fx(cut(q.text, 220)) : T.qI}`;

  async function render(body) {
    css(); const T = L(), uid = A().user.uid;
    if (st.uid !== uid) Object.assign(st, { uid, cls: null, subj: '', data: null });
    const token = (render.n = (render.n || 0) + 1), stale = () => token !== render.n || !body.isConnected;
    const spin = `<div class="zk-lazy" role="status"><span class="zk-lazy-spin"></span>${T.load}</div>`;
    const fail = (el, e) => { el.innerHTML = `<p class="ex-err">${l3('Yuklanmadi:', 'Не удалось загрузить:', 'Could not load:')} ${esc(e.code || e.message)}</p>`; };
    if (!st.data) { body.innerHTML = spin; try { await loadBase(); } catch (e) { if (!stale()) fail(body, e); return; } if (stale()) return; }
    const { users, assigns } = st.data, clsOf = {}; users.forEach((u) => { clsOf[u.id] = u.cls || '—'; });
    const last = {}; assigns.forEach((a) => (a.uids || []).forEach((u) => { const c = clsOf[u]; if (c) last[c] = Math.max(last[c] || 0, a.start || 0); }));
    const classes = Object.keys(last).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (!classes.length) { body.innerHTML = `<div class="ex-empty"><p>${T.never}</p></div>`; return; }
    if (!classes.includes(st.cls)) st.cls = classes.slice().sort((a, b) => last[b] - last[a])[0];
    const students = users.filter((u) => (u.cls || '—') === st.cls), ids = new Set(students.map((u) => u.id)), now = Date.now();
    const subs = [...new Set(assigns.filter((a) => (a.uids || []).some((u) => ids.has(u))).map((a) => a.subj).filter(Boolean))];
    if (st.subj && !subs.includes(st.subj)) st.subj = '';
    const per = [[7, T.d7], [30, T.d30], [90, T.d90], [0, T.d0]];
    body.innerHTML = `<div class="ex-form ex-row ca-f"><label>${T.cls}<select id="caCls">${X.clsOpts(classes)}</select></label><label>${T.subj}<select id="caSubj"><option value="">${T.all}</option>${subs.map((s) => `<option value="${esc(s)}">${esc(subjName(s))}</option>`).join('')}</select></label><label>${T.per}<select id="caPer">${per.map(([d, n]) => `<option value="${d}">${n}</option>`).join('')}</select></label><div class="ex-acts"><button type="button" class="btn" id="caPdf" disabled>${T.pdf}</button><button type="button" class="btn sec" id="caRe">${T.re}</button></div></div><div id="caOut" aria-live="polite">${spin}</div>`;
    const $ = (id) => body.querySelector('#' + id), out = $('caOut');
    $('caCls').value = st.cls; $('caSubj').value = st.subj; $('caPer').value = String(st.days);
    $('caCls').onchange = (e) => { st.cls = e.target.value; render(body); }; $('caSubj').onchange = (e) => { st.subj = e.target.value; render(body); }; $('caPer').onchange = (e) => { st.days = +e.target.value; render(body); };
    $('caRe').onclick = () => { st.data = null; render(body); };
    const list = C.pick(assigns, ids, { subj: st.subj, from: st.days ? now - st.days * DAY : 0, now });
    if (!list.length) { out.innerHTML = `<div class="ex-empty"><p>${T.none}</p></div>`; return; }
    try { await loadResults(list, ids); } catch (e) { if (!stale()) fail(out, e); return; }
    if (stale()) return;
    const R = C.analyze({ students, assigns: list, results: list.flatMap((a) => st.res[a.id] || []), attempts: st.att, now });
    const names = {}; students.forEach((s) => { names[s.id] = s.name || s.login || ''; });
    const multi = !st.subj && new Set(list.map((a) => a.subj)).size > 1;
    const kpi = [[R.avg == null ? '—' : R.avg + '%', T.kAvg], [R.done == null ? '—' : R.done + '%', T.kDone], [`${R.behind.length} / ${students.length}`, T.kBeh], [R.works, T.kWorks]];
    const top = R.topics.filter((t) => t.wrong > 0);
    out.innerHTML = `<div class="ex-cards">${kpi.map(([v, n]) => `<div class="ex-kpi"><b>${v}</b><span>${n}</span></div>`).join('')}</div>
      <div class="ca-two"><section class="ex-board" id="caTopics"><h3>${T.tH}</h3>${R.results ? `<p class="ex-mut">${T.tP}</p><ol class="ca-l">${top.slice(0, 5).map((t) => topicLi(t, names, T, multi)).join('')}</ol>${top.length > 5 ? `<details class="ca-more"><summary>${T.more} (${top.length})</summary><ol class="ca-l">${top.slice(5).map((t) => topicLi(t, names, T, multi)).join('')}</ol></details>` : ''}` : `<p class="ex-mut">${T.noRes}</p>`}</section>
      <section class="ex-board" id="caBehind"><h3>${T.bH}</h3><p class="ex-mut">${T.bP}</p>${R.behind.length ? `<ol class="ca-l">${R.behind.map((x) => `<li><div class="ca-h"><b>${esc(x.name)}</b><span>${T.dn}: ${x.done}/${x.due}</span></div><div class="ca-chips">${chips(x)}</div>${x.weak.length ? `<p class="ex-mut">${T.wt} ${x.weak.slice(0, 3).map((w) => `${esc(w.name)} (${w.pct}%)`).join(', ')}</p>` : ''}</li>`).join('')}</ol>` : `<p>${T.bNone}</p>`}</section></div>
      ${R.questions.length ? `<section class="ex-board ca-sec" id="caQs"><h3>${T.qH}</h3><ol class="ca-l">${R.questions.slice(0, 8).map((q) => `<li><div class="ca-h"><b>${qHtml(q, T)}</b><span>${q.bad}/${q.n} ${T.err}</span></div><p class="ex-mut">${esc(q.topic)}</p>${q.common ? `<p class="ex-mut">${T.qC} «${fx(cut(q.common.text, 120))}» (${q.common.n})</p>` : ''}</li>`).join('')}</ol></section>` : ''}
      <h3 class="ex-h2">${T.aH}</h3><div class="ex-tbl-w" tabindex="0" role="region" aria-label="${T.aH}"><table class="ex-tbl ca-tbl"><thead><tr><th>${T.nm}</th><th>${T.av}</th><th>${T.dn}</th><th>${T.ms}</th><th>${T.wk}</th></tr></thead><tbody>${R.rows.map((x) => `<tr><td>${esc(x.name)}</td><td>${x.avg == null ? '—' : X.pctTag(x.avg)}</td><td>${x.done}/${x.due}</td><td>${x.missed || '—'}</td><td>${x.weak[0] ? `${esc(x.weak[0].name)} (${x.weak[0].pct}%)` : '—'}</td></tr>`).join('')}</tbody></table></div>`;
    $('caPdf').disabled = false;
    $('caPdf').onclick = () => sheet({ R, T, names, multi, n: students.length, per: per.find(([d]) => d === st.days)[1], now });
  }

  /* ---------- Chop etiladigan varaq (A4, tik) ---------- */
  function sheet({ R, T, names, multi, n, per, now }) {
    const u = A().user, date = X.fmtD(now).split(' ')[0], root = document.documentElement;
    const k = [[R.avg == null ? '—' : R.avg + '%', T.kAvg], [R.done == null ? '—' : R.done + '%', T.kDone], [`${R.behind.length} / ${n}`, T.kBeh], [R.works, T.kWorks]];
    const tp = R.topics.filter((t) => t.wrong > 0).slice(0, 10);
    const w = document.createElement('div'); w.className = 'zk-cert-wrap ca-wrap'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', T.rep);
    w.innerHTML = `<div class="zk-cert-bar"><b>${T.rep} — ${esc(st.cls)}</b><span class="ex-mut">${T.hint}</span><span class="sp"></span><button class="btn pri" data-print>${T.pdf}</button><button class="btn sec" data-close>${T.close}</button></div>
      <div class="zk-cert-list"><article class="ca-sheet"><header class="ca-top"><img src="assets/zukko-mark.svg" alt=""><div><h1>${T.rep}: ${esc(st.cls)}</h1><p>${esc(st.subj ? subjName(st.subj) : T.all)} · ${esc(per)} · ${T.date}: ${esc(date)} · ${T.tch}: ${esc(u.name || u.login || '')}</p></div></header>
      <div class="ca-k">${k.map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join('')}</div>
      ${tp.length ? `<h2>${T.tH}</h2><table class="ca-tp"><thead><tr><th>${l3('Mavzu', 'Тема', 'Topic')}</th><th class="n">${l3('Xato', 'Ошибки', 'Wrong')}</th><th>${T.weak.replace(':', '')}</th></tr></thead><tbody>${tp.map((t) => `<tr><td>${esc(t.name)}${multi ? `<br><small>${esc(subjName(t.subj))}</small>` : ''}</td><td class="n"><b>${t.err}%</b><br><small>${t.wrong}/${t.total}</small></td><td>${few(t.weak, (x) => esc(names[x.id])) || '—'}</td></tr>`).join('')}</tbody></table>` : ''}
      <h2>${T.bH}</h2>${R.behind.length ? `<table><thead><tr><th>${T.nm}</th><th>${l3('Sababi', 'Причина', 'Reason')}</th><th>${T.wt.replace(':', '')}</th></tr></thead><tbody>${R.behind.map((x) => `<tr><td><b>${esc(x.name)}</b></td><td>${why(x).map(([t]) => esc(t)).join('; ')}</td><td>${x.weak.slice(0, 3).map((q) => `${esc(q.name)} (${q.pct}%)`).join(', ') || '—'}</td></tr>`).join('')}</tbody></table>` : `<p>${T.bNone}</p>`}
      ${R.questions.length ? `<h2>${T.qH}</h2><table><tbody>${R.questions.slice(0, 8).map((q) => `<tr><td>${qHtml(q, T)}<br><small>${esc(q.topic)}${q.common ? ` · ${T.qC} «${fx(cut(q.common.text, 120))}»` : ''}</small></td><td class="n"><b>${q.bad}/${q.n}</b> ${T.err}</td></tr>`).join('')}</tbody></table>` : ''}
      <h2>${T.aH}</h2><table><thead><tr><th class="n">№</th><th>${T.nm}</th><th class="n">${T.av}</th><th class="n">${T.dn}</th><th class="n">${T.ms}</th></tr></thead><tbody>${R.rows.map((x, i) => `<tr><td class="n">${i + 1}</td><td>${esc(x.name)}</td><td class="n">${x.avg == null ? '—' : x.avg + '%'}</td><td class="n">${x.done}/${x.due}</td><td class="n">${x.missed || '—'}</td></tr>`).join('')}</tbody></table></article></div>`;
    // Umumiy uslubda @page yotiq (maqtov yorlig'i uchun) — hisobot ochiq turganda tik A4; hujjat nomi PDF fayl nomi bo'ladi
    const pg = document.createElement('style'); pg.textContent = '@media print{@page{size:A4 portrait;margin:13mm 12mm}}';
    const title = document.title, back = document.activeElement;
    const close = () => { w.remove(); pg.remove(); document.title = title; root.classList.remove('zk-printing-cert'); document.removeEventListener('keydown', key); window.removeEventListener('hashchange', close); if (back && back.isConnected) back.focus(); };
    const key = (e) => { if (e.key === 'Escape') close(); };
    w.querySelector('[data-close]').onclick = close; w.querySelector('[data-print]').onclick = () => window.print();
    document.addEventListener('keydown', key); window.addEventListener('hashchange', close);
    document.head.appendChild(pg); document.title = `${T.rep} ${st.cls} ${date}`.replace(/[\\/:*?"<>|]/g, '-');
    root.classList.add('zk-printing-cert'); (document.getElementById('app') || document.body).appendChild(w); w.querySelector('[data-print]').focus();
  }
  window.ZKClassReport = { render };
})();

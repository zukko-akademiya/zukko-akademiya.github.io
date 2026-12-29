/* Zukko Akademiyasi — «O'qish tezligi» mashqi (2026-12-29). Manzil: #oqish-tezligi, #oqish-tezligi/<til>, #oqish-tezligi/<matn id>.
   O'quvchi matnni o'qiydi → 3 ta savolga javob beradi → daqiqasiga nechta so'z o'qigani va o'sishi chiqadi.
   Natija faqat matn tushunilganda (3 tadan kamida 2 ta to'g'ri) va tezlik haqiqatga yaqin bo'lsa hisobga olinadi —
   aks holda matnni varaqlab o'tib «rekord» qo'yish mumkin bo'lardi.
   Natijalar XP holatida (zk_prog.R) — hisob bilan birga sinxronlanadi, Firestore qoidalari o'zgarmaydi. */
(function () {
  'use strict';
  const HASH = 'oqish-tezligi', LS = 'zk_read';
  let lang = 'uz', app = null;
  let run = null; // { id, phase: 'ready' | 'read' | 'quiz' | 'done', t0, ms, opts, ans, res }
  const L3 = (uz, ru, en) => (lang === 'ru' ? ru : lang === 'en' ? en : uz);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TX = () => window.ZKReadTexts;
  const LV = [1, 2, 3, 5, 7, 9], LVN = { 1: '1', 2: '2', 3: '3–4', 5: '5–6', 7: '7–8', 9: '9–11' };
  const TL = () => ({ uz: L3('O‘zbekcha', 'Узбекский', 'Uzbek'), ru: L3('Ruscha', 'Русский', 'Russian'), en: L3('Inglizcha', 'Английский', 'English') });
  const lvName = (g) => L3(`${LVN[g]}-sinf`, `${LVN[g]} класс`, `Grade ${LVN[g]}`);
  const WPM = () => L3('so‘z/daqiqa', 'слов/мин', 'words/min');
  // Taxminiy mo'ljal, faqat o'zbekcha matnlar uchun. Tayanch: 1999-yilgi davlat ta'lim standarti (4-sinf oxiri 80–90,
  // 9-sinf oxiri 120–130 so'z; 2020-yildan amalda emas), oradagi sinflar — shu ikki nuqta orasida taqsimlangan.
  const GOAL = { 1: 25, 2: 45, 3: 65, 4: 85, 5: 95, 6: 100, 7: 110, 8: 120, 9: 125, 10: 130, 11: 130 };
  // Bundan tez bo'lsa, matn o'qilmagan (varaqlab o'tilgan) deb olinadi
  const MAX = { 1: 180, 2: 220, 3: 280, 5: 350, 7: 400, 9: 450 };
  const myGrade = () => { const u = window.ZKAuth && ZKAuth.user, m = u && u.role === 'student' && String(u.cls || '').trim().match(/^(\d{1,2})/); return m && +m[1] >= 1 && +m[1] <= 11 ? +m[1] : 0; };
  const band = (g) => LV.filter((x) => x <= g).pop() || 3;
  const pref = () => { let p = {}; try { p = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { } return { l: TL()[p.l] ? p.l : 'uz', g: LV.includes(p.g) ? p.g : band(myGrade() || 3) }; };
  const setPref = (o) => { try { localStorage.setItem(LS, JSON.stringify(Object.assign(pref(), o))); } catch (e) { } };
  const goalOf = (tx) => { if (tx.l !== 'uz') return 0; const g = myGrade(); return GOAL[g && band(g) === tx.g ? g : tx.g]; };
  const hist = (l) => (window.XP && XP.readings ? XP.readings(l) : []);
  const wordsW = (n) => L3('so‘z', n % 10 === 1 && n % 100 !== 11 ? 'слово' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'слова' : 'слов', n === 1 ? 'word' : 'words');
  const signed = (n) => (n > 0 ? '+' + n : n < 0 ? '−' + -n : '0');
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- vaqt: boshqa oynaga o'tilganda to'xtab turadi ---------- */
  document.addEventListener('visibilitychange', () => {
    if (!run || run.phase !== 'read') return;
    if (document.visibilityState === 'hidden') { if (run.t0 != null) { run.ms += performance.now() - run.t0; run.t0 = null; } } else if (run.t0 == null) run.t0 = performance.now();
  });
  window.addEventListener('hashchange', () => { if (run && location.hash !== `#${HASH}/${run.id}`) run = null; });

  /* ---------- umumiy qismlar ---------- */
  const head = (title, sub, back) => `<div class="page-h"><div class="wrap"><div class="crumbs"><a href="#home">${L3('Bosh sahifa', 'Главная', 'Home')}</a> / ${back ? `<a href="#${HASH}">${L3('O‘qish tezligi', 'Скорость чтения', 'Reading speed')}</a> / ${esc(back)}` : L3('O‘qish tezligi', 'Скорость чтения', 'Reading speed')}</div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div></div>`;
  const paint = (html, focus) => { app.innerHTML = html; if (focus) { const f = app.querySelector(focus); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } } };

  /* ---------- o'sish grafigi: bitta tildagi oxirgi 12 natija ---------- */
  function growth(l) {
    const all = hist(l), h = all.slice(-12); if (!h.length) return '';
    const last = h[h.length - 1].w, first = all[0].w, best = Math.max(XP.readBest(l), ...h.map((x) => x.w)), d = last - first;
    const date = (x) => new Date(x.at).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
    const name = (x) => { const t = TX().get(x.t); return t ? t.t : ''; };
    return `<section class="panel rd-grow" data-l="${l}"><h2>${L3('O‘sishim', 'Мой рост', 'My progress')} <small>${TL()[l]}</small></h2>
      <dl class="rd-stats"><div><dt>${L3('Oxirgi natija', 'Последний результат', 'Latest')}</dt><dd>${last}</dd></div><div><dt>${L3('Eng yaxshi', 'Лучший', 'Best')}</dt><dd>${best}</dd></div>${all.length > 1 ? `<div><dt>${L3('Birinchi natijaga nisbatan', 'К первому результату', 'Since the first')}</dt><dd>${signed(d)}</dd></div>` : ''}</dl>
      ${h.length > 1 ? `<div class="rd-chart"></div><p class="rd-tip" aria-live="polite"></p>` : `<p class="rd-mut">${L3('Yana bitta matn o‘qing — o‘sish grafigi chiqadi.', 'Прочитайте ещё один текст — появится график роста.', 'Read one more text to see your progress chart.')}</p>`}
      <details><summary>${L3('Natijalar ro‘yxati', 'Список результатов', 'List of results')}</summary><table class="rd-tbl"><thead><tr><th>${L3('Sana', 'Дата', 'Date')}</th><th>${L3('Matn', 'Текст', 'Text')}</th><th>${WPM()}</th><th>${L3('Tushunish', 'Понимание', 'Understanding')}</th></tr></thead><tbody>${h.slice().reverse().map((x) => `<tr><td>${date(x)}</td><td lang="${l}">${esc(name(x))}</td><td>${x.w}</td><td>${x.q}%</td></tr>`).join('')}</tbody></table></details></section>`;
  }
  function wireChart() {
    const box = app.querySelector('.rd-chart'); if (!box) return;
    const l = box.closest('.rd-grow').dataset.l, h = hist(l).slice(-12), tip = app.querySelector('.rd-tip');
    const W = Math.max(260, box.clientWidth), H = 200, x0 = 40, x1 = W - 20, y0 = H - 26, y1 = 22;
    const top0 = Math.max(...h.map((p) => p.w)), step = [10, 20, 25, 50, 100, 200].find((s) => top0 / s <= 4) || 200, top = Math.ceil(top0 / step) * step;
    const X = (i) => x0 + 8 + (i * (x1 - x0 - 16)) / (h.length - 1), Y = (v) => y0 - (v / top) * (y0 - y1);
    const ticks = []; for (let v = 0; v <= top; v += step) ticks.push(v);
    const li = h.length - 1;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" tabindex="0" role="img" aria-label="${esc(L3('O‘qish tezligi o‘sishi, so‘z/daqiqa: ', 'Рост скорости чтения, слов/мин: ', 'Reading speed over time, words/min: ') + h.map((p) => p.w).join(', '))}">
      ${ticks.map((v) => `<line class="gr" x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${x0 - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
      <line class="cur" y1="${y1}" y2="${y0}"/><polyline points="${h.map((p, i) => X(i).toFixed(1) + ',' + Y(p.w).toFixed(1)).join(' ')}"/>
      ${h.map((p, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(p.w).toFixed(1)}" r="5"/>`).join('')}
      <text class="end" x="${X(li)}" y="${Y(h[li].w) - 12}" text-anchor="middle">${h[li].w}</text>
      <text x="${X(0)}" y="${H - 6}" text-anchor="start">${L3('avval', 'раньше', 'earlier')}</text><text x="${X(li)}" y="${H - 6}" text-anchor="end">${L3('hozir', 'сейчас', 'now')}</text></svg>`;
    const svg = box.firstElementChild, cur = svg.querySelector('.cur'), dots = svg.querySelectorAll('circle'); let at = li;
    const show = (i) => { at = Math.max(0, Math.min(li, i)); const p = h[at], tx = TX().get(p.t); cur.setAttribute('x1', X(at)); cur.setAttribute('x2', X(at)); dots.forEach((c, k) => c.classList.toggle('on', k === at)); const s = `${new Date(p.at).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' })} · ${tx ? tx.t + ' · ' : ''}${p.w} ${WPM()}`; if (tip.textContent !== s) tip.textContent = s; };
    svg.onpointermove = svg.onpointerdown = (e) => { const r = svg.getBoundingClientRect(), px = ((e.clientX - r.left) * W) / r.width; show(Math.round(((px - x0 - 8) / (x1 - x0 - 16)) * li)); };
    svg.onkeydown = (e) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); show(at + k); } };
    show(li);
  }

  /* ---------- matnlar ro'yxati ---------- */
  function list(l) {
    run = null; if (l) setPref({ l }); const p = pref(), H = window.XP && XP.s && XP.s.R ? XP.s.R.d || {} : {};
    const items = TX().T.filter((x) => x.l === p.l && x.g === p.g);
    paint(head(L3('O‘qish tezligi', 'Скорость чтения', 'Reading speed'), L3('Matnni o‘qing, 3 ta savolga javob bering va bir daqiqada nechta so‘z o‘qishingizni bilib oling.', 'Прочитайте текст, ответьте на 3 вопроса и узнайте, сколько слов в минуту вы читаете.', 'Read a text, answer 3 questions and find out how many words you read per minute.')) + `<div class="wrap rd">
      <div class="rd-pick"><div class="seg" role="group" aria-label="${L3('Matn tili', 'Язык текста', 'Text language')}">${Object.entries(TL()).map(([k, v]) => `<button type="button" data-l="${k}" class="${k === p.l ? 'on' : ''}">${v}</button>`).join('')}</div>
        <div class="seg" role="group" aria-label="${L3('Daraja', 'Уровень', 'Level')}">${LV.map((g) => `<button type="button" data-g="${g}" class="${g === p.g ? 'on' : ''}" aria-label="${lvName(g)}">${LVN[g]}</button>`).join('')}</div></div>
      <h2>${lvName(p.g)}</h2>
      <div class="rd-list">${items.map((x) => `<a class="rd-card" href="#${HASH}/${x.id}"><b lang="${x.l}">${esc(x.t)}</b><span>${x.w} ${wordsW(x.w)}${H[x.id] ? ` · <em>${L3('o‘qilgan', 'прочитано', 'read')}: ${H[x.id]} ${WPM()}</em>` : ''}</span></a>`).join('')}</div>
      ${growth(p.l)}</div>`);
    // Tanlangan tugmada fokus qoladi (ro'yxat qayta chizilgandan keyin ham)
    const re = (sel) => { list(); const b = app.querySelector(sel); if (b) b.focus({ preventScroll: true }); };
    app.querySelectorAll('[data-l]:is(button)').forEach((b) => (b.onclick = () => { setPref({ l: b.dataset.l }); if (location.hash !== '#' + HASH) history.replaceState(null, '', '#' + HASH); re(`button[data-l="${b.dataset.l}"]`); }));
    app.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => { setPref({ g: +b.dataset.g }); re(`[data-g="${b.dataset.g}"]`); }));
    wireChart();
  }

  /* ---------- mashq ---------- */
  function begin(tx) { run = { id: tx.id, phase: 'read', t0: performance.now(), ms: 0, opts: tx.q.map((q) => shuffle(q.slice(1))), ans: [], res: null }; show(tx, true); }
  function finish(tx) { if (run.t0 != null) run.ms += performance.now() - run.t0; run.t0 = null; run.phase = 'quiz'; show(tx, true); }
  function grade(tx) {
    const ok = tx.q.filter((q, i) => run.ans[i] === q[1]).length, wpm = Math.max(1, Math.round(tx.w / (Math.max(run.ms, 1) / 60000)));
    const fast = wpm > MAX[tx.g], good = !fast && ok >= 2, before = hist(tx.l), prev = before.length ? before[before.length - 1].w : 0;
    const rec = good && window.XP && XP.reading ? XP.reading(tx.id, tx.l, wpm, Math.round((100 * ok) / tx.q.length)) : null;
    run.phase = 'done'; run.res = { ok, wpm, fast, good, prev, record: !!(rec && rec.record) }; show(tx, true);
  }
  function result(tx) {
    const r = run.res, goal = goalOf(tx), all = TX().T.filter((x) => x.l === tx.l && x.g === tx.g), next = all[(all.indexOf(tx) + 1) % all.length];
    const wrong = tx.q.filter((q, i) => run.ans[i] !== q[1]);
    const msg = r.fast ? L3('Bu juda tez: matn to‘liq o‘qilmaganga o‘xshaydi. Shoshilmay qayta o‘qing — natija hisobga olinmadi.', 'Слишком быстро: похоже, текст прочитан не полностью. Перечитайте не спеша — результат не засчитан.', 'That is too fast: it looks like the text was not read in full. Read it again without rushing — this result was not saved.')
      : !r.good ? L3('Tezlikdan ham tushunish muhim. Matnni yana bir bor diqqat bilan o‘qing — natija hisobga olinmadi.', 'Понимание важнее скорости. Прочитайте текст ещё раз внимательно — результат не засчитан.', 'Understanding matters more than speed. Read the text again carefully — this result was not saved.')
      : r.record ? L3('Yangi rekord! Shu tildagi eng yaxshi natijangiz.', 'Новый рекорд! Ваш лучший результат на этом языке.', 'New record! Your best result in this language.')
      : !r.prev ? L3('Birinchi natijangiz saqlandi. Endi o‘sishingizni kuzatib boramiz.', 'Первый результат сохранён. Теперь будем следить за вашим ростом.', 'Your first result is saved. Now you can follow your progress.')
      : L3(`Oldingi natijaga nisbatan: ${signed(r.wpm - r.prev)}.`, `К прошлому результату: ${signed(r.wpm - r.prev)}.`, `Compared with last time: ${signed(r.wpm - r.prev)}.`);
    return `<section class="panel rd-res${r.good ? '' : ' no'}"><p class="rd-num">${r.fast ? '' : `<b>${r.wpm}</b> <span>${WPM()}</span>`}</p><p class="rd-msg">${msg}</p>
      <p class="rd-mut">${L3('To‘g‘ri javoblar', 'Верные ответы', 'Correct answers')}: ${r.ok}/${tx.q.length}${goal && r.good ? ` · ${L3(`${myGrade() && band(myGrade()) === tx.g ? myGrade() + '-sinf' : lvName(tx.g)} uchun taxminiy mo‘ljal: ${goal}`, `примерный ориентир: ${goal}`, `approximate target: ${goal}`)}` : ''}</p>
      ${r.good && wrong.length ? `<div class="rd-wrong"><b>${L3('Xato javob', 'Ошибка', 'Mistake')}</b>${wrong.map((q) => `<p lang="${tx.l}">${esc(q[0])} <strong>${esc(q[1])}</strong></p>`).join('')}</div>` : ''}
      <div class="rd-act">${r.good ? `<a class="btn pri" href="#${HASH}/${next.id}">${L3('Keyingi matn', 'Следующий текст', 'Next text')}</a><button type="button" class="btn sec" id="rdGo">${L3('Qayta o‘qish', 'Прочитать ещё раз', 'Read again')}</button>` : `<button type="button" class="btn pri" id="rdGo">${L3('Qayta o‘qish', 'Прочитать ещё раз', 'Read again')}</button>`}<a class="btn sec" href="#${HASH}">${L3('Barcha matnlar', 'Все тексты', 'All texts')}</a></div></section>${growth(tx.l)}`;
  }
  function show(tx, focus) {
    const ph = run ? run.phase : 'ready', title = `<span lang="${tx.l}">${esc(tx.t)}</span>`; let body, sub = '';
    if (ph === 'ready') {
      sub = `${TL()[tx.l]} · ${lvName(tx.g)} · ${tx.w} ${wordsW(tx.w)}`;
      body = `<section class="panel rd-ready"><ol><li>${L3('«Boshlash»ni bosing — matn ochiladi va vaqt boshlanadi.', 'Нажмите «Начать» — откроется текст и пойдёт время.', 'Press “Start” — the text opens and the time begins.')}</li><li>${L3('Matnni odatdagidek, tushunib o‘qing.', 'Читайте как обычно, вдумчиво.', 'Read as you normally do, for meaning.')}</li><li>${L3('Tugatgach, matn ostidagi «O‘qib bo‘ldim»ni bosing.', 'Закончив, нажмите «Я прочитал(а)» под текстом.', 'When you finish, press “I have finished” below the text.')}</li><li>${L3('3 ta savolga javob bering. Savollar paytida matn ko‘rinmaydi.', 'Ответьте на 3 вопроса. Текст в это время не виден.', 'Answer 3 questions. The text is hidden while you answer.')}</li></ol><button type="button" class="btn pri" id="rdGo">${L3('Boshlash', 'Начать', 'Start')}</button></section>`;
    } else if (ph === 'read') {
      body = `<article class="panel rd-text" lang="${tx.l}">${tx.x.split('\n').map((p) => `<p>${esc(p)}</p>`).join('')}</article><div class="rd-act"><button type="button" class="btn pri" id="rdEnd">${L3('O‘qib bo‘ldim', 'Я прочитал(а)', 'I have finished')}</button></div>`;
    } else if (ph === 'quiz') {
      sub = L3('Matnni eslab, javob bering.', 'Вспомните текст и ответьте.', 'Think back to the text and answer.');
      body = `<form class="rd-quiz" id="rdQ">${tx.q.map((q, i) => `<fieldset class="panel" lang="${tx.l}"><legend>${i + 1}. ${esc(q[0])}</legend>${run.opts[i].map((o) => `<label><input type="radio" name="q${i}" value="${esc(o)}"${run.ans[i] === o ? ' checked' : ''}><span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}<p class="rd-err" role="alert"></p><div class="rd-act"><button class="btn pri" type="submit">${L3('Natijani ko‘rish', 'Показать результат', 'See my result')}</button></div></form>`;
    } else body = result(tx);
    paint(head(title, sub, tx.t) + `<div class="wrap rd rd-${ph}">${body}</div>`, focus && 'h1');
    const go = app.querySelector('#rdGo'), end = app.querySelector('#rdEnd'), f = app.querySelector('#rdQ');
    if (go) go.onclick = () => begin(tx);
    if (end) end.onclick = () => finish(tx);
    if (f) {
      f.onchange = (e) => { run.ans[+e.target.name.slice(1)] = e.target.value; };
      f.onsubmit = (e) => { e.preventDefault(); const miss = tx.q.findIndex((q, i) => run.ans[i] == null); if (miss < 0) return grade(tx); f.querySelector('.rd-err').textContent = L3(`${miss + 1}-savolga javob bering.`, `Ответьте на вопрос ${miss + 1}.`, `Please answer question ${miss + 1}.`); f.querySelector(`[name="q${miss}"]`).focus(); };
    }
    if (ph === 'done') { wireChart(); if (focus && run.res.record && window.XP && XP.confetti) XP.confetti(110); }
  }

  function render(host, h, lg) {
    app = host; lang = lg; css();
    const a = h.split('/')[1], tx = a && TX().get(a);
    if (!tx) return list(TL()[a] ? a : null);
    if (run && run.id !== tx.id) run = null;
    setPref({ l: tx.l, g: tx.g }); show(tx);
  }

  function css() {
    if (document.getElementById('zkReadCss')) return;
    const s = document.createElement('style'); s.id = 'zkReadCss'; const A = 'html body.zk-v3 #app .rd';
    s.textContent = `
${A}{padding-top:18px;padding-bottom:64px}
${A}>*{max-width:900px}
${A} h2{margin:26px 0 12px;font-size:22px;line-height:1.2}
${A} h2 small{font-size:14px;font-weight:600;color:var(--zk-muted);margin-left:6px}
${A} .rd-mut{color:var(--zk-muted);margin:8px 0 0}
${A} .rd-pick{display:flex;flex-wrap:wrap;gap:12px}
${A} .rd-pick .seg>button{min-height:44px}
${A} .rd-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
${A} .rd-card{display:flex;flex-direction:column;gap:6px;padding:18px 20px;border-radius:20px;border:1px solid var(--k-line);background:var(--k-glass-2,#fff);box-shadow:var(--zk-lift);color:var(--zk-ink);text-decoration:none}
${A} .rd-card b{font-size:18px;line-height:1.25}
${A} .rd-card span{color:var(--zk-muted);font-size:14.5px}
${A} .rd-card em{font-style:normal;color:var(--zk-ink);font-weight:600}
${A} .rd-card:hover{border-color:var(--k-acc)}
${A} .rd-card:focus-visible{outline:3px solid var(--k-acc);outline-offset:2px}
${A} .panel{padding:24px}
${A} .rd-ready ol{margin:0 0 20px;padding-left:22px;display:grid;gap:10px;font-size:17px;line-height:1.5}
${A} .rd-text{font-size:20px;line-height:1.75;color:var(--zk-ink)}
${A} .rd-text p{max-width:62ch;margin:0 0 1em;font-size:inherit;line-height:inherit;color:inherit}
${A} .rd-text p:last-child{margin:0}
html.zk-kids body.zk-v3 #app .rd .rd-text{font-size:24px}
${A} .rd-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
${A} .rd-act .btn,${A} .rd-ready .btn{min-height:48px}
${A} .rd-quiz{display:grid;gap:14px}
${A} fieldset{margin:0;min-width:0;border:1px solid var(--k-line)}
${A} legend{float:left;width:100%;padding:0;margin:0 0 12px;font-size:18px;font-weight:700;line-height:1.35;color:var(--zk-ink)}
${A} fieldset label{clear:both;display:flex;align-items:center;gap:12px;min-height:48px;padding:8px 14px;margin-top:8px;border-radius:14px;border:1px solid var(--zk-line,rgba(0,0,0,.1));cursor:pointer;font-size:17px;color:var(--zk-ink)}
${A} fieldset label:has(:checked){border-color:var(--k-acc);background:color-mix(in srgb,var(--k-acc) 12%,transparent)}
${A} fieldset label:focus-within{outline:2px solid var(--k-acc);outline-offset:2px}
${A} fieldset input{width:20px;height:20px;flex:none;accent-color:var(--k-acc);margin:0}
${A} .rd-err{margin:0;font-weight:700;color:var(--zk-ink)}${A} .rd-err:empty{display:none}
${A} .rd-num{margin:0;color:var(--zk-ink)}${A} .rd-num:empty{display:none}
${A} .rd-num b{font-size:clamp(56px,12vw,84px);line-height:1;font-weight:800;letter-spacing:-.03em}
${A} .rd-num span{font-size:18px;font-weight:600;color:var(--zk-muted)}
${A} .rd-res.no .rd-num b{color:var(--zk-muted)}
${A} .rd-msg{margin:10px 0 0;font-size:18px;line-height:1.45;font-weight:600;color:var(--zk-ink)}
${A} .rd-wrong{margin-top:16px;color:var(--zk-ink)}${A} .rd-wrong p{margin:4px 0 0;color:inherit}
${A} .rd-grow{margin-top:22px}${A} .rd-grow h2{margin-top:0}
${A} .rd-stats{display:flex;flex-wrap:wrap;gap:12px 36px;margin:0 0 14px}
${A} .rd-stats dt{font-size:14px;color:var(--zk-muted)}
${A} .rd-stats dd{margin:2px 0 0;font-size:28px;font-weight:700;color:var(--zk-ink)}
${A} .rd-chart svg{display:block;width:100%;height:auto;touch-action:pan-y;border-radius:12px}
${A} .rd-chart svg:focus-visible{outline:2px solid var(--k-acc);outline-offset:4px}
${A} .rd-chart text{font-size:12.5px;fill:var(--zk-muted)}
${A} .rd-chart .end{font-size:15px;font-weight:700;fill:var(--zk-ink)}
${A} .rd-chart .gr{stroke:var(--zk-muted);opacity:.22}
${A} .rd-chart .cur{stroke:var(--zk-muted);opacity:.6}
${A} .rd-chart polyline{fill:none;stroke:var(--k-acc);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
${A} .rd-chart circle{fill:var(--k-acc);stroke:var(--g-bg-solid,#fff);stroke-width:2}
html[data-theme="dark"] body.zk-v3 #app .rd .rd-chart circle{stroke:#14262b}
${A} .rd-chart circle.on{r:7px}
${A} .rd-tip{margin:8px 0 0;font-size:14.5px;color:var(--zk-ink);min-height:1.5em}
${A} details{margin-top:14px}${A} summary{cursor:pointer;font-weight:600;color:var(--zk-ink);padding:8px 0}
${A} .rd-tbl{width:100%;border-collapse:collapse;font-size:14.5px;color:var(--zk-ink)}
${A} .rd-tbl :is(th,td){text-align:left;padding:8px 10px 8px 0;border-bottom:1px solid var(--zk-line,rgba(0,0,0,.1));font-variant-numeric:tabular-nums}
@media (max-width:600px){${A} .panel{padding:18px}${A} .rd-pick .seg{display:flex;width:100%}${A} .rd-pick .seg>button{flex:1 1 auto;padding-left:6px;padding-right:6px}${A} .rd-act .btn{flex:1 1 100%;justify-content:center}}
`;
    document.head.appendChild(s);
  }
  window.ZKRead = { render };
})();

/* Zukko Kimyo — XP, levels, daily goal, streak, achievements (localStorage) */
(function () {
  const KEY = 'zk_prog';
  const S = {
    uz: {
      xp: 'XP', lvl: 'Daraja', streak: 'kun ketma-ket', today: 'Bugungi maqsad', lessons_w: 'dars', goal_done: '🎯 Kunlik maqsad bajarildi!', lvl_up: 'Yangi daraja!', game: 'So‘z o‘yini 🎮', ex: 'Kitobdagi mashq 📘', read: 'O‘qish tezligi 📖',
      visit: 'Darsni ochding', lab: 'Tajribani ko‘rib chiqding', quiz: 'Test natijasi', passed: 'Dars o‘zlashtirildi! ⭐', test: 'Test markazi',
      me: 'Mening yutuqlarim', me_p: 'XP to‘pla, darajangni oshir va nishonlarni qo‘lga kirit!', cont: 'Davom ettirish', start: 'Boshlash', your_path: 'Sening yo‘ling',
      next_lvl: 'keyingi darajagacha', done_l: 'o‘zlashtirilgan dars', labs_w: 'ko‘rilgan tajriba', best_streak: 'eng uzun seriya', total_xp: 'jami XP',
      goal_set: 'Kunlik maqsad', per_day: 'ta dars kuniga', ach: 'Nishonlar', how: 'XP qanday olinadi?', reset: 'Natijalarni o‘chirish', reset_q: 'Barcha XP va natijalar o‘chirilsinmi?',
      r_visit: 'Darsni birinchi marta ochish', r_lab: 'Tajribani oxirigacha ko‘rish', r_quiz: 'Dars testida har bir to‘g‘ri javob (eng yaxshi natija)', r_pass: 'Dars testidan 7/10 va undan yuqori — dars o‘zlashtiriladi', r_goal: 'Kunlik maqsadni bajarish', r_test: 'Test markazida har bir to‘g‘ri javob',
      grade_prog: 'Sinf bo‘yicha natija', st_done: 'O‘zlashtirildi', st_start: 'Boshlangan', st_new: 'Yangi', hint_goal: 'Dars hisoblanishi uchun testni yech yoki tajribani ko‘r',
      ranks: ['Yangi zukko', 'Izlanuvchi', 'Bilimdon', 'Zukko', 'Donishmand', 'Ustoz', 'Akademik'], unlocked: 'Yangi nishon!', locked: 'Hali ochilmagan', prog_w: 'Natija',
    },
    en: {
      xp: 'XP', lvl: 'Level', streak: 'day streak', today: 'Daily goal', lessons_w: 'lessons', goal_done: '🎯 Daily goal reached!', lvl_up: 'Level up!', game: 'Word game 🎮', ex: 'Textbook exercise 📘', read: 'Reading speed 📖',
      visit: 'Lesson opened', lab: 'Experiment watched', quiz: 'Quiz result', passed: 'Lesson mastered! ⭐', test: 'Test centre',
      me: 'My progress', me_p: 'Earn XP, level up and collect badges!', cont: 'Continue', start: 'Start', your_path: 'Your journey',
      next_lvl: 'to next level', done_l: 'lessons mastered', labs_w: 'experiments watched', best_streak: 'best streak', total_xp: 'total XP',
      goal_set: 'Daily goal', per_day: 'lessons per day', ach: 'Badges', how: 'How to earn XP', reset: 'Reset progress', reset_q: 'Delete all XP and progress?',
      r_visit: 'Open a lesson for the first time', r_lab: 'Watch an experiment to the end', r_quiz: 'Each correct answer in a lesson quiz (best score)', r_pass: 'Score 7/10 or more in a lesson quiz — lesson mastered', r_goal: 'Reach your daily goal', r_test: 'Each correct answer in the test centre',
      grade_prog: 'Progress by grade', st_done: 'Mastered', st_start: 'Started', st_new: 'New', hint_goal: 'A lesson counts when you take its quiz or watch its experiment',
      ranks: ['Newcomer', 'Explorer', 'Scholar', 'Bright mind', 'Sage', 'Master', 'Academician'], unlocked: 'New badge!', locked: 'Locked', prog_w: 'Progress',
    },
    ru: {
      xp: "XP",
      lvl: "Уровень",
      streak: "дней подряд",
      today: "Цель на день",
      lessons_w: "уроков",
      goal_done: "🎯 Цель на день выполнена!",
      lvl_up: "Новый уровень!",
      game: "Игра в слова 🎮", ex: "Упражнение из учебника 📘", read: "Скорость чтения 📖",
      visit: "Урок открыт",
      lab: "Опыт просмотрен",
      quiz: "Результат теста",
      passed: "Урок освоен! ⭐",
      test: "Центр тестов",
      me: "Мои успехи",
      me_p: "Набирайте XP, повышайте уровень и собирайте значки!",
      cont: "Продолжить",
      start: "Начать",
      your_path: "Ваш путь",
      next_lvl: "до следующего уровня",
      done_l: "уроков освоено",
      labs_w: "опытов просмотрено",
      best_streak: "лучшая серия",
      total_xp: "всего XP",
      goal_set: "Цель на день",
      per_day: "уроков в день",
      ach: "Значки",
      how: "Как получить XP",
      reset: "Сбросить результаты",
      reset_q: "Удалить весь XP и результаты?",
      r_visit: "Впервые открыть урок",
      r_lab: "Досмотреть опыт до конца",
      r_quiz: "Каждый верный ответ в тесте урока (лучший результат)",
      r_pass: "7/10 и больше в тесте урока — урок освоен",
      r_goal: "Выполнить цель на день",
      r_test: "Каждый верный ответ в центре тестов",
      grade_prog: "Успехи по классам",
      st_done: "Освоено",
      st_start: "Начато",
      st_new: "Новое",
      hint_goal: "Урок засчитывается, когда вы проходите его тест или смотрите его опыт",
      ranks: ["Новичок", "Исследователь", "Знаток", "Умник", "Мудрец", "Мастер", "Академик"],
      unlocked: "Новый значок!",
      locked: "Закрыто",
      prog_w: "Прогресс"
    },
  };
  const ACH = [
    { id: 'first', ic: '👣', uz: ['Birinchi qadam', 'Birinchi darsni och'], en: ['First step', 'Open your first lesson'], ru: ["Первый шаг", "Откройте первый урок"], ok: (s) => Object.keys(s.L).length >= 1 },
    { id: 'lab1', ic: '🧪', uz: ['Yosh tadqiqotchi', '1 ta tajribani ko‘r'], en: ['Young explorer', 'Watch 1 experiment'], ru: ["Юный исследователь", "Посмотрите 1 опыт"], ok: (s) => Object.keys(s.labs).length >= 1 },
    { id: 'done1', ic: '⭐', uz: ['Birinchi yulduz', '1 ta darsni o‘zlashtir'], en: ['First star', 'Master 1 lesson'], ru: ["Первая звезда", "Освойте 1 урок"], ok: (s) => nDone(s) >= 1 },
    { id: 'perfect', ic: '💯', uz: ['A’lochi', 'Dars testida 10/10'], en: ['Top marks', '10/10 in a lesson quiz'], ru: ["Отличник", "10/10 в тесте урока"], ok: (s) => Object.values(s.L).some((x) => x.best >= 10) || Object.values(s.S || {}).some((x) => x >= 10) },
    { id: 'goal', ic: '🎯', uz: ['Maqsadga erishdim', 'Kunlik maqsadni bajar'], en: ['On target', 'Reach a daily goal'], ru: ["В цель", "Выполните цель на день"], ok: (s) => Object.keys(s.goalDone).length >= 1 },
    { id: 'streak3', ic: '🔥', uz: ['Olovli seriya', '3 kun ketma-ket o‘qi'], en: ['On fire', '3-day streak'], ru: ["В ударе", "3 дня подряд"], ok: (s) => best(s) >= 3 },
    { id: 'lab10', ic: '🔬', uz: ['Laborant', '10 ta tajribani ko‘r'], en: ['Lab assistant', 'Watch 10 experiments'], ru: ["Лаборант", "Посмотрите 10 опытов"], ok: (s) => Object.keys(s.labs).length >= 10 },
    { id: 'done10', ic: '🏅', uz: ['O‘nlik', '10 ta darsni o‘zlashtir'], en: ['Perfect ten', 'Master 10 lessons'], ru: ["Десятка", "Освойте 10 уроков"], ok: (s) => nDone(s) >= 10 },
    { id: 'streak7', ic: '🚀', uz: ['Haftalik raketa', '7 kun ketma-ket o‘qi'], en: ['Weekly rocket', '7-day streak'], ru: ["Недельная ракета", "7 дней подряд"], ok: (s) => best(s) >= 7 },
    { id: 'g6half', ic: '📗', uz: ['6-sinf yarmi', '6-sinfning yarmini o‘zlashtir'], en: ['Half of Grade 6', 'Master half of Grade 6'], ru: ["Половина 6 класса", "Освойте половину 6 класса"], ok: (s) => nDone(s, 'g6') >= 18 },
    { id: 'g7half', ic: '📘', uz: ['7-sinf yarmi', '7-sinfning yarmini o‘zlashtir'], en: ['Half of Grade 7', 'Master half of Grade 7'], ru: ["Половина 7 класса", "Освойте половину 7 класса"], ok: (s) => nDone(s, 'g7') >= 36 },
    { id: 'g8half', ic: '📙', uz: ['8-sinf yarmi', '8-sinfning yarmini o‘zlashtir'], en: ['Half of Grade 8', 'Master half of Grade 8'], ru: ["Половина 8 класса", "Освойте половину 8 класса"], ok: (s) => nDone(s, 'g8') >= 34 },
    { id: 'sj1', ic: '🌟', uz: ['Fan yulduzi', 'Fan mavzusi testidan 7/10'], en: ['Subject star', '7/10 in a subject topic quiz'], ru: ['Звезда предмета', '7/10 в тесте темы'], ok: (s) => nSj(s) >= 1 },
    { id: 'cards', ic: '🃏', uz: ['So‘z ovchisi', '20 ta so‘z kartochkasini och'], en: ['Word hunter', 'Flip 20 word cards'], ru: ['Охотник за словами', 'Переверните 20 карточек'], ok: (s) => nCards(s) >= 20 },
    { id: 'game', ic: '🎮', uz: ['O‘yin ustasi', 'Tezkor so‘zlarda 10 ball'], en: ['Game master', '10 points in Speed words'], ru: ['Мастер игры', '10 очков в «Быстрых словах»'], ok: (s) => Object.values(s.G || {}).some((x) => x && x.sp >= 10) },
    { id: 'sj10', ic: '🎓', uz: ['Zukko o‘quvchi', '10 ta fan mavzusini o‘zlashtir'], en: ['Bright pupil', 'Master 10 subject topics'], ru: ['Умный ученик', 'Освойте 10 тем'], ok: (s) => nSj(s) >= 10 },
    { id: 'lvl5', ic: '👑', uz: ['5-daraja', '5-darajaga chiq'], en: ['Level 5', 'Reach level 5'], ru: ["Уровень 5", "Достигните 5 уровня"], ok: (s) => level(s.xp).L >= 5 },
  ];
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'uz'; };
  const t = (k) => (S[lang()][k] ?? S.uz[k]);
  const day = (d) => (d || new Date()).toLocaleDateString('sv');
  const nSj = (s) => Object.values(s.S || {}).filter((x) => x >= 7).length;
  const nCards = (s) => Object.values(s.cards || {}).reduce((a, b) => a + (Number(b) || 0), 0);
  function nDone(s, g) { return Object.entries(s.L).filter(([k, v]) => v.done && (!g || k.startsWith(g + '-'))).length; }
  function load() {
    let s; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    s = s || {}; s.xp = s.xp || 0; s.L = s.L || {}; s.labs = s.labs || {}; s.days = s.days || {}; s.goal = s.goal || 2; s.ach = s.ach || {}; s.goalDone = s.goalDone || {}; s.S = s.S || {}; s.cards = s.cards || {}; s.ls = s.ls || {}; s.G = s.G || {};
    return s;
  }
  let st = load();
  // auth.js server nusxasini birlashtirganda (kech tiklangan aloqa) — xotiradagi holat yangilanadi
  window.addEventListener('zk:prog-merged', () => { st = load(); try { refresh(); } catch (e) { } });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } try { window.dispatchEvent(new Event('zk:save')); } catch (e) { } };
  function level(xp) { let L = 1; while (xp >= 25 * L * (L + 1)) L++; const a = 25 * (L - 1) * L, b = 25 * L * (L + 1); return { L, a, b, p: (xp - a) / (b - a) }; }
  const rankI = (L) => Math.max(0, Math.min(6, [1, 3, 5, 8, 11, 14, 18].filter((x) => L >= x).length - 1));
  function rank(L) { const r = t('ranks'); return r[Math.min(r.length - 1, rankI(L))]; }
  // Unvon nishoni: Higgsfield'da yaratilgan 3D rasm (assets/darajalar/r1..r7.webp), 7 unvonga bittadan
  const badge = (L, sz, cls) => `<img class="zk-rkb${cls ? ' ' + cls : ''}" src="assets/darajalar/r${rankI(L) + 1}.webp" width="${sz}" height="${sz}" alt="" decoding="async">`;
  // Yutuq nishoni: ChatGPT'da yaratilgan 3D rasm (assets/yutuqlar/<id>.webp), har yutuqqa bittadan
  const achImg = (a, sz) => `<img class="zk-ach3d" src="assets/yutuqlar/${a.id}.webp" width="${sz}" height="${sz}" alt="" decoding="async">`;
  function streak(s) { s = s || st; let n = 0; const d = new Date(); if (!(s.days[day(d)] || {}).xp) d.setDate(d.getDate() - 1); while ((s.days[day(d)] || {}).xp) { n++; d.setDate(d.getDate() - 1); } return n; }
  function best(s) { const ks = Object.keys(s.days).filter((k) => s.days[k].xp).sort(); let b = 0, c = 0, prev = null; ks.forEach((k) => { const d = new Date(k + 'T12:00'); if (prev && (d - prev) / 864e5 < 1.5) c++; else c = 1; prev = d; b = Math.max(b, c); }); return b; }
  function today() { const d = st.days[day()] || { xp: 0, ls: [] }; return { n: (d.ls || []).length, goal: st.goal, xp: d.xp }; }

  /* ---- UI helpers ---- */
  function toastBox() { let b = document.getElementById('xpToasts'); if (!b) { b = document.createElement('div'); b.id = 'xpToasts'; b.setAttribute('role', 'status'); b.setAttribute('aria-live', 'polite'); document.body.appendChild(b); } return b; }
  function toast(html, cls) { const el = document.createElement('div'); el.className = 'xpt ' + (cls || ''); el.innerHTML = html; toastBox().appendChild(el); setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100); }
  function confetti(n) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    const W = (c.width = innerWidth), H = (c.height = innerHeight), g = c.getContext('2d');
    const cols = ['#ff7a1a', '#ffc21a', '#22c55e', '#8b5cf6', '#ec4899', '#38bdf8'];
    const P = Array.from({ length: n || 120 }, () => ({ x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 13 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0] }));
    let f = 0; (function tick() { g.clearRect(0, 0, W, H); P.forEach((p) => { p.vy += 0.35; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66); g.restore(); }); if (++f < 150) requestAnimationFrame(tick); else c.remove(); })();
  }
  function refresh() {
    const w = document.getElementById('xpw'); if (!w) return;
    const lv = level(st.xp), sk = streak(), td = today();
    w.innerHTML = `<span class="xs ${sk ? 'on' : ''}" title="${sk} ${t('streak')}">🔥<b>${sk}</b></span><span class="xx" title="${t('total_xp')}">⚡<b>${st.xp}</b></span><span class="xl" style="--p:${Math.round(lv.p * 100)}" title="${t('lvl')} ${lv.L} — ${rank(lv.L)}"><b>${lv.L}</b></span>`;
    w.title = `${t('today')}: ${Math.min(td.n, td.goal)}/${td.goal}`;
    w.setAttribute('aria-label', `${t('streak')}: ${sk}, ${t('total_xp')}: ${st.xp}, ${t('lvl')} ${lv.L} — ${t('me')}`);
  }
  function checkAch() {
    ACH.forEach((a) => { if (!st.ach[a.id] && a.ok(st)) { st.ach[a.id] = Date.now(); setTimeout(() => toast(`<span class="big zk-rkb-big">${achImg(a, 44)}</span><div><small>${t('unlocked')}</small><b>${(a[lang()] || a.uz)[0]}</b></div>`, 'ach'), 900); } });
  }

  /* ---- earning ---- */
  function add(n, why, opt = {}) {
    if (n <= 0) return;
    const before = level(st.xp).L; st.xp += n;
    const d = (st.days[day()] = st.days[day()] || { xp: 0, ls: [] }); d.xp += n;
    if (!opt.silent) toast(`<span class="big">⚡</span><div><small>${why}</small><b>+${n} XP</b></div>`);
    const after = level(st.xp).L;
    if (after > before) { setTimeout(() => { toast(`<span class="big zk-rkb-big">${badge(after, 44)}</span><div><small>${t('lvl_up')}</small><b>${t('lvl')} ${after} — ${rank(after)}</b></div>`, 'lvl'); confetti(160); }, 700); }
    save(); checkAch(); save(); refresh();
  }
  function studied(key) {
    const d = (st.days[day()] = st.days[day()] || { xp: 0, ls: [] });
    if (d.ls.includes(key)) return; d.ls.push(key); save();
    if (d.ls.length >= st.goal && !st.goalDone[day()]) { st.goalDone[day()] = 1; save(); setTimeout(() => { add(10, t('goal_done')); confetti(140); }, 1200); }
  }
  const lk = (g, n) => g + '-' + n;
  const rec = (g, n) => (st.L[lk(g, n)] = st.L[lk(g, n)] || { v: 0, best: 0, done: false, lab: 0 });
  // Har qayta chizishda (tab, til) saqlanmaydi — faqat o'zgarish bo'lsa
  function visit(g, n) { const r = rec(g, n); const k = lk(g, n), moved = st.last !== k; st.last = k; if (!r.v) { r.v = 1; save(); add(5, t('visit')); } else if (moved) save(); }
  function lab(id) {
    const e = window.Lab && Lab.exps[id]; if (!e) return;
    const ls = (e.lessons || []).map(([gr, n]) => ['g' + gr, n]);
    const h = (location.hash.match(/^#(g[678])-(\d+)/) || []); const cur = h[1] ? [h[1], +h[2]] : null;
    const tgt = cur && ls.some((x) => x[0] === cur[0] && x[1] === cur[1]) ? [cur] : ls.slice(0, 1);
    tgt.forEach(([g, n]) => { rec(g, n).lab = 1; studied(lk(g, n)); });
    // Takroriy tajriba ham bugungi vazifani bajaradi; mukofot XP takror berilmaydi.
    const labDay = (st.days[day()] = st.days[day()] || { xp: 0, ls: [] });
    labDay.labAttempts = labDay.labAttempts || [];
    if (!labDay.labAttempts.includes(id)) labDay.labAttempts.push(id);
    save();
    if (!st.labs[id]) { st.labs[id] = Date.now(); save(); add(15, t('lab') + ' 🧪'); } else { save(); refresh(); }
  }
  function quiz(g, n, score, total) {
    if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0 || score > total) return 0;
    const qDay = (st.days[day()] = st.days[day()] || { xp: 0, ls: [] });
    qDay.quizAttempts = qDay.quizAttempts || [];
    if (!qDay.quizAttempts.includes(lk(g, n))) qDay.quizAttempts.push(lk(g, n));
    save();
    const r = rec(g, n); const sc = Math.round((10 * score) / total);
    const gain = Math.max(0, sc - r.best) * 2; r.best = Math.max(r.best, sc); save();
    studied(lk(g, n));
    if (gain) add(gain, `${t('quiz')}: ${score}/${total}`);
    if (!r.done && score / total >= 0.7) { r.done = Date.now(); save(); setTimeout(() => { add(20, t('passed')); confetti(130); }, gain ? 900 : 0); }
    refresh();
    return gain;
  }
  // Fan mavzusi testi (rus, ingliz, ona tili...): kimyo testidagi kabi XP — yaxshilangan har ball uchun +2, 7/10 dan — +20 va «o'zlashtirildi»
  function sjQuiz(key, score, total) {
    if (!key || !Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0 || score > total) return 0;
    const k = String(key).slice(0, 60), sc = Math.round((10 * score) / total), old = Number(st.S[k]) || 0;
    const gain = Math.max(0, sc - old) * 2; st.S[k] = Math.max(old, sc); save();
    studied('s-' + k);
    if (gain) add(gain, `${t('quiz')}: ${score}/${total}`);
    if (old < 7 && sc >= 7) setTimeout(() => { add(20, t('passed')); confetti(130); }, gain ? 900 : 0);
    refresh(); return gain;
  }
  // So'z kartochkalari: har dars uchun ochilgan eng ko'p kartochka soni (qurilmalar birlashganda — kattasi)
  function cards(key, n) { const k = String(key).slice(0, 60); if (!(n > (Number(st.cards[k]) || 0))) return; st.cards[k] = n; save(); checkAch(); save(); }
  // Fan bo'yicha oxirgi ochilgan mavzu («Bugungi dars» kartasi uchun)
  function setLast(sj, o) { if (!sj || !o) return; const k = String(sj).slice(0, 12), old = st.ls[k]; if (old && old.h === o.h) { old.at = Date.now(); save(); return; } st.ls[k] = { h: String(o.h || '').slice(0, 60), t: String(o.t || '').slice(0, 120), n: Number(o.n) || 0, at: Date.now() }; save(); }
  // So'z o'yinlari: dars bo'yicha eng yaxshi natija (juftini top — tugatildi, tezkor — ball); birinchi g'alaba +5 XP
  function game(key, kind, score) {
    const k = String(key).slice(0, 60), g = (st.G[k] = st.G[k] || {}), first = !g.m && !g.sp;
    if (kind === 'm') g.m = 1; else g.sp = Math.max(Number(g.sp) || 0, Number(score) || 0);
    save(); if (first) add(5, t('game')); checkAch(); save(); refresh(); return first ? 5 : 0;
  }
  // Darslik mashqi (zk-ex.js): eng yaxshi foiz saqlanadi; tekshiriladigan mashq birinchi marta tugatilganda +3 XP
  function exercise(key, id, pct, scored) {
    const k = String(key).slice(0, 60), g = (st.G[k] = st.G[k] || {}), x = (g.x = g.x || {}), first = !(id in x);
    x[id] = Math.max(Number(x[id]) || 0, Number(pct) || 0); save();
    if (first && scored) add(3, t('ex')); refresh();
  }
  // O'qish tezligi (reading.js): R.h — so'nggi natijalar { vaqt: {t: matn, l: til, w: so'z/daqiqa, q: tushunish %} }, R.b — til bo'yicha rekord, R.d — matn bo'yicha eng yaxshi.
  // Kaliti vaqt bo'lgani uchun qurilmalar birlashganda (mergeProg) natijalar yo'qolmaydi. Birinchi o'qilgan matn +10 XP, yangi rekord +5.
  function reading(id, l, w, q) {
    const R = (st.R = st.R || {}); R.h = R.h || {}; R.b = R.b || {}; R.d = R.d || {};
    const old = Number(R.b[l]) || 0, first = !R.d[id], record = old > 0 && w > old;
    R.h[Date.now()] = { t: id, l, w, q }; R.b[l] = Math.max(old, w); R.d[id] = Math.max(Number(R.d[id]) || 0, w);
    Object.keys(R.h).sort((a, b) => a - b).slice(0, -90).forEach((k) => delete R.h[k]); save();
    studied('r-' + id);
    const gain = (first ? 10 : 0) + (record ? 5 : 0); if (gain) add(gain, t('read')); refresh(); return { gain, record };
  }
  const readings = (l) => Object.entries((st.R && st.R.h) || {}).filter(([k, x]) => +k && x && x.l === l && x.w > 0).map(([k, x]) => ({ at: +k, t: x.t, w: x.w, q: x.q })).sort((a, b) => a.at - b.at);
  const readBest = (l) => Number(st.R && st.R.b && st.R.b[l]) || 0;
  function setAv(v) { st.av = String(v || '').slice(0, 8); save(); }
  function test(score) { add(score, t('test') + ` ✅`); }
  window.addEventListener('zk:labdone', (e) => lab(e.detail.id));

  function state(g, n) { const r = st.L[lk(g, n)]; return !r ? '' : r.done ? 'done' : 'started'; }
  function grade(g, total) { let done = 0, started = 0; for (let n = 1; n <= total; n++) { const s = state(g, n); if (s === 'done') done++; else if (s) started++; } return { done, started, total, p: Math.round((100 * done) / total) }; }

  /* ---- views ---- */
  function ring(p, inner, cls) { return `<div class="xring ${cls || ''}" style="--p:${Math.round(p * 100)}">${inner}</div>`; }
  function homeCard(ctx) {
    const lv = level(st.xp), td = today(), sk = streak();
    const lastK = st.last; let cont = '#g6-1', contT = `${ctx.t('nav_g6')} • 1`;
    if (lastK) { const [g, n] = lastK.split('-'); const L = ctx.B[g] && ctx.B[g].lessons[n - 1]; if (L) { cont = '#' + lastK; contT = `${g.slice(1)}-${lang() === 'ru' ? 'кл.' : lang() === 'en' ? 'gr.' : 'sinf'} • ${n}. ${ctx.tr(L.t)}`; } }
    return `<div class="xpcard">
      <div class="xc-lv">${ring(lv.p, `<b>${lv.L}</b><small>${t('lvl')}</small>`, 'big')}<div><small class="xc-k">${t('your_path')}</small><h3 class="zk-rkh">${badge(lv.L, 40)}${rank(lv.L)}</h3><div class="xbar"><div style="width:${Math.round(lv.p * 100)}%"></div></div><small class="xc-m">⚡ ${st.xp} XP • ${lv.b - st.xp} XP ${t('next_lvl')}</small></div></div>
      <div class="xc-goal">${ring(Math.min(1, td.n / td.goal), `<b>${Math.min(td.n, td.goal)}/${td.goal}</b>`, 'goal')}<div><small class="xc-k">🎯 ${t('today')}</small><b class="xc-v">${td.goal} ${t('lessons_w')}</b><small class="xc-m">${t('hint_goal')}</small></div></div>
      <div class="xc-st"><span class="flame ${sk ? 'on' : ''}">🔥</span><div><b class="xc-v">${sk}</b><small class="xc-m">${t('streak')}</small></div></div>
      <a class="btn pri xc-go" href="${cont}"><span>▶ ${lastK ? t('cont') : t('start')}</span><small>${contT}</small></a>
    </div>`;
  }
  function page(app, ctx) {
    const lv = level(st.xp), sk = streak(), td = today();
    const g6 = grade('g6', ctx.B.g6.lessons.length), g7 = grade('g7', ctx.B.g7.lessons.length), g8 = ctx.B.g8 ? grade('g8', ctx.B.g8.lessons.length) : null;
    const gbox = (g, o) => `<a class="gprog ${g}" href="#${g}"><div class="gp-h"><b>${ctx.t('nav_' + g)}</b><span>${o.done} / ${o.total}</span></div><div class="xbar big"><div style="width:${o.p}%"></div><i style="width:${Math.round((100 * (o.done + o.started)) / o.total)}%"></i></div><small>⭐ ${o.done} ${t('st_done').toLowerCase()} • ▶ ${o.started} ${t('st_start').toLowerCase()}</small></a>`;
    app.innerHTML = `<div class="page-h me"><div class="wrap"><div class="crumbs"><a href="#home">${ctx.t('nav_home')}</a> / ${t('me')}</div><h1>🏆 ${t('me')}</h1><p>${t('me_p')}</p></div></div>
    <div class="wrap me-wrap">
      ${homeCard(ctx)}
      <div class="me-stats">
        <div class="mst"><span>⚡</span><b>${st.xp}</b><small>${t('total_xp')}</small></div>
        <div class="mst"><span>⭐</span><b>${nDone(st)}</b><small>${t('done_l')}</small></div>
        <div class="mst"><span>🧪</span><b>${Object.keys(st.labs).length}</b><small>${t('labs_w')}</small></div>
        <div class="mst"><span>🔥</span><b>${best(st)}</b><small>${t('best_streak')}</small></div>
      </div>
      <div class="me-grid">
        <div class="panel"><h3>📊 ${t('grade_prog')}</h3>${gbox('g6', g6)}${gbox('g7', g7)}${g8 ? gbox('g8', g8) : ''}
          <h3 style="margin-top:18px">🎯 ${t('goal_set')}</h3><div class="seg goalseg">${[1, 2, 3, 5].map((v) => `<button data-g="${v}" class="${st.goal === v ? 'on' : ''}">${v}</button>`).join('')}</div><small class="xc-m" style="margin-left:8px">${t('per_day')} • ${Math.min(td.n, td.goal)}/${td.goal}</small>
          <h3 style="margin-top:18px">💡 ${t('how')}</h3><ul class="xrules">
            <li><b>+5</b>${t('r_visit')}</li><li><b>+15</b>${t('r_lab')}</li><li><b>+2</b>${t('r_quiz')}</li><li><b>+20</b>${t('r_pass')}</li><li><b>+10</b>${t('r_goal')}</li><li><b>+1</b>${t('r_test')}</li></ul>
          <button class="btn sec sm" id="xpReset" style="margin-top:10px">🗑 ${t('reset')}</button></div>
      </div>
    </div>`;
    app.querySelectorAll('.goalseg button').forEach((b) => (b.onclick = () => { st.goal = +b.dataset.g; save(); const d = st.days[day()]; if (d && d.ls.length >= st.goal && !st.goalDone[day()]) { st.goalDone[day()] = 1; save(); add(10, t('goal_done')); confetti(120); } page(app, ctx); refresh(); }));
    document.getElementById('xpReset').onclick = () => { if (confirm(t('reset_q'))) { st = { xp: 0, L: {}, labs: {}, days: {}, goal: 2, ach: {}, goalDone: {}, S: {}, cards: {} }; save(); page(app, ctx); refresh(); } };
  }

  window.XP = { t, add, visit, lab, quiz, sjQuiz, cards, setAv, setLast, game, exercise, reading, readings, readBest, streak, best, ACH, nSj, nCards, test, state, grade, homeCard, page, refresh, toast, confetti, level, rank, rankI, badge, get s() { return st; } };
})();

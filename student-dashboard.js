/* Zukko Kimyo — student's personal dashboard.
   Uses the existing XP state. No fabricated statistics or public leaderboard. */
(function () {
  'use strict';
  const copy = {
    uz: {
      title: "Mening o‘quv markazim", sub: "Natijalaringiz, haftalik faollik va keyingi qadamingiz — bir joyda.",
      xp: "To‘plangan XP", done: "O‘zlashtirilgan dars", labs: "Ko‘rilgan tajriba", streak: "Ketma-ket kun", badges: "Olingan nishon",
      week: "Oxirgi 7 kun", weekSub: "Kun davomida ishlangan XP (shaxsiy statistika)",
      continue: "Darsni davom ettirish", start: "Birinchi darsni boshlash",
      grade: "Sinflar bo‘yicha", finished: "tugallangan",
      tasks: "Bugungi vazifalar", task1: "Bitta dars testini ishlash", task2: "Bitta 3D tajribani yakunlash",
      task3: "Kunlik dars maqsadiga yetish", ready: "Bajarildi", later: "Bajarilmagan",
      quick: "Tezkor kirish", qtest: "Test ishlash", qlab: "3D laboratoriya", qtable: "Davriy jadval",
      qbadge: "Yutuqlarim", qcert: "Sertifikat", qadmin: "Boshqaruv", qteacher: "O‘qituvchi paneli",
      caution: "Statistika shaxsiy o‘qish tarixingizdan hisoblangan.",
      newH: "Boshlash uchun 3 qadam", newP: "Grafik birinchi XP to‘plaganingizdan keyin to‘ladi.",
      new1: "Birinchi darsni oching", new2: "3D tajribani oxirigacha ko‘ring", new3: "Dars testini 7/10 dan yuqori yeching"
    },
    en: {
      title: "My learning dashboard", sub: "Progress, weekly activity and your next step in one place.",
      xp: "Total XP", done: "Lessons mastered", labs: "Experiments completed", streak: "Day streak", badges: "Badges earned",
      week: "Last 7 days", weekSub: "XP earned per day (personal history)",
      continue: "Continue learning", start: "Start first lesson",
      grade: "By grade", finished: "completed",
      tasks: "Today's goals", task1: "Practise one lesson quiz", task2: "Complete one 3D experiment",
      task3: "Reach the daily lesson goal", ready: "Done", later: "Not yet",
      quick: "Quick actions", qtest: "Take a quiz", qlab: "3D laboratory", qtable: "Periodic table",
      qbadge: "My progress", qcert: "Certificate", qadmin: "Administration", qteacher: "Teacher panel",
      caution: "The figures come from your personal learning history.",
      newH: "Three steps to get started", newP: "The chart fills in after you earn your first XP.",
      new1: "Open your first lesson", new2: "Watch a 3D experiment to the end", new3: "Score 7/10 or more on a lesson quiz"
    },
    ru: {
      title: "Мой учебный центр",
      sub: "Прогресс, активность за неделю и следующий шаг — в одном месте.",
      xp: "Всего XP",
      done: "Уроков освоено",
      labs: "Опытов пройдено",
      streak: "Дней подряд",
      badges: "Получено значков",
      week: "Последние 7 дней",
      weekSub: "XP за каждый день (личная история)",
      continue: "Продолжить учёбу",
      start: "Начать первый урок",
      grade: "По классам",
      finished: "выполнено",
      tasks: "Цели на сегодня",
      task1: "Пройти тест одного урока",
      task2: "Пройти один 3D-опыт",
      task3: "Выполнить цель по урокам на день",
      ready: "Готово",
      later: "Пока нет",
      quick: "Быстрые действия",
      qtest: "Пройти тест",
      qlab: "3D-лаборатория",
      qtable: "Таблица Менделеева",
      qbadge: "Мои успехи",
      qcert: "Сертификат",
      qadmin: "Администрирование",
      qteacher: "Панель учителя",
      caution: "Данные взяты из вашей личной истории обучения.",
      newH: "Три шага для начала",
      newP: "График заполнится после первого XP.",
      new1: "Откройте первый урок",
      new2: "Досмотрите 3D-опыт до конца",
      new3: "Наберите 7/10 и больше в тесте урока"
    }
  };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const IK = (n) => '<img class="zk-ik" src="assets/ikonkalar/' + n + '.webp" width="44" height="44" alt="" loading="lazy" decoding="async">';
  const localDate = (d) => d.toLocaleDateString('sv');
  const safeNum = (x) => Math.max(0, Number(x) || 0);
  // Only a quiz attempt (including zero), a positive best, or a pass counts.
  function study(ctx, state) {
    const say = (uz, ru, en) => ctx.lang === 'ru' ? ru : ctx.lang === 'en' ? en : uz;
    const attempts = new Set(Object.values(state.days || {}).flatMap(d => d?.quizAttempts || []));
    const lessons = [];
    for (const grade of ctx.grades || []) {
      (ctx.B[grade]?.lessons || []).forEach((lesson, i) => {
        if (!ctx.lessonOk(i + 1)) return;
        const id = grade + '-' + (i + 1), record = state.L?.[id];
        const score = record?.best;
        const tested = Number.isFinite(score) && score >= 0 && score <= 10 &&
          (attempts.has(id) || score > 0 || record.done);
        lessons.push({ id, title: ctx.tr(lesson.t), lesson, tested, score, passed: !!record?.done });
      });
    }
    if (!lessons.length) return '';
    const results = lessons.filter(r => r.tested).sort((a,b) => a.score - b.score);
    const passed = results.filter(r => r.passed).length;
    const avg = results.length ? Math.round(results.reduce((n,r) => n + r.score, 0) * 10 / results.length) : null;
    const medals = [[1, say('Bronza','Бронза','Bronze')], [5, say('Kumush','Серебро','Silver')], [10, say('Oltin','Золото','Gold')]];
    const earned = medals.filter(([n]) => passed >= n);
    const next = medals[earned.length];
    const review = results.filter(r => !r.passed).slice(0,3);
    const target = lessons.find(r => !r.tested);
    const link = r => '<a href="#' + r.id + '">' + esc(r.title) + '</a>';
    const hint = say('Mavzu yoki savol yozing','Введите тему или вопрос','Enter a topic or question');
    const answer = say('Darslikdan','Из учебника','From the textbook');
    const ask = say('So‘rash','Спросить','Ask');
    const words = s => s.toLowerCase().replace(/[’‘'ʻʼ]/g,'').match(/[\p{L}\p{N}]{2,}/gu) || [];
    const clean = v => ctx.tr(v).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
    let index;
    function lookup(query) {
      if (!index) index = lessons.flatMap(r => {
        const lines = [...(r.lesson.terms || []).map(pair => pair.map(clean).join(' — ')),
          ...(r.lesson.pts || []).map(clean)];
        return lines.filter(Boolean).map(line => ({ r, line, tokens: words(line), title: words(r.title) }));
      });
      const keys = [...new Set(words(query))].filter(w => !['nima','qanday','uchun','what','is','the','что','такое','это'].includes(w));
      let best = 0, match;
      for (const row of index) {
        let score = 0;
        for (const w of keys) {
          if (row.tokens.includes(w)) score += 3;
          else if (w.length >= 4 && row.tokens.some(t => t.startsWith(w))) score++;
          if (row.title.includes(w)) score += 2;
        }
        if (score > best) { best = score; match = row; }
      }
      return match;
    }
    bindTutor = form => {
      const output = form.querySelector('output'), btn = form.querySelector('button');
      form.onsubmit = async event => {
        event.preventDefault();
        if (btn.disabled) return;
        const question = form.querySelector('input').value.trim();
        const match = lookup(question);
        if (!match) {
          output.textContent = say('Mos izoh topilmadi. Boshqa atamani sinang.', 'Попробуйте другой термин.', 'Try another term.');
          return;
        }
        output.innerHTML = '<b>' + answer + '</b> · ' + link(match.r) + '<p>' + esc(match.line) + '</p>';
        const model = window.LanguageModel;
        if (!model) return;
        const lang = ctx.lang || 'uz';
        const options = { expectedInputs: [{type:'text', languages:[lang]}], expectedOutputs: [{type:'text', languages:[lang]}] };
        let session;
        btn.disabled = true;
        try {
          if (await model.availability(options) !== 'available') return;
          btn.textContent = '…';
          session = await model.create(options);
          const reply = await session.prompt('Tutor a school student in ' + lang +
            '. Use only the excerpt. Explain briefly and ask one practice question. If unrelated return NONE. Excerpt: ' +
            match.line + '\nQuestion: ' + question, {signal: AbortSignal.timeout(20000)});
          if (reply.trim() && !reply.includes('NONE')) {
            const note = document.createElement('p');
            note.textContent = say('AI · Darslik bilan tekshiring','ИИ · Сверьте с учебником','AI · Check against the textbook') + ' — ' + reply;
            output.append(note);
          }
        } catch { /* Unsupported language or device: keep the cited excerpt. */ }
        finally { btn.disabled = false; btn.textContent = ask; session?.destroy(); }
      };
    };
    return `<style>
    .zk-study{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:18px 0;overflow-wrap:anywhere}
    .zk-study article{padding:clamp(16px,2vw,26px);border:1px solid var(--line);border-radius:20px;background:var(--card,#fff);min-width:0}
    .zk-study article:first-child{background:linear-gradient(125deg,#063d45,#006860);color:white}
    .zk-study article:first-child :is(a,h3,p){color:inherit}
    .zk-study h3,.zk-study p{margin:0 0 10px;line-height:1.45}
    .zk-study strong{font-size:32px;display:block}
    .zk-study progress{display:block;width:100%;accent-color:#f5b644;margin:10px 0}
    .zk-study a{display:inline-flex;align-items:center;min-height:44px;text-decoration:underline}
    .zk-study form{display:grid;gap:10px}
    .zk-study input,.zk-study button{font:inherit;min-width:0;width:100%;min-height:46px;border-radius:12px;padding:10px 14px}
    .zk-study input{background:transparent;color:inherit;border:1px solid currentColor;font-size:16px}
    .zk-study button{border:0;background:#00645d;color:white;font-weight:700;cursor:pointer}
    .zk-study output{white-space:pre-line}
    @media(max-width:720px){.zk-study,.zk-dash .zk-dash-body{grid-template-columns:minmax(0,1fr)}.zk-dash .zk-dash-head{flex-wrap:wrap}.zk-dash .zk-dash-continue{max-width:100%;white-space:normal;overflow-wrap:anywhere}}
    </style><div class="zk-study">
    <article><h3>${say('Kimyo · Shaxsiy liga','Химия · Личная лига','Chemistry · Personal league')} · ${earned.length ? earned.at(-1)[1] : say('Start','Старт','Start')}</h3>
    <strong>${avg === null ? '—' : avg + '%'}</strong>
    <p>${say('Eng yaxshi ballar o‘rtachasi','Среднее лучших баллов','Average of best scores')} · ${results.length}/${lessons.length} ${say('dars','уроков','lessons')}</p>
    <small>${say('Testdan o‘tilgan darslar','Пройденные тесты','Lessons passed')} · ${passed} ${next ? "/ " + next[0] : ""} ${next ? '→ ' + next[1] : '✓'}</small>
    <progress aria-label="${say('Liga','Лига','League')}" max="${next?.[0] || 10}" value="${Math.min(10,passed)}"></progress>
    <small>${medals.map(([n,name]) => (passed >= n ? '✓ ' : '') + name + ' ' + n).join(' · ')}</small>
    ${review.length ? '<h4>' + say('Takrorlash','Повторить','Review') + '</h4>' + review.map(r => '<div>' + r.score + '/10 · ' + link(r) + '</div>').join('') : target ? '<div>' + say('Keyingi dars','Далее','Next lesson') + ' · ' + link(target) + '</div>' : ''}
    </article><article><h3>${say('Kimyo yordamchisi','Помощник по химии','Chemistry tutor')}</h3>
    <p>${say('Darslikdan izoh toping. Mos mahalliy AI modeli mavjud bo‘lsa, qo‘shimcha tushuntirish va mashq olasiz.','Найдите пояснение в учебнике. Совместимая локальная модель ИИ добавит объяснение и упражнение.','Find a textbook explanation. A compatible local AI model can add guidance and a practice question.')}</p>
    <zk-study-tutor><form><input required maxlength="180" autocomplete="off" placeholder="${hint}" aria-label="${hint}"><button>${ask}</button><output aria-live="polite"></output></form></zk-study-tutor>
    </article></div>`;
  }
  let bindTutor;
  if (window.customElements && !customElements.get('zk-study-tutor')) {
    customElements.define('zk-study-tutor', class extends HTMLElement {
      connectedCallback() { bindTutor?.(this.querySelector('form')); }
    });
  }
  function render(ctx) {
    const xp = window.XP;
    if (!xp || !ctx || !ctx.B) return '';
    const L = copy[ctx.lang] || copy.uz, state = xp.s;
    const days = state.days || {}, now = new Date();
    const weeks = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = localDate(d);
      const value = safeNum((days[key] || {}).xp);
      weeks.push({ key, value, text: ctx.lang === 'en' ? d.toLocaleDateString('en-US', { weekday: 'short' }) : ctx.lang === 'ru' ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'][d.getDay()] : ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'][d.getDay()] });
    }
    const max = Math.max(1, ...weeks.map((d) => d.value));
    const totalWeek = weeks.reduce((s, d) => s + d.value, 0);
    const today = days[localDate(now)] || {};
    const todayLessons = Array.isArray(today.ls) ? today.ls.length : 0;
    const goal = Math.max(1, Number(state.goal) || 2);
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    // Kunlik vazifalarda takror ishlangan test/tajriba ham hisobga olinadi.
    const labToday = (Array.isArray(today.labAttempts) && today.labAttempts.length > 0) || Object.values(state.labs || {}).some((ts) => typeof ts === 'number' && ts >= todayStart);
    const doneToday = (Array.isArray(today.quizAttempts) && today.quizAttempts.length > 0) || Object.values(state.L || {}).some((record) => record && record.done && Number(record.done) >= todayStart);
    const done = Object.values(state.L || {}).filter((v) => v && v.done).length;
    const labs = Object.keys(state.labs || {}).length;
    const level = xp.level(safeNum(state.xp));
    const completed = [doneToday, labToday, todayLessons >= goal];
    let cont = '#g6-1';
    let label = L.start;
    if (/^g[678]-[1-9]\d*$/.test(state.last || '')) {
      const [g, nStr] = state.last.split('-');
      const n = Number(nStr), book = ctx.B[g], lesson = book && book.lessons[n - 1];
      if (lesson) { cont = '#' + state.last; label = ctx.tr(lesson.t); }
    }
    const quicks = [
      ['#tests', IK('clip'), L.qtest], ['#lab', IK('flask'), L.qlab],
      ['#ptable', IK('cube'), L.qtable], ['#me', IK('trophy'), L.qbadge], ['#certificate', IK('scroll'), L.qcert]
    ];
    if (window.ZKAuth?.user) quicks.unshift(['#kundalik', IK('clip'), ({en:'Diary',ru:'Дневник'})[ctx.lang] || 'Elektron kundalik']);
    if (window.ZKAuth && ZKAuth.isAdmin && ZKAuth.isAdmin()) quicks.push(['#admin', IK('shield'), L.qadmin]);
    if (window.ZKAuth && ZKAuth.isStaff && ZKAuth.isStaff()) quicks.push(['#teacher', IK('board'), L.qteacher]);
    const questNames = [L.task1, L.task2, L.task3];
    return `<section class="zk-dash blk" aria-label="${L.title}">
      <div class="wrap">
        <div class="zk-dash-head"><div><span class="zk-eyebrow">⚡ ${esc(L.title)}</span><h2>${esc(L.title)}</h2><p>${esc(L.sub)}</p></div>
          <a class="btn pri zk-dash-continue" href="${cont}"><strong class="zk-dash-continue-l">▶ ${esc(L.continue)}</strong><span>${esc(label)}</span></a></div>
        <div class="zk-dash-kpis">
          ${[[ IK('bolt'), state.xp || 0, L.xp ], [ IK('star'), done, L.done ], [ IK('flask'), labs, L.labs ], [ IK('trophy'), state.ach && typeof state.ach === 'object' ? Object.keys(state.ach).length : 0, L.badges ]].map(([ic,v,title]) => `<div class="zk-dash-kpi"><span class="zk-dash-icon">${ic}</span><strong data-count="${safeNum(v)}">${safeNum(v)}</strong><small>${esc(title)}</small></div>`).join('')}
        </div>
        ${study(ctx, state)}
        <div class="zk-dash-body">
          <section class="zk-dash-panel zk-dash-week"><div class="zk-dash-label"><div><h3>📊 ${esc(L.week)}</h3><p>${esc(L.weekSub)}</p></div><b>+${totalWeek} XP</b></div>
            ${totalWeek === 0 && safeNum(state.xp) === 0 ? `<div class="zk-dash-new"><b>${esc(L.newH)}</b><p>${esc(L.newP)}</p><ol>
              ${[[cont, L.new1, 5], ['#lab', L.new2, 15], ['#tests', L.new3, 20]].map(([href, txt, n], i) => `<li><a href="${href}"><span class="zk-dash-new-n">${i + 1}</span><span class="zk-dash-new-t">${esc(txt)}</span><span class="zk-dash-new-xp">+${n} XP</span></a></li>`).join('')}
            </ol></div>` : `<div class="zk-bars" role="img" aria-label="${esc(L.weekSub)}">
              ${weeks.map((d,i) => `<div class="zk-bar-col"><span class="zk-bar-value">${d.value || ''}</span><div class="zk-bar-track"><div class="zk-bar-fill ${i === 6 ? 'current' : ''}" style="height:${d.value ? Math.max(5, Math.round(100 * d.value / max)) : 0}%"></div></div><small>${esc(d.text)}</small></div>`).join('')}
            </div>`}
          </section>
          <section class="zk-dash-panel zk-dash-quests"><div class="zk-dash-label"><div><h3>🎯 ${esc(L.tasks)}</h3><p>${completed.filter(Boolean).length}/3</p></div><span class="zk-level">${ctx.lang === 'en' ? 'Lv ' + level.L : ctx.lang === 'ru' ? 'Ур. ' + level.L : level.L + '-daraja'}</span></div>
            ${questNames.map((name,i) => `<div class="zk-quest ${completed[i]?'done':''}"><span class="zk-quest-check" aria-hidden="true">${completed[i]?'✓':i+1}</span><div><b>${esc(name)}</b><small>${completed[i]?L.ready:L.later}</small></div></div>`).join('')}
            <div class="zk-goal-line"><div class="zk-goal-track"><div style="width:${Math.min(100, Math.round(todayLessons / goal * 100))}%"></div></div><small>${Math.min(todayLessons,goal)}/${goal}</small></div>
            <h3 class="zk-actions-title">🚀 ${esc(L.quick)}</h3>
            <div class="zk-quick-actions">${quicks.map(([href,ic,name])=>`<a href="${href}"><span>${ic}</span>${esc(name)}</a>`).join('')}</div>
          </section>
        </div>
        <p class="zk-dash-foot">${esc(L.caution)}</p>
      </div>
    </section>`;
  }
  window.ZKDashboard = { render };
})();

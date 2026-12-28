// Student diary. Permissions are checked again by Firestore rules.
window.ZKDiary = async function (app, lang = 'uz') {
  const L = (uz, en, ru) => (lang === 'en' ? en : lang === 'ru' ? ru : uz);
  const A = window.ZKAuth,
    B = A.backend,
    me = A.user,
    e = A.esc,
    staff = A.isStaff();
  if (!me) return;
  const root = document.createElement('section');
  root.className = 'wrap zd';
  app.replaceChildren(root);
  const day = (t) => new Date(+t + 18000000).toISOString().slice(0, 10),
    today = day(Date.now());
  const warn = () => {
    root.textContent = L(
      'Kundalik yuklanmadi. Internet va kirish huquqini tekshiring.',
      'Could not load the diary. Check your connection and permissions.',
      'Проверьте подключение и права доступа.',
    );
  };
  try {
    const admin = A.isAdmin(),
      permitted = staff && !admin ? (await B.get('users', me.uid)).diaryClasses || [] : [];
    const subjectName = (k) => window.ZKSubjects?.get(k)?.name?.[lang] || window.ZKSubjects?.get(k)?.name?.uz || k;
    const subjects = A.mySubjects();
    const students = staff
      ? (await B.list('users', 'role', 'student')).filter(
          (x) => !x.disabled && x.status !== 'pending' && (admin || permitted.includes(x.cls)),
        )
      : [{ ...me, id: me.uid }];
    if (!students.length) {
      const none =
        staff && !admin
          ? L(
              'Administrator kundalik uchun sinf biriktirishi kerak.',
              'Ask an administrator to assign a class.',
              'Администратор должен назначить класс.',
            )
          : L('O‘quvchi topilmadi', 'No students found', 'Учеников нет');
      root.innerHTML = `<div class="zd-none"><h1>${L('Elektron kundalik', 'E-diary', 'Электронный дневник')}</h1><p>${none}</p>
        <div class="zd-none-a"><a class="btn" href="#${admin ? 'admin' : 'teacher'}">${admin ? L('Boshqaruv paneli', 'Admin panel', 'Панель управления') : L('O‘qituvchi paneli', 'Teacher panel', 'Панель учителя')}</a><a class="btn sec" href="#exams">${L('Testlar va uy vazifalari', 'Tests and homework', 'Тесты и домашние задания')}</a></div></div>`;
      return;
    }
    let id = students.some((s) => s.id === sessionStorage.zk_diary_uid)
      ? sessionStorage.zk_diary_uid
      : students[0].id;
    let selectedClass = '',
      search = '';
    const normalize = (value) =>
      String(value)
        .toLowerCase()
        .replace(/['’‘ʻʼ`]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    const label = (p) => [p.name, p.cls, p.login ? '@' + p.login : p.id.slice(-6)].filter(Boolean).join(' · ');
    const ordered = [...students].sort((a, b) => label(a).localeCompare(label(b), 'uz', { numeric: true }));
    let offset = 0,
      seq = 0,
      cache = new Map();
    const teachers = admin ? (await B.list('users', 'role', 'teacher')).filter((t) => !t.disabled) : [];
    const classes = [...new Set(students.map((p) => p.cls).filter(Boolean))].sort();
    const grants =
      admin && teachers.length
        ? `<details class="zd-grants"><summary>${L('O‘qituvchiga sinf biriktirish', 'Assign classes to a teacher', 'Назначить классы учителю')}</summary><label>${L('O‘qituvchi ', 'Teacher ', 'Учитель ')}<select id="zd-teacher">${teachers.map((t) => '<option value="' + e(t.id) + '">' + e(t.name) + ' · ' + e(t.login) + '</option>').join('')}</select></label><div id="zd-classes"></div><button id="zd-grant">${L('Ruxsatlarni saqlash', 'Save access', 'Сохранить доступ')}</button> <output id="zd-msg"></output></details>`
        : '';

    const fmt = (d) => d.split('-').reverse().join('.'),
      days =
        lang === 'ru'
          ? ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота']
          : lang === 'en'
            ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
            : ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
    const show = () => draw().catch(warn);
    async function draw() {
      const rev = ++seq,
        s = students.find((x) => x.id === id),
        m = new Date(today + 'T00:00:00Z');
      m.setUTCDate(m.getUTCDate() - ((m.getUTCDay() + 6) % 7) + offset * 7);
      const dates = Array.from({ length: 7 }, (_, i) => day(+m + i * 86400000));
      if (!cache.has(id))
        cache.set(
          id,
          Promise.all([
            B.list('diary', 'uid', id),
            B.list('diaryAttendance', 'uid', id),
            B.list('examResults', 'uid', id),
          ]),
        );
      const [grades, att, results] = await cache.get(id);
      if (rev !== seq) return;
      const rows = grades.filter((r) => dates.includes(r.date)),
        exams = results.filter(
          (r) => Number.isFinite(+r.at) && Math.abs(+r.at) < 8e15 && dates.includes(day(r.at)),
        ),
        avg = rows.length ? (rows.reduce((v, r) => v + r.grade, 0) / rows.length).toFixed(1) : '—';
      const status = (d) => att.find((a) => a.date === d)?.status,
        names = {
          present: L('Keldi', 'Present', 'Присутствует'),
          absent: L('Kelmadi', 'Absent', 'Отсутствует'),
          late: L('Kechikdi', 'Late', 'Опоздание'),
        };
      root.innerHTML = `
 <div class="zd-nav"><a href="#home">← ${L('Bosh sahifa', 'Home', 'Главная')}</a><a href="#exams">${staff ? L('Test va vazifalar', 'Tests and assignments', 'Тесты и задания') : L('Vazifalarim', 'My assignments', 'Мои задания')} ↗</a><a href="#${staff ? (A.isAdmin() ? 'admin' : 'teacher') : 'me'}">${L('Kabinet', 'Dashboard', 'Кабинет')} ↗</a></div>
 ${grants}
 ${
   staff
     ? `<div class="zd-filters">
 <label>${L('Sinf', 'Class', 'Класс')}<select id="zd-class"><option value="">${L('Barcha sinflar', 'All classes', 'Все классы')}</option>${classes.map((c) => '<option value="' + e(c) + '">' + e(c) + '</option>').join('')}</select></label>
 <label>${L('Ism yoki login', 'Name or login', 'Имя или логин')}<input id="zd-search" autocomplete="off" type="search" placeholder="${L('Qidirish…', 'Search…', 'Поиск…')}"></label>
 <label>${L('O‘quvchi', 'Student', 'Ученик')} <output id="zd-count"></output><select id="zd-user"></select></label>
 <button type="button" id="zd-clear">${L('Tozalash', 'Clear', 'Сбросить')}</button>
 </div><p role="status" id="zd-hint" hidden></p>`
     : ''
 }
 <div id="zd-record"><div class="zd-hero"><div><small>ZUKKO AKADEMIYASI　 /　 ${e(s.cls || '—')}</small><h1>${L('Elektron kundalik', 'School diary', 'Дневник')}</h1>
 <strong class="zd-owner">${staff ? e(label(s)) : e(s.name)}</strong></div>
 <div class="zd-stats">${[
   [avg, L('O‘rtacha baho', 'Average grade', 'Средний балл')],
   [
     dates.filter((d) => ['present', 'late'].includes(status(d))).length,
     L('Qatnashgan kun', 'Days attended', 'Дней посещено'),
   ],
   [exams.length, L('Test urinishlari', 'Test attempts', 'Попытки')],
 ]
   .map(([a, b]) => '<div><b>' + a + '</b>' + b + '</div>')
   .join('')}</div></div>
 <div class="zd-nav"><div><button id="zd-prev" aria-label="${L('Oldingi hafta', 'Previous week', 'Прошлая неделя')}">‹</button> <b>${fmt(dates[0])} – ${fmt(dates[6])}</b> <button id="zd-next" aria-label="${L('Keyingi hafta', 'Next week', 'Следующая неделя')}">›</button></div><button id="zd-now">${L('Shu hafta', 'This week', 'Эта неделя')}</button>${staff ? '<button id="zd-add">＋ ' + L('Baho qo‘yish', 'Add grade', 'Поставить оценку') + '</button>' : ''}</div>
 ${staff ? `<form hidden id="zd-form"><strong class="zd-target">${e(label(s))}</strong><label>${L('Sana', 'Date', 'Дата')}<input required name="date" type="date" min="${dates[0]}" max="${dates[6]}" value="${offset ? dates[0] : today}"></label><label>${L('Fan', 'Subject', 'Предмет')}<select name="subject" required>${subjects.map((k) => '<option value="' + e(k) + '">' + e(subjectName(k)) + '</option>').join('')}</select></label><label>${L('Baho', 'Grade', 'Оценка')}<select name="grade">${[5, 4, 3, 2, 1].map((n) => '<option>' + n + '</option>').join('')}</select></label><label>${L('Uy vazifasi yoki izoh', 'Homework or note', 'Задание или комментарий')}<input name="note" maxlength="300" required></label><button>${L('Saqlash', 'Save', 'Сохранить')}</button></form>` : ''}
 <div class="zd-week">${dates
   .map((d) => {
     let r = rows.filter((x) => x.date === d),
       xs = exams.filter((x) => day(x.at) === d);
     return `<article class="${d === today ? 'zd-today' : ''}"><div class="zd-day"><b>${days[new Date(d).getUTCDay()]}</b><small>${fmt(d)} ${d === today ? L(' • Bugun', ' • Today', ' • Сегодня') : ''}</small><span>${names[status(d)] || ''}</span></div><div class="zd-lines">
 ${r.map((x) => `<div><div><b>${e(subjectName(x.subject))}</b><p>${e(x.note)}</p><small>${e(x.author || '')}</small></div><strong class="zd-g${x.grade}">${x.grade}</strong></div>`).join('')}
 ${xs.map((x) => `<div><div><b>${e(x.title || L('Test natijasi', 'Test result', 'Результат теста'))}</b><p>${Number(x.correct)} / ${Number(x.total)} ${L('ta to‘g‘ri javob', 'correct', 'верно')}</p></div><strong>${Math.round((x.correct * 100) / Math.max(1, x.total))}%</strong></div>`).join('')}
 ${!r.length && !xs.length ? '<small>' + L('Yozuv yo‘q', 'No entries', 'Нет записей') + '</small>' : ''}</div></article>`;
   })
   .join(
     '',
   )}</div><p>${L('O‘rtacha baho faqat o‘qituvchi qo‘ygan baholardan hisoblanadi. Test foizlari alohida ko‘rsatiladi.', 'The average uses teacher grades only. Test percentages are shown separately.', 'Средний балл учитывает только оценки учителя. Проценты за тесты показаны отдельно.')}</p></div>`;
      const q = (id) => root.querySelector('#zd-' + id);
      if (grants) {
        const teacher = () => teachers.find((t) => t.id === q('teacher').value);
        const refresh = () => {
          q('msg').textContent = '';
          q('classes').innerHTML = classes
            .map(
              (c) =>
                '<label><input type="checkbox" value="' +
                e(c) +
                '" ' +
                ((teacher().diaryClasses || []).includes(c) ? 'checked' : '') +
                '> ' +
                e(c) +
                '</label>',
            )
            .join('');
        };
        refresh();
        q('teacher').onchange = refresh;
        q('grant').onclick = async () => {
          const t = teacher(),
            diaryClasses = [...q('classes').querySelectorAll(':checked')].map((c) => c.value);
          q('grant').disabled = q('teacher').disabled = true;
          try {
            await B.set('users', t.id, { diaryClasses }, true);
            t.diaryClasses = diaryClasses;
            q('msg').textContent = L('Saqlandi', 'Saved', 'Сохранено');
          } catch {
            q('msg').textContent = L('Saqlanmadi', 'Not saved', 'Не сохранено');
          } finally {
            q('grant').disabled = q('teacher').disabled = false;
          }
        };
      }
      q('prev').onclick = () => {
        offset--;
        show();
      };
      q('next').onclick = () => {
        offset++;
        show();
      };
      q('now').onclick = () => {
        offset = 0;
        show();
      };
      if (staff) {
        const picker = q('user'),
          group = q('class'),
          field = q('search');
        group.value = selectedClass;
        field.value = search;
        function filter() {
          search = field.value;
          selectedClass = group.value;
          const terms = normalize(search).split(' ');
          const found = ordered.filter(
            (p) =>
              (!selectedClass || selectedClass === p.cls) && terms.every((t) => normalize(label(p)).includes(t)),
          );
          const keep = found.some((p) => p.id === s.id);
          const hint = found.length
            ? L('O‘quvchini tanlang', 'Choose a student', 'Выберите ученика')
            : L('O‘quvchi topilmadi', 'No students found', 'Учеников нет');
          picker.replaceChildren(...found.map((p) => new Option(label(p), p.id, false, p.id === s.id)));
          if (!keep) picker.prepend(new Option(hint, '', true, true));
          picker.value = keep ? s.id : '';
          picker.disabled = !found.length;
          q('count').textContent = '(' + found.length + ')';
          q('record').hidden = !keep;
          q('hint').hidden = keep;
          q('hint').textContent = hint;
        }
        group.onchange = field.oninput = filter;
        q('clear').onclick = () => {
          group.value = field.value = '';
          filter();
          field.focus();
        };
        filter();
        picker.onchange = () => {
          if (!picker.value) return filter();
          q('record').hidden = true;
          picker.disabled = group.disabled = field.disabled = q('clear').disabled = true;
          sessionStorage.zk_diary_uid = id = picker.value;
          show();
        };
        q('add').onclick = () => {
          q('form').hidden = !q('form').hidden;
        };
        q('form').onsubmit = async (ev) => {
          ev.preventDefault();
          const f = ev.currentTarget,
            v = Object.fromEntries(new FormData(f));
          if (rev !== seq || picker.value !== s.id || id !== s.id || q('record').hidden) return;
          if (!v.note.trim() || !v.subject.trim() || !dates.includes(v.date)) return;
          f.querySelector('button').disabled = true;
          try {
            await B.put('diary', crypto.randomUUID(), {
              ...v,
              grade: +v.grade,
              uid: s.id,
              by: me.uid,
              author: me.name,
              created: B.NOW,
            });
            cache.delete(s.id);
            if (rev === seq) await show();
          } catch {
            f.querySelector('button').disabled = false;
            alert(
              L(
                'Baho saqlanmadi. Sinf va fan ruxsatini tekshiring.',
                'Grade not saved. Check class and subject access.',
                'Оценка не сохранена. Проверьте доступ к классу и предмету.',
              ),
            );
          }
        };
      }
    }
    await show();
  } catch {
    warn();
  }
};

/* Zukko Akademiyasi — administrator panelidagi «Ota-onalar» bo'limi (Telegram haftalik hisobot).
   Har o'quvchi uchun bir martalik havola yaratiladi (7 kun amal qiladi) va ota-onaga yuboriladi. Havolani faqat
   administrator yarata oladi — buni bot (telegram-bot/worker.mjs) Firestore'dagi rol bo'yicha tekshiradi. */
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function mount(host, users, lang) {
    const B = window.ZKAuth && ZKAuth.backend;
    if (!host) return;
    if (!B || !B.idToken || !window.ZKTg || !ZKAuth.isAdmin()) { host.remove(); return; } // sinov rejimida bot yo'q
    const T = (uz, ru, en) => (lang === 'ru' ? ru : lang === 'en' ? en : uz);
    const kids = (users || []).filter((u) => u.role === 'student' && u.status !== 'pending' && !u.disabled && u.id);
    const cmp = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true });
    const classes = [...new Set(kids.map((u) => u.cls || '—'))].sort(cmp);
    const urls = {}; // shu sahifada yaratilgan havolalar
    let cls = classes[0] || '', linked = null;
    host.innerHTML = `<h3>👨‍👩‍👧 ${T('Ota-onalarga haftalik hisobot', 'Еженедельный отчёт родителям', 'Weekly report for parents')}</h3>
      <div class="ad-sub" style="margin-top:0">${T('Havolani o‘quvchining ota-onasiga yuboring: u bosgach, bolaning haftalik natijasi, faolligi va bajarilmagan vazifalari Telegram’ga keladi. Havola bir kishiga, 7 kun amal qiladi; ikkinchi ota-ona uchun yana bitta yarating. Hisobot dushanba 12:00 dan keyin, siz (yoki kimyo o‘qituvchisi) saytni ochganingizda o‘zi ketadi.', 'Отправьте ссылку родителю ученика: после нажатия в Telegram будут приходить результаты за неделю, активность и невыполненные задания. Ссылка для одного человека, действует 7 дней; для второго родителя создайте ещё одну. Отчёт уходит сам после 12:00 понедельника, когда вы (или учитель химии) откроете сайт.', 'Send the link to the student’s parent: once opened, weekly results, activity and missed homework arrive in Telegram. Each link is for one person and lasts 7 days; create another for a second parent. Reports go out by themselves after 12:00 on Monday, when you (or a chemistry teacher) open the site.')}</div>
      <div class="ad-top" style="margin:0 0 12px;align-items:center"><label class="ad-mut" for="prCls">${T('Sinf', 'Класс', 'Class')}</label><select id="prCls" style="border:1px solid var(--zk-hair,#d9e4e2);border-radius:12px;padding:8px 10px;font:600 14px var(--f);background:var(--zk-surface,#fff);color:var(--zk-ink,#0f2a2c)">${classes.map((c) => `<option>${esc(c)}</option>`).join('')}</select>
        <button type="button" class="btn sec sm" data-all>${T('Butun sinfga havolalar', 'Ссылки для всего класса', 'Links for the whole class')}</button><span class="sp"></span>
        <button type="button" class="btn sec sm" data-now>${T('Hisobotni hozir yuborish', 'Отправить отчёт сейчас', 'Send the report now')}</button></div>
      <div id="prRows"></div><div class="ad-msg" id="prMsg" role="status" aria-live="polite"></div>`;
    const $ = (q) => host.querySelector(q), msg = $('#prMsg'), rows = $('#prRows');
    const say = (t, bad) => { msg.className = 'ad-msg ' + (bad ? 'er' : 'ok'); msg.textContent = t; };
    const oops = () => say('⚠ ' + T('Bot javob bermadi. Internetni tekshirib, qayta urinib ko‘ring.', 'Бот не ответил. Проверьте интернет и попробуйте снова.', 'The bot did not respond. Check the internet and try again.'), true);
    const api = async (body) => { const j = await ZKTg.post('/parents', body); if (!j.ok) throw new Error(j.error); return j; };
    const mine = () => kids.filter((u) => (u.cls || '—') === cls).sort((a, b) => cmp(a.name || a.login, b.name || b.login));
    const nm = (u) => u.name || u.login;
    function draw() {
      const l = mine();
      rows.innerHTML = l.length ? `<div class="ad-tw"><table class="ad"><thead><tr><th>${T('O‘quvchi', 'Ученик', 'Student')}</th><th>${T('Ota-ona', 'Родитель', 'Parent')}</th><th><span class="zk-sr">${T('Amallar', 'Действия', 'Actions')}</span></th></tr></thead><tbody>${l.map((u) => {
        const n = linked ? linked[u.id] || 0 : null;
        return `<tr data-u="${esc(u.id)}"><td><b>${esc(nm(u))}</b></td><td>${n == null ? '…' : n ? `<span class="ad-ok">✓ ${T(`${n} kishi ulangan`, `подключено: ${n}`, `${n} connected`)}</span>` : `<span class="ad-mut">${T('Ulanmagan', 'Не подключён', 'Not connected')}</span>`}</td>
          <td><div class="btns" style="margin:0"><button type="button" class="btn sec sm" data-a="code">${T('Havola', 'Ссылка', 'Link')}</button><button type="button" class="btn sec sm" data-a="preview">${T('Namuna', 'Образец', 'Preview')}</button>${n ? `<button type="button" class="btn sec sm" data-a="off">${T('Uzish', 'Отключить', 'Disconnect')}</button>` : ''}</div>${urls[u.id] ? `<input type="text" readonly value="${esc(urls[u.id])}" aria-label="${esc(nm(u))}: ${T('havola', 'ссылка', 'link')}" style="width:100%;box-sizing:border-box;margin-top:6px;border:1px solid var(--zk-hair,#d9e4e2);border-radius:12px;padding:8px 10px;font:600 14px var(--f);background:var(--zk-surface,#fff);color:var(--zk-ink,#0f2a2c)">` : ''}<pre data-pv hidden style="white-space:pre-wrap;font:inherit;margin:8px 0 0"></pre></td></tr>`;
      }).join('')}</tbody></table></div>` : `<p class="ad-mut">${T('Hali o‘quvchi yo‘q.', 'Учеников пока нет.', 'No students yet.')}</p>`;
      rows.querySelectorAll('input').forEach((i) => { i.onfocus = () => i.select(); });
      rows.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => act(b, b.closest('tr')); });
    }
    const copy = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; } };
    async function act(b, tr) {
      const uid = tr.dataset.u, u = kids.find((x) => x.id === uid);
      if (b.dataset.a === 'off' && !confirm(T(`${nm(u)}: ota-onaga hisobot yuborilmasinmi?`, `${nm(u)}: больше не отправлять отчёт родителям?`, `${nm(u)}: stop sending reports to the parents?`))) return;
      b.disabled = true;
      try {
        if (b.dataset.a === 'code') {
          const j = await api({ do: 'code', uids: [uid] }); if (!j.urls[uid]) throw new Error('user');
          urls[uid] = j.urls[uid]; const ok = await copy(urls[uid]); draw();
          say(ok ? T(`${nm(u)}: havola nusxalandi. Uni faqat shu o‘quvchining ota-onasiga yuboring.`, `${nm(u)}: ссылка скопирована. Отправьте её только родителю этого ученика.`, `${nm(u)}: link copied. Send it only to this student’s parent.`) : T(`${nm(u)}: havola tayyor, jadvaldan nusxalab oling.`, `${nm(u)}: ссылка готова, скопируйте её из таблицы.`, `${nm(u)}: link ready, copy it from the table.`));
        } else if (b.dataset.a === 'off') {
          await api({ do: 'off', uid }); linked[uid] = 0; draw(); say(T(`${nm(u)}: ota-ona uzildi.`, `${nm(u)}: родитель отключён.`, `${nm(u)}: parent disconnected.`));
        } else {
          const j = await api({ do: 'preview', uid }), pv = tr.querySelector('[data-pv]'); const d = new DOMParser().parseFromString(j.text || '', 'text/html');
          pv.textContent = d.body.textContent; pv.hidden = false; msg.textContent = '';
        }
      } catch (e) { oops(); }
      b.disabled = false;
    }
    $('#prCls').onchange = (e) => { cls = e.target.value; msg.textContent = ''; draw(); };
    $('[data-all]').onclick = async (e) => {
      const b = e.currentTarget, l = mine(); if (!l.length) return; b.disabled = true;
      try {
        for (let i = 0; i < l.length; i += 60) Object.assign(urls, (await api({ do: 'code', uids: l.slice(i, i + 60).map((u) => u.id) })).urls);
        draw(); const ok = await copy(l.filter((u) => urls[u.id]).map((u) => `${nm(u)}: ${urls[u.id]}`).join('\n'));
        say(ok ? T('Havolalar ro‘yxati nusxalandi. Har birini faqat o‘z ota-onasiga alohida yuboring, umumiy guruhga tashlamang.', 'Список ссылок скопирован. Отправьте каждую только своему родителю отдельно, не публикуйте в общей группе.', 'The list of links is copied. Send each one privately to its own parent, not to a shared group.') : T('Havolalar tayyor, jadvaldan nusxalab oling.', 'Ссылки готовы, скопируйте их из таблицы.', 'Links are ready, copy them from the table.'));
      } catch (x) { oops(); }
      b.disabled = false;
    };
    $('[data-now]').onclick = async (e) => {
      const b = e.currentTarget;
      if (!confirm(T('O‘tgan hafta hisoboti uni hali olmagan ota-onalarga yuborilsinmi?', 'Отправить отчёт за прошлую неделю родителям, которые его ещё не получили?', 'Send last week’s report to parents who have not received it yet?'))) return;
      b.disabled = true; say(T('Yuborilmoqda…', 'Отправка…', 'Sending…'));
      try { const r = await ZKTg.weekly(true); say(r.sent || r.failed ? T(`Yuborildi: ${r.sent} ta`, `Отправлено: ${r.sent}`, `Sent: ${r.sent}`) + (r.failed ? T(`, yetib bormadi: ${r.failed} ta`, `, не доставлено: ${r.failed}`, `, failed: ${r.failed}`) : '') : T('Yuboradigan hisobot yo‘q: ulangan ota-onalarning hammasi olgan.', 'Отправлять нечего: все подключённые родители уже получили отчёт.', 'Nothing to send: every connected parent already has it.'), r.failed > 0); } catch (x) { oops(); }
      b.disabled = false;
    };
    draw();
    api({ do: 'list' }).then((j) => { linked = {}; j.kids.forEach((k) => { linked[k.uid] = k.n; }); if (host.isConnected) draw(); }).catch(() => { if (host.isConnected) oops(); });
  }
  window.ZKParents = { mount };
})();

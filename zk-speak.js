/* Zukko Akademiyasi — talaffuz mashqi (2026-12-29), ingliz va rus tili darslarida.
   O'quvchi so'zni eshitadi va mikrofonga takrorlaydi. Ikki usul:
   1) auto — brauzerning nutqni aniqlashi (SpeechRecognition: Chrome, Edge, Safari): aytilgan so'z darsdagi so'z bilan solishtiriladi;
   2) rec  — brauzer nutqni aniqlay olmasa (Firefox, ayrim ilova ichidagi oynalar): ovoz yozib olinadi, o'quvchi namuna
      bilan o'zi solishtiradi. Bu usulda foiz qo'yilmaydi.
   Ovoz saytda ham, Firebase'da ham saqlanmaydi. auto usulida ovozni matnga brauzer egasining xizmati (Google, Apple) aylantiradi. */
(function () {
  'use strict';
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'uz'; };
  const L3 = (uz, ru, en) => ({ uz, ru, en })[lang()];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ROUND = 10, TRIES = 3, LISTEN_MS = 7000, REC_MS = 4000;

  /* ---------- Solishtirish ---------- */
  // Nutqni aniqlash xizmati sonni raqam bilan, bir xil aytiladigan so'zlarni esa boshqacha yozib berishi mumkin
  const NUM = {
    en: 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '),
    ru: 'ноль один два три четыре пять шесть семь восемь девять десять одиннадцать двенадцать тринадцать четырнадцать пятнадцать шестнадцать семнадцать восемнадцать девятнадцать двадцать'.split(' '),
  };
  const TENS = { en: { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'hundred' }, ru: { 30: 'тридцать', 40: 'сорок', 50: 'пятьдесят', 60: 'шестьдесят', 70: 'семьдесят', 80: 'восемьдесят', 90: 'девяносто', 100: 'сто' } };
  const SAME = {};
  ('sun son|see sea|to two too|eye i|flour flower|red read|blue blew|pear pair|bear bare|hair hare|meat meet|four for|one won|eight ate|our hour|write right|know no|nose knows|week weak|tail tale|deer dear|ant aunt|bee be|by buy bye|wear where|their there|new knew|hear here|mail male|road rode|wood would|cent sent scent|whole hole|piece peace|plane plain|sail sale|night knight|'
    + 'colour color|grey gray|favourite favorite|centre center|theatre theater|neighbour neighbor|mum mom|mummy mommy|pyjamas pajamas|okay ok')
    .split('|').forEach((g) => { const a = g.split(' '); a.forEach((w) => (SAME[w] = a[0])); });
  function norm(s, ln) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC') // urg'u belgisi: молоко́
      .replace(/ё/g, 'е').replace(/[‘’`´]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(/\s+/).filter(Boolean)
      .map((w) => (/^\d+$/.test(w) ? NUM[ln][+w] || TENS[ln][+w] || w : w)).map((w) => (w === 'ноль' || w === 'нуль' ? 'ноль' : w)).map((w) => SAME[w] || w);
  }
  // «big / large» — ikkalasi ham to'g'ri; «the», «a», «to» aytilmasa ham bo'ladi
  function targets(word, ln) {
    const out = [];
    [String(word || ''), ...String(word || '').split(/\s*[/;]\s*/)].forEach((v) => {
      const a = norm(v, ln); if (!a.length) return; out.push(a);
      if (ln === 'en' && a.length > 1 && /^(a|an|the|to)$/.test(a[0])) out.push(a.slice(1));
    });
    return out;
  }
  function dist(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  // Natija: 'ok' | 'near' | 'no'. Xizmat bergan bir nechta variantdan eng yaxshisi olinadi
  function judge(word, heard, ln) {
    let best = 0;
    for (const t of targets(word, ln)) {
      const ts = t.join('');
      for (const h of [].concat(heard)) {
        const w = norm(h, ln); if (!w.length) continue;
        if (w.join('') === ts) return 'ok';
        if (w.length <= t.length + 3) for (let i = 0; i + t.length <= w.length; i++) if (t.every((x, j) => x === w[i + j])) return 'ok'; // «this is a cat»
        const hs = w.join(''); best = Math.max(best, 1 - dist(ts, hs) / Math.max(ts.length, hs.length));
      }
    }
    return best >= 0.6 ? 'near' : 'no';
  }

  /* ---------- Mikrofon ---------- */
  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  // cb.done(variantlar) yoki cb.fail(xato) — aynan bir marta. Qaytargani: { stop, cancel }
  function listen(word, lng, ln, cb) {
    let r, over = false, alts = [], err = '', tm = 0;
    const end = () => { if (over) return; over = true; clearTimeout(tm); if (alts.length) cb.done(alts); else cb.fail(err || 'no-speech'); };
    try {
      r = new (SR())(); r.lang = lng; r.continuous = false; r.interimResults = true; r.maxAlternatives = 5;
      // Safari ba'zan yakuniy natijani bermaydi — oxirgi oraliq natija ham hisobga olinadi
      r.onresult = (e) => {
        const n = []; for (const res of e.results) for (let i = 0; i < res.length; i++) n.push(res[i].transcript);
        const parts = [...e.results].map((x) => x[0].transcript).join(' '); alts = [parts, ...n].filter((x) => String(x).trim());
        if (judge(word, alts, ln) === 'ok') { end(); try { r.abort(); } catch (x) { } }
      };
      r.onerror = (e) => { err = e.error || 'error'; };
      r.onend = end;
      r.start();
      tm = setTimeout(() => { try { r.stop(); } catch (x) { } setTimeout(end, 1500); }, LISTEN_MS);
    } catch (e) { err = 'service-not-allowed'; setTimeout(end, 0); }
    return { stop: () => { try { r.stop(); } catch (e) { } setTimeout(end, 1500); }, cancel: () => { over = true; clearTimeout(tm); try { r.abort(); } catch (e) { } } };
  }
  function record(cb) {
    let mr = null, stream = null, dead = false, tm = 0;
    const off = () => { clearTimeout(tm); if (stream) stream.getTracks().forEach((t) => t.stop()); };
    const stop = () => { if (mr && mr.state !== 'inactive') mr.stop(); };
    navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } }).then((s) => {
      stream = s; if (dead) { off(); return; }
      mr = new MediaRecorder(s); const parts = [];
      mr.ondataavailable = (e) => { if (e.data && e.data.size) parts.push(e.data); };
      mr.onstop = () => { off(); if (dead) return; const b = new Blob(parts, { type: mr.mimeType || 'audio/webm' }); if (b.size < 500) cb.fail('no-speech'); else cb.done(b); };
      mr.start(); cb.on(); tm = setTimeout(stop, REC_MS);
    }).catch((e) => { off(); if (!dead) cb.fail(e && e.name === 'NotFoundError' ? 'audio-capture' : 'not-allowed'); });
    return { stop, cancel: () => { dead = true; stop(); off(); } };
  }

  const CSS = `
.zks h3{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.zks h3:focus{outline:none}
.zks .zkg-card{width:100%}
.zks-note{margin:12px 0 0;font-size:14px;line-height:1.45;color:var(--zk-muted)}
.zks-c{display:grid;justify-items:center;gap:12px;text-align:center}
.zks-em{font-size:52px;line-height:1}
.zks-w{font:700 clamp(28px,5vw,44px)/1.15 var(--fh);color:var(--zk-ink);overflow-wrap:anywhere}
.zks-tr{color:var(--zk-muted);font-weight:600;font-size:17px}
.zks-b{display:flex;gap:22px;align-items:flex-start;justify-content:center}
.zks-b>div{display:grid;justify-items:center;gap:6px;font-weight:700;font-size:14px;color:var(--zk-muted);min-width:84px}
.zks-r{display:grid;place-items:center;width:76px;height:76px;border-radius:50%;border:1.5px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.06);color:var(--zk-ink);font-size:30px;cursor:pointer;touch-action:manipulation}
.zks-r svg{width:32px;height:32px}
.zks-mic{border-color:transparent;background:color-mix(in srgb,var(--sjc,#0a7a68) 82%,#000);color:#fff}
.zks-mic.on{background:#dc2626;animation:zksPulse 1.2s ease-out infinite}
@keyframes zksPulse{0%{box-shadow:0 0 0 0 rgba(220,38,38,.5)}100%{box-shadow:0 0 0 20px rgba(220,38,38,0)}}
.zks-r:focus-visible{outline:3px solid var(--k-mint,#7ef5da);outline-offset:3px}
.zks-r:disabled{opacity:.5;cursor:default}
.zks-msg{min-height:52px;width:100%;max-width:520px;box-sizing:border-box;padding:12px 16px;border-radius:16px;font-weight:700;color:var(--zk-ink);background:rgba(var(--k-w,0 45 50)/.05)}
.zks-msg small{display:block;margin-top:2px;font-weight:600;color:var(--zk-muted);overflow-wrap:anywhere}
.zks-msg.ok{background:color-mix(in srgb,#22c55e 22%,transparent)}
.zks-msg.near{background:color-mix(in srgb,#f59e0b 24%,transparent)}
.zks-msg.no{background:color-mix(in srgb,#ef4444 16%,transparent)}
.zks-act{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;min-height:44px}
.zks-hard{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.zks-hard button{min-height:44px;padding:8px 14px;border-radius:14px;border:1px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.05);color:var(--zk-ink);font:700 16px var(--f);cursor:pointer}
@media (prefers-reduced-motion:reduce){.zks-mic.on{animation:none;box-shadow:0 0 0 6px rgba(220,38,38,.35)}}
html.zk-lite .zks-mic.on{animation:none;box-shadow:0 0 0 6px rgba(220,38,38,.35)}`;
  function css() { if (window.ZKFx) ZKFx.css(); if (document.getElementById('zksCss')) return; const s = document.createElement('style'); s.id = 'zksCss'; s.textContent = CSS; document.head.appendChild(s); }
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>';
  const STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';

  /* host, dars kaliti, [{ w, tr, em }], { lang: 'en-GB' | 'ru-RU', say(w), canSay(w), hush() } */
  let live = null; // ochiq mikrofon: boshqa sahifaga o'tilsa yopiladi
  window.addEventListener('hashchange', () => { if (live) { live.cancel(); live = null; } });
  function mount(host, key, words, opt) {
    if (!host || !words || !words.length || !(SR() || canRec())) { if (host) host.remove(); return false; }
    css(); host.classList.add('zks'); host.hidden = false;
    const ln = String(opt.lang).slice(0, 2) === 'ru' ? 'ru' : 'en';
    let mode = SR() ? 'auto' : 'rec', netErr = 0, player = null, url = '';
    const best = () => { const g = window.XP && XP.s && XP.s.G && XP.s.G[key]; return g || {}; };
    const quiet = () => { if (live) { live.cancel(); live = null; } if (player) { player.pause(); player = null; } if (opt.hush) opt.hush(); };
    const drop = () => { if (url) { URL.revokeObjectURL(url); url = ''; } };
    const title = (x) => `<h3 aria-level="2" tabindex="-1">🎙 ${L3('Talaffuz mashqi', 'Произношение', 'Pronunciation practice')}${x || ''}</h3>`;
    const focusH = () => { const h = host.querySelector('h3'); if (h) h.focus({ preventScroll: true }); };

    function menu(focus) {
      quiet(); drop(); const g = best(), n = Math.min(ROUND, words.length);
      host.innerHTML = `${title()}<button type="button" class="zkg-card" data-go><span class="gi zk-keep-emoji" aria-hidden="true">🗣️</span><span><b>${L3('Eshit va takrorla', 'Послушай и повтори', 'Listen and repeat')}</b><small>${L3(`${n} ta so‘zni eshitib, mikrofonga ayting`, `Слов: ${n}. Послушай и скажи в микрофон`, `${n} words: listen, then say them into the microphone`)}</small>${g.pr != null ? `<span class="best">🏆 ${L3('Eng yaxshi natija', 'Лучший результат', 'Best')}: ${Number(g.pr) || 0}%</span>` : g.pd ? `<span class="best">✓ ${L3('Bajarilgan', 'Выполнено', 'Done')}</span>` : ''}</span></button>
        <p class="zks-note">${mode === 'auto' ? L3('Mikrofonga ruxsat so‘ralsa, «Ruxsat berish»ni bosing. Ovozingiz saytda saqlanmaydi; uni matnga brauzer xizmati (Google yoki Apple) aylantiradi.', 'Если браузер спросит про микрофон, нажмите «Разрешить». Голос на сайте не сохраняется; в текст его переводит служба браузера (Google или Apple).', 'If asked about the microphone, press “Allow”. Your voice is not stored on this site; the browser’s service (Google or Apple) turns it into text.')
          : L3('Bu brauzer talaffuzni o‘zi tekshira olmaydi: ovozingizni yozib, namuna bilan solishtirasiz. Avtomatik tekshirish Chrome va Safari’da ishlaydi. Yozuv saqlanmaydi.', 'Этот браузер не умеет проверять произношение: запишите голос и сравните с образцом. Автоматическая проверка работает в Chrome и Safari. Запись не сохраняется.', 'This browser cannot check pronunciation: record yourself and compare with the example. Automatic checking works in Chrome and Safari. The recording is not kept.')}</p>`;
      host.querySelector('[data-go]').onclick = () => {
        const a = words.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        run(words.length > ROUND ? a.slice(0, ROUND) : words.slice(), false);
      };
      if (focus) focusH();
    }

    // part — faqat qiyin so'zlar takrori: umumiy natija o'zgarmaydi
    function run(list, part) {
      const res = []; let selfOnly = false;
      const step = (i) => {
        if (i >= list.length) { finish(list, res, part, selfOnly); return; }
        quiet(); drop(); const w = list[i], hear = opt.canSay(w.w); let tries = 0;
        host.innerHTML = `${title()}<div class="zkg-top"><span><b>${i + 1}</b> / ${list.length}</span><button type="button" class="btn sec sm" data-back>← ${L3('Chiqish', 'Выйти', 'Exit')}</button></div>
          <div class="zks-c">${w.em ? `<span class="zks-em zk-keep-emoji" aria-hidden="true">${esc(w.em)}</span>` : ''}<div class="zks-w" lang="${ln}">${esc(w.w)}</div>${w.tr ? `<div class="zks-tr">${esc(w.tr)}</div>` : ''}
          <div class="zks-b">${hear ? `<div><button type="button" class="zks-r" data-hear aria-label="${esc(L3('Tinglash: ', 'Слушать: ', 'Listen: ') + w.w)}">${PLAY}</button><span aria-hidden="true">${L3('Eshitish', 'Слушать', 'Listen')}</span></div>` : ''}<div><button type="button" class="zks-r zks-mic" data-mic aria-label="${esc(L3('Aytish: ', 'Сказать: ', 'Say: ') + w.w)}">${MIC}</button><span aria-hidden="true" data-ml>${L3('Aytish', 'Сказать', 'Say it')}</span></div></div>
          <div class="zks-msg" role="status"></div><div class="zks-act"></div></div>`;
        const mic = host.querySelector('[data-mic]'), ml = host.querySelector('[data-ml]'), msg = host.querySelector('.zks-msg'), act = host.querySelector('.zks-act');
        const say = (cls, a, b) => { msg.className = 'zks-msg' + (cls ? ' ' + cls : ''); msg.innerHTML = `${a}${b ? `<small>${b}</small>` : ''}`; };
        const micOn = (on) => { mic.classList.toggle('on', on); mic.innerHTML = on ? STOP : MIC; mic.setAttribute('aria-label', on ? L3('To‘xtatish', 'Остановить', 'Stop') : L3('Aytish: ', 'Сказать: ', 'Say: ') + w.w); ml.textContent = on ? L3('Tinglayapman', 'Слушаю', 'Listening') : L3('Aytish', 'Сказать', 'Say it'); };
        const nextB = (label, pri) => { act.innerHTML = `<button type="button" class="btn ${pri ? 'pri' : 'sec'}" data-next>${label}</button>`; const b = act.querySelector('button'); b.onclick = () => step(i + 1); return b; };
        const NEXT = i === list.length - 1 ? L3('Natija', 'Результат', 'Result') : L3('Keyingi so‘z', 'Следующее слово', 'Next word');
        const skip = () => nextB(L3('O‘tkazib yuborish', 'Пропустить', 'Skip'));
        host.querySelector('[data-back]').onclick = () => menu(true);
        const hb = host.querySelector('[data-hear]'); if (hb) hb.onclick = () => { if (live) { live.cancel(); live = null; micOn(false); } opt.say(w.w); };
        say('', hear ? L3('Avval eshiting, keyin mikrofonni bosib ayting.', 'Сначала послушай, потом нажми на микрофон и скажи.', 'Listen first, then press the microphone and say it.') : L3('Mikrofonni bosib, so‘zni ayting.', 'Нажми на микрофон и скажи слово.', 'Press the microphone and say the word.'));
        skip(); res[i] = 'skip';

        const toRec = () => { mode = 'rec'; say('', L3('Bu yerda avtomatik tekshirish ishlamadi.', 'Автоматическая проверка здесь не работает.', 'Automatic checking does not work here.'), L3('Mikrofonni yana bosing: ovozingizni yozib, namuna bilan solishtirasiz.', 'Нажми на микрофон ещё раз: запиши голос и сравни с образцом.', 'Press the microphone again to record yourself and compare.')); };
        const fail = (e) => {
          if (e === 'no-speech' || e === 'aborted') say('near', L3('Ovoz eshitilmadi.', 'Голос не слышен.', 'I could not hear you.'), L3('Mikrofonga yaqinroq turib, qattiqroq ayting.', 'Подойди ближе к микрофону и скажи громче.', 'Move closer to the microphone and speak up.'));
          else if (e === 'audio-capture') say('no', L3('Mikrofon topilmadi.', 'Микрофон не найден.', 'No microphone found.'), L3('Mikrofon ulanganini tekshiring.', 'Проверь, подключён ли микрофон.', 'Check that a microphone is connected.'));
          else if (e === 'not-allowed') {
            say('no', L3('Mikrofonga ruxsat berilmagan.', 'Нет доступа к микрофону.', 'Microphone access is blocked.'), L3('Brauzer sozlamasida shu sayt uchun mikrofonni yoqing va qayta urining.', 'Разрешите микрофон для этого сайта в настройках браузера и попробуйте снова.', 'Allow the microphone for this site in the browser settings and try again.'));
            // Ruxsat bor, lekin nutqni aniqlash yopiq (masalan, telefonga o'rnatilgan ilova) — yozib solishtirish usuli
            if (mode === 'auto' && canRec() && navigator.permissions && navigator.permissions.query) navigator.permissions.query({ name: 'microphone' }).then((p) => { if (p.state === 'granted' && msg.isConnected) toRec(); }).catch(() => {});
          } else if (e === 'network' && ++netErr < 2) say('near', L3('Internet bilan aloqa uzildi.', 'Нет связи с интернетом.', 'The connection dropped.'), L3('Yana bir marta urinib ko‘ring.', 'Попробуй ещё раз.', 'Try once more.'));
          else if (canRec()) toRec();
          else say('no', L3('Bu brauzerda talaffuz mashqi ishlamaydi.', 'В этом браузере упражнение не работает.', 'This exercise does not work in this browser.'), L3('Saytni Chrome yoki Safari’da oching.', 'Откройте сайт в Chrome или Safari.', 'Open the site in Chrome or Safari.'));
        };
        const verdict = (alts) => {
          const v = judge(w.w, alts, ln), heard = `${L3('Eshitildi', 'Услышано', 'Heard')}: «<span lang="${ln}">${esc(alts[0])}</span>»`; tries++; netErr = 0;
          if (v === 'ok') {
            res[i] = tries === 1 ? 'ok' : 'late'; say('ok', tries === 1 ? L3('Barakalla, to‘g‘ri!', 'Молодец, верно!', 'Well done, correct!') : L3('To‘g‘ri, endi chiqdi!', 'Верно, получилось!', 'Correct, you got it!'));
            if (window.ZKFx) ZKFx.burst(mic, 12); nextB(NEXT, true).focus({ preventScroll: true }); return;
          }
          res[i] = 'miss';
          if (tries >= TRIES) { say(v, L3('Bu so‘z qiyin ekan, keyin yana qaytamiz.', 'Трудное слово, вернёмся к нему позже.', 'This one is tricky; we will come back to it.'), heard); nextB(NEXT, true); return; }
          say(v, v === 'near' ? L3('Juda yaqin! Yana bir marta ayting.', 'Почти! Скажи ещё раз.', 'Very close! Say it again.') : L3('Boshqacha eshitildi. Yana eshitib, takrorlang.', 'Прозвучало иначе. Послушай и повтори.', 'It sounded different. Listen and try again.'), heard);
        };
        const compare = (blob) => {
          drop(); url = URL.createObjectURL(blob); selfOnly = true; res[i] = 'skip';
          const mine = () => { if (opt.hush) opt.hush(); if (player) player.pause(); player = new Audio(url); const p = player.play(); if (p && p.catch) p.catch(() => {}); };
          say('', L3('Ovozingizni namuna bilan solishtiring.', 'Сравни свой голос с образцом.', 'Compare your voice with the example.'), L3('O‘xshadimi?', 'Похоже?', 'Do they sound alike?'));
          act.innerHTML = `<button type="button" class="btn sec" data-mine>▶ ${L3('Mening ovozim', 'Мой голос', 'My voice')}</button><button type="button" class="btn pri" data-yes>✓ ${L3('O‘xshadi', 'Похоже', 'Yes')}</button><button type="button" class="btn sec" data-hard>${L3('Hali qiyin', 'Пока трудно', 'Still hard')}</button>`;
          act.querySelector('[data-mine]').onclick = mine;
          act.querySelector('[data-yes]').onclick = () => { res[i] = 'self'; step(i + 1); };
          act.querySelector('[data-hard]').onclick = () => { res[i] = 'miss'; step(i + 1); };
          mine();
        };
        mic.onclick = () => {
          if (live) { live.stop(); return; }
          quiet(); if (!act.querySelector('[data-next]')) skip();
          const done = (f) => (x) => { live = null; if (!mic.isConnected) return; micOn(false); f(x); };
          if (mode === 'auto') { micOn(true); say('', L3('Ayting…', 'Говори…', 'Speak now…')); live = listen(w.w, opt.lang, ln, { done: done(verdict), fail: done(fail) }); }
          else { say('', L3('Mikrofon yoqilmoqda…', 'Включаю микрофон…', 'Turning the microphone on…')); live = record({ on: () => { if (!mic.isConnected) { if (live) live.cancel(); live = null; return; } micOn(true); say('', L3('Ayting…', 'Говори…', 'Speak now…')); }, done: done(compare), fail: done(fail) }); }
        };
        focusH(); if (hear) opt.say(w.w);
      };
      step(0);
    }

    function finish(list, res, part, selfOnly) {
      quiet(); drop();
      const good = res.filter((r) => r === 'ok' || r === 'late' || r === 'self').length, said = res.filter((r) => r !== 'skip').length;
      const hard = list.filter((w, i) => res[i] === 'miss' || res[i] === 'late' || res[i] === 'skip'), pct = Math.round((100 * good) / list.length);
      // Hamma so'z o'tkazib yuborilgan bo'lsa natija yozilmaydi; o'zi baholagan mashqda foiz saqlanmaydi
      const xp = said && !part && window.XP && XP.speak ? XP.speak(key, selfOnly ? null : pct) : 0;
      host.innerHTML = `${title()}<div class="zkg-res" role="status"><span class="zk-hand">${pct >= 70 ? L3('Barakalla!', 'Молодец!', 'Well done!') : L3('Mashq qilishda davom eting!', 'Продолжай тренироваться!', 'Keep practising!')}</span><span class="big">${good} / ${list.length}</span><span class="mut">${L3('so‘z to‘g‘ri aytildi', 'слов сказано верно', 'words said correctly')}${xp ? ` · <b style="color:#ff8a1a">⚡ +${xp} XP</b>` : ''}</span></div>
        ${hard.length ? `<div class="zks-c"><b>${L3('Yana mashq qiling:', 'Потренируй ещё:', 'Practise these again:')}</b><ul class="zks-hard">${hard.map((w, j) => `<li>${opt.canSay(w.w) ? `<button type="button" data-h="${j}" lang="${ln}" aria-label="${esc(L3('Tinglash: ', 'Слушать: ', 'Listen: ') + w.w)}">${esc(w.w)} 🔊</button>` : `<b lang="${ln}">${esc(w.w)}</b>`}</li>`).join('')}</ul></div>` : ''}
        <div class="zks-act" style="margin-top:16px">${hard.length ? `<button type="button" class="btn pri" data-hard>${L3('Shu so‘zlarni takrorlash', 'Повторить эти слова', 'Repeat these words')}</button>` : ''}<button type="button" class="btn sec" data-back>${L3('Tugatish', 'Готово', 'Finish')}</button></div>`;
      host.querySelectorAll('[data-h]').forEach((b) => (b.onclick = () => opt.say(hard[+b.dataset.h].w)));
      const hb = host.querySelector('[data-hard]'); if (hb) hb.onclick = () => run(hard, true);
      host.querySelector('[data-back]').onclick = () => menu(true);
      focusH(); if (pct >= 70 && !part && window.ZKFx) ZKFx.burst(host.querySelector('.big'), 20, true);
    }
    menu();
    return true;
  }
  window.ZKSpeak = { mount, judge };
})();

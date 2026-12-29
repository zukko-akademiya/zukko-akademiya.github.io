/* Zukko Akademiyasi — kitobdagi mashqlar (2026-12-23).
   Dars mazmunida (lessons/<fan>-<sinf>-<qism>-<mavzu>) `ex` ro'yxati bo'lsa, «So'z o'yinlari» o'rnida shu mavzuning
   darslik sahifasidagi mashqlar chiqadi va javob darhol tekshiriladi. Mashq matni ochiq repoda emas — faqat Firestore'da (ADR-0008).

   ex: [{ n: kitobdagi mashq raqami, pg: bet, type, t: sarlavha, i: { uz, ru, en } ko'rsatma, ... }]
     sort  — cats: [matn], items: [{ w, emoji, a: [to'g'ri ustun raqami, ...] }]
     match — left: [matn], right: [matn], a: [har chap qatorning o'ng raqami yoki raqamlari]  (o'ng javob takrorlanishi mumkin)
     mc    — qs: [{ q, o: [variant], a: raqam yoki [raqamlar] }]
     fill  — items: [{ q, a: [qabul qilinadigan javoblar] }]
     tick  — items: [matn]  (og'zaki yoki daftarda bajariladi; baho yo'q, o'quvchi belgilaydi)
   au: 1 — `tick` bandlari yonida 🔊 (matn o'qib beriladi).
   Matn o'rnida { t, pic: [bet, x0, x1, y0, y1] } — kitob sahifasidan kesilgan rasm (0..1 ulushlarda; `t` ixtiyoriy). Rasm nusxasi
   saqlanmaydi: sahifa «Darslik» tabidagi hujjatdan (content/...) olinib, kerakli joyi ko'rsatiladi. `fill` da rasm yo'q.
   Matndagi **so'z** — ajratib ko'rsatiladi. Matn o'rnida { uz, ru, en } ham bo'lishi mumkin. */
(function () {
  'use strict';
  const lang = () => { const l = document.documentElement.lang; return l === 'en' || l === 'ru' ? l : 'uz'; };
  const L3 = (uz, ru, en) => ({ uz, ru, en })[lang()];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tx = (o) => (o == null ? '' : typeof o === 'object' ? o.t || o[lang()] || o.uz || o.en || '' : String(o));
  const isPic = (o) => !!o && Array.isArray(o.pic) && o.pic.length === 5 && o.pic.every(Number.isFinite) && o.pic[1] >= 0 && o.pic[2] <= 1 && o.pic[2] - o.pic[1] > 0.005 && o.pic[3] >= 0 && o.pic[4] <= 1 && o.pic[4] - o.pic[3] > 0.005;
  const rich = (o) => (isPic(o) ? `<span class="zkx-pic" data-pic="${o.pic.join(',')}" role="img" aria-label="${L3('Kitobdagi rasm', 'Картинка из учебника', 'Picture from the book')}"></span>` : '') + (tx(o) ? `<span class="tx">${esc(tx(o)).replace(/\*\*(.+?)\*\*/g, '<mark>$1</mark>')}</span>` : '');
  const list = (x) => (Array.isArray(x) ? x : []);
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Yozma javob: katta-kichik harf, ortiqcha bo'shliq va tinish belgisi hisobga olinmaydi
  const norm = (s) => String(s || '').toLowerCase().replace(/[‘’`]/g, "'").replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim();
  const ICON = { sort: '🗂️', match: '🔗', mc: '✅', fill: '✏️', tick: '💬' };

  // Mashq to'liqmi: noto'g'ri yozilgan mashq butun darsni buzmasin — ro'yxatga kirmaydi
  function valid(x) {
    if (!x || !ICON[x.type]) return false;
    const idx = (a, n) => list(a).length > 0 && a.every((i) => Number.isInteger(i) && i >= 0 && i < n);
    if (x.type === 'sort') return list(x.cats).length > 1 && list(x.items).length > 0 && x.items.every((y) => y && y.w && idx(y.a, x.cats.length));
    if (x.type === 'match') return list(x.left).length > 0 && list(x.right).length > 1 && list(x.a).length === x.left.length && x.a.every((v) => idx([].concat(v), x.right.length));
    if (x.type === 'mc') return list(x.qs).length > 0 && x.qs.every((q) => q && q.q && list(q.o).length > 1 && idx([].concat(q.a), q.o.length));
    if (x.type === 'fill') return list(x.items).length > 0 && x.items.every((y) => y && y.q && list(y.a).length > 0);
    return list(x.items).length > 0;
  }

  const CSS = `
.zkx{scroll-margin-top:96px}.zkx h3:focus{outline:none}
.zkx h3 .pg{margin-left:auto;font:700 13px var(--f);color:var(--zk-muted)}
.zkx h3{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.zkx-n{display:inline-grid;place-items:center;min-width:34px;height:34px;padding:0 8px;margin-right:8px;border-radius:12px;font:700 17px var(--fh);color:#fff;background:color-mix(in srgb,var(--sjc,#0a7a68) 78%,#000)}
.zkx .zkg-card .gi .zkx-n{margin:0;min-width:54px;height:54px;padding:0 4px;border-radius:16px;font-size:24px;white-space:nowrap}
.zkx .zkg-card.done{border-color:#22c55e}
.zkx-i{margin:0 0 14px;color:var(--zk-muted);font-weight:600}
.zkx mark{background:none;color:inherit;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.zkx-b{border:1.5px solid var(--k-line);border-radius:14px;background:rgba(var(--k-w,0 45 50)/.05);color:var(--zk-ink);font:700 16px/1.3 var(--f);padding:12px 14px;cursor:pointer;text-align:left;min-height:46px}
@media (hover:hover){.zkx-b:hover:not(:disabled,.ok,.bad){border-color:var(--zk-muted)}}
.zkx-b:focus-visible,.zkx input:focus-visible{outline:3px solid var(--k-mint,#7ef5da);outline-offset:2px}
.zkx-b[aria-pressed="true"]{border-color:#3b82f6;box-shadow:0 0 0 2px #3b82f6;background:color-mix(in srgb,#3b82f6 20%,transparent)} /* fan rangi qizil bo‘lsa, tanlov xatoga o‘xshab qolmasin */
.zkx-b.ok{border-color:#22c55e;background:color-mix(in srgb,#22c55e 20%,transparent)}
.zkx-b.bad{border-color:#ef4444;background:color-mix(in srgb,#ef4444 18%,transparent)}
.zkx-b:disabled{cursor:default;color:var(--zk-ink);opacity:1}
.zkx-chips{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:16px}
.zkx-chips .zkx-b{display:grid;justify-items:center;gap:4px;text-align:center;overflow-wrap:anywhere}
.zkx-chips .em{font-size:34px;line-height:1.1}
.zkx-cats{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:10px}
.zkx-cat{display:flex;flex-direction:column;border:1.5px dashed var(--k-line);border-radius:16px;padding:8px;min-height:150px;gap:8px}
.zkx-cat .zkx-b{text-align:center}
.zkx-cat span{display:block;padding:8px 10px;border-radius:10px;font-weight:700;text-align:center;background:color-mix(in srgb,#22c55e 20%,transparent);overflow-wrap:anywhere}
.zkx-m{display:grid;grid-template-columns:1.25fr 1fr;gap:14px;align-items:start}
.zkx-m>div{display:grid;gap:8px}
.zkx-m .zkx-b{display:flex;gap:10px;align-items:flex-start}
.zkx-m .zkx-b i{font-style:normal;color:var(--zk-muted);min-width:1.1em}
.zkx-m .zkx-b em{margin-left:auto;font-style:normal;color:#16a34a;font-weight:800;white-space:nowrap}
.zkx-q{margin:0 0 18px;padding:0;border:0;min-width:0}
.zkx-q legend{padding:0;margin-bottom:8px;font-weight:700;font-size:17px;color:var(--zk-ink)}
.zkx-q>div{display:flex;flex-wrap:wrap;gap:8px}
.zkx-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 90px;gap:8px 14px;align-items:center;margin-bottom:10px}
.zkx-f label{font:700 18px var(--f);letter-spacing:.02em;color:var(--zk-ink);overflow-wrap:anywhere}
.zkx-f input{width:100%;box-sizing:border-box;min-height:46px;padding:8px 14px;border-radius:14px;border:1.5px solid var(--k-line);background:rgba(var(--k-w,0 45 50)/.05);color:var(--zk-ink);font:700 17px var(--f)}
.zkx-f.ok input{border-color:#22c55e}.zkx-f.bad input{border-color:#ef4444}
.zkx-f output{font-weight:800}.zkx-f.ok output{color:#16a34a}.zkx-f.bad output{color:#ef4444}
.zkx-t{display:grid;gap:8px}
.zkx-t label{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:14px;border:1.5px solid var(--k-line);cursor:pointer;font-weight:600;color:var(--zk-ink)}
.zkx-t input{width:22px;height:22px;flex:0 0 auto;accent-color:#16a34a}
.zkx-tr{display:flex;align-items:center;gap:8px}.zkx-tr label{flex:1 1 auto;min-width:0}.zkx-tr label>span{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.zkx-pic{display:block;width:110px;max-width:100%;aspect-ratio:1;border-radius:12px;background:#fff no-repeat;flex:0 0 auto}
.zkx-pic.no{display:grid;place-items:center;font-size:28px}
.zkx-m .zkx-pic{width:96px}.zkx-q legend{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.zkx-big .zkx-pic{width:min(420px,100%)}
.zkx-act{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
.zkx-msg{min-height:1.4em;margin-top:10px;font-weight:700;color:var(--zk-ink)}
@media (max-width:640px){.zkx-chips{grid-template-columns:repeat(2,minmax(0,1fr))}.zkx-cats{grid-template-columns:repeat(2,minmax(0,1fr))}.zkx-m{gap:8px}.zkx-m .zkx-b{padding:10px;font-size:14px;gap:6px}.zkx-m .zkx-b em{display:none}.zkx-f{grid-template-columns:1fr 1fr}.zkx-f output{grid-column:1/-1}.zkx-f output:empty{display:none}}`;
  function css() { if (window.ZKFx && ZKFx.css) ZKFx.css(); /* .zkg-* uslublari shu yerda */ if (document.getElementById('zkxCss')) return; const s = document.createElement('style'); s.id = 'zkxCss'; s.textContent = CSS; document.head.appendChild(s); }

  // opt.page(bet) → { img, w, h } (kitob sahifasi); opt.say(matn) — talaffuz
  function mount(host, key, all, opt) {
    opt = opt || {};
    const pics = (el) => el.querySelectorAll('.zkx-pic').forEach(async (s) => {
      const [p, x0, x1, y0, y1] = s.dataset.pic.split(',').map(Number); let d = null;
      try { d = opt.page && (await opt.page(p)); } catch (e) { }
      if (!d || !/^data:image\/(webp|jpeg|png);base64,/.test(d.img || '')) { s.classList.add('no'); s.textContent = '🖼'; return; }
      const w = x1 - x0, h = y1 - y0;
      s.style.aspectRatio = String((w * (d.w || 900)) / (h * (d.h || 1273)));
      s.style.backgroundImage = `url("${d.img}")`; s.style.backgroundSize = `${100 / w}% ${100 / h}%`;
      s.style.backgroundPosition = `${w < 1 ? (100 * x0) / (1 - w) : 0}% ${h < 1 ? (100 * y0) / (1 - h) : 0}%`;
    });
    // Xato javoblar «Xatolar ustida ishlash»ga (xato.js). Rasmli bandlar kirmaydi: kitob sahifasi u yerda ochilmaydi
    const plain = (o) => (o && !isPic(o) && tx(o) ? (typeof o === 'object' && !o.t ? Object.fromEntries(['uz', 'ru', 'en'].filter((l) => o[l]).map((l) => [l, bold(o[l])])) : bold(tx(o))) : '');
    const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const mist = (x, q, right, others, ok) => {
      if (!window.ZKMist) return; const r = plain(right), o = [...new Set(others.map(plain).filter((v) => v && JSON.stringify(v) !== JSON.stringify(r)))].slice(0, 3);
      if (!r || !o.length || !plain(q)) return;
      ZKMist.rec(Object.assign({ i: plain(x.i), q: plain(q), o: [r].concat(o), a: 0 }, opt.meta || {}), ok);
    };
    const exs = list(all).filter(valid); if (!host || !exs.length) return false;
    css(); host.classList.add('zkx');
    const id = (x, k) => String(x.n || k + 1);
    const res = () => (window.XP && XP.s && XP.s.G && XP.s.G[key] && XP.s.G[key].x) || {};
    const shake = (el) => { if (!window.ZKFx || ZKFx.calm()) return; el.classList.remove('zk-shake'); void el.offsetWidth; el.classList.add('zk-shake'); };
    const pop = (el, n) => { if (window.ZKFx) ZKFx.burst(el, n || 8); };
    const focusTop = () => { host.scrollIntoView({ block: 'start' }); const h = host.querySelector('h3'); h.tabIndex = -1; h.style.setProperty('outline', 'none', 'important'); h.focus({ preventScroll: true }); };

    function menu(back) {
      const r = res(), pgs = [...new Set(exs.map((x) => x.pg).filter(Boolean))], nd = exs.filter((x, k) => id(x, k) in r).length;
      host.innerHTML = `<h3>📘 ${L3('Kitobdagi mashqlar', 'Упражнения из учебника', 'Textbook exercises')}<span class="pg">${pgs.length ? `${L3(`${pgs.join(', ')}-bet`, `стр. ${pgs.join(', ')}`, `page ${pgs.join(', ')}`)} · ` : ''}${nd}/${exs.length} ✓</span></h3>
        <div class="zkg-pick">${exs.map((x, k) => { const v = r[id(x, k)]; return `<button type="button" class="zkg-card${v == null ? '' : ' done'}" data-x="${k}"><span class="gi"><span class="zkx-n">${esc(id(x, k))}</span></span><span><b lang="en">${ICON[x.type]} ${rich(x.t)}</b><small>${rich(x.i)}</small>${v == null ? '' : `<span class="best">✓ ${x.type === 'tick' ? L3('Bajarildi', 'Сделано', 'Done') : v + '%'}</span>`}</span></button>`; }).join('')}</div>`;
      host.querySelectorAll('[data-x]').forEach((b) => (b.onclick = () => open(+b.dataset.x)));
      if (back != null) { host.scrollIntoView({ block: 'nearest' }); const b = host.querySelector(`[data-x="${back}"]`); if (b) b.focus(); }
    }

    function open(k) {
      const x = exs[k];
      host.innerHTML = `<h3><span class="zkx-n">${esc(id(x, k))}</span><span lang="en">${rich(x.t)}</span></h3><div class="zkg-top"><span data-cnt></span><button type="button" class="btn sec sm" data-back>← ${L3('Mashqlar', 'Упражнения', 'Exercises')}</button></div>
        <p class="zkx-i">${rich(x.i)}</p><div data-body></div><div class="zkx-msg" role="status"></div><div class="zkx-act"></div>`;
      host.querySelector('[data-back]').onclick = () => menu(k);
      const cnt = host.querySelector('[data-cnt]'), msg = host.querySelector('.zkx-msg');
      let ended = false;
      const ctx = {
        body: host.querySelector('[data-body]'), act: host.querySelector('.zkx-act'),
        say: (t) => { msg.textContent = t; },
        count: (n, all) => { cnt.innerHTML = `<b>${n}</b>/${all}`; },
        // good — birinchi urinishda to'g'ri topilganlar soni
        end: (good, total) => {
          if (ended) return; ended = true;
          const pct = Math.round((100 * good) / total), scored = x.type !== 'tick';
          if (window.XP && XP.exercise) XP.exercise(key, id(x, k), pct, scored);
          msg.textContent = scored ? L3(`Mashq tugadi: ${total} tadan ${good} tasi birinchi urinishda to‘g‘ri.`, `Готово: с первой попытки верно ${good} из ${total}.`, `Finished: ${good} of ${total} right on the first try.`) : L3('Barakalla, mashq bajarildi!', 'Молодец, упражнение выполнено!', 'Well done, exercise complete!');
          const nx = k + 1 < exs.length;
          ctx.act.innerHTML = `${nx ? `<button type="button" class="btn pri" data-next>${L3('Keyingi mashq', 'Следующее упражнение', 'Next exercise')} →</button>` : ''}<button type="button" class="btn sec" data-again>↻ ${L3('Qaytadan', 'Ещё раз', 'Try again')}</button>`;
          if (nx) ctx.act.querySelector('[data-next]').onclick = () => open(k + 1);
          ctx.act.querySelector('[data-again]').onclick = () => open(k);
          pop(ctx.act, 14); if (scored && pct >= 80 && window.XP && XP.confetti) XP.confetti(90);
        },
      };
      ({ sort, match, mc, fill, tick })[x.type](x, ctx); pics(ctx.body);
      focusTop();
    }

    function sort(x, c) {
      const items = shuf(x.items), miss = new Set(); let sel = null, done = 0;
      c.body.innerHTML = `<div class="zkx-chips zk-keep-emoji">${items.map((y, i) => `<button type="button" class="zkx-b" data-w="${i}" aria-pressed="false">${y.emoji ? `<span class="em" aria-hidden="true">${esc(y.emoji)}</span>` : ''}<span lang="en">${esc(y.w)}</span></button>`).join('')}</div>
        <div class="zkx-cats" style="--n:${x.cats.length}">${x.cats.map((t, i) => `<div class="zkx-cat"><button type="button" class="zkx-b" data-c="${i}">${rich(t)}</button></div>`).join('')}</div>`;
      c.count(0, items.length); c.say(L3('Avval so‘zni, keyin ustun nomini bosing.', 'Нажми на слово, затем на название столбца.', 'Tap a word, then a column name.'));
      const ws = [...c.body.querySelectorAll('[data-w]')];
      ws.forEach((b) => (b.onclick = () => { ws.forEach((z) => z.setAttribute('aria-pressed', String(z === b))); sel = b; }));
      c.body.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
        if (!sel) { c.say(L3('Avval so‘zni tanlang.', 'Сначала выбери слово.', 'Choose a word first.')); return; }
        const i = +sel.dataset.w, y = items[i];
        if (!y.a.includes(+b.dataset.c)) { if (!miss.has(i)) mist(x, (y.emoji ? y.emoji + ' ' : '') + y.w, x.cats[y.a[0]], x.cats.filter((_, n) => !y.a.includes(n)), false); miss.add(i); shake(sel); c.say(L3(`«${y.w}» bu ustunga mos emas. Yana o‘ylab ko‘ring.`, `«${y.w}» сюда не подходит. Подумай ещё.`, `“${y.w}” does not fit here. Think again.`)); return; }
        const s = document.createElement('span'); s.lang = 'en'; s.textContent = y.w; b.parentElement.appendChild(s); pop(s);
        sel.remove(); sel = null; c.say(L3('To‘g‘ri!', 'Верно!', 'Correct!')); c.count(++done, items.length);
        if (done === items.length) c.end(done - miss.size, done);
      }));
    }

    function match(x, c) {
      const ro = shuf(x.right.map((_, i) => i)), miss = new Set(), left = x.a.map((v) => [].concat(v)); let sel = null, done = 0;
      const abc = (i) => String.fromCharCode(97 + i);
      c.body.innerHTML = `<div class="zkx-m" lang="en"><div>${x.left.map((t, i) => `<button type="button" class="zkx-b" data-l="${i}" aria-pressed="false"><i>${i + 1}</i><span>${rich(t)}</span></button>`).join('')}</div><div>${ro.map((r, j) => `<button type="button" class="zkx-b" data-r="${r}"><i>${abc(j)}</i><span>${rich(x.right[r])}</span></button>`).join('')}</div></div>`;
      c.count(0, x.left.length); c.say(L3('Chapdan birini, keyin o‘ngdan mosini bosing.', 'Нажми слева, затем подходящее справа.', 'Tap one on the left, then its match on the right.'));
      const ls = [...c.body.querySelectorAll('[data-l]')];
      ls.forEach((b) => (b.onclick = () => { ls.forEach((z) => z.setAttribute('aria-pressed', String(z === b))); sel = b; }));
      c.body.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => {
        if (!sel) { c.say(L3('Avval chapdan birini tanlang.', 'Сначала выбери слева.', 'Choose one on the left first.')); return; }
        const i = +sel.dataset.l, r = +b.dataset.r;
        // Bir xil matnli ikki javob bo'lsa — ikkalasi ham to'g'ri
        const rt = tx(x.right[r]); if (!left[i].some((n) => n === r || (rt && tx(x.right[n]) === rt))) { if (!miss.has(i)) { const own = [].concat(x.a[i]); mist(x, x.left[i], x.right[own[0]], shuf(x.right.filter((_, n) => !own.includes(n))), false); } miss.add(i); shake(b); c.say(L3('Mos emas, yana urinib ko‘ring.', 'Не подходит, попробуй ещё.', 'Not a match, try again.')); return; }
        sel.classList.add('ok'); sel.disabled = true; sel.setAttribute('aria-pressed', 'false'); sel.insertAdjacentHTML('beforeend', `<em>✓ ${b.querySelector('i').textContent}</em>`); pop(sel); sel = null;
        left[i] = []; if (!left.some((v) => v.includes(r))) { b.classList.add('ok'); b.disabled = true; }
        c.say(L3('To‘g‘ri!', 'Верно!', 'Correct!')); c.count(++done, x.left.length);
        if (done === x.left.length) c.end(done - miss.size, done);
      }));
    }

    function mc(x, c) {
      let done = 0, good = 0;
      c.body.innerHTML = x.qs.map((q, i) => `<fieldset class="zkx-q" data-q="${i}" lang="en"><legend><span>${i + 1}.</span>${rich(q.q)}</legend><div>${q.o.map((o, j) => `<button type="button" class="zkx-b" data-o="${j}" aria-pressed="false">${rich(o)}</button>`).join('')}</div></fieldset>`).join('');
      c.count(0, x.qs.length);
      c.body.querySelectorAll('[data-q]').forEach((f) => {
        const q = x.qs[+f.dataset.q], need = [].concat(q.a), bs = [...f.querySelectorAll('button')], pick = new Set();
        bs.forEach((b, j) => (b.onclick = () => {
          if (pick.has(j)) pick.delete(j); else pick.add(j);
          b.setAttribute('aria-pressed', String(pick.has(j)));
          if (pick.size < need.length) return; // bir nechta javobli savol: hammasi tanlangach tekshiriladi
          const ok = need.every((n) => pick.has(n));
          bs.forEach((z, n) => { z.disabled = true; z.setAttribute('aria-pressed', 'false'); if (need.includes(n)) z.classList.add('ok'); else if (pick.has(n)) z.classList.add('bad'); });
          if (ok) { good++; pop(b); } else shake(b);
          if (need.length === 1) mist(x, q.q, q.o[need[0]], shuf(q.o.filter((_, n) => n !== need[0])), ok);
          c.say(ok ? L3('To‘g‘ri!', 'Верно!', 'Correct!') : L3('Noto‘g‘ri. To‘g‘ri javob yashil rangda.', 'Неверно. Правильный ответ выделен зелёным.', 'Not right. The correct answer is green.'));
          c.count(++done, x.qs.length); if (done === x.qs.length) c.end(good, done);
        }));
      });
    }

    function fill(x, c) {
      const miss = new Set(), okd = new Set(); let tries = 0;
      const wrong = (i) => { if (!miss.has(i) && window.ZKMist && plain(x.items[i].q)) ZKMist.rec(Object.assign({ i: plain(x.i), q: plain(x.items[i].q), t: x.items[i].a }, opt.meta || {}), false); miss.add(i); };
      c.body.innerHTML = x.items.map((y, i) => `<div class="zkx-f" data-f="${i}"><label for="zkxF${i}" lang="en">${i + 1}. ${rich(y.q)}</label><input id="zkxF${i}" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="60"><output for="zkxF${i}"></output></div>`).join('');
      c.act.innerHTML = `<button type="button" class="btn pri" data-chk>${L3('Tekshirish', 'Проверить', 'Check')}</button><button type="button" class="btn sec" data-show hidden>${L3('Javobni ko‘rsatish', 'Показать ответы', 'Show answers')}</button>`;
      c.count(0, x.items.length);
      const rows = [...c.body.querySelectorAll('[data-f]')], showB = c.act.querySelector('[data-show]');
      const check = () => {
        let blank = 0;
        rows.forEach((r, i) => {
          if (okd.has(i)) return;
          const inp = r.querySelector('input'), out = r.querySelector('output'), v = norm(inp.value); r.classList.remove('bad'); out.textContent = '';
          if (!v) { blank++; return; }
          if (x.items[i].a.some((a) => norm(a) === v)) { okd.add(i); r.classList.add('ok'); inp.readOnly = true; out.textContent = '✓'; pop(inp); }
          else { wrong(i); r.classList.add('bad'); out.textContent = '✗'; shake(inp); }
        });
        tries++; c.count(okd.size, rows.length);
        if (okd.size === rows.length) { c.end(rows.length - miss.size, rows.length); return; }
        const bad = rows.length - okd.size - blank;
        c.say(L3(`${bad ? `${bad} ta xato. ` : ''}${blank ? `${blank} ta bo‘sh joy qoldi.` : 'Tuzatib, qayta tekshiring.'}`, `${bad ? `Ошибок: ${bad}. ` : ''}${blank ? `Не заполнено: ${blank}.` : 'Исправь и проверь ещё раз.'}`, `${bad ? `${bad} wrong. ` : ''}${blank ? `${blank} left empty.` : 'Fix them and check again.'}`));
        if (tries >= 2) showB.hidden = false;
      };
      c.act.querySelector('[data-chk]').onclick = check;
      c.body.onkeydown = (e) => { if (e.key !== 'Enter' || e.isComposing) return; e.preventDefault(); const i = rows.indexOf(e.target.closest('[data-f]')), n = rows.slice(i + 1).find((r) => !r.querySelector('input').readOnly); if (n) n.querySelector('input').focus(); else check(); };
      showB.onclick = () => {
        rows.forEach((r, i) => { const inp = r.querySelector('input'); inp.readOnly = true; if (okd.has(i)) return; wrong(i); r.classList.add('bad'); r.querySelector('output').textContent = '✗'; inp.value = x.items[i].a[0]; });
        c.end(rows.length - miss.size, rows.length);
      };
    }

    function tick(x, c) {
      c.body.innerHTML = `<div class="zkx-t${x.big ? ' zkx-big' : ''}">${x.items.map((t, i) => `<div class="zkx-tr"><label><input type="checkbox" data-t="${i}"><span lang="en">${rich(t)}</span></label>${x.au && opt.say && tx(t) ? `<button type="button" class="zk-say" data-au="${i}" aria-label="${esc(L3('Tinglash: ', 'Слушать: ', 'Listen: ') + tx(t))}"><span aria-hidden="true">🔊</span></button>` : ''}</div>`).join('')}</div>`;
      c.body.querySelectorAll('[data-au]').forEach((b) => (b.onclick = () => opt.say(tx(x.items[+b.dataset.au]).replace(/\*\*/g, '').replace(/^[A-Z]: /, ''))));
      const bs = [...c.body.querySelectorAll('input')]; c.count(0, bs.length);
      c.say(L3('Bajarganingizni belgilang.', 'Отмечай то, что сделал.', 'Tick each one when you have done it.'));
      bs.forEach((b) => (b.onchange = () => { const n = bs.filter((z) => z.checked).length; c.count(n, bs.length); if (n === bs.length) c.end(n, n); }));
    }
    menu();
    return true;
  }
  window.ZKEx = { mount, valid, has: (a) => list(a).some(valid) };
})();

/* Kimyo 6–8-sinf dars mazmuni — Firebase'dan (firestore.rules: books/chem-g6, chem-g7, chem-g8).
 * Dars matnlari ochiq repoda saqlanmaydi va faqat kirgan foydalanuvchiga beriladi.
 * Har sinf hujjati: { g, v, j } — j = BOOKS.gN ning JSON matni, v = yuklangan vaqt (versiya).
 * Trafikni tejash: avval kichik books/chem hujjati ({ v6, v7, v8 }) o'qiladi; versiya o'zgarmagan bo'lsa
 * dars shu qurilmadagi nusxadan (localStorage) olinadi. Internet bo'lmasa — oxirgi nusxa. Chiqishda nusxa o'chiriladi.
 * Sinov rejimida (?mock) — tests/fixtures/chem-sample.js (o'ylab topilgan namuna darslar). */
(function () {
  const G = ['g6', 'g7', 'g8'];
  const CK = (g) => 'zk_chem_' + g;
  const LS = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } },
  };
  const script = (src) => new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.body.appendChild(e); });
  window.BOOKS = window.BOOKS || {};

  async function load() {
    const A = window.ZKAuth;
    // Firebase sozlanmagan ochiq demo yoki sinov rejimi (?mock) — haqiqiy darslar yo'q, namuna darslar
    if (!A || !A.enabled || A.mock) { if (!window.BOOKS.g6) await script('tests/fixtures/chem-sample.js').catch(() => {}); return fill(); }
    if (!A.user || !A.backend) return fill();
    const B = A.backend;
    let meta = null;
    try { meta = await B.get('books', 'chem'); } catch (e) { meta = null; }
    await Promise.all(G.map(async (g) => {
      const c = LS.get(CK(g)), v = meta && meta['v' + g.slice(1)];
      const use = (j) => { try { window.BOOKS[g] = JSON.parse(j); return true; } catch (e) { return false; } };
      if (c && c.j && v && c.v === v && use(c.j)) return;
      try {
        const d = await B.get('books', 'chem-' + g);
        if (d && typeof d.j === 'string' && use(d.j)) { LS.set(CK(g), { v: d.v || 0, j: d.j }); return; }
      } catch (e) { /* tarmoq yoki ruxsat xatosi — pastda oxirgi nusxa */ }
      if (c && c.j) use(c.j);
    }));
    fill();
  }
  // Yuklanmagan sinf — bo'sh kitob (sahifa buzilmasin); qaysilari yo'qligi ZKChemBooks.missing da
  const api = { missing: [] };
  function fill() { api.missing = G.filter((g) => !window.BOOKS[g]); api.missing.forEach((g) => { window.BOOKS[g] = { units: [], lessons: [], missing: true }; }); }
  function clear() { G.forEach((g) => LS.del(CK(g))); }

  // Admin: bitta sinf darslarini yuklash. b — BOOKS.gN obyekti ({ units, lessons })
  function check(b) { return !!(b && Array.isArray(b.lessons) && b.lessons.length && Array.isArray(b.units)); }
  async function upload(g, b) {
    const A = window.ZKAuth; if (!A || !A.backend) throw new Error('no backend');
    if (!G.includes(g) || !check(b)) throw new Error('bad book');
    const v = Date.now(), j = JSON.stringify(b), by = (A.user && A.user.uid) || '';
    await A.backend.set('books', 'chem-' + g, { g: Number(g.slice(1)), v, j, at: v, by });
    await A.backend.set('books', 'chem', { ['v' + g.slice(1)]: v }, true);
    window.BOOKS[g] = JSON.parse(j); LS.set(CK(g), { v, j });
    return { n: b.lessons.length, v };
  }
  // Admin tanlagan fayldan BOOKS.gN larni o'qiydi: JSON ({ g6: {...}, ... } yoki bitta { units, lessons }) yoki eski data-gN.js fayli.
  function parse(text, name) {
    const out = {};
    const s = String(text || '').trim();
    if (s.startsWith('{')) {
      const o = JSON.parse(s);
      if (check(o)) { const m = /g?([678])/.exec(name || ''); if (m) out['g' + m[1]] = o; }
      else G.forEach((g) => { if (check(o[g])) out[g] = o[g]; });
      return out;
    }
    // data-gN.js: faqat administratorning o'z fayli; alohida (soxta) window obyektida bajariladi
    const fake = { BOOKS: {} }; fake.window = fake;
    new Function('window', 'BOOKS', s)(fake, fake.BOOKS);
    G.forEach((g) => { if (check(fake.BOOKS[g])) out[g] = JSON.parse(JSON.stringify(fake.BOOKS[g])); });
    return out;
  }
  window.ZKChemBooks = Object.assign(api, { load, clear, upload, parse, grades: G });
})();

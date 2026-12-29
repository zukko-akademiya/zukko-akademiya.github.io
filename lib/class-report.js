/* Zukko — sinf tahlili hisob-kitobi (sof funksiyalar, DOM'siz).
 * Brauzerda: window.ZKClassCalc; Node testlarida: module.exports.
 *   students — [{ id, name, login, cls }]           (tanlangan sinf)
 *   assigns  — examAssign hujjatlari (id bilan)      (tanlangan davr va fan)
 *   results  — examResults hujjatlari
 *   attempts — examAttempts: { 'aid|uid': true }     (boshlangan, lekin hali baholanmagan ishlar)
 * Har bir o'quvchining har bir topshiriqdagi eng yaxshi urinishi olinadi (haftalik reyting bilan bir xil).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ZKClassCalc = api;
})(typeof self !== 'undefined' ? self : this, function () {
  const LOW = 70;        // saytdagi «Past» chegarasi bilan bir xil
  const DROP = 15;       // natija shuncha foizga tushsa — «pasaymoqda»
  const MISSED = 2;      // shuncha topshiriq bajarilmasa — «topshiriqlarni bajarmayapti»
  const r1 = (x) => Math.round(x * 10) / 10;
  const mean = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
  const num = (x) => (Number.isFinite(Number(x)) ? Number(x) : 0);
  const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const qsOf = (as, v) => ((as.vars || [])[v] || {}).qs || [];
  const topicOf = (as) => String(as.topic || as.title || '').trim();

  /** Davr (from — ms, 0 = hammasi) va fan bo'yicha sinfga tegishli topshiriqlar; haftalik reyting xulosalari olinmaydi. */
  function pick(assigns, ids, o) {
    const now = o.now, from = o.from || 0;
    return assigns.filter((a) => a && !a.wk && (!o.subj || a.subj === o.subj) && num(a.end) >= from && num(a.start) <= now && (a.uids || []).some((u) => ids.has(u)));
  }

  function analyze({ students, assigns, results, attempts = {}, now = Date.now() }) {
    const ids = new Set(students.map((s) => s.id)), A = {}; assigns.forEach((a) => { A[a.id] = a; });
    const best = {};
    results.forEach((r) => {
      if (!r || !A[r.aid] || !ids.has(r.uid)) return; const k = r.aid + '|' + r.uid, b = best[k];
      if (!b || num(r.correct) > num(b.correct)) best[k] = r;
    });
    const done = Object.values(best);

    // ---- Mavzular va savollar ----
    const T = {}, Q = {};
    done.forEach((r) => {
      const as = A[r.aid], name = topicOf(as), k = as.subj + '|' + norm(name);
      const t = (T[k] = T[k] || { key: k, subj: as.subj, name, c: 0, t: 0, u: {}, aids: new Set() });
      t.c += num(r.correct); t.t += num(r.total); t.aids.add(r.aid);
      const u = (t.u[r.uid] = t.u[r.uid] || { c: 0, t: 0 }); u.c += num(r.correct); u.t += num(r.total);
      const qs = {}; qsOf(as, r.v || 0).forEach((q) => { qs[q.id] = q; });
      (r.detail || []).forEach((d) => {
        const q = qs[d.id]; if (!q) return;
        const qk = as.subj + '|' + norm(q.t) + '|' + (q.img ? q.id : '');
        const x = (Q[qk] = Q[qk] || { subj: as.subj, topic: name, text: q.t, img: !!q.img, n: 0, bad: 0, ans: {} });
        x.n++; if (d.ok) return; x.bad++;
        if (d.a == null) return;
        const a = typeof d.a === 'number' ? (q.o || [])[d.a] : d.a; if (a != null && a !== '') x.ans[a] = (x.ans[a] || 0) + 1;
      });
    });
    const topics = Object.values(T).filter((t) => t.t > 0).map((t) => ({
      key: t.key, subj: t.subj, name: t.name, total: t.t, wrong: t.t - t.c, err: r1(((t.t - t.c) / t.t) * 100), works: t.aids.size, students: Object.keys(t.u).length,
      weak: Object.entries(t.u).filter(([, u]) => u.t && (u.c / u.t) * 100 < LOW).map(([id, u]) => ({ id, pct: r1((u.c / u.t) * 100) })).sort((a, b) => a.pct - b.pct),
    })).sort((a, b) => b.err - a.err || b.wrong - a.wrong || a.name.localeCompare(b.name));
    // Bitta o'quvchining xatosi — sinf muammosi emas: kamida 2 kishi xato qilgan savollar
    const questions = Object.values(Q).filter((q) => q.bad >= 2).map((q) => {
      const top = Object.entries(q.ans).sort((a, b) => b[1] - a[1])[0];
      return { subj: q.subj, topic: q.topic, text: q.text, img: q.img, n: q.n, bad: q.bad, err: r1((q.bad / q.n) * 100), common: top && top[1] >= 2 ? { text: top[0], n: top[1] } : null };
    }).sort((a, b) => b.err - a.err || b.bad - a.bad);

    // ---- O'quvchilar ----
    const rows = students.map((s) => {
      const mine = assigns.filter((a) => (a.uids || []).includes(s.id));
      const rs = mine.map((a) => best[a.id + '|' + s.id]).filter(Boolean);
      // Muddati tugagan va umuman boshlanmagan. Jonli test hisobga olinmaydi: o'sha kuni darsda bo'lmagan bo'lishi mumkin
      const missed = mine.filter((a) => !a.live && num(a.end) < now && !best[a.id + '|' + s.id] && !attempts[a.id + '|' + s.id]);
      const due = mine.filter((a) => best[a.id + '|' + s.id] || (!a.live && num(a.end) < now)).length;
      const avg = rs.length ? r1(mean(rs.map((r) => num(r.pct)))) : null;
      let drop = 0;
      if (rs.length >= 4) {
        const p = rs.slice().sort((a, b) => num(A[a.aid].start) - num(A[b.aid].start)).map((r) => num(r.pct)), h = Math.floor(p.length / 2);
        drop = Math.max(0, r1(mean(p.slice(0, h)) - mean(p.slice(-h))));
      }
      const why = [];
      if (!rs.length && missed.length) why.push('none');
      else {
        if (avg != null && avg < LOW) why.push('low');
        if (missed.length >= MISSED) why.push('missed');
        if (drop >= DROP) why.push('drop');
      }
      const weak = topics.map((t) => { const w = t.weak.find((x) => x.id === s.id); return w ? { name: t.name, subj: t.subj, pct: w.pct } : null; }).filter(Boolean).sort((a, b) => a.pct - b.pct);
      return { id: s.id, name: s.name || s.login || '', given: mine.length, due, done: rs.length, missed: missed.length, missedTitles: missed.map((a) => a.title || topicOf(a)), avg, drop, why, weak };
    });
    const sev = (x) => (x.why[0] === 'none' ? 1000 : 0) + (x.avg == null ? 0 : 100 - x.avg) + (x.due ? (x.missed / x.due) * 100 : 0) + (x.why.includes('drop') ? x.drop : 0);
    const behind = rows.filter((x) => x.why.length).sort((a, b) => sev(b) - sev(a) || a.name.localeCompare(b.name));
    const all = rows.slice().sort((a, b) => (b.avg == null ? -1 : b.avg) - (a.avg == null ? -1 : a.avg) || a.missed - b.missed || a.name.localeCompare(b.name));
    const due = rows.reduce((n, x) => n + x.due, 0);
    return {
      avg: done.length ? r1(mean(done.map((r) => num(r.pct)))) : null, works: assigns.length, results: done.length,
      done: due ? r1((rows.reduce((n, x) => n + x.done, 0) / due) * 100) : null, topics, questions, behind, rows: all,
    };
  }
  return { LOW, DROP, MISSED, pick, analyze, topicOf };
});

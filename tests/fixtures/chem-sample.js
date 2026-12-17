/* Kimyo 6–8-sinf — SINOV uchun o'ylab topilgan namuna darslar (haqiqiy dars matni emas).
 * Haqiqiy darslar Firebase'da (books/chem-g6…g8) va ochiq repoda saqlanmaydi.
 * Faqat sinov rejimida (?mock) lib/chem-books.js orqali yuklanadi. Tuzilishi haqiqiy BOOKS.gN bilan bir xil. */
window.BOOKS = window.BOOKS || {};
(function () {
  const SPEC = { g6: [35, [1, 4, 7, 11, 16, 20, 24, 28, 31]], g7: [72, [1, 7, 10, 22, 35, 39, 52, 60, 65, 69]], g8: [68, [1, 9, 15, 25, 39, 43, 55]] };
  const two = (uz, en) => ({ uz, en });
  Object.keys(SPEC).forEach((g) => {
    const [count, froms] = SPEC[g], gn = g.slice(1);
    const lessons = [];
    for (let n = 1; n <= count; n++) {
      const tag = `${gn}.${n}`;
      lessons.push({
        t: two(`Namuna mavzu ${tag}`, `Sample topic ${tag}`),
        q: two(`Namuna savol ${tag}?`, `Sample question ${tag}?`),
        intro: [two(`Namuna kirish matni ${tag}.`, `Sample intro text ${tag}.`)],
        pts: [
          two(`<b>Atama A${tag}</b> — namuna ta'rif A${tag}.`, `<b>Term A${tag}</b> is sample definition A${tag}.`),
          two(`<b>Atama B${tag}</b> — namuna ta'rif B${tag}.`, `<b>Term B${tag}</b> is sample definition B${tag}.`),
          two(`Namuna fikr C${tag}.`, `Sample point C${tag}.`),
          two(`Namuna fikr D${tag}.`, `Sample point D${tag}.`),
        ],
        terms: [1, 2, 3].map((k) => [two(`Atama ${k}-${tag}`, `Term ${k}-${tag}`), two(`Namuna ta'rif ${k}-${tag}`, `Sample definition ${k}-${tag}`)]),
        fact: two(`Namuna qiziqarli fakt ${tag}.`, `Sample fun fact ${tag}.`),
        eq: n % 5 === 0 ? [`A${n} + B → AB${n}`] : undefined,
        quiz: [1, 2, 3, 4].map((k) => [two(`Namuna da'vo ${k}-${tag}`, `Sample claim ${k}-${tag}`), k % 2 === 1, k === 2 ? two(`Namuna izoh ${tag}`, `Sample note ${tag}`) : null]),
      });
    }
    BOOKS[g] = { units: froms.map((f, i) => ({ from: f, t: two(`Namuna bo'lim ${gn}.${i + 1}`, `Sample unit ${gn}.${i + 1}`) })), lessons };
  });
})();

/* Atlas, lesson retrieval and local practice. No user data leaves the page. */
(function () {
  'use strict';
  const normalize = s => String(s || '').toLowerCase().replace(/[‘’ʻʼ`']/gu, '').replace(/[^\p{L}\d]+/gu, ' ').trim();
  const ignore = new Set('bu nima qanday qaysi haqida menga tushuntir tushuntirib ber bering nima uchun va what how is the explain a an do i where which of это что как где объясни такое'.split(' '));
  function rank(query, rows, label) {
    const terms = [...new Set(normalize(query).split(' ').filter(w => w && !ignore.has(w)))];
    if (!terms.length) return [];
    const candidates = rows.map(row => ({ row, words: normalize(label(row)).split(' ') }));
    const weights = terms.map(term => 1 + Math.log((1 + rows.length) / (1 + candidates.filter(c => c.words.includes(term)).length)));
    return candidates.map(({ row, words }) => {
      const score = terms.reduce((sum, term, i) => {
        if (words.includes(term)) return sum + weights[i];
        const stem = term.length > 4 && words.some(w => w.length > 4 && (w.startsWith(term) || term.startsWith(w)));
        return sum + (stem ? weights[i] * .55 : 0);
      }, 0);
      return { row, score };
    }).filter(x => x.score).sort((a, b) => b.score - a.score).map(x => x.row);
  }
  function nextIndex(topics) {
    const weak = topics.findIndex(x => x.open && Number.isFinite(x.score) && x.score < 70);
    if (weak !== -1) return weak;
    return topics.findIndex(x => x.open && !(x.score >= 70));
  }
  // Both players solve the same five tasks. Shuffle options on every turn.
  function round(mode) {
    const rand = n => Math.floor(Math.random() * n);
    const problems = [];
    function add(q, value, offsets) {
      if (problems.some(x => x.q === q)) return;
      const opts = [...new Set([value, ...offsets.map(d => value + d).filter(n => n >= 0)])].slice(0, 4);
      problems.push({ q, value, opts });
    }
    while (problems.length < 5) {
      const a = 2 + rand(8), b = 2 + rand(8);
      if (mode === 'bits') {
        const v = 2 + rand(30);
        add(v.toString(2) + '₂ = ?₁₀', v, [-1, 1, 2]);
      } else if (mode === 'times') add(a + ' × ' + b, a * b, [a, -b, 1]);
      else if (problems.length % 2) add((a + b) + ' − ' + a, b, [-1, 1, 2]);
      else add(a + ' + ' + b, a + b, [1, -1, 2]);
    }
    return problems;
  }
  function shuffle(list) {
    const result = list.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  const api = { rank, nextIndex, round, shuffle, normalize };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.ZKStudyTools = api;
})();

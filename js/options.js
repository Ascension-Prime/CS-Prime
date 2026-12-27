/* options.js — the order a question's four options are shown in, in a chapter's Practice and its Mastered test.
   A question met for the first time shows its options in their usual order; every later attempt gets a new order. An order is a
   string such as "3142": the first place shows option 3, the second option 1, and so on. Answers are always kept as the usual
   option number, so marking, results and Review never depend on the order shown.
   ICSI's fixed answer sets (Assertion and Reason, "1 only") and options that speak of each other keep their order. */
(function (root) {
  'use strict';
  const USUAL = '1234';
  const ORDERS = (function perms(s) { return s.length < 2 ? [s] : [...s].flatMap(c => perms(s.replace(c, '')).map(r => c + r)); })(USUAL);
  const FIXED = [/^both a and r\b/i, /^(only )?[1-4ivx]+( only|,| and\b)/i, /^(both|neither|either|all|none|any)\b.{0,30}([1-4]\b|\babove|\bthese|\bthem|\boptions?)/i, /\boptions?\s*\(?[A-D1-4]\b/i, /\b(all|none) of the (above|following)/i, /^(all|none|both|neither)\.?$/i];
  const NAMES = /\b(option|answer|choice)s?\s*(is|are|:)?\s*\(?[A-D]\b/;
  const canShuffle = q => q.type === 'mcq' && q.options.length === 4 && !q.options.some(o => FIXED.some(r => r.test(String(o).trim()))) && !NAMES.test(q.why || '');

  // a new order: the right answer never stands in its usual place, nor where it stood last time
  function newOrder(q, last, rnd) {
    const at = o => o.indexOf(String(q.answer + 1)), free = ORDERS.filter(o => at(o) !== q.answer && o !== last && (!last || at(o) !== at(last)));
    return free[Math.floor((rnd || Math.random)() * free.length)];
  }
  // the orders for a new run: {id: order}; a question not listed keeps the usual one
  function forRun(S, items) {
    const last = new Map(); Object.keys(S.review).forEach(id => last.set(id, USUAL)); S.attempts.forEach(a => last.set(a.qid, a.od || USUAL));
    const out = {}; items.forEach(q => { if (last.has(q.id) && canShuffle(q)) out[q.id] = newOrder(q, last.get(q.id)); });
    return out;
  }
  // the option indexes (0 to 3) in the order shown
  const shown = (run, id) => [...((run.od && run.od[id]) || USUAL)].map(n => n - 1);
  root.OPTIONS = { canShuffle, newOrder, forRun, shown };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.OPTIONS;
})(typeof window !== 'undefined' ? window : globalThis);

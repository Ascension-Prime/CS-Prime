/* mastery.js — when a chapter's question counts as right, and when the chapter is Mastered.
   Pure functions: no screen, no clock, so `node --test tests/` can check them. Everything is worked out from S.attempts, S.skips
   and S.tests, so two synced devices always agree.

   Rules:
   - A question counts as right once it is answered right in its chapter's own Practice. A right answer in Review, in a test or in
     any other set does not count. Whatever sends it to Review (wrong or skipped, anywhere but in Review) takes it off again.
   - All right: the Mastered test opens. The whole chapter, 90% to pass.
   - A pass earns Mastered for 14 days, the next pass in a row 30, then 60 every time. The retest opens on the last day
     and is the whole chapter again, 90% to pass. The chapter stays done from its first pass.
   - A fail takes the label away and the days start again at 14. The next test opens the day after.
   - Questions added since the last pass are new: each right once, then a test of all of them, 90% to pass.
     The label and its date stay as they are. If the label ends first, the retest includes every new question. */
(function (root) {
  'use strict';
  const M = { DAYS: [14, 30, 60], PASS: 90 };
  // the subjects that work this way; CSR has none yet, so it still has Mark done
  M.COURSES = ['esg', 'drafting', 'compliance', 'ifsca', 'smcf', 'crvi', 'ibc'];
  M.on = id => M.COURSES.includes(String(id).split('-')[0]);

  const pad = n => String(n).padStart(2, '0');
  const parse = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
  M.addDays = (ds, n) => { const d = parse(ds); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };

  M.need = n => Math.ceil(n * M.PASS / 100);
  M.passed = t => t.correct >= M.need(t.n);

  // the question ids of a chapter in short: 'c101-108 m101-240 w1-15'
  M.pack = ids => {
    const by = {}; ids.forEach(id => { const m = /-([a-z])(\d+)$/.exec(id); if (m) (by[m[1]] = by[m[1]] || []).push(+m[2]); });
    return Object.keys(by).sort().map(k => { const out = []; by[k].sort((a, b) => a - b).forEach(n => { const l = out[out.length - 1]; if (l && l[1] === n - 1) l[1] = n; else out.push([n, n]); }); return out.map(([a, b]) => k + (a === b ? a : a + '-' + b)).join(' '); }).join(' ');
  };
  M.knows = packs => { const R = packs.join(' ').split(' ').filter(Boolean).map(s => { const m = /^([a-z])(\d+)(?:-(\d+))?$/.exec(s); return [m[1], +m[2], +(m[3] || m[2])]; });
    return id => { const m = /-([a-z])(\d+)$/.exec(id); return !!m && R.some(([k, a, b]) => k === m[1] && +m[2] >= a && +m[2] <= b); }; };

  // the ids that count as right now. attempts: oldest first; own = answered in the chapter's own Practice
  M.rights = (attempts, skips) => {
    const ok = new Map();
    (attempts || []).forEach(a => { if (a.ok) { if (a.own) ok.set(a.qid, a.at); } else if (a.mode !== 'review') ok.delete(a.qid); });
    Object.entries(skips || {}).forEach(([id, at]) => { if (ok.has(id) && ok.get(id) < at) ok.delete(id); });
    return new Set(ok.keys());
  };

  /* a chapter now. ids: its questions.
     n, right, left; live (the label shows), until, days (left), of (how long it was given for), was (mastered before);
     fresh: the new questions; test: 'full' | 'new' | null, the test open now; wait: open tomorrow; size: its questions;
     star: 1, 2 or 3, the mastery held now, or the last one held when the label is gone;
     retest: the label was earned and not lost by a fail */
  M.state = (tests, ch, ids, right, today) => {
    let level = 0, star = 0, until = null, of = 0, known = null, failed = null, failedNew = null;
    (tests || []).forEach(t => {
      if (!t.mt || t.chapterId !== ch) return;
      const ok = M.passed(t);
      if (t.mt === 'new') { if (ok) { known = [...(known || []), t.known || '']; failedNew = null; } else failedNew = t.day; return; }
      if (ok) { star = level = Math.min(level + 1, M.DAYS.length); of = M.DAYS[level - 1]; until = M.addDays(t.day, of); known = [t.known || '']; failed = failedNew = null; }
      else { level = of = 0; until = null; failed = t.day; }
    });
    const n = ids.length, left = ids.filter(q => !right.has(q)), live = !!until && today <= until, due = live && today === until;
    const had = known && M.knows(known), fresh = had ? ids.filter(q => !had(q)) : [];
    const days = live ? Math.round((parse(until) - parse(today)) / 864e5) : 0;
    let test = null, wait = false;
    if (live && !due) { if (fresh.length && fresh.every(q => right.has(q))) test = 'new'; wait = test && failedNew === today; }
    else if (n && !left.length) { test = 'full'; wait = failed === today; }
    if (wait) test = null;
    return { n, right: n - left.length, left, live, star, due, until, days, of, was: !!known, fresh, test, wait: !!wait, retest: !!until,
      size: live && !due ? fresh.length : n };
  };

  // {chapter: the day it was first Mastered}. A chapter is done from then on, also after the label ends
  M.doneDays = tests => { const d = {}; (tests || []).forEach(t => { if (t.mt === 'full' && !d[t.chapterId] && M.passed(t)) d[t.chapterId] = t.day; }); return d; };

  // the questions of the test that is open: every new one, or the whole chapter
  M.pick = (st, ids, shuffle) => shuffle((st.test === 'new' ? st.fresh : ids).slice());

  root.MASTERY = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);

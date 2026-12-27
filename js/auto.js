/* auto.js — automatic sessions (replaces practice time as an extra outside the target).
   A practice set, a chapter's Practice, a Mastered test, a Review run, a past question or a draft starts a session by itself when it
   opens, and closes it when it is marked. It counts toward the day like any other session, however short.
   Productivity = 10 x (0.7 x accuracy + 0.3 x pace)
     accuracy = max(0, (4 x right - wrong) / (4 x questions)); a skipped question counts and scores 0
     pace     = min(1, expected time / actual time): 60 s a question, 1.8 minutes a mark for written answers
   One session at a time. Stored in S.sessions with auto, acc, pace, n, ref; S.running carries auto and ref while it is open. */
(function () {
  const { icon, hm, modal, toast } = App.h;
  const NAME = { study: 'Study', revision: 'Revision', test: 'Test', practice: 'Practice', review: 'Review' };
  const Q = 60, MARK = 108;

  // what is open now: the practice or review set (js/practice.js), or a written answer or draft (S.writing)
  function open() {
    const out = [], p = S.practice, w = S.writing;
    if (p) out.push({ kind: p.mode === 'review' ? 'review' : 'practice', ref: p.id, start: p.start, ch: p.own || null, go: [p.mode === 'review' ? 'review' : 'practice', null], name: p.mode === 'review' ? 'The Review run' : p.mt ? 'The Mastered test' : 'The practice set' });
    if (w) out.push({ kind: 'practice', ref: w.id, start: w.start, ch: w.ch, go: ['practice', w.route], name: w.route[0] === 'd' ? 'The draft' : 'The past question' });
    return out.sort((a, b) => b.start - a.start);
  }
  // starts the session of whatever is open, and drops one whose set ended with nothing answered
  function sync() {
    const r = S.running, list = open();
    if (r && r.auto && !list.some(a => a.ref === r.ref)) { S.running = null; Store.save(); }
    if (S.running || !list.length) return;
    const a = list[0], end = S.sessions.reduce((m, s) => Math.max(m, s.end), 0);
    S.running = { id: Store.uid('s'), start: Math.min(Date.now(), Math.max(a.start, end)), chapterId: a.ch, prompt: null, auto: true, ref: a.ref, kind: a.kind };
    Store.save();
  }
  function productivity({ c, w, s, exp, secs }) {
    const n = c + w + s, acc = n ? Math.max(0, (4 * c - w) / (4 * n)) : 0, pace = secs > 0 && n ? Math.min(1, exp / secs) : n ? 1 : 0;
    return { n, acc: Math.round(acc * 1000) / 1000, pace: Math.round(pace * 1000) / 1000, p: Math.round((7 * acc + 3 * pace) * 10 + 1e-9) / 10 };
  }
  // the chapter if every question shares it, else the subject, else 'mixed'
  function tag(chs) {
    const c = [...new Set(chs)], subj = [...new Set(c.map(x => x.split('-')[0]))];
    return { chapterId: c.length === 1 ? c[0] : null, subj: subj.length === 1 ? subj[0] : 'mixed' };
  }
  function push(chs, more) {
    const r = S.running, s = Object.assign({ id: r.id, start: r.start, end: Math.max(r.start, Rules.runningEnd(r)), kind: r.kind, auto: true, ref: r.ref }, tag(chs), more);
    S.running = null; if (s.end > s.start) S.sessions.push(s);
    if (s.chapterId) S.lastChapter = s.chapterId;
    return s;
  }
  const mine = ref => S.running && S.running.auto && S.running.ref === ref;
  // o: { c, w, s, exp: expected seconds, chs }. Work that was left and taken up again is judged on all its time
  function close(ref, o) {
    const before = S.sessions.filter(x => x.ref === ref && x.open), had = before.reduce((a, x) => a + x.end - x.start, 0);
    const secs = (had + (mine(ref) ? Rules.runningEnd(S.running) - S.running.start : 0)) / 1000, P = productivity(Object.assign({ secs }, o));
    const v = { productivity: P.p, acc: P.acc, pace: P.pace, n: P.n }; if (o.unit) v.unit = o.unit;
    before.forEach(x => { Object.assign(x, v); delete x.open; });
    if (mine(ref)) { const s = push(o.chs, v); toast(`Session logged · ${NAME[s.kind]} · ${hm((s.end - s.start) / 60000)} · productivity ${P.p.toFixed(1)}`); }
    Store.save();
  }
  // the time so far is logged; its productivity is only known when the work is finished
  function pause(ref, chs) { if (mine(ref)) push(chs, { productivity: 7, open: 1 }); Store.save(); }

  function block(what) {
    const r = S.running, list = open();
    if (r && !r.auto) {
      modal(`<h2>A ${Rules.kindFor(r.chapterId)} session is running</h2><p>One session at a time. Stop it and fill in its chapter and productivity, then start ${what}.</p>
        <div class="m-actions"><button class="btn ghost" data-act="m-close">Keep studying</button><button class="btn" data-act="stop">${icon('stop')}Stop session</button></div>`);
      return true;
    }
    if (list.length) {
      modal(`<h2>${list[0].name} is still open</h2><p>One session at a time. Finish it first, then start ${what}.</p>
        <div class="m-actions"><button class="btn ghost" data-act="m-close">Close</button><button class="btn" data-act="au-go">Go back to it</button></div>`);
      return true;
    }
    return false;
  }
  App.ACT['au-go'] = () => { App.closeModal(); const a = open()[0]; if (a) App.go(...a.go); };

  // a written answer or a draft: begun, finished, or left. route: 'w:<id>' or 'd:<id>'
  const write = {
    is: route => S.writing && S.writing.route === route,
    begin(route, ch, start) { if (S.writing || S.practice || (S.running && !S.running.auto)) return; try { sessionStorage.setItem('sd.writing', route); } catch (e) {} S.writing = { id: route, route, ch, start: start || Date.now() }; Store.save(); sync(); },
    end(route, o) { if (!this.is(route)) return; const { id, ch } = S.writing; S.writing = null; close(id, Object.assign({ chs: [ch] }, o)); },
    leave(route, keep) { if (!this.is(route)) return; const { id, ch } = S.writing; S.writing = null; if (keep) pause(id, [ch]); else { sync(); Store.save(); } }
  };

  // a reload loses what was typed in a draft (a past question keeps its text), so its session ends there
  try { const r = sessionStorage.getItem('sd.writing'); sessionStorage.removeItem('sd.writing'); if (r && r[0] === 'd') write.leave(r, true); } catch (e) {}

  const prev = App.afterRender;
  App.afterRender = () => { prev && prev(); sync(); };

  // names for the sessions table and Today
  const subject = s => { const c = SYLLABUS.all.find(x => x.id === s.subj); return c ? c.name : s.subj === 'mixed' ? 'Mixed subjects' : 'No chapter yet'; };
  window.Auto = { open, sync, close, pause, block, write, subject, kindName: k => NAME[k] || k, live: () => { const r = S.running; return r && r.auto ? open().find(a => a.ref === r.ref) : null; }, Q, MARK, productivity };
})();

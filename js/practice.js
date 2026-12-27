/* practice.js: Practice and Review (no tabs, the same steps as Learn; styles in css/practice.css, px-).
   Practice opens like Learn: home (today's fifty, then the subjects) → a subject (its kinds of question) → a kind (its chapters) → the set.
   Routes of `practice`: '' · `<course>` · `<course>:<kind>` · `<course>:papers` and `w:<id>` (js/papers.js) · `<course>:drafts` and `d:<id>` (js/drafts.js).
   Kinds: under Provisions `sec` Sections, `reg` Regulations, `study` Case Studies, `law` Case Law (`prov` = the four together;
   PRACTICE.sourceOf in content/practice/sources.js sorts them), then `concept`, `write`, and `mixed` for all of them.
   Every answer is an attempt in S.attempts; misses go to S.review until answered right once. Today's answers count toward
   bubble 2 (S.days[d].mcq / mcqIds). Grading is shared with Learn's drafts and the written answers via window.Grade. */
(function () {
  const { $, esc, icon, hm, fmt, toast } = App.h;
  const { today } = Store;
  const R = Rules;

  /* ================= grading ================= */
  const STOP = new Set('a an the of to in on for by and or with as at is are be was were it its that this from into under which who whom shall may any such other than their there these those has have had not no if then so such per'.split(' '));
  const norm = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9₹%.\s/-]/g, ' ').replace(/[./-]+(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
  const stem = w => w.length > 4 && w.endsWith('ies') ? w.slice(0, -3) + 'y' : w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const tokens = s => norm(s).split(' ').filter(Boolean).map(stem);
  const words = s => tokens(s).filter(w => !STOP.has(w));
  function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length; if (!m || !n) return m || n;
    let prev = [...Array(n + 1).keys()];
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);
  // share of the model's meaningful words found (fuzzily, 80%) in the typed text
  function coverage(model, typed) {
    const mw = words(model), tw = words(typed);
    if (!mw.length) return sim(norm(model), norm(typed));
    const used = new Set();
    let hit = 0;
    mw.forEach(w => {
      let best = -1, bs = 0;
      tw.forEach((t, i) => { if (used.has(i)) return; const s = sim(w, t); if (s > bs) { bs = s; best = i; } });
      if (bs >= .8) { hit++; used.add(best); }
    });
    return hit / mw.length;
  }
  // "Key Managerial Personnel (KMP)" accepts either form
  const variants = a => { const m = String(a).match(/^(.*?)\s*\(([^)]+)\)\s*$/); return m ? [a, m[1], m[2]] : [a]; };
  function gradeCloze(item, typed) {
    if (!norm(typed)) return false;
    const cands = [item.answer, ...(item.alt || [])].flatMap(variants);
    return cands.some(c => {
      const a = norm(c), t = norm(typed);
      if (a === t || sim(a, t) >= .8) return true;
      return a.includes(' ') && coverage(c, typed) >= .8;
    });
  }
  window.Grade = { norm, words, sim, coverage, gradeCloze };

  /* ---------- short answers (type 'write', 2 or 5 marks) ----------
     Each key point is matched to the best-fitting stretch of the answer, as in Past papers. Words between *stars* decide the point
     (a time limit, a figure, "not"): without them it earns nothing. "*fifteen|15*" shows the first form and accepts either. */
  const WTICK = .45, WPASS = .7, STAR = /\*([^*]+)\*/g;
  const plain = p => p.replace(STAR, (_, x) => x.split('|')[0]), starred = p => esc(p).replace(STAR, (_, x) => `<b>${x.split('|')[0]}</b>`);
  const NUMS = Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').map((w, i) => [w, String(i)]).concat([['thirty', '30'], ['forty', '40'], ['fifty', '50'], ['sixty', '60'], ['ninety', '90'], ['half', '50']]));
  const canon = t => norm(String(t).toLowerCase().replace(/(\d),(?=\d)/g, '$1').replace(/([a-z])\.(?=\d)/g, '$1 ').replace(/[₹%]|\bper ?cent\b/g, ' ').replace(/-/g, ' ')).split(' ').filter(Boolean).map(w => NUMS[w] || stem(w));
  const hasAll = (need, tw) => need.every(w => tw.some(t => t === w || (!/\d/.test(w + t) && sim(t, w) >= .8)));
  function markWrite(item, text) {
    const segs = Drafts.segments(text), fit = item.points.map(p => Drafts.bestWindow(plain(p), segs));
    const got = item.points.map((p, i) => {
      const f = fit[i]; if (f.from < 0 || f.cov < WTICK) return false;
      const tw = canon(segs.slice(Math.max(0, f.from - 1), f.to + 2).map(x => x.t).join(' '));
      return [...p.matchAll(STAR)].every(m => m[1].split('|').some(x => hasAll(canon(x), tw)));
    });
    return { segs, fit, got };
  }
  const isWrite = x => x.type === 'write', needOf = x => Math.min(x.need || x.points.length, x.points.length), cost = x => x.marks || 1;
  const gotOf = a => [...a.got].map(c => c === '1'), of = a => `${Papers.half(a.marks)} of ${a.of}`;
  function tallyInto(item, a, got) { a.got = got.map(x => x ? 1 : 0).join(''); a.of = item.marks; a.marks = Papers.tally(got, item.marks, needOf(item)); a.credit = a.marks / a.of; a.ok = a.credit >= WPASS; }

  /* ================= pools ================= */
  const courseOf = id => id.split('-')[0];
  const chOf = qid => qid.replace(/-[cmw]\d+$/, '');
  const itemsOf = chId => ((window.PRACTICE || {})[courseOf(chId)] || {})[chId] || [];
  const byId = qid => itemsOf(chOf(qid)).find(x => x.id === qid);
  const setSize = () => S.settings.practice.size || 20;

  /* ================= kinds of question ================= */
  const TYPE = {
    sec: { one: 'Section', many: 'Sections', ic: 'statute', sub: 'Acts, codes and the rules made under them' },
    reg: { one: 'Regulation', many: 'Regulations', ic: 'doc', sub: 'SEBI, RBI, IFSCA and the other regulators' },
    study: { one: 'Case Study', many: 'Case Studies', ic: 'company', sub: 'What real companies did, and what it teaches' },
    law: { one: 'Case Law', many: 'Case Law', ic: 'scales', sub: 'What courts and tribunals decided, and why' },
    concept: { one: 'Concept', many: 'Concepts', ic: 'bulb', sub: 'Ideas, terms and steps from the topics' },
    write: { one: 'Short answer', many: 'Short Answers', ic: 'practice', sub: 'Two and five marks, marked point by point' },
    prov: { many: 'All Provisions', sub: 'Sections, regulations, case studies and case law together' },
    mixed: { many: 'Mixed Set', sub: 'Every kind of question together' }
  };
  const PROV = ['sec', 'reg', 'study', 'law'];
  const srcOf = x => PRACTICE.sourceOf(x), isProv = x => !!srcOf(x);
  const fits = (x, k) => k === 'mixed' || (k === 'write' ? isWrite(x) : !isWrite(x) && (k === 'prov' ? isProv(x) : k === 'concept' ? !isProv(x) : srcOf(x) === k));
  const poolOf = (chId, k) => itemsOf(chId).filter(x => fits(x, k)), poolIn = (c, k) => c.chapters.flatMap(ch => poolOf(ch.id, k));
  const ready = c => c.chapters.some(ch => itemsOf(ch.id).length);
  const draftsOf = c => window.Drafts && Drafts.isOn(c.id) ? Drafts.live().filter(d => d.course.id === c.id) : [];
  const papersOf = c => window.Papers ? Papers.of(c.id) : [];
  const started = c => ready(c) || papersOf(c).length || draftsOf(c).length;   // there is something to practise in this subject
  function ago(ms) { const d = Math.round((Store.parse(today()) - Store.parse(Store.dayOf(ms))) / 864e5); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d < 7 ? d + ' days ago' : App.h.nice(ms); }

  /* ================= the running set =================
     P is the set on screen; S.practice is its saved copy (ids only), so a reload or another device can carry on. Its session
     starts and ends by itself (js/auto.js). Three sorts, all in the same screens:
       a set or a Review run        one question after the other
       own: <chapterId>             the chapter's own Practice (js/chapters.js): back and forth; opened and left unanswered = skipped
       own + mt: 'full' | 'new'     its Mastered test: nothing is marked until it is finished, answers can be changed, and it can be paused */
  let P = null;   // { id, mode:'practice'|'review', label, items[], i, od, res[{item, a}], ans{}, hs{}, seen{}, hints, checked, sel, feedback, rf, start, back, ag, mix, own, mt, known }
  const cur = () => P && P.items[P.i];
  const at = i => P.res.find(r => r.item === P.items[i]);
  const NUL = '1234', letter = (a, i) => 'ABCD'[((a && a.od) || NUL).indexOf(String(i + 1))];   // the letter an option had on screen

  function snap() {
    const { id, mode, label, i, od, ans, hs, seen, feedback, start, back, ag, mix, own, mt, known } = P;
    return { id, mode, label, qids: P.items.map(x => x.id), i, od, res: P.res.map(r => r.a.id), ans, hs, seen, feedback, start, back, ag, mix, own, mt, known, t: Date.now() };
  }
  function persist() { if (P && !P.done) { S.practice = snap(); P.t = S.practice.t; Store.save(); } }
  function revive(s) {
    const items = s.qids.map(byId).filter(Boolean), by = {}; if (!items.length) return null;
    const ids = new Set(s.res); S.attempts.forEach(a => { if (ids.has(a.id)) by[a.id] = a; });
    const p = Object.assign({}, JSON.parse(JSON.stringify(s)), { items, i: Math.min(s.i, items.length - 1), res: s.res.map(x => by[x]).filter(a => a && byId(a.qid)).map(a => ({ item: byId(a.qid), a })), sel: null, rf: 'w' });
    p.hints = p.hs[items[p.i].id] || 0; return p;
  }
  // S.practice is what counts: a set ended or carried further on another device replaces the one here
  function pull() {
    const s = S.practice;
    if (P && P.done) return;
    if (!s) { P = null; return; }
    if (!P || P.id !== s.id || (s.t || 0) > (P.t || 0)) { P = revive(s); if (P) P.checked = !!at(P.i); else { S.practice = null; Auto.sync(); } }
  }

  // o.back = the Practice page to return to, o.ag = [course, kind, chapters] of another set like this one, o.mix = today's fifty
  function startSet(items, mode, label, o = {}) {
    if (!items.length || Auto.block(mode === 'review' ? 'the Review run' : o.mt ? 'the Mastered test' : 'the practice set')) return;
    P = Object.assign({ id: Store.uid('p'), mode, label, items, i: 0, od: o.own ? OPTIONS.forRun(S, items) : {}, res: [], ans: {}, hs: {}, seen: {}, hints: 0, checked: false, sel: null, rf: 'w', start: Date.now(), feedback: mode === 'review' || o.own ? 'each' : S.settings.practice.feedback }, o);
    persist();
    App.go(mode, mode === 'practice' ? o.back : null);   // the page behind the set, for Leave
    focusInput();
  }
  const focusInput = () => { const e = $('#pq-in'); e && e.focus(); };

  function record(item, ok, credit, typed, pick) {
    const t = today(), now = Date.now();
    const a = { id: Store.uid('a'), qid: item.id, at: now, ok, credit, hints: P.hints, mode: P.mode, typed: typed == null ? undefined : typed, pick };
    if (P.own && !P.mt) a.own = 1;               // right in the chapter's own Practice: what js/mastery.js counts
    if (P.od[item.id]) a.od = P.od[item.id];     // the order its options were shown in
    if (ok && P.mode === 'practice' && S.review[item.id]) a.again = true;   // an earlier miss, cleared inside a set
    if (isWrite(item)) S.attempts.forEach(x => { if (x.qid === item.id) delete x.typed; });   // only the latest answer keeps its text
    S.attempts.push(a);
    if (P.mode === 'practice') {
      const d = S.days[t] || (S.days[t] = {});
      d.mcq = (d.mcq || 0) + (!isWrite(item) ? 1 : (d.mcqIds || []).includes(item.id) ? 0 : item.marks);   // a short answer counts by its marks, once a day
      (d.mcqIds || (d.mcqIds = [])).includes(item.id) || d.mcqIds.push(item.id);
    }
    if (ok) delete S.review[item.id];
    else { const r = S.review[item.id] || (S.review[item.id] = { added: now, wrong: 0, from: P.mode === 'review' ? 'review' : 'practice' }); r.wrong++; r.added = r.added || now; }
    Store.save();
    return a;
  }

  function check(choice) {
    const item = cur(); if (!item || P.checked || P.mt) return;
    let ok, typed, pick, got;
    if (isWrite(item)) {
      typed = (($('#pq-in') || {}).value || '').replace(/\s+$/, ''); if (!typed.trim()) { nudge('Write your answer first.'); focusInput(); return; }
      got = markWrite(item, typed).got; ok = Papers.tally(got, item.marks, needOf(item)) / item.marks >= WPASS;
    }
    else if (item.type === 'mcq') { pick = choice == null ? P.sel : choice; if (pick == null) { nudge('Pick an option first.'); return; } ok = pick === item.answer; }
    else { typed = ($('#pq-in') || {}).value || ''; if (!typed.trim()) { nudge('Type the missing words first.'); focusInput(); return; } ok = Grade.gradeCloze(item, typed); }
    const credit = ok ? [1, .75, .5, .25][Math.min(P.hints, 3)] : 0;
    const a = record(item, ok, credit, typed, pick);
    if (got) { tallyInto(item, a, got); Store.save(); }
    P.res.push({ item, a });
    P.checked = true; persist();
    if (P.feedback === 'end') return next();
    P.pop = true; App.render(); P.pop = false;
    const n = $('#pq-next'); n && n.focus({ preventScroll: true });
  }
  function nudge(msg) { const e = $('#pq-err'); if (e) e.textContent = msg; }
  function move(d) {
    P.i += d; const it = cur(); P.hints = P.hs[it.id] || 0; P.checked = !!at(P.i); P.sel = null; window.scrollTo(0, 0);
    persist(); App.render(); focusInput();
  }
  function next() { P.i + 1 < P.items.length ? move(1) : P.mt ? App.ACT.pquit() : finish(); }
  // left unanswered: it waits in Review, and no longer counts as right in its chapter
  function skip(item) {
    const now = Date.now(), r = S.review[item.id] || (S.review[item.id] = { added: now, wrong: 0, from: 'practice' });
    r.wrong++; S.skips[item.id] = now;
    P.res.push({ item, a: Object.assign({ id: Store.uid('k'), qid: item.id, at: now, ok: false, credit: 0, skip: 1 }, isWrite(item) ? { got: item.points.map(() => 0).join(''), marks: 0, of: item.marks } : {}) });
  }
  // the end of a set: its session is logged, and the results take its place on screen
  function finish() {
    if (!P.res.length && !P.mt) return leave();
    if (P.own && !P.mt) P.items.filter((x, i) => P.seen[x.id] && !at(i)).forEach(skip);
    const pos = new Map(P.items.map((x, i) => [x.id, i])); P.res.sort((a, b) => pos.get(a.item.id) - pos.get(b.item.id));
    const n = f => P.res.filter(f).length;
    S.practice = null; P.done = true; P.items = P.res.map(r => r.item); P.rf = P.res.some(r => !r.a.ok) ? 'w' : 'all'; P.play = 1;
    Auto.close(P.id, { c: n(r => r.a.ok), w: n(r => !r.a.ok && !r.a.skip), s: n(r => r.a.skip), exp: P.items.reduce((t, x) => t + (isWrite(x) ? x.marks * Auto.MARK : Auto.Q), 0), chs: P.items.map(x => chOf(x.id)) });
    window.scrollTo(0, 0); App.render();
  }
  // a set with nothing answered is put away without a session
  function leave() { const { own, mode, back } = P; P = null; S.practice = null; Auto.sync(); Store.save(); own ? App.go('study', courseOf(own)) : App.go(mode, mode === 'practice' ? back : null); }

  /* ---------- the Mastered test: marked all at once ---------- */
  const answered = () => P.items.filter(x => { const v = P.ans[x.id]; return typeof v === 'number' || !!String(v || '').trim(); });
  function endTest() {
    const has = new Set(answered()), all = P.items.slice(); P.hints = 0;
    all.forEach(item => {
      if (!has.has(item)) return skip(item);
      const v = P.ans[item.id];
      if (isWrite(item)) { const got = markWrite(item, v).got, a = record(item, Papers.tally(got, item.marks, needOf(item)) / item.marks >= WPASS, 0, v); tallyInto(item, a, got); P.res.push({ item, a }); }
      else { const ok = item.type === 'mcq' ? v === item.answer : gradeCloze(item, v); P.res.push({ item, a: record(item, ok, ok ? 1 : 0, item.type === 'mcq' ? undefined : v, item.type === 'mcq' ? v : undefined) }); }
    });
    S.tests.push({ id: P.id, at: Date.now(), day: today(), mt: P.mt, chapterId: P.own, n: all.length, correct: P.res.filter(r => r.a.ok).length, known: P.known });
    finish();
  }
  // the marking of a typed answer can be changed on the results page; the test's result follows
  function remark() { const t = P.mt && S.tests.find(x => x.id === P.id); if (t) t.correct = P.res.filter(r => r.a.ok).length; }
  function pauseTest() {
    persist(); const s = S.practice; S.practice = null; P = null; S.paused[s.own] = s;
    Auto.pause(s.id, [s.own]); App.go('study', courseOf(s.own)); toast('Test paused. Carry on from its chapter.');
  }
  function resumeTest(ch) {
    const s = S.paused[ch]; if (!s || Auto.block('the test again')) return;
    delete S.paused[ch]; P = revive(s); if (!P) { Store.save(); return App.render(); }
    P.start = Date.now(); P.checked = false; persist(); App.go('practice', ''); focusInput();
  }
  function override(aid) {
    const r = P.res.find(x => x.a.id === aid); if (!r || r.a.ok || r.a.skip) return;
    r.a.ok = true; r.a.override = true; r.a.credit = [1, .75, .5, .25][Math.min(r.a.hints || 0, 3)];
    delete S.review[r.item.id]; remark();
    Store.save(); App.render(); toast('Counted as right');
  }
  // the writer changes the marking of a short answer, as an examiner would
  function mark(aid, i) {
    const r = P && P.res.find(x => x.a.id === aid); if (!r || r.a.skip) return;
    const g = gotOf(r.a), was = r.a.ok, id = r.item.id; g[i] = !g[i]; tallyInto(r.item, r.a, g);
    if (was && !r.a.ok) S.review[id] = r.rv || { added: Date.now(), wrong: 1, from: P.mode === 'review' ? 'review' : 'practice' };
    if (!was && r.a.ok) { r.rv = S.review[id]; delete S.review[id]; }
    remark();
    Store.save();
  }
  // pick an option: the bubble inks in place, no re-render
  function pick(i) {
    if (!P || P.checked) return;
    P.sel = i; if (P.mt) { P.ans[cur().id] = i; persist(); testMarks(); }
    document.querySelectorAll('.px-op').forEach(o => { const on = +o.dataset.i === i; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); });
    const g = $('#pq-go'); if (g) g.disabled = false;
    nudge('');
    if (P.feedback === 'end') check(i);
  }

  /* ---------- hints (typed answers only), tap by tap ---------- */
  function hintText(item, n) {
    const a = String(item.answer).trim(), ws = a.split(/\s+/);
    if (ws.length > 1) return n >= 1 ? `${ws.length} words` + (n >= 2 ? ` · starts “${ws[0]}”` : '') + (n >= 3 ? ` · ends “${ws.at(-1)}”` : '') : '';
    const L = a.replace(/[^A-Za-z0-9]/g, '').length;
    return [null, `Starts with “${a[0]}”`, `“${a[0]}” · ${L} letters`, `“${a[0]}…${a.at(-1)}” · ${L} letters`][Math.min(n, 3)] || '';
  }

  /* ================= where the answer comes from: a sentence of the linked Learn topic =================
     PRACTICE.src[id] pins the checked sentence(s): a fragment, or a list of fragments; '' = quote nothing.
     Without a pin, a sentence is quoted only when it holds the answer AND is about the same thing as the question;
     otherwise no quote is shown: the topic is named, with the link to it. */
  const srcCache = {};
  function source(item) {
    if (srcCache[item.id]) return srcCache[item.id];
    const t = window.Learn && Learn.topic(item.topic); if (!t) return null;
    const pool = [];
    const add = s => s && String(s).split(/\n{2,}/).forEach(par => Learn.splitSent(par).forEach(x => pool.push(x)));
    add(t.key); const nKey = pool.length;
    t.body.forEach(b => { if (b.type === 'h') return; add(b.text); (b.items || []).forEach(add); (b.rows || []).slice(1).forEach(r => pool.push(r.join(' · '))); });
    const nText = pool.length;   // the lines of a draft come last: quoted only when pinned, with its fields in square brackets
    t.body.forEach(b => b.type === 'draft' && b.lines.forEach(l => add(l.replace(/^[\^>~|]+\s*/, '').replace(/\[\[|\]\]/g, '').replace(/\{\{(.*?)\}\}/g, '[$1]'))));
    const ans = item.type === 'mcq' ? item.options[item.answer] : isWrite(item) ? '' : item.answer;
    const aw = [...new Set(words(ans))];
    const out = idx => (srcCache[item.id] = { text: idx.map(k => pool[k]).join(' '), key: idx.length > 0 && idx.every(k => k < nKey), tid: t.id, title: t.title, aw });
    const pin = (PRACTICE.src || {})[item.id];
    if (pin && pin.q) return (srcCache[item.id] = { text: pin.q, ref: pin.r, key: false, tid: t.id, title: t.title, aw });   // the exact words of a section or regulation
    if (isWrite(item) && !pin) return out([]);
    if (pin != null) return out(pin === '' ? [] : [].concat(pin).map(f => pool.findIndex(s => s.includes(f))).filter(k => k >= 0));
    const has = (sw, w) => sw.some(x => x === w || sim(x, w) >= .85 || (/\d/.test(w) && x.replace(/^(?:ss?|sections?|rules?|regs?|art)\.?/, '') === w));
    const cw = [...new Set(words(item.type === 'mcq' ? item.q : item.text.replace('___', ' ')))].filter(w => !aw.includes(w));
    let best = null;
    pool.slice(0, nText).forEach((s, k) => {
      const sw = words(s); if (sw.length < 3) return;
      const a = aw.length ? aw.filter(w => has(sw, w)).length / aw.length : 0, c = cw.length ? cw.filter(w => has(sw, w)).length / cw.length : 0;
      if (a < (item.type === 'mcq' ? .6 : 1) || c < .5) return;
      const sc = a + c * 2 - (sw.length > 70 ? .3 : 0);
      if (!best || sc > best.sc) best = { k, sc };
    });
    return out(best ? [best.k] : []);
  }
  const answerText = (item, a) => item.type === 'mcq' ? `${letter(a, item.answer)}. ${item.options[item.answer]}` : item.answer;

  /* ================= the seal: N loops round a ring, one per answer =================
     fill(i) gives a loop its colour, or nothing while it is still to be drawn; loops from o.from on draw themselves in. */
  const LIT = [[55, 160, 217], [99, 208, 247], [190, 242, 238], [99, 208, 247], [55, 140, 225], [120, 170, 255], [55, 160, 217]];
  const mix = (C, t) => { const x = (t % 1) * (C.length - 1), i = x | 0, f = x - i; return `rgb(${C[i].map((v, k) => Math.round(v + (C[i + 1][k] - v) * f))})`; };
  function seal(N, fill, o = {}) {
    const d = o.d || 64, rx = o.rx || 33, ry = o.ry || (N < 24 ? 30 : 26), from = o.from == null ? N : o.from;
    let a = '', b = '';
    for (let i = 0; i < N; i++) {
      const at = `cx="${d}" rx="${rx}" ry="${ry}" transform="rotate(${(i * 360 / N - 90).toFixed(2)})"`, c = fill(i);
      a += `<ellipse class="o" ${at}/>`;
      if (c) b += `<ellipse class="f${i >= from ? ' d' : ''}" style="stroke:${c}${i >= from ? `;--i:${i - from}` : ''}" pathLength="1" ${at}/>`;
    }
    return `<span class="px-seal"><svg class="${o.spin ? 'px-spin' : ''}" viewBox="-100 -100 200 200" aria-hidden="true">${a}${b}</svg>${o.in ? `<span class="px-in">${o.in}</span>` : ''}</span>`;
  }
  // loops already on screen for a seal, so only the new ones draw themselves
  const drawn = {}, since = (key, n) => { const f = drawn[key] == null ? 0 : Math.min(drawn[key], n); drawn[key] = n; return f; };
  // a subject's seal: one petal per chapter, brighter as its questions go right
  function chSeal(c, acc) {
    const N = c.chapters.length, ry = Math.min(17, 270 / N); let g = '';
    c.chapters.forEach((ch, i) => {
      const p = acc[ch.id];
      for (let k = 0; k < 5; k++) g += `<ellipse cx="${(50 - k * 2.2).toFixed(1)}" rx="${(34 - k * 5.4).toFixed(1)}" ry="${(ry * (1 - k * .153)).toFixed(1)}" transform="rotate(${(i * 360 / N - 90).toFixed(2)})" style="stroke:var(--l);opacity:${p == null ? .3 : (.36 + p / 160).toFixed(2)};stroke-width:.5"/>`;
    });
    return `<span class="px-seal"><svg viewBox="-100 -100 200 200" aria-hidden="true">${g}</svg></span>`;
  }

  /* ================= shared pieces ================= */
  // the page heading of the other sections: a link back to the page above, the title, one line. back = [route, name]
  const head = (title, sub, back) => `<header class="page-head px-head">${back ? `<button class="link back" data-go="practice" data-arg="${back[0]}">${icon('back')}${esc(back[1])}</button>` : ''}<h1>${esc(title)}</h1>${sub ? `<p class="sub">${sub}</p>` : ''}</header>`;
  // filled chips, one of them on; `data` adds the attributes an action needs
  const chip = (act, v, on, l, data = '') => `<button class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}" data-act="${act}" data-v="${v}" ${data}>${l}</button>`;
  const chips = (act, cur, list, label) => `<div class="px-chips" role="group" aria-label="${label || ''}">${list.map(([v, l]) => chip(act, v, String(cur) === String(v), l)).join('')}</div>`;
  const pcls = c => 'px-' + c.id;
  const readyCourses = () => SYLLABUS.courses.filter(ready);
  const where = qid => { const m = R.chapter(chOf(qid)); return m ? `${m.course.short} Ch ${m.ch.n}` : ''; };
  const credit = a => a.of ? a.marks / a.of : a.ok ? (a.credit == null ? 1 : a.credit) : 0;
  function accuracy(prefix) {
    const at = S.attempts.filter(a => a.qid.startsWith(prefix + '-'));
    return at.length ? Math.round(at.reduce((s, a) => s + credit(a), 0) / at.length * 100) : null;
  }
  // accuracy of every chapter at once: { chapterId: % }
  function accMap() {
    const m = {}; S.attempts.forEach(a => { const c = m[chOf(a.qid)] || (m[chOf(a.qid)] = [0, 0]); c[0] += credit(a); c[1]++; });
    return Object.fromEntries(Object.entries(m).map(([k, [s, n]]) => [k, Math.round(s / n * 100)]));
  }
  // every question answered so far, { qid: [credit, times] }, and how far a pool of questions has got
  function log() { const m = {}; S.attempts.forEach(a => { const c = m[a.qid] || (m[a.qid] = [0, 0]); c[0] += credit(a); c[1]++; }); return m; }
  function far(items, lg) { let done = 0, s = 0, t = 0; items.forEach(x => { const c = lg[x.id]; if (c) { done++; s += c[0]; t += c[1]; } }); return { n: items.length, done, acc: t ? Math.round(s / t * 100) : null }; }
  const qs = n => `${fmt(n)} ${n === 1 ? 'question' : 'questions'}`;
  const farLine = f => f.done ? `${fmt(f.done)} of ${fmt(f.n)} answered, ${f.acc}% right` : qs(f.n);
  // an expandable row; its body is written when it is first opened
  const BODY = {};
  function row(key, no, text, b, small, body, tone) {
    BODY[key] = body;
    return `<article class="px-row"><button data-act="pxopen" data-k="${key}" aria-expanded="false"><span class="n">${no}</span><span class="t">${esc(text)}</span><span class="r"><b class="${tone || ''}">${esc(b)}</b><span>${esc(small)}</span></span></button><div class="px-more"><div></div></div></article>`;
  }
  function quote(item, titled) { // titled: the card above already names the topic
    const src = source(item); if (!src) return '';
    const mk = src.text && esc(src.text).replace(/[A-Za-z0-9₹%]+/g, w => { const g = words(w)[0]; return g && src.aw.some(a => a === g || sim(a, g) >= .85) ? `<mark>${w}</mark>` : w; });
    return `${mk ? `<blockquote class="px-quote">${src.ref ? `<cite>${esc(src.ref)}</cite>` : ''}${mk}</blockquote>` : titled ? '<p></p>' : `<p class="px-cite"><span>Topic</span>${esc(src.title)}</p>`}<button class="px-lk" data-act="peek" data-tid="${src.tid}">Read the topic in Learn</button>`;
  }
  const said = (item, a) => item.type === 'mcq' ? (a.pick == null ? '' : `You chose ${letter(a, a.pick)}. ${item.options[a.pick]}`) : a.typed ? `You wrote “${a.typed}”.` : '';
  // the key points of a short answer; `live` lets a tap change the marking
  function points(item, a, live) {
    const got = a ? gotOf(a) : item.points.map(() => false), sh = Papers.shares(got, item.marks, needOf(item));
    return item.points.map((p, i) => `<${live ? `button data-act="pwpoint" data-a="${a.id}" data-i="${i}" aria-pressed="${got[i]}"` : 'div'} class="px-kp ${got[i] ? 'y' : ''}"><i>${got[i] ? Papers.share(sh[i]) : ''}</i><span>${starred(p)}</span></${live ? 'button' : 'div'}>`).join('');
  }
  const anyOf = item => needOf(item) < item.points.length ? `Any ${needOf(item)} of these ${item.points.length} points earn full marks.` : '';
  const writeDetail = (item, a, live) => () => `${a && a.typed ? `<p class="px-mu px-pre">${esc(a.typed)}</p>` : ''}<div class="px-kps">${points(item, a, live)}</div>${anyOf(item) || live ? `<p class="px-mu px-sm">${[anyOf(item), live ? 'Tap a point to change the marking.' : ''].filter(Boolean).join(' ')}</p>` : ''}<p><b>Model answer</b></p><p class="px-pre">${esc(item.model)}</p>${quote(item)}`;
  const detail = (item, a, live) => isWrite(item) ? writeDetail(item, a, live && !a.skip) : () => `<p><b>${esc(answerText(item, a))}</b></p>${a && !a.ok && said(item, a) ? `<p class="px-mu">${esc(said(item, a))}</p>` : ''}${item.why ? `<p>${esc(item.why)}</p>` : ''}${quote(item)}`;
  const stemText = item => item.type !== 'cloze' ? item.q : item.text.replace('___', '_____');

  /* ================= today's mix: earlier misses, concepts from the chapter studied last, provisions, two short answers, one past question =================
     Built fresh until the first of its questions is answered, then kept for the day in S.days[d].mix. Its total is what is left of the 50. */
  const MIX = { miss: 10, prov: 12, write: 2 };
  function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(a, rnd = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // new questions first, then the ones answered longest ago
  function freshFirst(list, rnd) {
    const last = {}; S.attempts.forEach(a => { last[a.qid] = a.at; });
    return shuffled(list, rnd).sort((a, b) => (last[a.id] || 0) - (last[b.id] || 0));
  }
  function studied() {
    const s = new Set(Object.keys(S.chapters).filter(id => Rules.isDone(id)));
    S.sessions.forEach(x => x.chapterId && s.add(x.chapterId));
    Object.keys(S.topics).forEach(id => s.add(id.replace(/-t\w+$/, '')));
    return s;
  }
  function lastChapter() {
    const id = [S.lastChapter, ...S.sessions.map(s => s.chapterId).reverse()].find(x => x && itemsOf(x).length && R.chapter(x));
    if (id) return { id, last: true };
    const c = readyCourses()[0], ch = c && c.chapters.find(x => itemsOf(x.id).length);
    return ch ? { id: ch.id, last: false } : null;
  }
  function todaysMix() {
    const t = today(), d = S.days[t] || {}, ids = d.mcqIds || [], done = new Set(ids), w = d.written || {};
    if (d.mix && ([...d.mix.miss, ...d.mix.recall, ...d.mix.prov, ...(d.mix.write || [])].some(id => done.has(id)) || w[d.mix.past])) return d.mix;
    const from = lastChapter(); if (!from) return null;
    const rnd = rng(t), left = Math.max(0, R.DAILY_Q - (d.mcq || 0)), st = studied(), here = R.chapter(from.id).course;
    const past = window.Papers ? Papers.pick(from.id, st, rnd) : null;
    let room = Math.max(0, left - (past ? past.marks : 0));
    const free = x => !done.has(x.id) && !S.review[x.id];
    const miss = Object.keys(S.review).filter(id => byId(id) && !done.has(id)).sort((a, b) => S.review[b].wrong - S.review[a].wrong || S.review[a].added - S.review[b].added).slice(0, MIX.miss).filter(id => { const c = cost(byId(id)); if (c > room) return false; room -= c; return true; });
    const chs = [from.id, ...here.chapters.map(c => c.id).filter(id => id !== from.id && st.has(id)), ...readyCourses().flatMap(c => c.chapters.map(x => x.id)).filter(id => id !== from.id && st.has(id) && courseOf(id) !== here.id)];
    const rest = here.chapters.map(c => c.id).filter(id => !chs.includes(id));
    // two short answers of two marks, from the chapter studied last, then the others studied
    const write = []; for (const id of chs.concat(rest)) { if (write.length >= MIX.write) break; write.push(...freshFirst(itemsOf(id).filter(x => isWrite(x) && x.marks === 2 && free(x)), rnd).slice(0, Math.min(MIX.write - write.length, Math.floor(room / 2))).map(x => { room -= 2; return x.id; })); }
    // provisions from every chapter studied so far (or this subject, before any), concepts from the last one first
    const provPool = chs.flatMap(itemsOf).filter(x => isProv(x) && free(x)), prov = freshFirst(provPool.length >= MIX.prov ? provPool : provPool.concat(rest.flatMap(itemsOf).filter(x => isProv(x) && free(x))), rnd).slice(0, Math.min(MIX.prov, Math.ceil(room / 3))).map(x => x.id); room -= prov.length;
    const recall = []; for (const id of chs.concat(rest)) { if (recall.length >= room) break; recall.push(...freshFirst(itemsOf(id).filter(x => !isProv(x) && !isWrite(x) && free(x)), rnd).slice(0, room - recall.length).map(x => x.id)); }
    return { miss, recall, prov, write, past: past ? past.id : null, ch: from.id, last: from.last };
  }
  function keepMix() { const m = todaysMix(); if (m) (S.days[today()] || (S.days[today()] = {})).mix = m; return m; }
  const todo = m => { const done = new Set((S.days[today()] || {}).mcqIds || []); return m ? [...m.miss, ...m.recall, ...m.prov, ...(m.write || [])].filter(id => !done.has(id) && byId(id)) : []; };

  /* ================= home: today's fifty, then the subjects, as on Learn ================= */
  const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
  function homeView() {
    const cs = SYLLABUS.courses.filter(started), rest = SYLLABUS.courses.filter(c => !started(c)); if (!cs.length) return `<div class="px">${head('Practice', 'Questions arrive with each course’s content.')}</div>`;
    const d = S.days[today()] || {}, n = d.mcq || 0, left = Math.max(0, R.DAILY_Q - n), m = todaysMix(), rem = todo(m), lg = log(), acc = accMap();
    const misses = (d.mcqIds || []).filter(id => S.review[id]).length, wrote = (d.written || {})[m && m.past], pq = m && m.past && !wrote && Papers.byId(m.past);
    const main = left && rem.length ? `<button class="btn" data-act="pxmix">${n ? 'Carry on' : 'Start'}</button>`
      : left && pq ? `<button class="btn" data-act="pxwrite" data-id="${pq.id}">Write the past question</button>`
      : misses ? `<button class="btn" data-go="review">Clear today’s ${misses}</button>` : m ? `<button class="btn" data-go="practice" data-arg="${courseOf(m.ch)}">${left ? 'Choose more questions' : 'Practise more'}</button>` : '';
    const h = !n ? 'Today’s fifty' : left ? `${fmt(n)} done, ${left} to go` : misses ? 'All fifty done' : 'That’s today done';
    // what is still in the set, in plain words
    const of = f => rem.filter(id => f(byId(id))).length, old = rem.filter(id => S.review[id]).length, fresh = f => of(x => !S.review[x.id] && f(x)), nm = (k, one, many) => k ? `${k} ${k === 1 ? one : many}` : '';
    const parts = [nm(old, 'question you missed before', 'questions you missed before'), nm(fresh(isProv), 'on provisions', 'on provisions'), nm(fresh(x => !isProv(x) && !isWrite(x)), 'on concepts', 'on concepts'), nm(fresh(isWrite), 'short answer', 'short answers'), pq ? 'a past question' : ''].filter(Boolean);
    const text = left ? (rem.length || pq ? `${n ? 'Still to come' : 'Picked for you'}: ${list(parts)}.` : 'Any questions or drafts you choose below count toward today.')
      : misses ? `Clear the ${misses === 1 ? 'one' : misses} you missed today and your second bubble is full.` : 'Nothing is left to clear, and your second bubble is full. Rest easy.';
    const stat = c => { const f = far(poolIn(c, 'mixed'), lg); return f.n ? `<span><em>${fmt(f.done)}</em> of ${fmt(f.n)} answered</span>` : papersOf(c).length ? `<span><em>${papersOf(c).length}</em> past questions</span>` : `<span><em>${draftsOf(c).length}</em> drafts</span>`; };
    const weak = weakCard(acc);
    return `<div class="px">${head('Practice', `${fmt(n)} of ${R.DAILY_Q} questions answered today.`)}
      <div class="px-duo ${weak ? '' : 'one'}"><section class="px-night px-stage"><div><h2>${h}</h2><p class="px-mu">${text}</p><div class="px-btns">${main}</div></div>
      ${seal(R.DAILY_Q, i => i < n ? mix(LIT, i / R.DAILY_Q) : '', { spin: 1, from: since('day' + today(), Math.min(n, R.DAILY_Q)), in: `<b>${fmt(n)}</b><span class="px-mu">of ${R.DAILY_Q}</span>` })}</section>${weak}</div>
      <h2 class="px-h">Choose a subject</h2><section class="st-classes learn-classes">${cs.map(c => Study.card(c, { go: 'practice', arg: c.id, holdGo: true, stats: stat(c) })).join('')}</section>
      ${rest.length ? `<p class="px-mu px-sm">${list(rest.map(c => esc(c.short)))} will join when ${rest.length === 1 ? 'its' : 'their'} questions are written.</p>` : ''}</div>`;
  }
  // chapters under 80% after five answers or more, weakest first; nothing when there are none
  function weakCard(acc) {
    const n = {}; S.attempts.forEach(a => { const k = chOf(a.qid); n[k] = (n[k] || 0) + 1; });
    const ids = Object.keys(acc).filter(id => n[id] >= 5 && acc[id] < 80 && itemsOf(id).length && R.chapter(id)).sort((a, b) => acc[a] - acc[b]).slice(0, 4);
    return ids.length ? `<section class="card px-mixc"><h2>Worth another look</h2>${ids.map(id => { const x = R.chapter(id); return `<button class="px-mr" data-act="pxstart" data-c="${x.course.id}" data-k="mixed" data-ch="${id}"><span class="px-ic no ${pcls(x.course)}">${x.ch.n}</span><span><b>${esc(x.ch.title)}</b><small>${esc(x.course.short)}, ${acc[id]}% right so far</small></span><span class="px-n px-go">Start${icon('next')}</span></button>`; }).join('')}</section>` : '';
  }

  /* ================= a subject: its kinds of question ================= */
  const tile = (attrs, k, ic, title, sub, stat, off) => `<button class="px-tile k-${k}" ${attrs} ${off ? 'disabled' : ''}><span class="px-ic">${icon(ic)}</span><b>${title}</b><span class="s">${sub}</span><span class="n">${stat}</span></button>`;
  function subjectView(c) {
    const lg = log(), all = far(poolIn(c, 'mixed'), lg), to = k => `data-go="practice" data-arg="${c.id}:${k}"`, size = Math.min(setSize(), all.n);
    const kind = k => { const f = far(poolIn(c, k), lg); return tile(to(k), k, TYPE[k].ic, TYPE[k].many, TYPE[k].sub, f.n ? farLine(f) : 'No questions yet', !f.n); };
    const ps = papersOf(c), pd = ps.filter(q => Papers.tried(q.id)).length, ds = draftsOf(c), due = ds.filter(d => Drafts.sched(d.id).status === 'due').length;
    const more = [poolIn(c, 'concept').length && kind('concept'), poolIn(c, 'write').length && kind('write'),
      ps.length && tile(to('papers'), 'papers', 'paper', 'Past Papers', 'Real exam questions, written out in full', pd ? `${pd} of ${qs(ps.length)} answered` : qs(ps.length)),
      ds.length && tile(to('drafts'), 'drafts', 'marker', 'Drafts', 'Documents to write from memory', due ? `${due} due today` : `${ds.length} drafts`)].filter(Boolean).join('');
    return `<div class="px">${head(c.name, all.n ? `${farLine(all)}.` : '', ['', 'Practice'])}
      ${all.n ? `<section class="px-plate px-hero ${pcls(c)}"><div><h2>A bit of everything</h2><p>${size} questions of every kind, from all the chapters. New ones come first.</p><div class="px-btns"><button class="btn" data-act="pxstart" data-c="${c.id}" data-k="mixed">Start ${size}</button><button class="btn ghost" ${to('mixed')}>Choose chapters</button></div></div>${chSeal(c, accMap())}</section>
      <div class="px-hh"><h2 class="px-h">Provisions</h2><button class="px-lk" ${to('prov')}>Practise all four together</button></div><div class="px-tiles">${PROV.map(kind).join('')}</div>` : ''}
      ${more ? `${all.n ? '<h2 class="px-h">Concepts and writing</h2>' : ''}<div class="px-tiles">${more}</div>` : ''}</div>`;
  }

  /* ================= a kind of question: how many, and from which chapters ================= */
  let SEL = null;   // { key: '<course>:<kind>', choose: picking several chapters, on: Set of chapter ids }
  const chNames = l => { const n = l.map(ch => ch.n); return n.length === 1 ? `Chapter ${n[0]}` : n.length <= 6 ? `Chapters ${list(n)}` : `${n.length} chapters`; };
  function startCard(c, k) {
    const on = SEL.choose, chs = c.chapters.filter(ch => on ? SEL.on.has(ch.id) : true), have = chs.reduce((s, ch) => s + poolOf(ch.id, k).length, 0), n = Math.min(setSize(), have);
    return `<div><b>${!on ? 'Every chapter' : chs.length ? chNames(chs) : 'Pick your chapters below'}</b><small>${on && !chs.length ? 'Tap as many as you like' : `${qs(have)} to draw from`}</small></div>
      <div class="px-sz"><span id="px-szl">Questions</span><div class="seg" data-seg="px-size" role="group" aria-labelledby="px-szl">${[10, 20, 50, 100].map(z => `<button class="${z === setSize() ? 'on' : ''}" aria-pressed="${z === setSize()}" data-act="pxsize" data-v="${z}">${z}</button>`).join('')}</div></div>
      <button class="btn big" data-act="pxstart" data-c="${c.id}" data-k="${k}" ${n ? '' : 'disabled'}>Start${n ? ' ' + n : ''}</button>`;
  }
  function redrawStart() { const e = $('#px-start'); if (!e || !SEL) return; const f = document.activeElement, v = f && f.dataset.act === 'pxsize' && f.dataset.v, [id, k] = SEL.key.split(':'); e.innerHTML = startCard(SYLLABUS.courses.find(x => x.id === id), k); e.querySelectorAll('.seg').forEach(g => App.placeSeg(g)); if (v) e.querySelector(`[data-v="${v}"]`).focus(); }
  function kindView(c, k) {
    const key = `${c.id}:${k}`; if (!SEL || SEL.key !== key) SEL = { key, choose: false, on: new Set() };
    const lg = log(), chs = c.chapters.map(ch => ({ ch, f: far(poolOf(ch.id, k), lg) })).filter(x => x.f.n), T = TYPE[k];
    if (!chs.length) return `<div class="px">${head(T.many, `${T.sub}.`, [c.id, c.short])}<section class="card empty"><b>No questions yet</b><p class="muted">They arrive as this subject’s questions are written.</p></section></div>`;
    const li = ({ ch, f }) => { const t = `<span class="ch-n">${ch.n}</span><span class="ch-t"><b>${esc(ch.title)}</b><span class="muted">${farLine(f)}</span>${f.done ? `<span class="bar"><i style="width:${f.done / f.n * 100}%"></i></span>` : ''}</span>`;
      return SEL.choose ? `<li><button class="px-pick" data-act="pxpick" data-ch="${ch.id}" aria-pressed="${SEL.on.has(ch.id)}">${t}<span class="t-check">${icon('check')}</span></button></li>`
        : `<li class="${f.done === f.n ? 'done' : ''}">${t}<button class="btn small ghost" data-act="pxstart" data-c="${c.id}" data-k="${k}" data-ch="${ch.id}" aria-label="Start chapter ${ch.n}">Start</button></li>`; };
    return `<div class="px">${head(T.many, `${T.sub}.`, [c.id, c.short])}
      <section class="card px-start ${SEL.choose ? 'hold' : ''}" id="px-start">${startCard(c, k)}</section>
      <section class="card"><div class="sheet-h"><h2>${SEL.choose ? 'Choose chapters' : 'Or one chapter at a time'}</h2>${chs.length > 1 ? `<button class="px-lk" data-act="pxchoose">${SEL.choose ? 'Cancel' : 'Choose several'}</button>` : ''}</div><ul class="chapters px-chl">${chs.map(li).join('')}</ul></section></div>`;
  }
  // new questions first, then the ones answered longest ago, in a shuffled order
  function startKind(cid, k, ids, to) {
    const c = SYLLABUS.courses.find(x => x.id === cid), chs = c.chapters.filter(ch => !ids.length || ids.includes(ch.id)), one = ids.length === 1 && chs[0], here = String(App.where().arg || '');
    const pool = chs.flatMap(ch => poolOf(ch.id, k)), back = to != null ? to : here.startsWith(cid) ? here : '';
    startSet(shuffled(freshFirst(pool).slice(0, setSize())), 'practice', `${c.short}${one ? ` Ch ${one.n}` : ''}, ${TYPE[k].many.toLowerCase()}`, { back, ag: [cid, k, ids] });
  }

  /* ================= the run: the question on its card, one step per question above it, the explanation beside it =================
     Focus (S.settings.practice.focus) hides the sidebar; a phone always runs this way. */
  const focus = () => !!S.settings.practice.focus, bare = () => focus() || matchMedia('(max-width: 760px)').matches;
  const focusBtn = () => `<button class="btn quiet px-fb" data-act="pxfocus" aria-pressed="${focus()}">${icon('expand')}${focus() ? 'Leave focus' : 'Focus'}</button>`;
  // small sets give each answer several loops, so the seal on the results always looks like a seal
  const loops = n => n < 24 ? n * Math.ceil(24 / n) : Math.min(n, 50);
  const count = () => ({ n: P.res.length, ok: P.res.filter(r => r.a.ok).length });
  const stepCls = N => `px-steps${N > 40 ? ' dense' : ''}${N > 120 ? ' packed' : ''}`;
  const steps = () => `<div class="${stepCls(P.items.length)}" aria-hidden="true">${P.items.map((x, i) => { const r = P.res.length && at(i); return `<i class="${r ? (P.feedback !== 'each' ? 'in' : r.a.ok ? 'ok' : 'bad') : P.own && P.seen[x.id] && i !== P.i ? 'sk' : ''}${i === P.i ? ' cur' : ''}"></i>`; }).join('')}</div>`;
  function questionView() {
    App.exam = bare();
    if (P.mt) return testView();
    const item = cur(), last = at(P.i), shown = P.checked && last, had = P.seen[item.id]; P.seen[item.id] = 1;
    const m = R.chapter(chOf(item.id)), N = P.items.length, rv = P.mode === 'review' && S.review[item.id];
    let body;
    if (item.type === 'mcq') body = `${qStem(item.q)}<div class="px-ops" role="group" aria-label="Options">${OPTIONS.shown(P, item.id).map((i, k) => {
      const o = item.options[i], right = shown && i === item.answer, mine = shown && !right && i === last.a.pick;
      return `<button class="px-op ${shown ? (right ? 'r' : mine ? 'w' : 'z') : P.sel === i ? 'on' : ''}" data-act="ppick" data-i="${i}" ${shown ? 'disabled' : ''} aria-pressed="${shown ? i === last.a.pick : P.sel === i}"><span class="px-L"><span>${'ABCD'[k]}</span></span><span>${esc(o)}</span>${right ? '<em>Correct</em>' : mine ? '<em>Your answer</em>' : ''}</button>`; }).join('')}</div>`;
    else if (isWrite(item)) {
      const A = shown && last.a, k = shown && markWrite(item, A.typed), g = shown && gotOf(A);
      body = `${qStem(item.q)}<div class="px-book px-sheet ${shown ? 'mk' : ''}">${shown ? `<div class="px-tx ${P.pop ? 'pop' : ''}">${Papers.paper(A.typed, k.segs, k.fit, g, Papers.shares(g, item.marks, needOf(item)))}</div>`
        : `<textarea id="pq-in" rows="${item.marks === 2 ? 5 : 10}" aria-label="Your answer">${esc(P.ans[item.id] || '')}</textarea>`}</div>${shown ? '' : `<p class="px-hint px-sm"><span id="pq-wc">${wc(P.ans[item.id])}</span>. Aim for about ${item.marks === 2 ? '50 words, in 3 to 4 minutes' : '150 words, in 9 minutes'}.</p>`}`;
    }
    else {
      const len = Math.max(5, Math.min(26, String(item.answer).length + 2)), long = item.text.length > 230 ? 'long' : '';
      const gap = shown ? `<span class="px-gap r">${esc(item.answer)}</span>` : `<input id="pq-in" class="px-gap" style="width:${len}ch" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(P.ans[item.id] || '')}" aria-label="Missing ${String(item.answer).includes(' ') ? 'words' : 'word'}" data-enter="pcheck">`;
      body = `<p class="px-qt fill ${long}">${esc(item.text).split('___').join(gap)}</p>${shown && (!last.a.ok || norm(last.a.typed) !== norm(item.answer)) ? `<p class="px-hint">${esc(said(item, last.a))}</p>` : ''}
        ${shown || !P.hints ? '' : `<p class="px-hint"><b>${esc(hintText(item, P.hints))}</b>, ${[100, 75, 50, 25][Math.min(P.hints, 3)]}% credit if right</p>`}`;
    }
    const a = shown && last.a, src = shown && source(item);
    const tone = a && (a.ok ? 'g' : 'b');
    const why = shown && isWrite(item) ? `<aside class="card px-why ${tone} ${P.still ? 'still' : ''}" aria-live="polite"><div class="res ${tone}">${icon(a.ok ? 'check' : 'review')}${a.marks >= a.of ? 'Full marks' : a.ok ? 'Good answer' : a.marks ? 'Part of the way' : 'Not yet'}</div><h2>${Papers.half(a.marks)} of ${a.of} marks</h2>
        <p class="px-mu px-sm">${[anyOf(item), 'Tap a point to change the marking.'].filter(Boolean).join(' ')}</p><div class="px-kps">${points(item, a, 1)}</div><h3>Model answer</h3><p class="px-pre">${esc(item.model)}</p>${quote(item)}
        <p class="px-mu px-sm">${P.mode === 'review' ? (a.ok ? 'Cleared from Review.' : 'Stays in Review.') : a.ok ? '' : 'Saved to Review, as under 70% of the marks were earned.'}</p></aside>` : shown ? `<aside class="card px-why ${tone}" aria-live="polite"><div class="res ${tone}">${icon(a.ok ? 'check' : 'review')}${a.ok ? (a.override ? 'Counted as right' : a.credit < 1 ? `Right, ${Math.round(a.credit * 100)}% credit` : 'Right') : 'Not quite'}</div>
        <h2>${esc(item.type === 'mcq' ? (src ? src.title : `The answer is ${letter(a, item.answer)}`) : item.answer)}</h2>${item.why ? `<p>${esc(item.why)}</p>` : ''}${quote(item, item.type === 'mcq')}
        ${a.ok ? (P.mode === 'review' ? '<p class="px-mu px-sm">Cleared from Review.</p>' : '') : `<p class="px-mu px-sm">${P.mode === 'review' ? 'Stays in Review.' : 'Saved to Review.'} <button class="px-lk" data-act="poverride" data-a="${a.id}">I was right, count it</button></p>`}</aside>` : '';
    const back = P.own ? `<button class="btn big quiet px-nav" data-act="pprev" aria-label="Previous" ${P.i ? '' : 'disabled'}>${icon('back')}<span>Previous</span></button>` : '', on = P.own && !shown ? (l => `<button class="btn big quiet px-nav" data-act="pnext" aria-label="${l}"><span>${l}</span>${icon('next')}</button>`)(P.i + 1 < N ? 'Next question' : 'See results') : '';
    const acts = shown ? `${back}<button class="btn big" data-act="pnext" id="pq-next">${P.i + 1 < N ? 'Next question' : 'See results'}</button>`
      : `${back}${item.type === 'mcq' && P.feedback === 'end' ? '' : `<button class="btn big" id="pq-go" data-act="pcheck" ${item.type === 'mcq' && P.sel == null ? 'disabled' : ''}>${isWrite(item) ? 'Mark my answer' : 'Check answer'}</button>`}${item.type === 'cloze' && P.hints < 3 ? `<button class="btn big quiet" data-act="phint">${P.hints && !P.own ? 'Another hint' : 'Hint'}</button>` : ''}${on}`;
    const { n: did, ok } = count(), ac = accuracy(m.ch.id), fresh = P.sh !== P.i && !had; P.sh = P.i;
    const tip = `<section class="card px-tip"><small>${esc(m.course.short)}, chapter ${m.ch.n}</small><b>${esc(m.ch.title)}</b><p class="px-mu">${ac == null ? 'Your first questions from this chapter.' : `${ac}% right in this chapter so far.`}</p>${item.type === 'mcq' ? '<div class="keys"><span><kbd>A</kbd> to <kbd>D</kbd> choose</span><span><kbd>Enter</kbd> check, then next</span></div>' : isWrite(item) ? '<div class="keys"><span><kbd>Ctrl</kbd> <kbd>Enter</kbd> mark my answer</span></div>' : '<div class="keys"><span><kbd>Enter</kbd> check, then next</span></div>'}</section>`;
    return `<div class="px px-run"><header class="px-rh"><div><h1>${esc(P.label)}</h1><p class="px-mu">Question ${P.i + 1} of ${N}${did && P.feedback === 'each' ? `, ${ok} right so far` : ''}</p></div><div class="px-tools">${focusBtn()}<button class="btn quiet" data-act="pquit">${!did ? 'Leave' : P.own ? 'End practice' : 'End set'}</button></div>${steps()}</header>
      <div class="px-qz"><section class="card px-q ${fresh ? 'new' : ''}"><p class="px-kind"><b>${TYPE[srcOf(item) || (isWrite(item) ? 'write' : 'concept')].one}</b>${isWrite(item) ? `<span>${item.marks} marks</span>` : ''}<span class="px-wh">${esc(where(item.id))}</span>${rv && rv.wrong > 1 ? `<span>Missed ${rv.wrong} times</span>` : ''}</p>${body}<p class="px-err" id="pq-err" aria-live="polite"></p><footer class="px-act">${acts}</footer></section>
      <div class="px-s">${why || tip}</div></div></div>`;
  }
  // the Mastered test: the same card, with nothing marked
  function testView() {
    const item = cur(), N = P.items.length, m = R.chapter(P.own), v = P.ans[item.id], end = P.i === N - 1, had = P.sh === P.i; P.seen[item.id] = 1; P.sh = P.i;
    const body = item.type === 'mcq' ? `${qStem(item.q)}<div class="px-ops" role="group" aria-label="Options">${OPTIONS.shown(P, item.id).map((i, k) => `<button class="px-op ${v === i ? 'on' : ''}" data-act="ppick" data-i="${i}" aria-pressed="${v === i}"><span class="px-L"><span>${'ABCD'[k]}</span></span><span>${esc(item.options[i])}</span></button>`).join('')}</div>`
      : isWrite(item) ? `${qStem(item.q)}<div class="px-book px-sheet"><textarea id="pq-in" rows="${item.marks === 2 ? 5 : 10}" aria-label="Your answer">${esc(v || '')}</textarea></div><p class="px-hint px-sm"><span id="pq-wc">${wc(v)}</span>. Aim for about ${item.marks === 2 ? '50' : '150'} words.</p>`
      : `<p class="px-qt fill ${item.text.length > 230 ? 'long' : ''}">${esc(item.text).split('___').join(`<input id="pq-in" class="px-gap" style="width:${Math.max(5, Math.min(26, String(item.answer).length + 2))}ch" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v || '')}" aria-label="Missing words">`)}</p>`;
    return `<div class="px px-run px-one"><header class="px-rh"><div><h1>${esc(P.label)}</h1><p class="px-mu">Question ${P.i + 1} of ${N}, <span id="mt-n">${answered().length}</span> answered</p></div><div class="px-tools"><button class="btn quiet" data-act="mt-pause">Pause</button>${focusBtn()}${end ? '' : '<button class="btn quiet" data-act="pquit">Finish test</button>'}</div>
        <div class="${stepCls(N)}" aria-hidden="true">${(d => P.items.map((x, i) => `<i class="${d.has(x) ? 'a' : ''}${i === P.i ? ' cur' : ''}"></i>`).join(''))(new Set(answered()))}</div></header>
      <section class="card px-q ${had ? '' : 'new'}"><p class="px-kind"><b>${TYPE[srcOf(item) || (isWrite(item) ? 'write' : 'concept')].one}</b>${isWrite(item) ? `<span>${item.marks} marks</span>` : ''}<span class="px-wh">${esc(m.course.short)} Ch ${m.ch.n}</span></p>${body}
      <footer class="px-act"><button class="btn big quiet" data-act="pprev" ${P.i ? '' : 'disabled'}>Previous</button><button class="btn big" data-act="pnext">${end ? 'Finish test' : 'Next question'}</button></footer></section></div>`;
  }
  // the count and the step of the question on screen, without drawing the page again
  function testMarks() { const d = answered(), n = $('#mt-n'), c = $('.px-steps .cur'); if (n) n.textContent = d.length; if (c) c.classList.toggle('a', d.includes(cur())); }
  // ICSI-style stems: numbered statements, Assertion/Reason and List I/II lines set out on their own lines
  function qStem(q) {
    const lines = String(q).split('\n'), size = q.length > 420 ? 'xl' : q.length > 230 || lines.length > 1 ? 'long' : '';
    if (lines.length === 1) return `<p class="px-qt ${size}">${esc(q)}</p>`;
    const match = /Match List I/i.test(q), out = []; let list = [], kind = null, lists = [];
    const flush = () => { if (!list.length) return; const ol = `<ol>${list.map(l => `<li><span>${esc(l[0])}</span><span style="color:inherit;font-weight:inherit">${esc(l[1])}</span></li>`).join('')}</ol>`; if (match) { lists.push(ol); if (lists.length === 2) out.push(`<div class="px-match"><div><h4>List I</h4>${lists[0]}</div><div><h4>List II</h4>${lists[1]}</div></div>`); } else out.push(ol); list = []; };
    lines.forEach(l => {
      const mm = l.match(/^\s*((?:\(?[ivx]+\)|\d+\.|\(\d+\)|\(?[a-dA-DPQRS]\)|Assertion \(A\):|Reason \(R\):|[A-D]\.|[PQRS]\.))\s*(.*)$/);
      if (mm) { const k = /\d/.test(mm[1]) ? 'n' : 'a'; if (match && kind && k !== kind) flush(); kind = k; list.push([mm[1], mm[2]]); }
      else { flush(); kind = null; if (l.trim() && !(match && /^\s*List I{1,2}\b.{0,40}$/.test(l))) out.push(`<p class="px-qt ${size}">${esc(l)}</p>`); }
    });
    flush(); if (match && lists.length === 1) out.push(lists[0]);
    return `<div class="px-stem">${out.join('')}</div>`;
  }

  /* ================= results ================= */
  const NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'], num = n => NUM[n] || String(n), low = n => num(n).toLowerCase();
  function resultsView() {
    const { n, ok } = count(), no = n - ok, acc = n ? Math.round(P.res.reduce((s, r) => s + credit(r.a), 0) / n * 100) : 0, L = loops(n), rv = P.mode === 'review';
    const miss = P.res.filter(r => !r.a.ok), by = {}; miss.forEach(r => { const k = chOf(r.item.id); by[k] = (by[k] || 0) + 1; });
    const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0], tc = top && R.chapter(top[0]), d = S.days[today()] || {}, m = P.mix && todaysMix(), rem = m ? todo(m) : [], pq = m && m.past && !(d.written || {})[m.past];
    const text = !no ? (rv ? 'All of them are cleared from Review.' : 'Nothing goes to Review from this set.')
      : top[1] > 1 && no > 1 ? `${top[1] === no ? `All ${low(no)}` : `${num(top[1])} of the ${low(no)}`} came from ${tc.course.short} chapter ${tc.ch.n}, ${tc.ch.title}. Read those topics before your next set.` : `${no === 1 ? 'It' : 'They'} ${rv ? 'stay' : 'wait'}${no === 1 ? 's' : ''} in Review until you answer ${no === 1 ? 'it' : 'them'} right.`;
    const openMiss = miss.filter(r => S.review[r.item.id]).length, hit = r => P.rf === 'all' || !r.a.ok;
    const b1 = P.own ? (openMiss ? `<button class="btn ghost" data-act="pxclear">Clear the ${openMiss === 1 ? 'miss' : `${openMiss} misses`} in Review</button>` : '') : pq && !rem.length ? `<button class="btn" data-act="pxwrite" data-id="${m.past}">Write the past question</button>` : openMiss ? `<button class="btn" data-act="pxclear">Clear the ${openMiss === 1 ? 'miss' : `${openMiss} misses`}</button>` : `<button class="btn" data-act="pagain">${rv ? 'Back to Review' : !P.mix ? 'Another set' : rem.length ? 'Carry on' : 'Back to Practice'}</button>`;
    const chs = {}; P.res.forEach(x => { const k = chOf(x.item.id), v = chs[k] || (chs[k] = [0, 0]); v[1]++; if (x.a.ok) v[0]++; });
    const byCh = Object.entries(chs).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1] || b[1][1] - a[1][1]), hey = acc === 100 ? 'Every one right' : acc >= 80 ? 'Nicely done' : acc >= 50 ? 'Good work' : 'A useful set';
    const play = P.play; P.play = 0;
    return `<div class="px"><header class="page-head px-head"><div><h1>${hey}</h1><p class="sub">${esc(P.label)}, ${n} ${n === 1 ? 'question' : 'questions'}.</p></div></header>${P.own ? Chapters.result(P, play) : ''}<div class="px-duo"><section class="px-night px-stage"><div><h2>${no ? `${ok} right, ${no} to look at again` : n === 1 ? 'Right' : `All ${n} right`}</h2><p class="px-mu">${esc(text)}</p><div class="px-btns">${b1}${P.own ? '' : '<button class="btn ghost" data-act="pdone">Done</button>'}</div></div>
      ${seal(L, i => P.res[Math.floor(i * n / L)].a.ok ? mix(LIT, i / L) : '#ff8b73', { spin: 1, from: since('res' + P.start, L), in: `<b>${acc}<small>%</small></b>` })}</section>
      <section class="card px-mixc"><h2>By chapter</h2>${byCh.slice(0, 5).map(([id, [g, t]]) => { const x = R.chapter(id); return `<div class="px-mr"><span class="px-ic no ${pcls(x.course)}">${x.ch.n}</span><span><b>${esc(x.ch.title)}</b><span class="px-bar"><i style="width:${g / t * 100}%"></i></span></span><span class="px-n">${g} of ${t}</span></div>`; }).join('')}${byCh.length > 5 ? `<p class="px-mu px-sm">and ${byCh.length - 5} more ${byCh.length === 6 ? 'chapter' : 'chapters'}</p>` : ''}</section></div>
      <section class="card px-list"><div class="sheet-h"><h2>${P.rf === 'all' ? 'Every question' : no === 1 ? 'The one you missed' : `The ${low(no)} you missed`}</h2>${no && ok ? chips('prf', P.rf, [['w', 'Missed'], ['all', `All ${n}`]], 'Show') : ''}</div>
      ${P.res.map((r, i) => hit(r) ? row('r' + i, i + 1, stemText(r.item), isWrite(r.item) ? of(r.a) : r.a.ok ? (r.a.credit < 1 ? `${Math.round(r.a.credit * 100)}% credit` : 'Right') : r.a.skip ? 'Skipped' : 'Missed', where(r.item.id), () => detail(r.item, r.a, 1)() + (r.a.ok || r.a.skip || isWrite(r.item) ? '' : `<p><button class="px-lk" data-act="poverride" data-a="${r.a.id}">I was right, count it</button></p>`), r.a.ok ? 'ok' : 'bad') : '').join('')}</section></div>`;
  }

  App.VIEWS.practice = function (a) {
    a = String(a || '');
    pull();
    if (/^w:/.test(a)) { drop(); return Papers.writeView(a.slice(2)); }   // a page opened by name; a set still open stays open behind it
    if (P && P.mode === 'practice') return P.done ? resultsView() : questionView();
    const [id, k] = a.split(':'), c = SYLLABUS.courses.find(x => x.id === id && started(x)); if (!c) return homeView();
    return k === 'papers' ? Papers.view(c) : TYPE[k] ? kindView(c, k) : subjectView(c);
  };

  /* ================= Review: every miss is an open loop; one right answer closes it ================= */
  const RV_STEP = 30;
  let rvF = { show: 'all', type: 'mixed', sort: 'missed', limit: RV_STEP };
  const todaysIds = () => (S.days[today()] || {}).mcqIds || [];
  const rvAll = () => Object.keys(S.review).filter(byId);
  function rvList() {
    const t = todaysIds(), by = { missed: (a, b) => S.review[b].wrong - S.review[a].wrong || S.review[a].added - S.review[b].added, new: (a, b) => S.review[b].added - S.review[a].added, old: (a, b) => S.review[a].added - S.review[b].added };
    return rvAll().filter(id => (rvF.show !== 'today' || t.includes(id)) && (rvF.show !== 'again' || S.review[id].wrong > 1) && fits(byId(id), rvF.type)).sort(by[rvF.sort]);
  }
  function rvZone() {
    const list = rvList(), t = todaysIds(), f = rvF.show !== 'all' || rvF.type !== 'mixed';
    return `${list.slice(0, rvF.limit).map((id, i) => { const r = S.review[id], x = byId(id), last = S.attempts.filter(a => a.qid === id && !a.ok).at(-1); return row('v' + id, i + 1, stemText(x), t.includes(id) ? 'Today' : r.wrong > 1 ? (r.wrong === 2 ? 'Missed twice' : `Missed ${r.wrong} times`) : `Added ${ago(r.added)}`, where(id), detail(x, last)); }).join('') || '<p class="px-none">No questions match these filters.</p>'}
      <div class="px-btns" style="margin-top:28px">${list.length > rvF.limit ? `<button class="btn ghost" data-act="rvmore">Show ${Math.min(RV_STEP, list.length - rvF.limit)} more</button>` : ''}${f && list.length ? `<button class="btn ghost" data-act="rstart" data-scope="f">Answer ${list.length === 1 ? 'this one' : `these ${list.length}`}</button>` : ''}</div>`;
  }
  // written answers and drafts whose return day has come
  function dueRows() {
    const w = window.Papers ? Papers.dueList() : [], d = window.Drafts ? Drafts.dueList() : []; if (!w.length && !d.length) return '';
    const r = (attr, no, t, b, s) => `<article class="px-row"><button ${attr}><span class="n">${no}</span><span class="t">${esc(t)}</span><span class="r"><b>${b}</b><span>${esc(s)}</span></span></button></article>`;
    return `<section class="card px-list"><h2>Due to write again</h2>${w.map(q => r(`data-act="pxwrite" data-id="${q.id}"`, esc(Papers.label(q)), q.q, `${q.marks} marks`, Papers.short(q))).join('')}${d.slice(0, 6).map(x => r(`data-go="practice" data-arg="d:${x.id}"`, 'Draft', x.b.title, `${Drafts.sched(x.id).last.pct}% last time`, `${x.course.short} Ch ${x.ch.n}`)).join('')}
      ${d.length > 6 ? `<p style="margin-top:20px"><button class="px-lk" data-act="ptab" data-v="d" data-show="due">See all ${d.length} drafts</button></p>` : ''}</section>`;
  }
  App.VIEWS.review = function () {
    pull();
    if (P && P.mode === 'review') return P.done ? resultsView() : questionView();
    const ids = rvAll(), n = ids.length, t = todaysIds(), tn = ids.filter(id => t.includes(id)).length, again = ids.filter(id => S.review[id].wrong > 1).length, wk = Store.parse(Store.addDays(today(), -6)).getTime();
    const closed = new Set(S.attempts.filter(a => a.ok && a.at >= wk && (a.mode === 'review' || a.again)).map(a => a.qid)).size;
    const N = Math.max(24, Math.min(60, n + closed)), open = n ? Math.max(1, n + closed > 60 ? Math.round(60 * n / (n + closed)) : n) : 0; rvF.limit = RV_STEP;
    const text = n ? `Answer one right and its loop closes.${tn ? ` The ${tn === 1 ? 'one' : low(tn)} from today ${tn === 1 ? 'has' : 'have'} to go before your second bubble fills.` : ''}` : closed ? `${num(closed)} closed in the last seven days. The next question you miss opens a loop here.` : 'The questions you miss come here, and one right answer clears each of them.';
    const by = {}; ids.forEach(id => { const k = chOf(id); by[k] = (by[k] || 0) + 1; }); const top = Object.entries(by).filter(([k]) => R.chapter(k)).sort((a, b) => b[1] - a[1]);
    const from = n ? `<section class="card px-mixc"><h2>Where they come from</h2>${top.slice(0, 5).map(([id, k]) => { const x = R.chapter(id); return `<button class="px-mr" data-act="rstart" data-scope="ch:${id}"><span class="px-ic no ${pcls(x.course)}">${x.ch.n}</span><span><b>${esc(x.ch.title)}</b><small>${esc(x.course.short)}, ${k} to clear</small></span><span class="px-n px-go">Answer${icon('next')}</span></button>`; }).join('')}${top.length > 5 ? `<p class="px-mu px-sm">and ${top.length - 5} more ${top.length === 6 ? 'chapter' : 'chapters'}</p>` : ''}</section>` : '';
    const f = (k, v, l) => chip('rvf', v, rvF[k] === v, l, `data-k="${k}"`), gp = (k, list, label) => list.length > 1 ? `<div class="px-chips" role="group" aria-label="${label}">${list.map(([v, l]) => f(k, v, l)).join('')}</div>` : '';
    return `<div class="px"><header class="page-head px-head"><div><h1>Review</h1><p class="sub">${n ? 'Second chances. One right answer clears a question for good.' : 'All clear. Nothing is waiting for you.'}</p></div></header><div class="px-duo ${n ? '' : 'one'}"><section class="px-night px-stage"><div><h2>${n ? `${n} ${n === 1 ? 'question' : 'questions'} to clear` : 'Nothing left open'}</h2><p class="px-mu">${text}</p>
        <div class="px-btns">${tn ? `<button class="btn" data-act="rstart" data-scope="today">Clear today’s ${tn}</button>` : ''}${n > 30 ? `<button class="btn ${tn ? 'ghost' : ''}" data-act="rstart" data-scope="quick">Answer 20</button>` : ''}${n && n !== tn ? `<button class="btn ${tn || n > 30 ? 'ghost' : ''}" data-act="rstart" data-scope="all">Answer all ${n}</button>` : ''}${n ? '' : '<button class="btn" data-go="practice">Go to Practice</button>'}</div></div>
      ${seal(N, i => i < open ? (i < tn ? '#ffb199' : '#ff7f66') : mix(LIT, i / N), { spin: 1, from: since('rv', N), in: n ? `<b>${n}</b><span class="px-mu">to clear</span>` : '' })}</section>${from}</div>
      ${dueRows()}${n ? `<section class="card px-list"><div class="sheet-h"><h2>What you missed</h2>${gp('sort', [['missed', 'Most missed'], ['new', 'Newest'], ['old', 'Oldest']], 'Order')}</div>
      <div class="px-flt">${gp('show', [['all', 'All'], ...(tn ? [['today', 'Today']] : []), ...(again ? [['again', 'Missed twice']] : [])], 'Show')}${gp('type', [['mixed', 'All kinds'], ['prov', 'Provisions'], ['concept', 'Concepts'], ['write', 'Short answers']], 'Kind of question')}</div><div id="rvlz">${rvZone()}</div></section>` : ''}</div>`;
  };
  const rvRedraw = () => { const z = $('#rvlz'); if (z) z.innerHTML = rvZone(); };

  /* ================= actions ================= */
  App.ACT.pxstart = a => startKind(a.dataset.c, a.dataset.k, a.dataset.ch ? [a.dataset.ch] : SEL && SEL.choose && SEL.key === `${a.dataset.c}:${a.dataset.k}` ? [...SEL.on] : []);
  App.ACT.pxsize = a => { S.settings.practice.size = +a.dataset.v; Store.save(); redrawStart(); };
  App.ACT.pxchoose = () => { SEL.choose = !SEL.choose; SEL.on.clear(); App.render(); const b = $('[data-act=pxchoose]'); b && b.focus({ preventScroll: true }); };
  App.ACT.pxpick = a => { const id = a.dataset.ch, on = !SEL.on.has(id); on ? SEL.on.add(id) : SEL.on.delete(id); a.setAttribute('aria-pressed', on); redrawStart(); };
  App.ACT.pxmix = () => { const m = keepMix(); Store.save(); startSet(todo(m).map(byId), 'practice', 'Today’s fifty', { mix: true, back: '' }); };
  App.ACT.pxfocus = () => { const e = $('#pq-in, #px-ta'), v = P && e && e.id === 'pq-in' ? e.value : ''; S.settings.practice.focus = !focus(); Store.save(); App.render(); const b = $('#pq-in'); if (b) { b.value = v; b.focus(); } };
  App.ACT.pxwrite = a => { if (Auto.block('the past question')) return; keepMix(); P = null; Papers.open(a.dataset.id); };
  App.ACT.pxclear = () => { const ids = P.res.filter(r => !r.a.ok && S.review[r.item.id]).map(r => r.item.id); startSet(shuffled(ids.map(byId)), 'review', 'Your misses'); };
  App.ACT.pxopen = a => { const r = a.closest('.px-row'), o = !r.classList.contains('open'), b = r.querySelector('.px-more > div'); if (o && !b.innerHTML) { b.innerHTML = `<div>${BODY[a.dataset.k]()}</div>`; void b.offsetHeight; } b.inert = !o; r.classList.toggle('open', o); a.setAttribute('aria-expanded', o); };
  App.ACT.ppick = a => pick(+a.dataset.i);
  App.ACT.pcheck = () => check();
  App.ACT.phint = () => { const v = ($('#pq-in') || {}).value || ''; P.hints++; P.hs[cur().id] = P.hints; persist(); App.render(); const e = $('#pq-in'); if (e) { e.value = v; e.focus(); } };
  App.ACT.pwpoint = a => {
    const { a: aid, i } = a.dataset, k = P && P.res.findIndex(x => x.a.id === aid); mark(aid, +i); P.still = true; App.render(); P.still = false;
    if (P.done) { const b = $(`.px-row [data-k="r${k}"]`); if (b) App.ACT.pxopen(b); }
    const f = $(`[data-act=pwpoint][data-a="${aid}"][data-i="${i}"]`); f && f.focus({ preventScroll: true });
  };
  const wc = t => { const n = (String(t || '').match(/\S+/g) || []).length; return `${n} ${n === 1 ? 'word' : 'words'}`; };
  const grow = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
  document.addEventListener('input', e => { if (!P || P.done || e.target.id !== 'pq-in') return; const v = P.ans[cur().id] = e.target.value; persist(); if (P.mt) testMarks(); if (e.target.tagName !== 'TEXTAREA') return; grow(e.target); const w = $('#pq-wc'); if (w) w.textContent = wc(v); });
  App.ACT.pnext = () => next();
  App.ACT.poverride = a => override(a.dataset.a);
  App.ACT.pprev = () => { if (P && P.i) move(-1); };
  App.ACT.pquit = () => {
    if (!P) return App.render(); if (!P.mt) return finish();
    const N = P.items.length, no = N - answered().length, need = MASTERY.need(N);
    if (no === N) return App.h.modal(`<h2>Leave the test?</h2><p>Nothing is answered yet, so it won’t count.</p><div class="m-actions"><button class="btn ghost" data-act="m-close">Keep going</button><button class="btn" data-act="mt-leave">Leave test</button></div>`);
    App.h.modal(`<h2>Finish the test?</h2><p>${no ? `${qs(no)} not answered. ${no === 1 ? 'It counts' : 'They count'} as wrong.` : 'Every question is answered.'} ${need} of ${N} right passes.</p>
      <div class="m-actions">${no ? '<button class="btn ghost" data-act="mt-gap">Go to the first unanswered</button>' : '<button class="btn ghost" data-act="m-close">Keep going</button>'}<button class="btn" data-act="mt-end">Finish test</button></div>`);
  };
  App.ACT['mt-end'] = () => { App.closeModal(); if (P && P.mt && !P.done) endTest(); };
  App.ACT['mt-leave'] = () => { App.closeModal(); leave(); };
  App.ACT['mt-gap'] = () => { App.closeModal(); const d = new Set(answered()); move(P.items.findIndex(x => !d.has(x)) - P.i); };
  App.ACT['mt-pause'] = pauseTest;
  App.ACT.pdone = () => { const v = P.mode, back = P.back, own = P.own; P = null; if (own) return App.go('study', courseOf(own)); App.go(v, v === 'practice' ? back : null); };
  App.ACT.pagain = () => { const { mode, mix, ag, back } = P; P = null; if (mode === 'review') App.go('review'); else if (mix) todo(todaysMix()).length ? App.ACT.pxmix() : App.go('practice'); else if (ag) startKind(...ag, back); else App.go('practice'); };
  App.ACT.prf = a => { P.rf = a.dataset.v; App.render(); };
  App.ACT.rvf = a => { rvF[a.dataset.k] = a.dataset.v; rvF.limit = RV_STEP; a.parentNode.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === a); b.setAttribute('aria-pressed', b === a); }); rvRedraw(); };
  App.ACT.rvmore = () => { rvF.limit += RV_STEP; rvRedraw(); };
  App.ACT.rstart = a => {
    const sc = a.dataset.scope, t = todaysIds(), ids = sc === 'f' ? rvList() : sc === 'quick' ? rvList().slice(0, 20) : sc.startsWith('ch:') ? rvAll().filter(id => chOf(id) === sc.slice(3)) : rvAll().filter(id => sc !== 'today' || t.includes(id));
    startSet(shuffled(ids.map(byId)), 'review', sc === 'today' ? 'Today’s misses' : sc.startsWith('ch:') ? `Review, ${where(ids[0])}` : 'Review');
  };
  // leaving finished results by the sidebar or tab bar closes them; coming back from a topic does not
  document.addEventListener('click', e => { if (P && P.done && e.target.closest('#side [data-go], #tabbar [data-go]')) P = null; }, true);
  document.addEventListener('keydown', e => {
    if (!P || P.done || $('#modal').classList.contains('open') || !/^(practice|review)$/.test(App.where().view)) return;
    const item = cur(), btn = e.target.tagName === 'BUTTON' && !e.target.matches('.px-op, #pq-next, #pq-go');
    const area = e.target.tagName === 'TEXTAREA';   // Enter starts a new line there; Ctrl Enter marks the answer
    if (e.key === 'Enter') { if (btn || (area && !e.ctrlKey && !e.metaKey)) return; e.preventDefault(); P.mt ? next() : P.checked ? next() : check(); return; }
    if (/^f$/i.test(e.key) && !area && e.target.tagName !== 'INPUT' && !e.ctrlKey && !e.metaKey && !e.altKey) { App.ACT.pxfocus(); return; }
    if (P.checked || area || e.target.tagName === 'INPUT' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (item && item.type === 'mcq' && /^[1-4a-dA-D]$/.test(e.key)) pick(OPTIONS.shown(P, item.id)[/\d/.test(e.key) ? +e.key - 1 : 'abcd'.indexOf(e.key.toLowerCase())]);
  });

  function drop() { if (P && P.done) P = null; }   // results only: a set still open stays
  // busy: a set or its results is on screen (js/drafts.js then leaves Practice alone); drop: put it away, its answers are already saved
  // questions replaced by a new edition of a chapter can't be answered any more, so they leave Review
  Object.keys(S.review).forEach(id => { if (itemsOf(chOf(id)).length && !byId(id)) delete S.review[id]; });

  window.Practice = { itemsOf, byId, source, accuracy, todaysMix, head, chip, home: homeView, focusBtn, bare, seal, busy: () => { pull(); return !!P; }, drop, startSet, resumeTest, shuffled };
})();

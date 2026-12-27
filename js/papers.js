/* papers.js — Past papers in Practice (22 Dec 2026; one subject at a time since 23 Dec 2026): the written questions of content/practice/pyq.js on an answer book.
   Routes: practice · `<course>:papers` (a shelf of sittings, then the questions) · `w:<questionId>` (write, then the marking).
   Marking: each key point is matched against the best-fitting stretch of the answer (Drafts.bestWindow, 80% fuzzy key words) and
   ticked at TICK or more; the writer changes ticks as an examiner would. Full marks need `need` points (all of them when absent).
   The score runs in half marks, and the marks in the margin always add up to it.
   S.written[id] = { tries: [{ at, marks, of, got: '1011…', secs, text }], draft, secs } — only the latest try keeps its text.
   Return: full marks settle the question; missed points bring it back after 3, 7, 14, then 30 days, and under 70% starts again at 3.
   A question counts toward the day's 50 by its marks, once a day (S.days[d].written[id]). */
(function () {
  const { $, esc, icon } = App.h;
  const { today, addDays } = Store;
  const TICK = .45, PASS = .7, INT = [0, 3, 7, 14, 30], PER_MARK = 108;   // seconds a mark in a 3-hour, 100-mark paper
  const ORDER = ['June 2026', 'December 2025', 'June 2025', 'December 2024', 'June 2024', 'Practice case'];
  const all = () => window.PYQ || [], byId = id => all().find(q => q.id === id);
  const courseOf = q => SYLLABUS.courses.find(c => c.id === q.course), isCase = q => q.session === 'Practice case';
  const live = () => all().filter(courseOf);
  const R = Rules, chN = q => { const m = R.chapter(q.ch); return m ? m.ch.n : ''; };
  const no = q => isCase(q) ? String(sitting(q.course, q.session).indexOf(q) + 1) : q.qno;
  const title = q => isCase(q) ? `Practice case ${no(q)}` : `${q.session}, question ${q.qno}`;
  const short = q => `${courseOf(q).short} Ch ${chN(q)}`;
  const sitting = (c, s) => live().filter(q => q.course === c && q.session === s).sort((a, b) => a.qno.localeCompare(b.qno, 'en', { numeric: true }));
  const rec = id => (S.written = S.written || {})[id], lastTry = id => { const r = rec(id); return r && r.tries[r.tries.length - 1]; };
  // 5 → "5", 2.5 → "2½", .5 → "½"
  const half = x => { const w = Math.floor(x), h = x - w >= .5; return h ? `${w || ''}½` : String(w); };
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  /* ---------- the return date ---------- */
  function due(id) {
    const r = rec(id); if (!r || !r.tries.length) return null;
    let step = 0, d = null;
    r.tries.forEach(t => { const p = t.marks / t.of; if (p >= 1) { step = 0; d = null; } else { step = p >= PASS ? Math.min(step + 1, 4) : 1; d = addDays(Store.dayOf(t.at), INT[step]); } });
    return d;
  }
  const isDue = id => { const d = due(id); return !!d && d <= today(); };
  const dueList = () => live().filter(q => isDue(q.id)).sort((a, b) => due(a.id).localeCompare(due(b.id)));

  // the past question of today's mix: one that is due, else a new one from the chapter in hand, a studied chapter, then the subject
  function pick(chId, studied, rnd) {
    const wrote = (S.days[today()] || {}).written || {}, d = dueList().filter(q => !wrote[q.id]); if (d.length) return d[0];
    const m = R.chapter(chId), fresh = live().filter(q => !lastTry(q.id)), take = l => l.length ? l[Math.floor(rnd() * l.length)] : null;
    return take(fresh.filter(q => q.ch === chId)) || (m && take(fresh.filter(q => q.course === m.course.id && studied.has(q.ch)))) || (m && take(fresh.filter(q => q.course === m.course.id))) || take(fresh);
  }

  /* ---------- the shelf ---------- */
  // one engraved band for every cover
  const braid = (() => { let p = ''; for (let k = 0; k < 9; k++) { let d = ''; for (let x = 0; x <= 300; x += 3) d += (x ? 'L' : 'M') + x + ' ' + (17 + 13 * Math.cos(x / 50 * Math.PI + .3) * Math.sin(x / 75 * Math.PI + k * Math.PI / 9)).toFixed(1); p += `<path d="${d}" stroke-width=".6"/>`; } return `<svg viewBox="0 0 300 34" preserveAspectRatio="none" aria-hidden="true">${p}</svg>`; })();
  const prefs = () => (S.settings.practice.paper = Object.assign({ sit: ORDER[0] }, S.settings.practice.paper || {}));
  function view(c) {
    const p = prefs(), sits = ORDER.filter(s => sitting(c.id, s).length), sit = sits.includes(p.sit) ? p.sit : sits[0], back = [c.id, c.short];
    if (!sits.length) return `<div class="px">${Practice.head('Past Papers', 'No past questions for this subject yet.', back)}</div>`;
    const cover = s => { const qs = sitting(c.id, s), n = qs.filter(q => lastTry(q.id)).length, pc = s === 'Practice case'; return `<button class="px-paper ${s === sit ? 'on' : ''}" aria-pressed="${s === sit}" data-act="pxsit" data-v="${s}">${braid}<h3>${pc ? 'Practice cases' : s.replace(' ', '<br>')}</h3><p>${pc ? 'Written for chapters the papers have not reached' : `Paper ${SYLLABUS.courses.indexOf(c) + 1}<br>3 hours, 100 marks`}</p><span class="e">${n ? `${n} of ${qs.length} answered` : `${qs.length} questions`}</span></button>`; };
    const line = q => { const t = lastTry(q.id), d = due(q.id), again = d && (d <= today() ? 'write again' : `again ${Store.parse(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`);
      return `<article class="px-row"><button data-act="pxwrite" data-id="${q.id}"><span class="n">${esc(no(q))}</span><span class="t">${esc(q.q)}</span><span class="r"><b>${t ? `${half(t.marks)} of ${t.of}` : `${q.marks} marks`}</b><span>${again || `Chapter ${chN(q)}`}</span></span></button></article>`; };
    const qs = sitting(c.id, sit), n = qs.filter(q => lastTry(q.id)).length;
    return `<div class="px">${Practice.head('Past Papers', 'Write your answer as in the exam, then see which points earned marks.', back)}
      <div class="px-shelf px-${c.id}">${sits.map(cover).join('')}</div><section class="card px-list"><div class="sheet-h"><h2>${sit === 'Practice case' ? 'Practice cases' : sit}</h2><span class="px-mu px-sm">${n ? `${n} of ${qs.length} answered` : 'Start with any question'}</span></div>${qs.map(line).join('')}</section></div>`;
  }

  /* ---------- the answer book ---------- */
  let W = null;   // { id, mode: 'write'|'marked', text, secs, at, got: [bool], place: [segment index], from, pop }
  const need = q => Math.min(q.need || q.points.length, q.points.length);
  function open(id) {
    const w = App.where(), q = byId(id); if (!q) return;
    prepare(q, w.view === 'review' ? ['review'] : ['practice', /:papers$/.test(w.arg || '') ? w.arg : '']);
    App.go('practice', 'w:' + id); focus();
  }
  // a new or due question opens on a clean page (or the draft left on it); one already answered opens on its marking
  function prepare(q, from) {
    const r = rec(q.id), t = lastTry(q.id);
    W = { id: q.id, mode: 'write', text: (r && r.draft) || '', secs: (r && r.draft && r.secs) || 0, at: null, from, pop: false };
    if (t && t.text && !isDue(q.id) && !W.text) { Object.assign(W, { mode: 'marked', text: t.text, secs: t.secs || 0, at: t.at, got: q.points.map((_, i) => t.got[i] === '1') }); place(q); }
  }
  const focus = () => { const t = $('#px-ta'); if (t) { grow(t); if (matchMedia('(hover: hover)').matches) t.focus({ preventScroll: true }); } };
  const grow = t => { t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight, 340) + 'px'; };
  // where each point sits in the answer: the best-fitting stretch of lines or sentences
  function place(q) { const segs = Drafts.segments(W.text); W.segs = segs; W.fit = q.points.map(p => Drafts.bestWindow(p, segs)); }
  const tally = (got, marks, n) => Math.min(marks, Math.round(got.filter(Boolean).length / n * marks * 2) / 2);
  const score = q => tally(W.got, q.marks, need(q));
  // the marks each ticked point earns, in halves that add up to the score
  function shares(got, marks, n) { let k = 0, sum = 0; return got.map(g => { if (!g) return null; k++; const to = Math.min(marks, Math.round(Math.min(k, n) / n * marks * 2) / 2), v = to - sum; sum = to; return v; }); }
  // the answer on ruled lines, with the marks each point earned in the margin beside the line that earned it
  function paper(text, segs, fit, got, sh) {
    const at = {}, by = {}; let z = 0;
    got.forEach((g, i) => { if (!g || !segs.length) return; const f = fit[i], s = f && f.cov >= .2 ? f.to : segs.length - 1; (at[s] = at[s] || []).push(i); });
    segs.forEach((s, i) => (by[s.line] = by[s.line] || []).push(i));
    return text.split('\n').map((l, li) => `<div>${(by[li] || []).map(i => { const pts = at[i], v = pts ? pts.reduce((a, p) => a + sh[p], 0) : 0; return `${pts ? `<b class="m" style="--i:${z++}">${share(v)}</b>` : ''}<span data-s="${i}">${esc(segs[i].t)}</span>`; }).join(' ')}</div>`).join('');
  }
  function keep(q) {
    const r = rec(q.id) || (S.written[q.id] = { tries: [] }), t = { at: W.at || (W.at = Date.now()), marks: score(q), of: q.marks, got: W.got.map(x => x ? 1 : 0).join(''), secs: W.secs, text: W.text };
    r.tries.forEach(x => { if (x.at !== t.at) delete x.text; });
    const i = r.tries.findIndex(x => x.at === t.at); if (i >= 0) r.tries[i] = t; else r.tries.push(t);
    delete r.draft; delete r.secs;
    const d = S.days[today()] || (S.days[today()] = {}), w = d.written || (d.written = {});
    if (w[q.id] == null && Store.dayOf(t.at) === today()) { w[q.id] = q.marks; d.mcq = (d.mcq || 0) + q.marks; }
    Store.save();
  }
  const share = v => v ? half(v) : icon('check');

  function writeView(id) {
    const q = byId(id); if (!q || !courseOf(q)) return Practice.home();
    if (!W || W.id !== id) prepare(q, ['practice', q.course + ':papers']);
    App.exam = Practice.bare();
    const marked = W.mode === 'marked', budget = q.marks * PER_MARK, n = no(q), size = q.q.length > 420 ? 'xl' : q.q.length > 170 ? 'long' : '';
    const top = `<header class="px-rh"><div><h1>${esc(title(q))}</h1><p class="px-mu">${marked ? `You took ${clock(W.secs)} of ${clock(budget)}` : `<span id="px-clock">${clock(W.secs)}</span> of ${clock(budget)}`}</p></div><div class="px-tools">${Practice.focusBtn()}<button class="btn quiet" data-act="pxwclose">${marked ? 'Close' : 'Leave'}</button></div></header>`;
    const book = inner => `<section class="px-book ${marked ? 'mk' : ''}"><header>${marked ? '' : 'Write as you would in the exam'}</header><span class="no ${n.length > 5 ? 's' : ''}">${esc(n)}</span>${inner}</section>`;
    const m = R.chapter(q.ch);
    if (!marked) return `<div class="px px-run">${top}<div class="px-wr"><section class="card l q"><p class="px-kind"><b>${esc(courseOf(q).short)} chapter ${m.ch.n}</b><span>${q.marks} marks</span></p><p class="px-qt ${size}">${esc(q.q)}</p><p class="px-mu px-sm" style="margin-top:24px">${esc(m.ch.title)}</p></section>
      ${book(`<textarea id="px-ta" aria-label="Your answer">${esc(W.text)}</textarea>`)}</div><footer class="px-act"><button class="btn big" data-act="pxmark">Mark my answer</button></footer></div>`;

    const sc = score(q), sh = shares(W.got, q.marks, need(q)), N = Math.max(12, q.marks * 4), lit = Math.round(sc / q.marks * N);
    const paperHtml = paper(W.text, W.segs, W.fit, W.got, sh);
    const nd = need(q), miss = q.points.length - W.got.filter(Boolean).length, d = due(q.id), back = d && d > today() ? Store.parse(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }) : '';
    return `<div class="px px-run">${top}<div class="px-wr"><section class="card l"><div class="px-big">${half(sc)}<small>of ${q.marks} marks</small></div>
        <p class="px-mu" style="margin:16px 0 24px">${nd < q.points.length ? `Any ${nd} of these ${q.points.length} points earn full marks.` : `All ${nd} points are needed for full marks.`} Tap one to change the marking.${sc < q.marks && back ? ` This question comes back on ${back}.` : ''}</p>
        ${q.points.map((p, i) => `<button class="px-kp ${W.got[i] ? 'y' : ''}" data-act="pxpoint" data-i="${i}" aria-pressed="${W.got[i]}"><i>${W.got[i] ? share(sh[i]) : ''}</i><span>${esc(p)}</span></button>`).join('')}
        ${q.note ? `<div class="px-note"><b>${isCase(q) ? 'Where this comes from' : 'About the ICSI answer'}</b>${esc(q.note)}</div>` : ''}
        <p style="margin-top:24px"><button class="px-lk" data-act="peek" data-tid="${q.topic}">Read the topic in Learn</button></p><details><summary>Show the question</summary><p>${esc(q.q)}</p></details></section>
      ${book(`<div class="px-stamp">${Practice.seal(N, i => i < lit ? 'var(--bad-fill)' : '', { rx: 27, d: 71, ry: 21, from: W.pop ? 0 : N, in: `<b>${half(sc)}</b>` })}</div><div class="px-tx ${W.pop ? 'pop' : ''}">${paperHtml}</div>`)}</div>
      <footer class="px-act"><button class="btn big quiet" data-act="${Store.dayOf(W.at) === today() ? 'pxedit' : 'pxagain'}">${Store.dayOf(W.at) === today() ? 'Edit my answer' : 'Write it again'}</button><button class="btn big" data-act="pxwclose">Done</button></footer></div>`;
  }
  // two marks earned on the same written line would print on top of each other: move the later one down a line
  const prev = App.afterRender;
  App.afterRender = function () {
    prev && prev();
    let y = -99; document.querySelectorAll('.px-tx .m').forEach(m => { let t = m.offsetTop; if (t < y + 30) { t = y + 34; m.style.top = t + 'px'; } y = t; });
    const ta = $('#px-ta'); if (ta) grow(ta);
  };

  /* ---------- actions ---------- */
  const redraw = pop => { W.pop = pop; App.render(); W.pop = false; };
  App.ACT.pxsit = a => { prefs().sit = a.dataset.v; Store.save(); const s = $('.px-shelf'), x = s && s.scrollLeft; App.render(); const n = $('.px-shelf'); if (n) n.scrollLeft = x; };
  App.ACT.pxmark = () => {
    const q = byId(W.id), t = $('#px-ta'); W.text = t.value.replace(/\s+$/, ''); if (!W.text.trim()) { App.toast('Write your answer first.'); t.focus(); return; }
    place(q); W.got = W.fit.map(f => f.cov >= TICK); W.mode = 'marked'; keep(q); { const sc = score(q); Auto.write.end('w:' + q.id, { c: sc, w: 0, s: q.marks - sc, exp: q.marks * Auto.MARK, chs: [q.ch], unit: 'mark' }); } redraw(true); window.scrollTo(0, 0);
  };
  App.ACT.pxpoint = a => { const i = +a.dataset.i; W.got[i] = !W.got[i]; keep(byId(W.id)); redraw(false); const b = document.querySelectorAll('.px-kp')[i]; b && b.focus({ preventScroll: true }); };
  App.ACT.pxedit = () => { W.mode = 'write'; App.render(); focus(); window.scrollTo(0, 0); };
  App.ACT.pxagain = () => { Object.assign(W, { mode: 'write', text: '', secs: 0, at: null, got: null }); App.render(); focus(); window.scrollTo(0, 0); };
  App.ACT.pxwclose = () => { if (W) Auto.write.leave('w:' + W.id, !!W.text.trim()); const f = W ? W.from : ['practice', '']; W = null; Store.save(); App.go(...f); };
  document.addEventListener('input', e => { if (e.target.id !== 'px-ta' || !W) return; W.text = e.target.value; grow(e.target); if (W.text.trim()) Auto.write.begin('w:' + W.id, byId(W.id).ch); const r = rec(W.id) || (S.written[W.id] = { tries: [] }); if (W.text.trim()) { r.draft = W.text; r.secs = W.secs; } else { delete r.draft; delete r.secs; } Store.save(); });
  // pointing at a key point shows the lines that earned it
  const light = i => { const f = i != null && W && W.got && W.got[i] && W.fit[i]; document.querySelectorAll('.px-tx span[data-s]').forEach(s => s.classList.toggle('hot', !!f && f.cov >= .2 && +s.dataset.s >= f.from && +s.dataset.s <= f.to)); };
  ['pointerover', 'focusin'].forEach(ev => document.addEventListener(ev, e => { if (!$('.px-tx')) return; const k = e.target.closest && e.target.closest('.px-kp'); light(k ? +k.dataset.i : null); }));
  // writing time; its session is automatic (js/auto.js)
  setInterval(() => {
    const w = App.where(); if (!W || W.mode !== 'write' || w.view !== 'practice' || w.arg !== 'w:' + W.id || document.visibilityState !== 'visible') return;
    W.secs++; const c = $('#px-clock'); if (c) c.textContent = clock(W.secs);
    if (W.secs % 10 === 0) { const r = rec(W.id); if (r && r.draft) r.secs = W.secs; Store.save('quiet'); }
  }, 1000);

  const label = q => isCase(q) ? 'Case ' + no(q) : q.qno;
  const of = courseId => live().filter(q => q.course === courseId);
  window.Papers = { of, tried: id => !!lastTry(id), byId, title, label, short, dueList, pick, view, writeView, open, half, tally, shares, share, paper };
})();

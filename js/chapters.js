/* chapters.js — Study → subject: the chapters, their own Practice and the Mastered test.
   The rules live in js/mastery.js, the screens of a running set in js/practice.js, the star in js/star.js.
   Every subject in MASTERY.COURSES has this page; CSR, without questions yet, keeps the older list with Mark done (js/app.js).
   The ring round a chapter's number is how many of its questions count as right. Once Mastered, its star stands there instead.
   The star is white, violet, then ember, one for each pass in a row; its light dims over the last five days, and once lost only
   the clear stone stays on the row. The chapter stays done from its first pass. */
(function () {
  const { icon, esc, hm, clock, fmt, modal } = App.h;
  const { today, addDays } = Store, R = Rules, M = MASTERY;
  const plural = (n, w) => `${fmt(n)} ${w}${n === 1 ? '' : 's'}`;
  const dayName = ds => Store.parse(ds).toLocaleDateString('en-IN', { day: 'numeric', month: 'long' }).replace(' ', '\u00a0');
  const idsOf = id => Practice.itemsOf(id).map(x => x.id);
  const rightNow = () => M.rights(S.attempts, S.skips);
  const mastery = (id, right = rightNow(), tests = S.tests) => M.state(tests, id, idsOf(id), right, today());
  const paused = id => { const p = (S.paused || {})[id]; return p && !S.tests.some(t => t.id === p.id) ? p : null; };
  const NAME = ['', 'Mastered', 'Mastered²', 'Mastered³'];
  const shine = st => Math.min(1, .3 + st.days * .14);

  /* ---------- the chapter's own Practice: only what is still to get right, never answered first; the whole chapter once all are ---------- */
  function practise(id) {
    if (S.practice && S.practice.own === id) return App.go('practice', '');
    const m = R.chapter(id); if (!m || paused(id)) return;
    const left = mastery(id).left, set = (left.length ? left : idsOf(id)).map(Practice.byId), seen = new Set(S.attempts.map(a => a.qid));
    const order = [...Practice.shuffled(set.filter(q => !seen.has(q.id))), ...Practice.shuffled(set.filter(q => seen.has(q.id)))];
    Practice.startSet(order, 'practice', `Practice, ${m.ch.title}`, { own: id, back: '' });
  }

  /* ---------- the Mastered test ---------- */
  function intro(id) {
    const P = S.practice; if (P && P.mt && P.own === id) return App.go('practice', '');
    if (paused(id)) return Practice.resumeTest(id);
    const st = mastery(id), m = R.chapter(id); if (!st.test) return;
    const lasts = M.DAYS[Math.min(M.DAYS.indexOf(st.of) + 1, M.DAYS.length - 1)];
    modal(`<h2>${st.test === 'new' ? 'Test the new questions' : st.retest ? 'Mastered retest' : 'Mastered test'}</h2><p>${esc(m.ch.title)}</p>
      <ul class="mt-facts"><li><b>${plural(st.size, 'question')}</b>, ${st.test === 'new' ? 'every new one' : 'the whole chapter'}</li><li><b>${fmt(M.need(st.size))} right</b> to pass. A skipped question counts as wrong</li>
        <li>Answers and explanations come at the end</li><li>Pause whenever you need to</li>${st.test === 'new' ? '' : `<li>Passing earns <b>Mastered</b> for ${lasts} days</li>`}</ul>
      <div class="m-actions"><button class="btn ghost" data-act="m-close">Not now</button><button class="btn" data-act="mt-go" data-ch="${id}">Start the test</button></div>`);
  }
  function start(id) {
    App.closeModal();
    const st = mastery(id), m = R.chapter(id), ids = idsOf(id); if (!st.test) return App.render();
    Practice.startSet(M.pick(st, ids, Practice.shuffled).map(Practice.byId), 'practice', `${st.test === 'new' ? 'New questions' : 'Mastered test'}, ${m.ch.title}`, { own: id, mt: st.test, known: M.pack(ids), back: '' });
  }

  /* ---------- above the results: what they mean for the chapter. play: the set has just been finished ---------- */
  function result(P, play) {
    const id = P.own, i = S.tests.findIndex(t => t.id === P.id), t = P.mt && S.tests[i], st = mastery(id), to = `data-go="study" data-arg="${id.split('-')[0]}"`;
    if (!t) return card(false, `${fmt(st.right)} of ${plural(st.n, 'question')} right in this chapter`, st.test === 'full' ? 'All right. The Mastered test is open.' : st.test === 'new' ? 'The new questions are ready to test.' : st.wait ? 'All right. The next test opens tomorrow.' : st.left.length ? 'Practice brings back only the ones still to get right.' : 'Every question is right.', to);
    const need = M.need(t.n), ok = M.passed(t), tell = `${t.correct} of ${t.n} right`;
    const miss = `${tell}, and ${need} were needed. Get the missed ones right in this chapter’s Practice, then try again from ${dayName(addDays(t.day, 1))}.`;
    if (t.mt === 'new') return ok ? card(true, 'New questions passed', `${tell}. The chapter keeps its Mastered label.`, to) : card(false, 'Not this time', miss, to);
    const was = M.state(S.tests.slice(0, i), id, idsOf(id), new Set(), t.day), then = M.state(S.tests.slice(0, i + 1), id, idsOf(id), new Set(), t.day), star = ok ? then.star : was.live ? was.star : 0;
    if (!star) return card(false, 'Not this time', miss, to);
    const line = ok ? `${tell}. The ${NAME[star]} star is yours until ${dayName(then.until)}.${star < 3 ? ` Pass the retest that day for the ${NAME[star + 1]} star.` : ' Pass the retest that day to keep it.'}` : `${miss} Passing starts again from Mastered.`;
    const hero = STAR.html({ level: ok ? star : 0, size: 232, stage: true, hero: play ? (ok ? 'won' : 'lost') : '', from: ok ? (was.live ? was.star : 0) : star });
    return `<section class="card star-card${play ? ' play' : ''}${ok ? '' : ' lost'}">${hero}<div><h2>${ok ? NAME[star] : `You lost the ${NAME[star]} star`}</h2><p>${line}</p><button class="btn" ${to}>Back to chapters</button></div></section>`;
  }
  const card = (ok, h, p, to) => `<section class="card mt-res${ok ? ' ok' : ''}">${ok ? icon('star') : ''}<div><h2>${h}</h2><p>${p}</p></div><button class="btn${ok ? '' : ' quiet'}" ${to}>Back to chapters</button></section>`;

  /* ---------- the star on its own ---------- */
  function starModal(id) {
    const st = mastery(id), m = R.chapter(id); if (!st.star) return;
    const next = Math.min(st.star + 1, 3), more = st.star < 3 ? `for the ${NAME[next]} star, which lasts ${M.DAYS[next - 1]} days` : 'to keep it for another 60 days', last = `Get the last ${plural(st.left.length, 'question')} right in Practice`;
    const say = st.due ? `The ${NAME[st.star]} star is yours until tonight. ${st.left.length ? `${last}, then pass the retest today` : 'Pass the retest today'} ${more}.`
      : st.live ? `The ${NAME[st.star]} star is yours until ${dayName(st.until)}. Pass the retest that day ${more}.`
      : st.left.length ? `${last}, then pass the ${st.retest ? 'retest' : 'Mastered test'} to earn it back.`
      : st.wait ? 'The next test opens tomorrow. Pass it to start again from Mastered.'
      : st.retest ? `Its day passed without a retest. Pass one now ${more}.` : 'Pass the Mastered test to start again from Mastered.';
    const go = st.test === 'full' ? `<button class="btn" data-act="st-test" data-ch="${id}">${st.retest ? 'Take the retest' : 'Take the Mastered test'}</button>` : '';
    modal(`<div class="star-m">${STAR.html({ level: st.live ? st.star : 0, life: shine(st), size: 232, stage: true })}<h2>${st.live ? NAME[st.star] : `You lost the ${NAME[st.star]} star`}</h2><p class="star-ch">${esc(m.ch.title)}</p><p>${say}</p>
      <div class="star-go">${go}<button class="btn ${go ? 'ghost' : ''}" data-act="m-close">Close</button></div></div>`);
    STAR.scan();
  }

  /* ---------- the page ---------- */
  const KINDS = [['study', 'Study', s => s.kind === 'study'], ['revision', 'Revision', s => s.kind === 'revision'], ['test', 'Test', s => s.auto || s.kind === 'test']];
  const minutes = (id, f) => S.sessions.filter(s => s.chapterId === id && f(s)).reduce((a, s) => a + s.end - s.start, 0) / 60000;
  // all the time spent on the chapter in one figure; what it is made of shows on hover or a tap. A running session counts instead
  function time(id) {
    const r = S.running; if (r && r.chapterId === id) return `<span class="ch-live">${r.auto ? 'Test' : R.isDone(id) ? 'Revision' : 'Study'} <span data-live="elapsed">${clock(Timer.elapsed())}</span></span>`;
    const parts = KINDS.map(([, l, f]) => [l, minutes(id, f)]).filter(p => p[1] >= 1), sum = parts.reduce((a, p) => a + p[1], 0);
    return sum ? `<button class="ch-time" data-act="st-time" data-tip="${parts.map(p => `${p[0]} ${hm(p[1])}`).join(', ')}">${hm(sum)} spent</button>` : '';
  }
  function row(ch, x) {
    const id = ch.id, dn = R.isDone(id), P = S.practice, st = x.st[id], n = st.n, t = esc(ch.title), mine = P && P.own === id ? P : null;
    const going = mine && !mine.mt, test = mine && mine.mt ? mine : paused(id), fresh = st.live ? st.fresh.length : 0;
    // one thing about the questions: where a run stands, or what is left
    const info = !n ? 'No questions yet' : test ? `${test === mine ? 'Test open' : 'Test paused'} at question ${test.i + 1} of ${test.qids.length}` : going ? `On question ${P.i + 1} of ${P.qids.length}`
      : st.live ? (st.left.length ? `${plural(st.left.length, fresh ? 'new question' : 'question')} to get right` : '') : st.wait ? 'Next test tomorrow' : st.test ? '' : st.right || st.was ? `${fmt(st.right)} of ${plural(n, 'question')} right` : plural(n, 'question');
    const tip = !st.live ? '' : st.due ? `Last day${st.left.length ? '' : ', retest today'}` : `${plural(st.days, 'day')} left, until ${dayName(st.until)}`;
    const label = st.live ? ` <b class="ch-m" data-tip="${tip}">${NAME[st.star]}</b>` : st.star ? ' <span class="ch-m">Star lost</span>' : id === x.next ? ' <span class="ch-m">Up next</span>' : '';
    const share = n ? st.right / n : 0;
    const take = test ? 'Carry on with the test' : st.test === 'new' ? `Test the ${plural(st.size, 'new question')}` : st.test ? (st.retest ? 'Take the retest' : 'Take the Mastered test') : '';
    return `<li class="${dn ? 'done' : ''}${st.star ? ` star s${st.star}${st.live ? '' : ' out'}` : ''}${id === x.next ? ' next' : ''}">
      ${st.star ? `<button class="ch-ring" data-act="st-star" data-ch="${id}"${tip ? ` data-tip="${tip}"` : ''} aria-label="${st.live ? `${NAME[st.star]} star, ${tip}` : 'Lost star'}: ${t}">${STAR.html({ level: st.live ? st.star : 0, life: shine(st), size: 46 })}</button>`
        : `<span class="ch-ring" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21.5"/>${share ? `<circle class="ch-got" cx="24" cy="24" r="21.5" pathLength="100" stroke-dasharray="${Math.max(3, share * 100).toFixed(1)} 100"/>` : ''}</svg>${dn ? icon('check') : `<b>${ch.n}</b>`}</span>`}
      <div class="ch-t"><h3>${t}${label}</h3><p>${st.due && st.left.length ? '<b class="ch-soon">Last day</b>' : ''}${info ? `<span>${info}</span>` : ''}${take ? `<button class="ch-take" data-act="st-test" data-ch="${id}" aria-label="${take}: ${t}">${take}</button>` : ''}${time(id)}</p></div>
      <div class="ch-acts"><button class="btn small${id === x.next ? '' : ' tint'}" data-act="start" data-ch="${id}" ${S.running ? 'disabled title="A session is already running"' : ''} aria-label="${dn ? 'Revise' : 'Study'} ${t}">${dn ? 'Revise' : 'Study'}</button>
        <button class="btn small plain" data-act="st-practice" data-ch="${id}" ${!n ? 'disabled' : test ? 'disabled title="Finish the test first"' : ''} aria-label="${going ? 'Carry on practising' : 'Practise'} ${t}">${going ? 'Carry on' : 'Practice'}</button></div></li>`;
  }
  function page(cid) {
    const c = SYLLABUS.courses.find(x => x.id === cid), right = rightNow(), st = {}; c.chapters.forEach(ch => { st[ch.id] = mastery(ch.id, right); });
    const all = Object.values(st), sum = k => all.reduce((a, s) => a + s[k], 0), gold = all.filter(s => s.live).length, done = c.chapters.filter(ch => R.isDone(ch.id)).length;
    const up = R.upNext(), first = c.chapters.find(ch => !R.isDone(ch.id)), x = { st, next: up && up.startsWith(cid + '-') ? up : first ? first.id : null };
    return `<div class="st-course" style="--hue:${Study.hue(cid)}"><header class="page-head"><button class="link back" data-go="study">${icon('back')}Study</button><h1>${esc(c.name)}</h1>
      <div class="cp-bar" aria-hidden="true">${c.chapters.map(ch => { const s = st[ch.id]; return `<i title="Ch ${ch.n}, ${esc(ch.title)}"><u style="width:${s.live || R.isDone(ch.id) ? 100 : s.n ? s.right / s.n * 100 : 0}%"></u></i>`; }).join('')}</div>
      <p class="cp-sum"><span><b>${done}</b> of ${c.chapters.length} chapters done</span>${gold ? `<span><b>${gold}</b> mastered</span>` : ''}<span><b>${fmt(sum('right'))}</b> of ${fmt(sum('n'))} questions right</span></p></header>
    <section class="card cp-list" data-stars><ul class="chapters">${c.chapters.map(ch => row(ch, x)).join('')}</ul></section></div>`;
  }

  Object.assign(App.ACT, { 'st-practice': a => practise(a.dataset.ch), 'st-test': a => { App.closeModal(); intro(a.dataset.ch); }, 'mt-go': a => start(a.dataset.ch), 'st-star': a => starModal(a.dataset.ch), 'st-time': a => a.focus() });
  const prev = App.afterRender;
  App.afterRender = () => { prev && prev(); STAR.scan(); };
  window.Chapters = { page, result, mastery };
})();

/* store.js — the single state object `S`, saved in this browser (IndexedDB).
   js/cloud.js syncs it between devices; js/merge.js combines two versions by id. */
(function () {
  const KEY = 'sd.state';
  const VERSION = 7;

  const pad = n => String(n).padStart(2, '0');
  const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parse = ds => { const [y, m, d] = ds.split('-').map(Number); return new Date(y, m - 1, d); };
  const today = () => dstr(new Date());
  const addDays = (ds, n) => { const d = parse(ds); d.setDate(d.getDate() + n); return dstr(d); };
  const weekday = ds => parse(ds).getDay();            // 0 = Sunday
  const dayOf = ms => dstr(new Date(ms));               // a session belongs to the day it started
  const uid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  SYLLABUS.all = SYLLABUS.courses.slice();   // every course, electives included

  function blank() {
    // every chapter starts not done: a fresh start (or Start over) is clean; syllabus seeds are history only
    const chapters = {};
    (SYLLABUS.all || SYLLABUS.courses).forEach(c => c.chapters.forEach(ch => { chapters[ch.id] = { done: false }; }));
    const progress = null;
    return {
      v: VERSION,
      profile: { name: '' },
      settings: {
        defaultTarget: 240,          // minutes; raising applies from the next day
        performanceTarget: 600,      // Performance Day timer
        sundayPerformance: true,     // every Sunday is a Performance Day unless excluded
        theme: 'auto',
        sky: { atmosphere: 'golden', season: 'auto', weather: 'clear' },
        practice: { feedback: 'each' },  // 'each' | 'end'
        draftsOn: { drafting: true },    // draft drills per subject (Settings → Advanced); only DPA to begin with
        elective: { p4: 'ifsca' },       // Group 1 Paper 4 elective shown in the app: 'ifsca' | 'csr' (Settings → Study day)
        study: {}                    // Study page: cover (data URL), coverY, quote, perf (picture)
      },
      // per day: { target, reduced, performance: true|false (unset = default rule), mcq, mcqIds[], mix, written:{ [questionId]: marks }, drafts:{ [draftId]: questions it counted as } }
      days: {},
      // { id, start, end, chapterId, kind: 'study'|'revision', productivity: 0–10 }; automatic ones (js/auto.js): kind 'practice'|'review', auto, subj, acc, pace, n, ref
      sessions: [],
      plan: [],                      // Study scheduler: { id, day, chapterId }
      running: null,                 // { id, start, chapterId, prompt: null|'asked'|'ok', askedAt }
      chapters,                      // chapterId -> { done }
      topics: {},                    // topicId -> { readAt }
      review: {},                    // questionId -> { added, wrong, from }
      attempts: [],                  // practice answers
      extras: {},                    // day -> { learn: secs, practice: secs }
      xp: 0,
      ach: {},                       // achievementId -> unlockedAt
      written: {},                   // past questions: questionId -> { tries: [{ at, marks, of, got, secs, text }], draft } (js/papers.js)
      drafts: {},                    // draftId -> { tries: [{ at, lv, pct, el, kw }] } (js/drafts.js)
      tests: [],                     // Mastered tests: { id, at, day, mt: 'full'|'new', chapterId, n, correct, known, dur } (js/mastery.js)
      skips: {},                     // questionId -> when it was last left unanswered in a chapter's Practice or test
      practice: null,                // the set on screen (js/practice.js): kept, so a reload or another device can carry on
      paused: {},                    // chapterId -> its paused Mastered test
      writing: null,                 // the past question or draft being written: { id, route, ch, start } (js/auto.js)
      lastChapter: progress,
      startedOn: today()             // days before this are never judged
    };
  }

  // [fromVersion, upgrade(state) -> state] — one list, run in order
  const MIGRATIONS = [
    // v1 → v2: undo the first seeds (chapters marked done without a doneAt), so a reset start is clean
    [1, o => {
      const seeded = new Set(SYLLABUS.courses.flatMap(c => c.chapters.filter(ch => ch.seed === 'done').map(ch => ch.id)));
      Object.entries(o.chapters || {}).forEach(([id, c]) => { if (c && c.done && !c.doneAt && seeded.has(id)) c.done = false; });
      if ((o.lastChapter && seeded.has(o.lastChapter)) || !(o.sessions || []).length) o.lastChapter = null;
      o.v = 2; return o;
    }],
    // v2 → v3: Liquid Glass removed: drop its settings and the background picture
    [2, o => { const s = o.settings || {}; delete s.glass; delete s.lgx; if (s.study) delete s.study.glassBg; o.v = 3; return o; }],
    // v3 → v4: Orange became an accent over Light/Dark
    [3, o => { const s = o.settings || {}; if (s.theme === 'orange') { s.theme = s.orangeMode === 'night' ? 'dark' : s.orangeMode === 'day' ? 'light' : 'auto'; s.accent = 'orange'; } delete s.orangeMode; o.v = 4; return o; }],
    // v4 → v5: Orange accent and the Performance Day theme removed
    [4, o => { const s = o.settings || {}; delete s.accent; delete s.perfTheme; o.v = 5; return o; }],
    // v5 → v6: draft drills keep their attempts (18 Dec 2026)
    [5, o => { o.drafts = o.drafts || {}; o.v = 6; return o; }],
    // v6 → v7: draft drills only for DPA unless switched on in Settings → Advanced
    [6, o => { o.settings = o.settings || {}; o.settings.draftsOn = o.settings.draftsOn || { drafting: true }; o.v = 7; return o; }]
  ];

  const upgrade = o => { MIGRATIONS.forEach(([v, fn]) => { if (o.v === v) o = fn(o); }); return o; };

  /* ---------- where it is kept ----------
     IndexedDB `sd.progress` holds one record { seq, data, tag }: data = the progress as text, seq goes up with every save,
     tag = the online version it includes (js/cloud.js), saved together with the progress so the two can never disagree.
     localStorage `sd.last` is a spare copy, written when the page closes with a save under way or when IndexedDB refuses one.
     localStorage `sd.look` = theme, size, motion and sidebar, read by index.html before the first paint. */
  const LAST = 'sd.last', LOOK = 'sd.look';
  const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    const r = indexedDB.open('sd.progress', 1), fail = e => { dbp = null; no(e); }, late = setTimeout(() => fail(new Error('slow')), 8000);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => { clearTimeout(late); r.result.onclose = () => { dbp = null; }; ok(r.result); }; r.onerror = () => { clearTimeout(late); fail(r.error); };
  }));
  // fn(store, fail) runs inside one transaction; resolves once it is really on the disk
  const tx = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => {
    const t = d.transaction('kv', mode), out = {}; let err = null;
    t.oncomplete = () => ok(out.v); t.onabort = t.onerror = () => no(err || t.error);
    fn(t.objectStore('kv'), out, e => { err = e; t.abort(); });
  }); };
  const readRec = () => tx('readonly', (s, out) => { const r = s.get('state'); r.onsuccess = () => { out.v = r.result || null; }; });

  const ONLINE = {};                // no news about the tag
  let seq = 0, seen = null, tag = null, nextTag = ONLINE;   // the record as this tab last read or wrote it
  let timer = null, dirty = false, hot = false, chain = Promise.resolve(), failed = false, fresh = false;
  const parseState = text => upgrade(JSON.parse(text));
  const filled = o => { const b = blank(); o.settings = Object.assign(b.settings, o.settings || {}); return Object.assign(b, o); };
  const xp = id => window.App && App.achXp ? App.achXp(id) : 0;

  const SAMPLE = !!window.SAMPLE;     // demo.js: made-up progress, never read from or written to this browser
  async function load() {
    let rec = null, bad = [], move = false;
    if (!SAMPLE) try { rec = await readRec(); } catch (e) {}
    const read = text => { try { return parseState(text); } catch (e) { bad.push(text); return null; } };
    let o = rec && read(rec.data);
    if (rec) { seq = rec.seq; tag = o ? rec.tag : null; }
    // the old place, before 27 Dec 2026 (or a tab still running the older version)
    const old = ls.get(KEY), was = old && read(old);
    if (was) { if (!o) { try { const c = JSON.parse(ls.get('sd.cloud')) || {}; if (c.baseRev != null) tag = { rev: c.baseRev, uid: c.uid }; } catch (e) {} } o = o ? Merge.states(null, was, o, xp) : was; }
    // the spare copy: newer than the record, unless another tab saved after it
    let last = null; try { last = JSON.parse(ls.get(LAST)); } catch (e) {}
    const spare = last && read(last.data);
    if (spare) { if (!o || !rec || last.seq === rec.seq) { o = spare; tag = last.tag; } else if (last.data !== rec.data) o = Merge.states(null, spare, o, xp); }
    move = !!(was || spare);
    if (bad.length) { try { await tx('readwrite', s => bad.forEach((t, i) => s.put(t, 'unreadable-' + Date.now() + '-' + i))); } catch (e) {} }   // never thrown away
    fresh = !o;
    window.S = filled(o || {});
    if (!S.chapters) S.chapters = {};
    SYLLABUS.all.forEach(c => c.chapters.forEach(ch => { if (!S.chapters[ch.id]) S.chapters[ch.id] = { done: false }; }));
    seen = JSON.stringify(window.S);
    applyElectives();
    if (move) { dirty = true; write(); }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}   // ask the browser not to clear it
  }

  // another tab saved since this one last looked: join both, so neither tab undoes the other
  const join = rec => { Merge.pour(window.S, Merge.states(JSON.parse(seen), Merge.copy(window.S), parseState(rec.data), xp)); };
  const tell = window.BroadcastChannel && !window.SAMPLE ? new BroadcastChannel('sd.state') : null;
  const spareCopy = () => ls.set(LAST, JSON.stringify({ seq, tag: nextTag === ONLINE ? tag : nextTag, data: JSON.stringify(window.S) }));

  function status(ok) { if (failed === !ok) return; failed = !ok; dispatchEvent(new CustomEvent('sd-save', { detail: ok })); }
  const write = () => (chain = chain.then(async () => {
    if (Store.hold || !dirty) return;
    clearTimeout(timer); timer = null;
    let put = null;
    try {
      await tx('readwrite', (s, out, fail) => { const r = s.get('state'); r.onsuccess = () => { try {
        const rec = r.result;
        if (rec && rec.seq !== seq) { join(rec); if (nextTag === ONLINE) tag = rec.tag; }
        put = { seq: Math.max(seq, rec ? rec.seq : 0) + 1, data: JSON.stringify(window.S), tag: nextTag === ONLINE ? tag : nextTag };
        // joined: what is on the disk is now part of S, even if this save fails
        if (rec && rec.seq !== seq) { seq = rec.seq; seen = rec.data; }
        put.sent = nextTag; dirty = false; const { sent, ...keep } = put; s.put(keep, 'state');
      } catch (e) { fail(e); } }; });
      seq = put.seq; seen = put.data; tag = put.tag; if (nextTag === put.sent) nextTag = ONLINE;
      ls.del(LAST); ls.del(KEY); look(); if (tell) tell.postMessage(seq);
      status(true);
      if (hot) { hot = false; dispatchEvent(new Event('sd-saved')); }   // js/cloud.js and js/rivalry.js pass it on at once
    } catch (e) {
      dirty = true; clearTimeout(timer); timer = setTimeout(write, 30000);   // try again by itself
      const kept = spareCopy();
      if (kept) { seen = JSON.stringify(window.S); look(); }
      status(kept);
    }
  }));
  function look() { const { theme, size, motion, side } = S.settings; ls.set(LOOK, JSON.stringify({ settings: { theme, size, motion, side } })); }

  // quiet: a running count (seconds read), which can wait for the next sync
  function save(quiet) { dirty = true; if (quiet !== 'quiet') hot = true; clearTimeout(timer); timer = setTimeout(write, 300); }
  // write at once; wait for it before a reload
  function flush() { dirty = hot = true; return write(); }
  // the progress as it is on the disk, with whatever was waiting and whatever another tab saved
  async function settle() {
    if (dirty) { await write(); if (failed) throw new Error('not saved'); }
    else { await chain; await pull(); }
    return JSON.parse(seen);
  }
  async function pull() {
    let rec = null; try { rec = await readRec(); } catch (e) {}
    if (rec && rec.seq !== seq) { join(rec); seq = rec.seq; seen = rec.data; tag = rec.tag; }
  }
  if (tell) tell.onmessage = () => { chain = chain.then(pull).catch(() => {}); };
  // a combined version from js/cloud.js: into S at once, onto the disk with its tag
  function take(o, t) { Merge.pour(window.S, Object.assign(blank(), Merge.copy(o))); return mark(t); }
  async function mark(t) { nextTag = t; dirty = true; await write(); if (failed) throw new Error('not saved'); }

  // leaving: the save may not finish in time, so keep a spare copy as well
  const leaving = () => { if (window.S && dirty && !Store.hold) { spareCopy(); write(); } };
  addEventListener('pagehide', leaving);
  document.addEventListener('visibilitychange', () => { if (document.hidden) leaving(); });

  // electives: keep only the chosen course of each elective paper; the rest of the app reads SYLLABUS.courses
  function applyElectives() {
    const pick = (S.settings.elective = Object.assign({ p4: 'ifsca' }, S.settings.elective || {}));
    const off = new Set();
    Object.entries(SYLLABUS.electives || {}).forEach(([p, ids]) => ids.forEach(id => { if (id !== (pick[p] || ids[0])) off.add(id); }));
    SYLLABUS.courses = SYLLABUS.all.filter(c => !off.has(c.id));
  }
  window.Store = { save, flush, today, addDays, weekday, dayOf, dstr, parse, uid, VERSION, blank, upgrade, settle, take, mark, hold: SAMPLE,
    text: () => seen, get tag() { return nextTag === ONLINE ? tag : nextTag; }, get fresh() { return fresh; }, get failed() { return failed; } };
  Store.ready = load();   // index.html starts the rest of the app once this is done
})();

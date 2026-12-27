/* cloud.js — Settings → Your progress: download it as a file, and Continue with Google to sync between devices.
   Changes go up, the other devices' changes come down, and js/merge.js combines them by id.
   Login details live in their own key (sd.cloud), so they are never part of the progress or of the download.
   The key in js/prime.js is Supabase's publishable key: it is meant to be public, and opens nothing without a login. */
(function () {
  const URL_ = (window.PRIME || {}).url || '', PUB = (window.PRIME || {}).key || '';   // js/prime.js
  const SITE = (window.PRIME || {}).site || '', CK = 'sd.cloud', PK = 'sd.cloud.pkce', EVERY = 5 * 60000;
  const { esc, icon, toast } = App.h;
  const web = location.protocol !== 'file:' && !!URL_ && !window.SAMPLE;

  // { uid, email, access, refresh, exp, epoch, dev, n, sync, at, stop } — dev, n: this browser's name and upload number.
  // The online version last combined here is Store.tag { rev, uid }: it is saved in one piece with the progress itself
  const get = () => { try { return JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { return {}; } };
  const put = p => { const c = Object.assign(get(), p); localStorage.setItem(CK, JSON.stringify(c)); return c; };
  const baseRev = () => { const t = Store.tag; return t && t.uid === get().uid ? t.rev : null; };
  const tagOf = rev => ({ rev, uid: get().uid });

  // only to recognise a copy sent by the first version of this file
  function hash(s) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return s.length + ':' + (b >>> 0).toString(36) + (a >>> 0).toString(36);
  }
  const print = o => hash(Merge.str(o));

  /* ---------- talking to the backend ---------- */
  async function post(path, body, token) {
    const r = await fetch(URL_ + path, { method: 'POST', headers: { apikey: PUB, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => null);
    if (!r.ok) { const e = new Error((j && (j.message || j.msg || j.error_description)) || 'HTTP ' + r.status); e.status = r.status; throw e; }
    return j;
  }
  function keep(t) { return put({ access: t.access_token, refresh: t.refresh_token, exp: Date.now() + t.expires_in * 1000 }); }
  const token = () => navigator.locks ? navigator.locks.request('sd.login', fresh) : fresh();   // two tabs never use the same refresh key
  async function fresh() {
    const c = get(); if (!c.refresh) throw Object.assign(new Error('logged out'), { out: true });
    if (c.exp - Date.now() > 60000) return c.access;
    try { return keep(await post('/auth/v1/token?grant_type=refresh_token', { refresh_token: c.refresh })).access; }
    catch (e) { if (e.status >= 400 && e.status < 500 && e.status !== 429) { put({ access: null, refresh: null }); e.out = true; } throw e; }
  }
  const rpc = async (fn, args) => post('/rest/v1/rpc/' + fn, args || {}, await token());

  /* ---------- login: Google, with a one-time proof (PKCE) that only this browser holds ---------- */
  const b64 = u8 => btoa(String.fromCharCode(...u8)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function login() {
    const v = b64(crypto.getRandomValues(new Uint8Array(48)));
    const ch = b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))));
    localStorage.setItem(PK, v); await Store.flush();
    location.href = URL_ + '/auth/v1/authorize?' + new URLSearchParams({ provider: 'google', redirect_to: location.origin + location.pathname, code_challenge: ch, code_challenge_method: 's256', prompt: 'select_account' });
  }
  async function back() {   // returning from Google
    const q = new URLSearchParams(location.search), code = q.get('code'), v = localStorage.getItem(PK);
    if (!v || !(code || q.get('error'))) return;
    localStorage.removeItem(PK); history.replaceState(null, '', location.pathname);
    if (!code) return Login.note(/not registered/i.test(q.get('error_description') || '') ? 'not registered' : 'Google login was not finished. Please try again.');
    busy = 'Logging in…'; draw();
    try {
      const t = await post('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: v });
      const was = get().uid;
      if (was && was !== t.user.id) { Merge.pour(window.S, Store.blank()); await Store.flush(); App.go('today'); }   // someone else on this browser: their progress is their own, and stays online
      if (was !== t.user.id) { localStorage.removeItem(CK); await kv('readwrite', s => s.clear()); }   // another account: forget what was sent before
      keep(t); put({ uid: t.user.id, email: t.user.email, stop: get().stop === 'locked' ? 'locked' : null });   // only the backend opens a locked app
    } catch (e) { busy = ''; return Login.note('Login did not work. Please try again.'); }
    busy = ''; draw();
  }
  function logout(quiet) {
    const a = get().access; put({ access: null, refresh: null }); draw(); if (!quiet) { toast('Logged out. Your progress here is unchanged.'); Login.check(); }
    if (a) fetch(URL_ + '/auth/v1/logout?scope=local', { method: 'POST', headers: { apikey: PUB, Authorization: 'Bearer ' + a } }).catch(() => {});
  }

  /* ---------- sync ---------- */
  // these belong to the device (Settings → Comfort, and the sidebar), so they are never shared
  const OWN = ['theme', 'size', 'motion', 'side'];
  const shared = o => { o = Merge.copy(o); OWN.forEach(k => { if (o.settings) delete o.settings[k]; }); delete o.sync; return o; };

  // what both sides last agreed on is kept in IndexedDB: it is as big as the progress, and localStorage is small
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('sd.cloud', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => { dbp = null; no(r.error); }; }));
  const kv = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('kv', mode), r = fn(t.objectStore('kv')); t.oncomplete = () => ok(r && r.result); t.onerror = t.onabort = () => no(t.error); }); };
  const recall = k => kv('readonly', s => s.get(k)), store = (k, v) => kv('readwrite', s => s.put(v, k));
  const forget = keepRev => kv('readwrite', s => { const r = s.getAllKeys(); r.onsuccess = () => r.result.forEach(k => { if (/^base/.test(k) && k !== 'base' + keepRev) s.delete(k); }); });

  const local = () => Store.settle();   // what is saved in this browser; stops the sync if it cannot be saved
  const stopped = why => { put({ stop: why === 'locked' ? 'locked' : 'paused' }); };   // locked: a fall in Rivalry, see js/lock.js

  // the online version is newer: combine it with this browser's
  async function combine(c, rev, theirs, joining) {
    if ((theirs.v || 0) > Store.VERSION) throw Object.assign(new Error('old app'), { old: true });
    const at = baseRev(); let base = at != null ? await recall('base' + at) : null;
    const pend = await recall('pend');
    if (pend && theirs.sync && theirs.sync[c.dev] === pend.n) base = pend.data;      // it already holds our last upload, whose reply was lost
    if (!base && c.sent && print(theirs) === c.sent) base = theirs;                    // sent by the first version of this file
    theirs = Store.upgrade(theirs); const sync = theirs.sync || {}, online = shared(theirs);
    await store('base' + rev, online);
    await local();
    // from here to Store.take nothing waits, so nothing answered meanwhile is missed
    const now = Merge.copy(window.S), mine = shared(now);
    if (base) { base = Store.upgrade(shared(base)); if (mine.startedOn > base.startedOn && mine.wiped === base.wiped) base = null; }   // this browser's progress was lost, not deleted
    const out = Merge.states(base, mine, online, App.achXp, joining), elective = JSON.stringify((S.settings || {}).elective);
    const changed = !Merge.eq(out, mine);
    if (changed) { const full = Merge.copy(out); full.settings = full.settings || {}; OWN.forEach(k => { if (now.settings && now.settings[k] !== undefined) full.settings[k] = now.settings[k]; }); await Store.take(full, tagOf(rev)); }
    else await Store.mark(tagOf(rev));
    put({ open: false, sync, sent: null });
    forget(rev).catch(() => {});
    if (changed) refresh(elective !== JSON.stringify(S.settings.elective));
  }
  // show what arrived, unless that would disturb what is on screen
  function refresh(reload) {
    const el = document.activeElement, w = App.where().view;
    if (document.querySelector('#modal.open') || (el && /INPUT|TEXTAREA|SELECT/.test(el.tagName)) || el && el.isContentEditable || !['today', 'study', 'dashboard', 'achievements', 'settings'].includes(w)) return;
    if (reload) Store.flush().then(() => location.reload()); else App.render();
  }

  let busy = '', failed = '', running = null, lastPull = 0, pull = false;
  async function sync() {
    let c = get(), joining = false;
    if (!c.refresh || c.stop === 'paused' || !HOST.joined()) return;
    if (!c.dev) c = put({ dev: Store.uid('d') });
    if (c.epoch == null) { await rpc('rv_join', { p_app: 'cspro', p_name: String(S.profile.name || '').trim().slice(0, 40) || 'Learner' }); joining = true; }
    for (let i = 0; i < 5; i++) {
      const mine = shared(await local()); let rev = baseRev(); c = get();
      const base = rev != null ? await recall('base' + rev) : null;
      const clean = base && Merge.eq(mine, base);
      if (!base || clean || c.open || pull) {   // pull: another device has just sent something
        pull = false;   // nothing new here, or the last upload was never answered: look at the online version first
        const g = await rpc('rv_load_progress'); lastPull = Date.now();
        if (g.locked) return stopped('locked');
        if (c.epoch != null && g.epoch !== c.epoch) return stopped();
        put({ epoch: g.epoch, stop: null });
        if (g.data && g.rev !== rev) { await combine(get(), g.rev, g.data, joining); joining = false; continue; }
        put({ open: false });
        if (g.data && clean) return put({ at: Date.now() });
        if (g.data && !base) { await combine(get(), g.rev, g.data, joining); continue; }   // the base was lost
        c = get(); if (!g.data) rev = 0;
      }
      const n = (c.n || 0) + 1; put({ n }); await store('pend', { n, data: mine }); put({ open: true });
      let r;
      try { r = await rpc('rv_save_progress', { p_data: { ...mine, sync: { ...(c.sync || {}), [c.dev]: n } }, p_rev: rev, p_epoch: c.epoch }); }
      catch (e) { if (e.message === 'locked') return stopped('locked'); throw e; }
      if (r.ok) { await store('base' + r.rev, mine); await Store.mark(tagOf(r.rev)); put({ open: false, at: Date.now(), sent: null, stop: null }); forget(r.rev).catch(() => {}); if (Merge.eq(shared(await local()), mine)) return; continue; }
      if (r.why !== 'newer' || !r.data) return stopped();
      await combine(get(), r.rev, r.data, joining);
    }
  }
  function copy(asked) {
    if (!web || running) return running;
    const go = async () => {
      try { await sync(); failed = ''; if (asked) { const c = get(); toast(c.stop ? 'Sync is paused' : 'Everything is in sync', c.stop ? 'close' : 'check'); } }
      catch (e) { failed = e.old ? 'old' : e.out ? '' : 'net'; if (e.out) Login.check(); if (asked) toast(e.out ? 'Please log in again' : e.old ? 'Refresh the page first' : 'Could not sync just now', 'close'); }
    };
    if (asked) { busy = 'Syncing…'; draw(); }
    // one tab at a time
    return running = (navigator.locks ? navigator.locks.request('sd.cloud', go) : go()).finally(() => { running = null; busy = ''; draw(); live.check(); if (lock) lock.check(); });
  }

  /* ---------- live ----------
     A change goes up 2.5 seconds after the last one, and another device's change comes down when the backend says so (js/live.js).
     The whole progress travels each time, so with a big one both wait longer: about 10 seconds for each MB. */
  const pace = () => Math.max(2500, Math.min(60000, (Store.text() || '').length / 100));
  let upT = 0, first = 0;
  function soon() {
    if (!web || !get().refresh || get().stop) return;
    const now = Date.now(); if (!upT) first = now;
    clearTimeout(upT); upT = setTimeout(() => { upT = 0; if (running) running.then(soon); else copy(); }, Math.max(0, Math.min(pace(), first + 4 * pace() - now)));   // someone answering without a break is not kept waiting for ever
  }
  addEventListener('sd-saved', soon);
  let downT = 0;
  const live = Live({ url: URL_, key: PUB, token, topics: () => { const c = get(); return web && c.refresh && !c.stop && c.epoch != null ? ['progress:' + c.uid] : []; },
    on: (n, d) => {   // our own upload is announced too: nothing to fetch then
      if (document.hidden || downT) return;     // a hidden tab looks when it is opened
      downT = setTimeout(() => { downT = 0; const go = () => { if (!d || d.rev == null || d.rev !== baseRev()) { lastPull = 0; pull = true; copy(); } }; if (running) running.then(go); else go(); }, d ? Math.max(200, pace() - 2500) : 200);
    } });

  /* ---------- closed after a fall in Rivalry (js/lock.js) ---------- */
  const lock = web && RivalryLock({ app: 'Catalyst', locked: () => get().stop === 'locked', out: () => !get().refresh, busy: () => !!S.running, rpc, login,
    opened: () => { put({ stop: null }); toast('Catalyst is open again'); copy(); } });

  /* ---------- download ---------- */
  function download() {
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(window.S)], { type: 'application/json' }));
    a.href = u; a.download = `catalyst-progress-${Store.today()}.json`; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 10000); toast('Progress downloaded');
  }

  /* ---------- Settings card ---------- */
  const row = (t, d, ctl) => `<div class="setrow"><div><b>${t}</b><span>${d}</span></div>${ctl}</div>`;
  const btn = (act, label, cls = 'quiet') => `<button class="btn ${cls} small" data-act="${act}" ${busy ? 'disabled' : ''}>${label}</button>`;
  function status(c) {
    if (busy) return busy;
    if (c.stop === 'paused') return 'Sync is paused. Your progress here is unchanged.';
    if (failed === 'old') return 'This page is an older version of the app. Refresh it to go on syncing.';
    const last = c.at ? `Last synced ${new Date(c.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}.` : 'Not synced yet.';
    return last + (failed ? ' Could not sync just now; it will try again.' : ' Syncs by itself while the app is open.');
  }
  function card() {
    const c = get();
    return `<section class="card" id="cloudCard"><h2>Your progress</h2><p class="muted">Saved in this browser.${URL_ ? ' Log in on each device to study from any of them.' : ''}</p>
      ${row('Download', 'Every session, test, streak, review and setting in one file.', btn('cl-down', 'Download progress'))}
      ${!URL_ ? '' : !web ? row('Sync', 'Google login works on the web address only. Progress saved there is separate from this file’s.', `<a class="btn quiet small" href="${SITE}">Open the web address</a>`)
        : c.refresh ? row('Sync', `<span id="cloudMsg" aria-live="polite">${status(c)}</span>`, c.stop === 'paused' ? '' : btn('cl-copy', 'Sync now')) + row('Logged in', esc(c.email), btn('cl-out', 'Log out'))
        : row('Sync', c.uid ? 'Logged out. Log in to go on syncing.' : 'Log in with the same Google account on every device. Their progress is combined.', btn('cl-in', busy || 'Continue with Google', ''))}
    </section>`;
  }
  function draw() { const n = document.getElementById('cloudCard'); if (n) n.outerHTML = card(); }

  Object.assign(App.ACT, { 'cl-down': download, 'cl-in': login, 'cl-out': () => logout(), 'cl-copy': () => copy(true) });
  // js/rivalry.js: the account's id, once this browser's progress is in step with the online one
  const ready = () => { const c = get(); return web && c.refresh && !c.stop && c.at ? c.uid : null; };
  window.Cloud = { card, copy, rpc, ready, me: get, token, login, logout };
  // a save that failed stays on screen until one works again
  const warn = () => {
    const n = document.getElementById('unsaved'); if (!Store.failed) return n && n.remove(); if (n) return;
    document.body.insertAdjacentHTML('beforeend', '<div id="unsaved" class="unsaved" role="alert"><p><b>Your latest work is not saved.</b> This browser has no room or refused the save. Keep this page open, download your progress, then free some space on this device.</p><button class="btn small" data-act="cl-down">Download progress</button></div>');
  };
  addEventListener('sd-save', warn);
  window.Cloud.start = async () => {   // called from index.html after App.boot
    warn();
    if (!web) return;
    if (Store.fresh && get().dev) put({ sent: null, dev: null });   // lost, not deleted: bring it back rather than empty the other devices
    await back(); if (get().refresh) Login.check(); copy();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
    let was = Store.text();   // changes go up within a minute; the others' changes are looked for every five
    live.check();
    setInterval(() => { live.check(); const now = Store.text(); if (now !== was || Date.now() - lastPull > EVERY) { was = now; copy(); } }, 60000);
    document.addEventListener('visibilitychange', () => setTimeout(() => copy(), document.hidden ? 400 : 0));
  };
})();

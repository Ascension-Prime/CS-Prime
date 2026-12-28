/* login.js: the login page, the page for an address that is not registered, and the joining page.
   It covers the app until someone is logged in and has joined. What differs between the apps is in HOST (host.js).
   prime.js without an address: on this computer (localhost) the button opens the app without an account, so the pages can be tried;
   anywhere else nobody gets in.
   The backend answers rv_load_progress with 'not registered' (not on the list) or 'not a member' (on the list, joining for the first time). */
window.Login = (() => {
  const H = window.HOST, LIVE = !!(window.PRIME || {}).url, HERE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname), IN = 'prime.in';
  const BASE = document.currentScript.src.replace(/[^/]*$/, '');
  if (window.SAMPLE) return { check() {}, note() {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const G = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

  /* the app's own mark, with its light flowing through it */
  const M = {
    asc: { box: '60 125 392 350', top: 110, bot: 480, w: 86, d: '<path d="M112 430 C 150 300, 196 168, 256 168 C 316 168, 362 300, 400 430"/>', c: [[0, '#4c1d95'], [.25, '#7c3aed'], [.5, '#c4b5fd'], [.72, '#e9a8f5'], [1, '#4c1d95']] },
    cat: { box: '18 112 470 288', top: 100, bot: 405, w: 62, d: '<path d="M238 186 A104 104 0 1 0 238 326"/><path d="M436 186 C 424 160, 400 150, 376 150 C 342 150, 318 172, 318 200 C 318 232, 344 244, 377 254 C 412 264, 438 278, 438 312 C 438 342, 412 362, 378 362 C 352 362, 326 350, 316 322"/>', c: [[0, '#0B2C73'], [.18, '#16519F'], [.36, '#37A0D9'], [.5, '#A9EEE9'], [.62, '#63D0F7'], [.78, '#1CB2C0'], [.9, '#16519F'], [1, '#0B2C73']] }
  }[H.look];
  const shift = l => (1 - l) * (M.bot - M.top + 60);
  const mark = l => `<div class="lg-mark" aria-hidden="true"><svg viewBox="${M.box}"><defs>
    <linearGradient id="lg-flow" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="repeat">${M.c.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="320 0" dur="9s" repeatCount="indefinite"/></linearGradient>
    <linearGradient id="lg-sheen" x1="0" y1="${M.top + 15}" x2="0" y2="${M.bot}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="lg-soft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".13" stop-color="#fff"/></linearGradient>
    <g id="lg-p" fill="none" stroke-width="${M.w}" stroke-linecap="round" stroke-linejoin="round">${M.d}</g>
    <mask id="lg-lit" maskUnits="userSpaceOnUse" x="0" y="0" width="520" height="560"><rect class="lg-level" x="0" y="${M.top - 60}" width="520" height="${M.bot - M.top + 80}" fill="url(#lg-soft)" style="transform:translateY(${shift(l)}px)"/></mask></defs>
    <use href="#lg-p" style="stroke:var(--ldead)"/><g mask="url(#lg-lit)"><use href="#lg-p" stroke="url(#lg-flow)"/><use href="#lg-p" stroke="url(#lg-sheen)"/></g></svg></div>`;

  let box = null, at = '', why = '', asking = false;
  const q = s => box.querySelector(s), me = () => window.Cloud ? Cloud.me() : {}, err = () => `<p class="lg-err" role="alert">${esc(why)}</p>`;
  const SC = {
    login: () => `<h1 tabindex="-1">${H.line}</h1><p>Log in with the Google account you registered.</p>${why ? err() : ''}<div class="lg-acts"><button class="lg-btn g" data-lg="login"${LIVE || HERE ? '' : ' disabled'}>${G}<span>Continue with Google</span></button><button class="lg-btn soft" data-lg="tour">Look around first</button></div>${LIVE || HERE ? '' : '<p class="lg-small">Login isn’t open yet.</p>'}`,
    wait: () => '<h1 tabindex="-1">One moment.</h1><p role="status">Logging in…</p>',
    off: () => '<h1 tabindex="-1">No connection.</h1><p>Your account couldn’t be opened. Check the internet and try again.</p><div class="lg-acts"><button class="lg-btn" data-lg="again">Try again</button></div>',
    no: () => `<h1 tabindex="-1">This email isn’t registered.</h1><p>${me().email ? `<strong>${esc(me().email)}</strong>` : 'This address'} doesn’t have access to ${H.name}. If you registered with another address, log in with that one.</p><div class="lg-acts"><button class="lg-btn" data-lg="other">Use another account</button></div><p class="lg-small">To register, contact the person who invited you.</p>`,
    join: () => `<h1 tabindex="-1">This is strict, on purpose.</h1><ul class="lg-rules"><li><b>You get five hearts a month.</b><span>${H.miss}</span></li><li><b>Run out, and you’re locked out.</b><span>Three blank days in a month do the same. Your progress is deleted and can’t be returned.</span></li><li><b>Coming back means starting again.</b><span>Unlocking needs a paid renewal, and you begin from zero.</span></li></ul>
      <form novalidate><label class="f" for="lg-nm">Your name</label><input type="text" id="lg-nm" autocomplete="off" maxlength="40"><p class="lg-err" role="alert"></p><label class="lg-tick"><input type="checkbox" id="lg-ok"><span>I understand that my progress is deleted if I run out of hearts.</span></label><div class="lg-acts"><button class="lg-btn">Begin</button></div></form>`
  };
  function show(k) {
    if (box && at === k && k !== 'login') return;
    const first = !box, l = k === 'no' ? 0 : k === 'wait' || k === 'off' ? .5 : 1;
    if (first) {
      box = document.createElement('div'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', `Log in to ${H.name}`);
      box.innerHTML = `<div class="lg-name">${H.name}</div>${mark(l)}<div class="lg-copy"></div>`;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) q('.lg-mark svg').pauseAnimations();
      box.addEventListener('click', click); box.addEventListener('submit', join);
      document.body.appendChild(box); document.documentElement.classList.add('lg-on');
    }
    at = k; box.className = `lg ${H.look}${k === 'join' ? ' long' : ''}`; q('.lg-copy').innerHTML = SC[k](); q('.lg-copy').scrollTop = 0; q('.lg-level').style.transform = `translateY(${shift(l)}px)`;
    behind(true); q('h1').focus({ preventScroll: true });
  }
  // nothing behind the page can be reached
  const behind = on => [...document.body.children].forEach(n => { if (n === box || /^(SCRIPT|STYLE|LINK)$/.test(n.tagName)) return; if (on && !n.inert) { n.inert = true; n.dataset.lg = ''; } else if (!on && 'lg' in n.dataset) { n.inert = false; delete n.dataset.lg; } });
  function hide() {
    if (!box) return;
    behind(false); document.documentElement.classList.remove('lg-on'); const b = box; box = null; at = why = ''; b.classList.add('bye'); setTimeout(() => b.remove(), 500);
  }
  async function click(e) {
    const b = e.target.closest('[data-lg]'); if (!b || b.disabled) return;
    const a = b.dataset.lg; why = '';
    if (a === 'login' && !LIVE) { localStorage.setItem(IN, '1'); return check(); }
    if (a === 'login') { b.disabled = true; b.lastChild.textContent = 'Opening Google…'; try { if (!await ready()) return note('Login isn’t open yet.'); await Cloud.login(); } catch (x) { note('Google login could not be opened. Please try again.'); } return; }
    if (a === 'other') { Cloud.logout(true); return Cloud.login(); }
    if (a === 'again') { show('wait'); return check(); }
    if (a === 'tour') { b.disabled = true; if (!window.Demo) await new Promise(ok => { const s = document.createElement('script'); s.src = BASE + 'demo.js'; s.onload = s.onerror = ok; document.head.appendChild(s); }); b.disabled = false; if (window.Demo) Demo.open(box); else note('The sample could not be opened. Check the internet and try again.'); }
  }
  // is Google login switched on in the backend?
  const ready = async () => { const r = await fetch(PRIME.url + '/auth/v1/settings', { headers: { apikey: PRIME.key } }); if (!r.ok) throw new Error('HTTP ' + r.status); return !!((await r.json()).external || {}).google; };
  function join(e) {
    e.preventDefault(); const n = q('#lg-nm').value.trim(), m = q('.lg-err');
    if (!n) { m.textContent = 'Enter your name.'; return q('#lg-nm').focus(); }
    if (!q('#lg-ok').checked) { m.textContent = 'Tick the box to go on.'; return q('#lg-ok').focus(); }
    H.begin(n); if (LIVE) Cloud.copy(); hide();
  }
  async function check() {
    if (!LIVE) return localStorage.getItem(IN) && HERE ? H.joined() ? hide() : show('join') : show('login');
    if (!me().refresh) return show(new URLSearchParams(location.search).has('code') ? 'wait' : 'login');
    if (H.joined()) return hide();
    if (asking || at === 'join') return; asking = true; show('wait');
    try { const g = await Cloud.rpc('rv_load_progress'); if (g.data) { H.begin(H.nameIn(g.data) || 'Learner'); Cloud.copy(); hide(); } else show('join'); }
    catch (x) { x.out ? show('login') : /not a member/.test(x.message) ? show('join') : /not registered/.test(x.message) ? show('no') : show('off'); }
    asking = false;
  }
  // a message on the login page; 'not registered' opens its own page
  function note(t) { if (/not registered/i.test(t)) return show('no'); why = t; show('login'); }
  // before cloud.js is there: is anyone logged in on this browser?
  if (!LIVE) check(); else { let c = {}; try { c = JSON.parse(localStorage.getItem(H.cloud)) || {}; } catch (e) {} if (!c.refresh || !H.joined()) show(new URLSearchParams(location.search).has('code') || c.refresh ? 'wait' : 'login'); }
  return { check, note };
})();

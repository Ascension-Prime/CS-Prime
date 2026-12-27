/* lock.js — after a fall in Rivalry, the study app stays closed until the rival's code is entered here.
   The backend decides everything;
   this only draws the closed page and sends the code. Nothing here changes or deletes progress.
   RivalryLock({ app, locked, out, busy, rpc, login, opened })
     locked: the backend has said this account is locked · out: logged out · busy: a session is running, so the page waits for it to end
     opened: called once the account is open again */
window.RivalryLock = function ({ app, locked, out, busy, rpc, login, opened }) {
  const LEN = 12;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const plain = s => s.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, LEN), groups = s => plain(s).replace(/(.{4})(?=.)/g, '$1-');
  let box = null, drawn = '', info = null, asked = 0, asking = false, sending = false, skew = 0, note = '', wait = 0;
  const q = s => box.querySelector(s), now = () => Date.now() + skew;
  const left = ms => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, p = n => String(n).padStart(2, '0'); return (h ? h + ':' + p(m) : m) + ':' + p(s % 60); };

  const css = `html.rl-on{overflow:hidden}
    .rl{position:fixed;inset:0;z-index:1000;overflow-y:auto;display:grid;place-items:center;padding:32px 20px;background:var(--p-bg,var(--bg));color:var(--p-ink,var(--ink))}
    .rl-in{width:min(420px,100%);text-align:center}
    .rl-in img{width:72px;height:72px;object-fit:contain;margin:0 auto 24px;display:block}
    .rl-in h1{font-size:clamp(28px,6vw,36px);line-height:1.15;letter-spacing:-.03em;margin:0 0 12px;text-wrap:balance}
    .rl-in p{margin:0 0 12px;color:var(--p-muted,var(--muted));text-wrap:pretty}
    .rl-part{margin:20px 0!important;font-size:26px;font-weight:600;letter-spacing:.14em;color:inherit!important;font-variant-numeric:tabular-nums;user-select:all}
    .rl-in form{margin-top:28px;text-align:left}
    .rl-in label{display:block;font-size:14px;font-weight:600;margin-bottom:8px}
    .rl-in form input{width:100%;max-width:none;height:56px;padding:0 12px;text-align:center;font-size:21px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
    .rl-in form input::placeholder{font-weight:400;opacity:.45}
    .rl-in .btn{width:100%;margin-top:12px}
    .rl-msg{min-height:1.5em;margin-top:12px!important;font-size:15px;text-align:center;color:var(--bad)!important}
    .rl-in a{display:inline-block;margin-top:20px;padding:10px;font-size:14px;color:inherit}`;

  function text() {
    const l = info && info.lock, r = esc(info && info.rival && info.rival.name || 'your rival');
    if (out()) return { h: `${app} is locked`, p: 'Log in again to enter the code.', in: true };
    if (!l) return { h: `${app} is locked`, p: 'Connecting to Rivalry…' };
    if (l.kind === 'last') { const s = info.scene || {}; return { h: esc(s.title || 'You have fallen for the last time'), p: esc(s.text || `${app} is locked.`), until: s.until }; }
    if (l.kind === 'both') return { h: 'You have both fallen', form: true, part: l.part,
      p: `This is the ${l.half === 1 ? 'first' : 'second'} half of the code. The other half is in ${r}’s study app. Share your halves; each of you enters the whole code, first half first.` };
    return { h: 'You have fallen', form: true, p: `${app} is locked. Your progress is kept. If ${r} gives you a code, enter it here.` };
  }
  function draw() {
    const t = text(), sig = JSON.stringify(t);
    if (!box) {
      if (!document.getElementById('rl-css')) document.head.insertAdjacentHTML('beforeend', `<style id="rl-css">${css}</style>`);
      box = document.createElement('div'); box.className = 'rl'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'rl-h');
      box.addEventListener('submit', send);
      box.addEventListener('input', e => { const i = e.target; note = ''; if (i.selectionStart === i.value.length) i.value = groups(i.value); tell(); });
      box.addEventListener('click', e => { if (e.target.id === 'rl-login') login(); });
      document.body.appendChild(box); document.documentElement.classList.add('rl-on'); drawn = '';
    }
    [...document.body.children].forEach(n => { if (n !== box && !n.inert) { n.inert = true; n.dataset.rl = ''; } });   // nothing behind it can be reached
    if (sig !== drawn) {
      const typed = q('#rl-code') ? q('#rl-code').value : '';
      box.innerHTML = `<div class="rl-in"><img src="icons/logo.svg" alt=""><h1 id="rl-h" tabindex="-1">${t.h}</h1><p>${t.p}</p>${t.until ? '<p class="rl-part" id="rl-until"></p>' : ''}${t.part ? `<p class="rl-part">${esc(t.part)}</p>` : ''}
        ${t.form ? `<form autocomplete="off"><label for="rl-code">Code</label><input id="rl-code" type="text" maxlength="24" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="XXXX-XXXX-XXXX" aria-describedby="rl-msg"><button class="btn" type="submit">Unlock ${app}</button></form>` : ''}
        ${t.in ? '<button class="btn" id="rl-login">Continue with Google</button>' : ''}<p class="rl-msg" id="rl-msg" role="status"></p></div>`;
      drawn = sig; if (t.form) q('#rl-code').value = typed;
      (q('#rl-code') || q('#rl-h')).focus({ preventScroll: true });
    }
    tell();
  }
  function tell() {
    const w = wait > now(), m = w ? `Too many wrong codes. Try again in ${left(wait - now())}.` : note, n = q('#rl-msg'), u = q('#rl-until'), b = q('form .btn');
    if (n.textContent !== m) n.textContent = m;
    if (b) b.disabled = w || sending;
    if (u) u.textContent = left(Math.max(0, Date.parse(text().until) - now()));
  }
  function close() {
    box.remove(); box = null; info = null; note = ''; wait = 0; asked = 0; document.documentElement.classList.remove('rl-on');
    document.querySelectorAll('[data-rl]').forEach(n => { n.inert = false; delete n.dataset.rl; });
  }
  const open = () => { opened(); if (box) close(); };
  async function ask() {
    if (asking || out()) return; asking = true; asked = Date.now();
    try {
      const s = await rpc('rv_state'); skew = s.now ? Date.parse(s.now) - Date.now() : 0;
      if (s.me.status === 'ok') { if (locked()) open(); } else { info = s; wait = s.lock && s.lock.wait_until ? Date.parse(s.lock.wait_until) : 0; }
      if (note === OFF) note = '';
    } catch (e) { note = OFF; }
    asking = false; if (box) draw();
  }
  const OFF = 'Could not reach Rivalry. It will try again by itself.';
  async function send(e) {
    e.preventDefault(); if (sending || wait > now()) return;
    const i = q('#rl-code'), c = plain(i.value);
    if (c.length < LEN) { note = c ? 'The code has 12 letters and numbers.' : 'Enter the code first.'; tell(); return i.focus(); }   // a slip is not a wrong try
    sending = true; note = ''; tell();
    try {
      const r = await rpc('rv_enter_code', { p_code: c });
      sending = false;
      if (r.ok) return open();
      wait = r.wait_until ? Date.parse(r.wait_until) : 0; note = 'That is not the code.';
    } catch (x) { sending = false; note = 'Could not check the code just now. Please try again.'; ask(); }
    if (box) { tell(); i.focus(); i.select(); }
  }
  // the app's own shortcuts stay quiet while it is closed
  ['keydown', 'keyup', 'keypress'].forEach(k => addEventListener(k, e => { if (box) e.stopImmediatePropagation(); }, true));
  function check() {
    if (!locked()) return box && close();
    if (!box && busy()) return;
    draw();
    if (!document.hidden && Date.now() - asked > (info ? 15000 : 5000)) ask();
  }
  setInterval(check, 1000); check();
  return { check, look: () => { asked = 0; check(); } };
};

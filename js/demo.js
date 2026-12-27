/* demo.js: "Look around first". The app itself in a frame, with made-up progress (sample.js) that is never stored, and a tour over it.
   Loaded when the button is pressed. The steps are in HOST.tour (tour.js). */
window.Demo = (() => {
  const H = window.HOST, wait = ms => new Promise(r => setTimeout(r, ms));
  let root = null, frame = null, over = null, step = 0, turn = 0, steps = null, last = null;
  const app = () => frame && frame.contentWindow, q = s => root.querySelector(s);
  const ready = () => { try { return app().SAMPLE === 'ready'; } catch (e) { return false; } };
  const close = () => { turn++; if (root) root.remove(); root = frame = null; removeEventListener('resize', put); document.removeEventListener('keydown', key); if (last) last.focus(); };

  async function open(box) {
    const my = ++turn; last = document.activeElement;
    root = document.createElement('div'); root.className = 'lg-demo';
    root.innerHTML = `<div class="lg-open" role="status">Opening the sample…</div><iframe title="${H.name} sample" src="./?sample"></iframe><div class="lg-over"></div>`;
    root.addEventListener('click', click); box.appendChild(root); frame = q('iframe'); over = q('.lg-over'); addEventListener('resize', put); document.addEventListener('keydown', key);
    for (let i = 0; i < 320 && !ready(); i++) { await wait(125); if (my !== turn) return; }
    if (!ready()) { q('.lg-open').innerHTML = 'The sample could not be opened. Check the internet and try again.<button class="lg-btn" data-dm="close">Go back</button>'; return; }
    frame.classList.add('on'); q('.lg-open').style.opacity = 0; steps = H.tour(app()); tour(0);
  }
  function free() {
    turn++; steps.undo(); steps.go(['today']);
    over.innerHTML = '<div class="lg-bar"><span>This is a sample.</span><button class="lg-link" data-dm="tour">Take the tour</button><button class="lg-btn" data-dm="close">Log in</button></div>';
  }
  async function tour(n) {
    step = n; const my = ++turn, T = steps.list, s = T[n];
    if (!q('.lg-coach')) over.innerHTML = '<div class="lg-block"></div><div class="lg-spot"></div><section class="lg-coach" role="dialog" aria-labelledby="lg-ct"></section>';
    steps.undo(); if (s.on && !s.after) s.on(); steps.go(typeof s.go === 'function' ? s.go() : s.go); if (s.after) s.on();
    for (let i = 0; i < 40; i++) { await wait(i ? 100 : 260); if (my !== turn) return; if (s.at(app().document).filter(Boolean).length) break; }
    q('.lg-coach').innerHTML = `<h2 id="lg-ct" tabindex="-1">${s.t}</h2><p>${s.x}</p><div class="lg-nav"><span class="lg-n">${n + 1} of ${T.length}</span>${n ? '<button class="lg-link" data-dm="-1">Back</button>' : '<button class="lg-link" data-dm="free">Skip</button>'}<button class="lg-btn" data-dm="1">${n === T.length - 1 ? 'Explore' : 'Next'}</button></div>`;
    put(); q('.lg-coach h2').focus({ preventScroll: true });
    for (const ms of [450, 900, 1600]) { await wait(ms); if (my !== turn) return; put(); }   // the page may still be settling
  }
  // the light on the part being explained, and the note beside it
  function put() {
    const c = root && q('.lg-coach'), sp = root && q('.lg-spot'); if (!c || !sp || !c.innerHTML) return;
    const s = steps.list[step], W = frame.clientWidth, HH = frame.clientHeight, cw = c.offsetWidth, ch = c.offsetHeight, w = app(), els = s.at(w.document).filter(Boolean), to = (x, y) => { c.style.left = x + 'px'; c.style.top = y + 'px'; };
    if (!els.length) { Object.assign(sp.style, { left: W / 2 + 'px', top: HH / 2 + 'px', width: 0, height: 0 }); return to((W - cw) / 2, Math.max(16, (HH - ch) / 2)); }
    const box = () => { const r = els.map(e => e.getBoundingClientRect()); return { l: Math.min(...r.map(x => x.left)), t: Math.min(...r.map(x => x.top)), r: Math.max(...r.map(x => x.right)), b: Math.max(...r.map(x => x.bottom)) }; };
    const pad = s.pad || 0, small = W <= 760; let b = box();
    w.scrollTo({ top: w.scrollY + b.t - (small ? 64 : 28) - pad, behavior: 'instant' }); b = box();
    const l = Math.max(8, b.l - pad), t = Math.max(8, b.t - pad), r = Math.min(W - 8, b.r + pad), room = HH - ch - 32; let bt = b.b + pad, x, y;
    if (W - r >= cw + 32 && !small) { x = r + 16; y = Math.min(t, HH - ch - 16); bt = Math.min(bt, HH - 16); }
    else { x = small ? (W - cw) / 2 : Math.max(16, r - cw); if (bt > room) bt = Math.max(t + 120, Math.min(bt, room)); y = Math.min(bt + 16, HH - ch - 16); }
    Object.assign(sp.style, { left: l + 'px', top: t + 'px', width: r - l + 'px', height: bt - t + 'px' }); to(x, y);
  }
  const move = d => { const n = step + d; if (n >= steps.list.length) free(); else tour(Math.max(0, n)); };
  function key(e) { if (!q('.lg-coach')) return; if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft' && step) move(-1); else if (e.key === 'Escape') free(); }
  function click(e) { const b = e.target.closest('[data-dm]'); if (!b) return; e.stopPropagation(); const a = b.dataset.dm; if (a === 'close') close(); else if (a === 'free') free(); else if (a === 'tour') tour(0); else move(+a); }
  return { open };
})();

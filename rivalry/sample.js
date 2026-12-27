/* A made-up pair, for "Look around first" and for trying the page on this computer before prime.js has an address. Never used with a real account.
   tour: always two rivals. Otherwise it starts without one: an invitation to any well-formed Rival ID is accepted after a few seconds. */
window.RivalrySample = (H, tour) => {
  const KEY = 'rivalry.sample', meName = String(H.who() || 'Aakash').split(' ')[0], rvName = /^aditi$/i.test(meName) ? 'Aakash' : 'Aditi', APP = H.app, WAIT = 5000;
  let M = tour ? { rival: true } : (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  const keep = m => { M = m; if (!tour) localStorage.setItem(KEY, JSON.stringify(m)); };
  const iso = d => d.toISOString().slice(0, 10), add = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return iso(d); }, dow = s => new Date(s + 'T00:00:00Z').getUTCDay();
  // the sample always stands on a Friday at 5:20 pm, so the week has something in it
  const real = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }), today = add(real, -((dow(real) + 2) % 7)), sun = add(today, -5), WEEKS = 8;
  const at = (day, h, m) => new Date(`${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00+05:30`), opened = Date.now(), now = () => new Date(+at(today, 17, 20) + Date.now() - opened);
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const N = APP === 'cspro' ? 240 : 600, P = 600, T = d => APP === 'cspro' && dow(d) === 0 ? P : N, WEEK = APP === 'cspro' ? 6 * N + P : 7 * N;
  const days = [], day = (u, d, part, prod, open) => { const t = T(d), min = Math.round(t * part); days.push({ user_id: u, day: d, minutes: min, target: t, productivity: prod, effectiveness: +(min / t * prod / 8).toFixed(4), bubbles: min >= t ? 2 : 1, result: open ? null : min >= t ? 'full' : 'half' }); };
  const HALF = { a: { 2: [2], 4: [5], 5: [1], 7: [3] }, b: { 1: [3], 3: [1], 5: [4], 6: [0, 5] } }, BASE = { a: [8, 8.2, 7.6, 8.1, 7.8, 7.4, 7.7, 7.3], b: [7.7, 7.6, 8.1, 7.7, 7.5, 7.6, 7.2, 7.5] };
  for (const u of ['a', 'b']) {
    for (let w = WEEKS; w; w--) for (let i = 0; i < 7; i++) { const half = (HALF[u][w] || []).includes(i); day(u, add(sun, i - 7 * w), half ? .833 + rnd() * .117 : 1.004 + rnd() * .097, Math.round((BASE[u][w - 1] + rnd() * 1.4 - .6) * 2) / 2); }
    (u === 'a' ? [[1.033, 8.5], [1.067, 8], [1.017, 9], [.925, 8], [1.042, 8.5], [.75, 8.5]] : [[1.008, 8], [1.025, 8.5], [1.017, 7.5], [.9, 8], [1.033, 8.5], [.483, 8]]).forEach(([m, p], i) => day(u, add(sun, i), m, p, i === 5));
  }
  days.sort((x, y) => x.day < y.day ? -1 : x.day > y.day ? 1 : 0);
  const weeks = []; for (let w = 1; w <= WEEKS; w++) {
    const start = add(sun, -7 * w), of = u => { const l = days.filter(x => x.user_id === u && x.day >= start && x.day <= add(start, 6)); return { user: u, minutes: l.reduce((s, x) => s + x.minutes, 0), target: WEEK, score: +(l.reduce((s, x) => s + x.effectiveness, 0) / 7).toFixed(4) }; }, a = of('a'), b = of('b'), A = a.minutes >= a.target, B = b.minutes >= b.target;
    weeks.push({ start, trial: false, scores: [a, b], winner: A && B ? (a.score > b.score ? 'a' : b.score > a.score ? 'b' : null) : A ? 'a' : B ? 'b' : null, why: A && B ? (a.score === b.score ? 'draw' : 'effectiveness') : A || B ? 'only_one_met' : 'neither_met' });
  }
  const hearts = u => ({ left: 5 - days.filter(x => x.user_id === u && x.day.slice(0, 7) === today.slice(0, 7) && x.result === 'half').length, red: 0 });

  const feed = [], SUB = H.subjects, hm = m => { const h = Math.floor(m / 60), r = m % 60; return !r ? h + 'h' : h ? `${h}h ${String(r).padStart(2, '0')}m` : r + 'm'; };
  const say = (t, u, icon, text) => { if (t <= now()) feed.push({ at: t.toISOString(), mine: u === 'a', name: u === 'a' ? meName : rvName, icon, text }); };
  days.filter(x => x.day >= add(today, -20)).forEach(x => {
    const u = x.user_id, k = new Date(x.day).getUTCDate() + (u === 'a' ? 0 : 1), m0 = (k * 13) % 40, len = 95 + (k * 17) % 60;
    say(at(x.day, 7, m0), u, 'book', 'started studying ' + SUB[k % 3]); say(new Date(+at(x.day, 7, m0) + len * 6e4), u, 'hourglass', `studied ${SUB[k % 3]} for ${hm(len)}`);
    if (k % 3 === 0) say(at(x.day, 16, m0), u, 'target', `practised ${SUB[(k + 1) % 3]} for ${hm(35 + k)}`);
    if (x.result === 'full') say(at(x.day, 20, 10 + m0), u, 'target', `completed the daily goal of ${hm(x.target)}`);
  });
  say(at(today, 16, 8), 'b', 'book', 'started studying ' + SUB[1]); say(at(today, 13, 26), 'a', 'trophy', 'unlocked “Hundred hours”'); say(at(add(today, -2), 18, 41), 'b', 'trophy', 'unlocked “Early start”');
  weeks.slice(0, 3).forEach(w => w.winner && say(at(add(w.start, 7), 12, 0), w.winner, 'crown', 'won the week'));
  feed.sort((x, y) => x.at < y.at ? 1 : -1); feed.forEach((x, i) => { x.id = feed.length - i; });

  const person = (id, name) => ({ id, name, app: APP, status: 'ok', normal: N, performance: P, hearts: hearts(id) });
  let prefs = { off: [], quiet_from: 22, quiet_to: 6 };
  const settle = () => { if (M.sent && Date.now() - M.sentAt > WAIT) keep({ rival: true }); if (M.ending && Date.now() - M.ending > WAIT) keep({}); };
  const RPC = {
    rv_state: () => { settle(); const from = add(sun, -7 * WEEKS);
      return { now: now().toISOString(), today, trial_from: from, live_from: from, rivals_since: at(add(from, -3), 10, 0).toISOString(), rival_id: 'RIVAL-7K4M', me: person('a', meName), rival: M.rival ? person('b', rvName) : null,
        live: { me: null, rival: M.rival ? { since: at(today, 16, 8).toISOString(), subject: SUB[1] } : null }, invited_by: [], invitation_sent: M.sent ? { rival_id: M.sent, expires_at: at(add(today, 7), 17, 20).toISOString() } : null, notice: 1, scene: null, prefs, push_key: null, end_asked_by: M.ending ? 'a' : null }; },
    rv_feed: ({ p_before, p_limit }) => M.rival ? feed.filter(x => !p_before || x.id < p_before).slice(0, p_limit) : [],
    rv_notices: () => [], rv_save_prefs: p => { prefs = { off: p.p_off, quiet_from: p.p_quiet_from, quiet_to: p.p_quiet_to }; },
    rv_invite: ({ p_rival_id }) => { const id = 'RIVAL-' + p_rival_id.trim().toUpperCase().slice(-4); if (id === 'RIVAL-7K4M') return { ok: false, why: 'not_found' }; keep({ sent: id, sentAt: Date.now() }); return { ok: true }; },
    rv_cancel_invite: () => keep({}), rv_end_rivalry: ({ p_yes }) => { if (!tour) keep(p_yes ? { rival: true, ending: Date.now() } : { rival: true }); },
  };
  return {
    me: () => ({ refresh: 'sample', email: meName.toLowerCase() + '@example.com' }), url: '', key: '', token: async () => { throw new Error('sample'); },
    rpc: async (fn, a) => JSON.parse(JSON.stringify(RPC[fn] ? RPC[fn](a || {}) ?? null : null)),
    read: async q => { if (q.startsWith('rv_weeks')) return M.rival ? weeks : []; const g = (q.match(/day=gte\.([\d-]+)/) || [])[1], l = (q.match(/day=lte\.([\d-]+)/) || [])[1]; return days.filter(x => x.day >= g && (!l || x.day <= l)); },
  };
};

/* Rivalry: a scoreboard for two, as a page of the study app. It only reads: the app sends what happened, and the backend keeps score.
   Me on the left, my rival on the right, always: cobalt on the left, violet on the right. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s), main = $('#main');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const APP = { cspro: 'Catalyst', ascension: 'Ascension' }, HERE = parent.HOST.name;
  const ICON = { home: 'M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1v-7.5Z', activity: 'M3.5 12h4l2.5-6.5 4 13L16.5 12h4', stats: 'M5 20v-7M12 20V4M19 20v-10', history: 'M12 7.5V12l3 2M4.2 9.2A8.3 8.3 0 1 1 3.7 12M4 5v4.4h4.4', settings: 'M4 8h9M17 8h3M4 16h3M11 16h9M15 5.8v4.4M9 13.8v4.4', copy: 'M9 9h10v11H9zM5 15V4h10', chev: 'm6 9 6 6 6-6', check: 'm5 12.5 4.5 4.5L19 7.5' };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
  const LOGO = '<img class="logo" src="logo.svg" alt="" width="34" height="34">';

  /* ---------- dates: plain India days, 'YYYY-MM-DD' ---------- */
  const D = s => new Date(s + 'T00:00:00Z'), iso = d => d.toISOString().slice(0, 10);
  const add = (s, n) => { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const dow = s => D(s).getUTCDay(), sunday = s => add(s, -dow(s)), gap = (a, b) => Math.round((D(b) - D(a)) / 864e5);
  const fmt = (s, o) => D(s).toLocaleDateString('en-IN', { timeZone: 'UTC', ...o });
  const long = s => fmt(s, { weekday: 'long', day: 'numeric', month: 'long' });
  const span = s => { const e = add(s, 6), m = d => fmt(d, { month: 'short' }); return m(s) === m(e) ? `${D(s).getUTCDate()} – ${D(e).getUTCDate()} ${m(e)}` : `${D(s).getUTCDate()} ${m(s)} – ${D(e).getUTCDate()} ${m(e)}`; };
  const dayIn = at => new Date(at).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const time = at => new Date(at).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' });
  const hm = m => { m = Math.max(0, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return !r ? h + 'h' : h ? `${h}h\u00a0${String(r).padStart(2, '0')}m` : r + 'm'; };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, pc = x => Math.round(x * 100);

  /* ---------- state ---------- */
  let S = null, all = null, allFor = '', failed = {}, days = [], weeks = null, feed = null, feedEnd = false, who = 'all', off = 0, problem = '', loading = null, last = '';
  const mine = () => S.me, rival = () => S.rival;
  const name = (p, cap) => p === mine() ? (cap ? 'You' : 'you') : esc(p.name.split(' ')[0]);
  const target = p => p.app === 'cspro' ? p.normal * 6 + p.performance : p.normal * 7;
  const color = () => { const l = mine().app, r = rival() ? rival().app : l === 'cspro' ? 'ascension' : 'cspro'; return l === r ? { left: 'cspro', right: 'ascension' } : { left: l, right: r }; };
  // before the trial week the scoreboard already runs; what it shows then is deleted when the trial begins
  const early = () => !!S.start_from && S.today >= S.start_from && S.today < S.trial_from;
  // the first Sunday that counts for this pair
  const firstWeek = () => { const a = dayIn(S.rivals_since), d = a > S.trial_from ? a : S.trial_from; return dow(d) ? add(d, 7 - dow(d)) : d; };
  const first = () => early() ? sunday(S.start_from) : firstWeek();
  const day = (p, d) => days.find(x => x.user_id === p.id && x.day === d);
  const sum = (p, sun) => { const l = days.filter(x => x.user_id === p.id && x.day >= sun && x.day <= add(sun, 6)); return { min: l.reduce((a, x) => a + x.minutes, 0), score: l.reduce((a, x) => a + +x.effectiveness, 0) / 7 }; };

  async function load() {
    const s = await Api.rpc('rv_state'); off = Date.parse(s.now) - Date.now();
    if (s.rival) days = await Api.read(`rv_days?select=*&day=gte.${add(sunday(s.today), -7)}&user_id=in.(${s.me.id},${s.rival.id})&order=day`);
    S = s; return s;
  }
  // the backend says when something changed on either side; the timers below are the backup
  const both = () => S && Api.me().refresh ? ['score:' + S.me.id, ...(S.rival ? ['score:' + S.rival.id] : [])] : [];
  let soon = 0, late = false, looked = 0;
  const look = () => { if (document.hidden || soon) return; soon = setTimeout(() => { soon = 0; if (loading) { late = true; return; } if (S) refresh(); }, 250); };
  const live = Live({ url: Api.url, key: Api.key, token: Api.token, topics: both, on: look });
  async function refresh(force) {
    if (loading) return loading;
    looked = Date.now();
    loading = (async () => {
      try {
        const was = S && S.notice; await load(); problem = '';
        if (S.notice !== was || force) { feed = null; weeks = null; }
        await pops();
      } catch (e) {
        if (e.out) return parent.Login.check();
        if (/not a member/.test(e.message)) { S = null; return connect(); }
        problem = 'No connection. Showing what was loaded last.';
        if (!S) return offline();
      }
      paint();
    })().finally(() => { loading = null; live.check(); if (late) { late = false; look(); } });
    return loading;
  }

  /* ---------- pop-ups ---------- */
  const seenKey = () => 'rivalry.seen.' + mine().id;
  async function pops() {
    const seen = localStorage.getItem(seenKey());
    if (seen === null) return localStorage.setItem(seenKey(), S.notice);
    if (S.notice <= +seen) return;
    const l = await Api.rpc('rv_notices', { p_after: +seen });
    if (S.notice <= +localStorage.getItem(seenKey())) return;   // another tab was faster
    localStorage.setItem(seenKey(), S.notice); l.forEach((n, i) => setTimeout(() => toast(n), i * 500));
  }
  function toast({ icon, title, body, own }) {
    const t = document.createElement('button'); t.className = 'toast'; t.innerHTML = `<span class="tile ${own ? '' : 'b'}">${Art(icon)}</span><span><b>${esc(title)}</b><span>${esc(body)}</span></span>`;
    const bye = () => { if (t.dataset.out) return; t.dataset.out = 1; t.classList.add('out'); setTimeout(() => t.remove(), 320); };
    t.onclick = () => { location.hash = 'activity'; bye(); };
    const box = $('#toasts'); while (box.children.length > 3) box.firstChild.remove(); box.append(t); setTimeout(bye, 6500);
  }
  const say = (title, body, icon = 'check') => toast({ icon, title, body, own: true });

  /* ---------- pieces ---------- */
  const TABS = [['home', 'Home'], ['activity', 'Activity'], ['stats', 'Stats'], ['history', 'History'], ['settings', 'Settings']];
  const bare = () => !rival() && !(weeks && weeks.length);   // nothing to look back on yet: only the page for finding a rival
  const tab = () => { const h = location.hash.slice(1); return !bare() && TABS.some(x => x[0] === h) ? h : 'home'; };
  function top() {
    const h = $('#top'); h.hidden = bare();
    if (!h.dataset.on) { h.dataset.on = 1; h.innerHTML = `<a class="brand" href="#home">${LOGO}<b>Rivalry</b></a><nav aria-label="Main">${TABS.map(([k, l]) => `<a href="#${k}">${ic(k)}<span>${l}</span></a>`).join('')}</nav><span class="net" role="status"></span>`; }
    h.querySelectorAll('nav a').forEach(a => a.getAttribute('href') === '#' + tab() ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    $('.net', h).textContent = problem;
  }
  const hearts = h => { const red = Math.min(h.red, 5 - h.left);
    return `<span class="hearts" role="img" aria-label="${plural(h.left, 'heart')} of 5 left">${[0, 1, 2, 3, 4].map(i => `<i class="${i < h.left ? 'on' : i >= 5 - red ? 'red' : 'gone'}"><svg viewBox="3 5 18 17"><path d="${Art.HEART}"/></svg></i>`).join('')}</span>`; };
  const liveLine = (p, l) => l ? `<span class="live" data-since="${esc(l.since)}"><i></i>${l.practice ? 'Practising' : 'Studying'}${l.subject ? ' ' + esc(l.subject) : ''}<b></b></span>` : p.status !== 'ok' ? '<span class="idle">Locked</span>' : '<span class="idle">Not studying now</span>';
  const side = (p, l, big, note) => `<div class="side"><div class="who"><h2>${p === mine() ? 'You' : esc(p.name)}</h2><p>${APP[p.app]}</p></div>${liveLine(p, l)}<div class="big">${big}</div><p class="note">${note}</p>${hearts(p.hearts)}</div>`;
  const GLASS = `<svg class="defs" width="0" height="0" aria-hidden="true">${[['grim', '#fff', .95, .1, .6], ['gred', '#ffc9c4', .95, .15, .6]].map(([id, c, a, b, d]) => `<linearGradient id="${id}" x1=".15" y1="0" x2=".85" y2="1"><stop stop-color="${c}" stop-opacity="${a}"/><stop offset=".5" stop-color="${c}" stop-opacity="${b}"/><stop offset="1" stop-color="${c}" stop-opacity="${d}"/></linearGradient>`).join('')}<linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".09"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient></svg>`;
  const stage = (l, r, label) => `<section class="stage ${color().left}-${color().right}" aria-label="${label}">${GLASS}<div class="fade"></div>${l}${r}</section>`;
  const sceneHTML = s => `<section class="scene" role="alert"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>${s.until ? `<p class="until" data-until="${esc(s.until)}"></p>` : ''}${s.code ? `<button class="code" data-act="copy" data-v="${esc(s.code)}" aria-label="Copy ${esc(s.code)}">${esc(s.code)}</button>` : ''}${s.act ? `<button class="btn light" data-act="scene">${esc(s.act)}</button>` : ''}</section>`;
  const head = (h, p) => `<header class="head"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</header>`;

  /* ---------- home ---------- */
  function home() {
    if (!rival()) return alone();
    const t = S.today, me = mine(), rv = rival(), w0 = first(), begun = t >= w0, sc = S.scene ? sceneHTML(S.scene) : '';
    if (!begun) {
      const n = gap(t, w0), trial = w0 < S.live_from;
      return { at: .5, html: sc + head(`${trial ? 'The trial week' : 'The first week'} begins ${n === 1 ? 'tomorrow' : `in ${n} days`}`, `${long(w0)}, for you and ${name(rv)}. ${trial ? `It is real from ${long(S.live_from)}.` : ''}`)
        + stage(side(me, S.live.me, big(target(me) / 60, 'h'), 'to study every week'), side(rv, S.live.rival, big(target(rv) / 60, 'h'), 'to study every week'), 'Both rivals')
        + rules() };
    }
    const sun = sunday(t), a = sum(me, sun), b = sum(rv, sun), A = target(me), B = target(rv), sa = pc(a.score), sb = pc(b.score), dl = 6 - dow(t);
    const lead = !a.min && !b.min ? 'A new week begins' : sa === sb ? 'You are level' : `${sa > sb ? 'You lead' : name(rv, 1) + ' leads'} by ${plural(Math.abs(sa - sb), 'point')}`;
    const need = [[me, A - a.min], [rv, B - b.min]].filter(x => x[1] > 0);
    const left = dl ? `${plural(dl, 'day')} left after today` : 'The last day';
    const gate = !need.length ? 'You have both reached your weekly hours, so the higher score wins' : need.length === 2 ? `To win, you still need ${hm(need[0][1])} and ${name(rv)} ${hm(need[1][1])}`
      : need[0][0] === me ? `${name(rv, 1)} has reached the weekly hours. You still need ${hm(need[0][1])}` : `You have reached your weekly hours. ${name(rv, 1)} still needs ${hm(need[0][1])}`;
    const lastWk = add(sun, -7), waiting = dow(t) === 0 && lastWk >= w0 && weeks && !weeks.some(w => w.start === lastWk);
    const tag = early() ? `<p class="tag">A first run. Everything here is deleted on ${long(S.trial_from)}, when the trial week begins.</p>` : sun < S.live_from ? `<p class="tag">Trial week. It becomes real on ${long(S.live_from)}.</p>` : '';
    return { at: Math.min(.7, Math.max(.3, .5 + (a.score - b.score) * .7)), html: sc + head(lead, `${left}. ${gate}.${waiting ? ' Last week is decided today at noon.' : ''}`) + tag
      + stage(side(me, S.live.me, big(sa, '%'), `${hm(a.min)} of ${hm(A)} this week`), side(rv, S.live.rival, big(sb, '%'), `${hm(b.min)} of ${hm(B)} this week`), 'Week score')
      + `<div class="two">${today(t)}${week(sun, t)}</div>` + road(a, b, 7 - dow(t)) + latest() };
  }
  const big = (n, u) => `<span class="n">${Math.round(n * 10) / 10}</span><span class="u">${u}</span>`;
  function today(t) {
    const a = day(mine(), t) || {}, b = day(rival(), t) || {}, ta = a.target || mine().normal, tb = b.target || rival().normal;
    const row = (l, va, vb, fa, fb) => `<div class="vs"><b>${va}</b><span class="bar l"><i style="width:${Math.min(100, fa * 100)}%"></i></span><span class="lab">${l}</span><span class="bar r"><i style="width:${Math.min(100, fb * 100)}%"></i></span><b>${vb}</b></div>`;
    const bub = n => `<span class="bubs" role="img" aria-label="${n || 0} of 2 bubbles filled">${[1, 2].map(i => `<i class="${i <= (n || 0) ? 'f' : ''}"></i>`).join('')}</span>`;
    return `<section class="card today"><h2>Today</h2><div class="names"><span>You</span><span>${name(rival(), 1)}</span></div>
      ${row('Hours', hm(a.minutes || 0), hm(b.minutes || 0), (a.minutes || 0) / ta, (b.minutes || 0) / tb)}
      ${row('Productivity', a.minutes ? (+a.productivity).toFixed(1) : '–', b.minutes ? (+b.productivity).toFixed(1) : '–', (a.productivity || 0) / 10, (b.productivity || 0) / 10)}
      ${row('Effectiveness', pc(a.effectiveness || 0) + '%', pc(b.effectiveness || 0) + '%', +a.effectiveness || 0, +b.effectiveness || 0)}
      <div class="vs bb">${bub(a.bubbles)}<span class="lab">Bubbles</span>${bub(b.bubbles)}</div>
      <p class="foot">Target today: ${hm(ta)} for you, ${hm(tb)} for ${name(rival())}</p></section>`;
  }
  // what is left of each weekly target, and what that means per day
  function road(a, b, left) {
    const half = (p, x, c) => { const T = target(p), rest = T - x.min, me = p === mine();
      return `<div class="${c}"><p class="rest"><b>${rest > 0 ? hm(rest) : hm(x.min)}</b> ${rest > 0 ? 'left' : 'studied'}</p><span class="bar ${c === 'a' ? 'l' : 'r'}"><i style="width:${Math.min(100, x.min / T * 100)}%"></i></span><p class="foot">${rest > 0 ? `${me ? 'You need' : name(p, 1) + ' needs'} ${left > 1 ? `${hm(Math.ceil(rest / left))} a day, today included` : 'this today'}` : `${me ? 'You have' : name(p, 1) + ' has'} reached the weekly target of ${hm(T)}`}</p></div>`; };
    return `<section class="card"><h2>Weekly target</h2><div class="road">${half(mine(), a, 'a')}${half(rival(), b, 'b')}</div></section>`;
  }
  // days on which one of the two was more effective
  const wins = (l, me = S.me.id) => { const m = new Map(); l.forEach(x => { const d = m.get(x.day) || [0, 0]; d[x.user_id === me ? 0 : 1] = +x.effectiveness; m.set(x.day, d); }); const v = [...m.values()]; return [v.filter(d => d[0] > d[1]).length, v.filter(d => d[1] > d[0]).length]; };
  function week(sun, t) {
    const L = 'SMTWTFS', top = Math.max(1.2, ...days.filter(x => x.day >= sun).map(x => +x.effectiveness)), won = wins(days.filter(x => x.day >= sun && x.day < t));
    return `<section class="card week"><h2>Effectiveness each day</h2><div class="plot"><span class="full" style="bottom:${100 / top}%"><em>100%</em></span>${[...L].map((l, i) => { const d = add(sun, i), a = day(mine(), d), b = day(rival(), d), ea = a ? +a.effectiveness : 0, eb = b ? +b.effectiveness : 0;
      return `<div class="col ${d === t ? 'now' : d > t ? 'ahead' : ''}" tabindex="0" role="img" aria-label="${long(d)}: you ${pc(ea)}%, ${name(rival())} ${pc(eb)}%"><span class="tip"><b>${fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}</b>You ${pc(ea)}%, ${hm(a ? a.minutes : 0)}<br>${name(rival(), 1)} ${pc(eb)}%, ${hm(b ? b.minutes : 0)}</span><i class="a" style="height:${ea / top * 100}%"></i><i class="b" style="height:${eb / top * 100}%"></i></div>`; }).join('')}</div><div class="axis">${[...L].map((l, i) => `<span class="${add(sun, i) === t ? 'now' : ''}">${l}</span>`).join('')}</div>
      <p class="key"><span class="a"></span>You<span class="b"></span>${name(rival(), 1)}${won[0] + won[1] ? `<em>Days won: you ${won[0]}, ${name(rival(), 1)} ${won[1]}</em>` : ''}</p></section>`;
  }
  const rules = () => `<section class="card rules"><h2>How a week is won</h2><dl>
    <div><dt>The score</dt><dd>Each day’s effectiveness, hours against the target and how productive they were, averaged over the seven days.</dd></div>
    <div><dt>The hours</dt><dd>Only someone who reaches their weekly hours can win. If you both do, the higher score wins.</dd></div>
    <div><dt>The week</dt><dd>Sunday to Saturday. A day closes at noon the next day, so the winner is known on Sunday at noon.</dd></div>
    <div><dt>The hearts</dt><dd>Five each month. A half or blank day costs one. Lose all five, or three to blank days, and you fall.</dd></div></dl></section>`;
  const latest = () => `<section class="card"><div class="ch"><h2>Latest</h2><a href="#activity">See everything</a></div><ul class="feed">${feed ? feed.slice(0, 5).map(item).join('') || '<li class="empty">Nothing yet. The first study session appears here.</li>' : '<li class="empty">Loading…</li>'}</ul></section>`;

  /* ---------- no rival yet ---------- */
  function alone() {
    const inv = S.invited_by[0], sent = S.invitation_sent, own = `<div><h2>Your Rival ID</h2><b class="id">${esc(S.rival_id)}</b><button class="btn quiet" data-act="copy" data-v="${esc(S.rival_id)}">Copy</button></div>`;
    return { html: (inv ? head(`${esc(inv.name)} wants to be your rival`, 'You can have one rival at a time.') : sent ? head('Waiting for an answer', `Your invitation to ${esc(sent.rival_id)} is open until ${long(dayIn(sent.expires_at))}.`)
        : head('Find your rival', `Choose one person who also uses ${HERE}. Send them your Rival ID, or enter theirs.`))
      + `<section class="card find">${own}${inv ? `<div><h2>Your answer</h2><p>The first week begins on the Sunday after you accept.</p><div class="row"><button class="btn" data-act="yes" data-v="${+inv.id}">Accept</button><button class="btn quiet" data-act="no" data-v="${+inv.id}">Decline</button></div></div>`
        : sent ? '<div><h2>Invitation sent</h2><p>The first week begins on the Sunday after they accept.</p><button class="btn quiet" data-act="unsend">Cancel the invitation</button></div>'
        : '<form id="invite" novalidate><h2><label for="rid">Your rival’s ID</label></h2><input id="rid" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="RIVAL-" maxlength="14" aria-describedby="rid-err"><p class="err" id="rid-err" role="alert"></p><button class="btn">Send invitation</button></form>'}</section>
      <section class="card rules won"><h2>How a week is won</h2><dl>
        <div><dt>The score</dt><dd>Each day counts your hours against the target and how productive they were. The score is the average of the seven days.</dd></div>
        <div><dt>The hours</dt><dd>Only someone who reaches their weekly hours can win. If you both do, the higher score wins.</dd></div>
        <div><dt>The week</dt><dd>Sunday to Saturday. The winner is known on Sunday at noon.</dd></div></dl></section>` };
  }

  /* ---------- activity ---------- */
  const item = e => `<li class="${e.mine ? 'a' : 'b'}"><span class="tile ${e.mine ? 'a' : 'b'}">${Art(e.icon)}</span><p><b>${e.mine ? 'You' : esc(e.name.split(' ')[0])}</b> ${esc(e.mine ? e.text.replace(/^has /, 'have ').replace(/^is /, 'are ').replace(/^was /, 'were ') : e.text)}</p><time datetime="${esc(e.at)}">${time(e.at)}</time></li>`;
  function activity() {
    const l = (feed || []).filter(e => who === 'all' || e.mine === (who === 'me')), by = new Map();
    l.forEach(e => { const d = dayIn(e.at); by.has(d) || by.set(d, []); by.get(d).push(e); });
    const lab = d => d === S.today ? 'Today' : d === add(S.today, -1) ? 'Yesterday' : long(d) + (d.slice(0, 4) === S.today.slice(0, 4) ? '' : ' ' + d.slice(0, 4));
    return { html: head('Activity', early() ? `Everything either of you did. It is deleted on ${long(S.trial_from)}, when the trial week begins.` : 'Everything either of you did, kept for good.') + (rival() ? `<div class="seg" role="group" aria-label="Show">${[['all', 'Both'], ['me', 'You'], ['rival', name(rival(), 1)]].map(([k, t]) => `<button data-act="who" data-v="${k}" aria-pressed="${who === k}">${t}</button>`).join('')}</div>` : '')
      + (!feed ? '<p class="empty">Loading…</p>' : by.size ? [...by].map(([d, x]) => `<section class="card"><h2>${lab(d)}</h2><ul class="feed">${x.map(item).join('')}</ul></section>`).join('') : '<section class="card"><p class="empty">Nothing yet. Study sessions, daily goals and achievements appear here.</p></section>')
      + (feed && !feedEnd ? '<button class="btn quiet more" data-act="older">Show older</button>' : '') };
  }

  /* ---------- stats: finished days only ---------- */
  function stats() {
    const h = p => head('Stats', p);
    if (!rival()) return { html: h('Stats compare you with your rival. They start once you have one.') };
    if (!all || !weeks) return { html: h() + (failed.all || failed.weeks ? '<section class="card"><p class="empty">Stats could not be loaded.</p><button class="btn quiet" data-act="reload">Try again</button></section>' : '<p class="empty">Loading…</p>') };
    const from = S.today > S.live_from ? S.live_from : first(), D_ = all.filter(x => x.day >= from && x.day < S.today && x.result !== 'frozen');
    if (!D_.length) return { html: h() + `<section class="card"><p class="empty">Your first stats appear after ${long(from)}.</p></section>` };
    const of = p => { const l = D_.filter(x => x.user_id === p.id), min = l.reduce((s, x) => s + x.minutes, 0); let run = 0, best = 0, prev = '';
      l.forEach(x => { run = x.bubbles === 2 ? (prev && gap(prev, x.day) === 1 ? run + 1 : 1) : 0; prev = x.day; best = Math.max(best, run); });
      const max = k => l.reduce((m, x) => +x[k] > +m[k] ? x : m, l[0] || { effectiveness: 0, minutes: 0 });
      return { l, min, eff: l.reduce((s, x) => s + +x.effectiveness, 0) / (l.length || 1), prod: min ? l.reduce((s, x) => s + x.productivity * x.minutes, 0) / min : 0, full: l.filter(x => x.bubbles === 2).length, best, day: max('effectiveness'), long: max('minutes') }; };
    const a = of(mine()), b = of(rival()), w = wins(D_), W = weeks.filter(x => x.start >= from && x.scores.length === 2).slice().reverse(), sc = (x, me) => +x.scores.find(s => (s.user === S.me.id) === me).score;
    const row = (l, x, y, f) => { const m = Math.max(x, y) || 1; return `<div class="vs"><b>${f(x)}</b><span class="bar l"><i style="width:${x / m * 100}%"></i></span><span class="lab">${l}</span><span class="bar r"><i style="width:${y / m * 100}%"></i></span><b>${f(y)}</b></div>`; };
    const n = x => String(x), P = x => pc(x) + '%', on = d => d ? fmt(d, { day: 'numeric', month: 'short' }) : '', rn = name(rival(), 1);
    const rec = (l, x, dx, y, dy) => `<tr><th scope="row">${l}</th><td><b>${x}</b><em>${dx}</em></td><td><b>${y}</b><em>${dy}</em></td></tr>`, top = me => W.reduce((m, x) => !m || sc(x, me) > sc(m, me) ? x : m, null), ta = top(true), tb = top(false);
    const wd = [0, 1, 2, 3, 4, 5, 6].map(i => { const m = p => { const l = p.l.filter(x => dow(x.day) === i); return l.length ? l.reduce((s, x) => s + +x.effectiveness, 0) / l.length : 0; }; return { l: 'SMTWTFS'[i], t: ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'][i], a: m(a), b: m(b) }; });
    return { html: h(`Every finished day since ${fmt(from, { day: 'numeric', month: 'long' })}${early() ? ', in the first run' : from < S.live_from ? ', in the trial week' : ''}.`)
      + (W.length > 1 ? `<section class="card"><h2>Week score</h2>${lines(W.map(x => ({ t: span(x.start), l: on(x.start), a: sc(x, true), b: sc(x, false) })), rn)}</section>` : '')
      + `<div class="two"><section class="card"><h2>Side by side</h2><div class="names"><span>You</span><span>${rn}</span></div>${row('Effectiveness', a.eff, b.eff, P)}${row('Hours', a.min, b.min, x => Math.round(x / 60) + 'h')}${row('Productivity', a.prod, b.prod, x => x.toFixed(1))}${row('Days won', w[0], w[1], n)}${row('Full days', a.full, b.full, n)}</section>
      <section class="card week"><h2>Average by weekday</h2>${bars(wd, rn)}</section></div>
      <section class="card"><h2>Personal bests</h2><table class="best"><thead><tr><th scope="col"></th><th scope="col">You</th><th scope="col">${rn}</th></tr></thead><tbody>${rec('Most effective day', P(a.day.effectiveness), on(a.day.day), P(b.day.effectiveness), on(b.day.day))}${rec('Longest day', hm(a.long.minutes), on(a.long.day), hm(b.long.minutes), on(b.long.day))}${ta ? rec('Best week', P(sc(ta, true)), span(ta.start), P(sc(tb, false)), span(tb.start)) : ''}${rec('Full days in a row', a.best, '', b.best, '')}</tbody></table></section>` };
  }
  const tipOf = (x, rn) => `<span class="tip"><b>${x.t}</b>You ${pc(x.a)}%<br>${rn} ${pc(x.b)}%</span>`;
  const col = (x, rn, inner) => `<div class="col" tabindex="0" role="img" aria-label="${x.t}: you ${pc(x.a)}%, ${rn} ${pc(x.b)}%">${tipOf(x, rn)}${inner}</div>`;
  const keyOf = rn => `<p class="key"><span class="a"></span>You<span class="b"></span>${rn}</p>`;
  function bars(l, rn) {
    const top = Math.max(1.2, ...l.map(x => Math.max(x.a, x.b)));
    return `<div class="plot"><span class="full" style="bottom:${100 / top}%"><em>100%</em></span>${l.map(x => col(x, rn, `<i class="a" style="height:${x.a / top * 100}%"></i><i class="b" style="height:${x.b / top * 100}%"></i>`)).join('')}</div><div class="axis">${l.map(x => `<span>${x.l}</span>`).join('')}</div>${keyOf(rn)}`;
  }
  function lines(l, rn) {
    const v = l.flatMap(x => [x.a, x.b]), lo = Math.max(0, Math.floor(Math.min(...v, .99) * 5) / 5), hi = Math.ceil(Math.max(...v, 1.01) * 5) / 5, y = x => (x - lo) / (hi - lo) * 100, N = l.length, at = k => l.map((x, i) => `${(i + .5) / N * 100},${100 - y(x[k])}`).join(' '), step = Math.ceil(N / 8);
    const ticks = []; for (let t = Math.round(lo * 5); t <= Math.round(hi * 5); t++) ticks.push(t / 5);
    return `<div class="plot line" style="--n:${N}">${ticks.map(t => `<span class="${t === 1 ? 'full' : 'grid'}" style="bottom:${y(t)}%"><em>${pc(t)}%</em></span>`).join('')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="a" points="${at('a')}"/><polyline class="b" points="${at('b')}"/></svg>${l.map(x => col(x, rn, `<u class="a" style="bottom:${y(x.a)}%"></u><u class="b" style="bottom:${y(x.b)}%"></u>`)).join('')}</div><div class="axis" style="--n:${N}">${l.map((x, i) => `<span>${(N - 1 - i) % step ? '' : x.l}</span>`).join('')}</div>${keyOf(rn)}`;
  }

  /* ---------- history ---------- */
  const open = new Map();   // week start → its days
  function history() {
    if (!weeks) return { html: head('History') + '<p class="empty">Loading…</p>' };
    const me = S.me.id, real = weeks.filter(w => !w.trial), n = f => real.filter(f).length;
    const my = n(w => w.winner === me), th = n(w => w.winner && w.winner !== me), no = n(w => !w.winner);
    const res = w => w.winner === me ? 'You won' : w.winner ? (rival() ? name(rival(), 1) : 'Your rival') + ' won' : { draw: 'Draw', neither_met: 'No winner' }[w.why] || 'No winner';
    const why = w => ({ effectiveness: 'Both reached the weekly hours. The higher score won.', only_one_met: 'Only the winner reached the weekly hours.', neither_met: 'Neither of you reached the weekly hours.', draw: 'Both reached the weekly hours with the same score.', both_fallen: 'You both fell in this week.' }[w.why] || '');
    const row = w => { const x = w.scores.find(s => s.user === me) || {}, y = w.scores.find(s => s.user !== me) || {}, sh = x.score + y.score ? x.score / (+x.score + +y.score) * 100 : 50, d = open.get(w.start);
      return `<details data-week="${w.start}" ${d ? 'open' : ''}><summary><span class="when"><b>${span(w.start)}</b><em>${w.trial ? 'Trial, not counted' : w.start.slice(0, 4)}</em></span><span class="split"><b>${pc(x.score)}%</b><span class="duo"><i style="width:${sh}%"></i><i></i></span><b>${pc(y.score)}%</b></span><span class="res ${w.winner === me ? 'a' : w.winner ? 'b' : ''}">${res(w)}</span>${ic('chev')}</summary>
        <div class="more"><p>${why(w)} You studied ${hm(x.minutes)} of ${hm(x.target)}, ${rival() ? name(rival()) : 'your rival'} ${hm(y.minutes)} of ${hm(y.target)}.</p>${d ? table(w, d) : '<p class="empty">Loading…</p>'}</div></details>`; };
    return { html: head('History', weeks.length ? 'Every week you have both finished.' : '')
      + (real.length ? `<section class="tally ${color().left}-${color().right}"><div><b>${my}</b><span>${my === 1 ? 'week' : 'weeks'} won by you</span></div><div><b>${th}</b><span>${th === 1 ? 'week' : 'weeks'} won by ${rival() ? name(rival()) : 'your rival'}</span></div>${no ? `<p>${plural(no, 'week')} without a winner</p>` : ''}</section>` : '')
      + `<section class="card weeks">${weeks.map(row).join('') || `<p class="empty">The first result comes on ${rival() ? long(add(firstWeek(), 7)) + ', at noon' : 'the Sunday after your first week'}.</p>`}</section>` };
  }
  const table = (w, d) => { const R = { full: 'Full day', half: 'Half day', blank: 'Blank day', frozen: 'Locked' }, c = x => x ? `<b>${pc(x.effectiveness)}%</b><em>${hm(x.minutes)} of ${hm(x.target)}</em><em>${R[x.result] || ''}</em>` : '<em>–</em>';
    return `<table><thead><tr><th scope="col">Day</th><th scope="col">You</th><th scope="col">${rival() ? name(rival(), 1) : 'Rival'}</th></tr></thead><tbody>${[0, 1, 2, 3, 4, 5, 6].map(i => { const k = add(w.start, i); return `<tr><th scope="row">${fmt(k, { weekday: 'short', day: 'numeric' })}</th><td>${c(d.find(x => x.day === k && x.user_id === S.me.id))}</td><td>${c(d.find(x => x.day === k && x.user_id !== S.me.id))}</td></tr>`; }).join('')}</tbody></table>`; };

  /* ---------- settings ---------- */
  const KINDS = [['session_start', 'Starts studying'], ['session_end', 'Finishes a study session, with its length'], ['practice_end', 'Finishes practice of 30 minutes or more'], ['day_goal', 'Completes the daily goal'], ['week_goal', 'Completes the weekly target'], ['achievement', 'Unlocks an achievement'], ['day_lowered', 'Lowers a day’s target'], ['base_changed', 'Changes base hours']];
  const OURS = [['week_won', 'The week’s result'], ['base_open', 'Base hours open, Saturday 6 pm']];
  let push = 'unknown';
  const canPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  function settings() {
    const p = S.prefs, sw = ([k, l]) => `<label class="set"><span>${l}</span><input type="checkbox" role="switch" data-pref="${k}" ${p.off.includes(k) ? '' : 'checked'}></label>`;
    const hr = (id, v) => `<select id="${id}" data-quiet>${[...Array(24)].map((_, h) => `<option value="${h}" ${h === v ? 'selected' : ''}>${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}</option>`).join('')}</select>`;
    const base = q => `<div class="set"><span>${q === mine() ? 'You' : esc(q.name)}</span><b>${q.app === 'cspro' ? `${hm(q.normal)} a day, ${hm(q.performance)} on a Performance Day` : `${hm(q.normal)} a day`}</b></div>`;
    const ios = /iPhone|iPad/.test(navigator.userAgent);
    const dev = push === 'on' ? `<p>This device gets notifications when ${HERE} is closed.</p><button class="btn quiet" data-act="pushoff">Turn off here</button>`
      : !canPush ? `<p>${ios ? `On an iPhone, first add ${HERE} to the Home Screen from the Share menu, then open it from there and turn notifications on.` : 'This browser cannot receive notifications.'}</p>`
      : !S.push_key ? '<p>Phone notifications are being set up. Pop-ups inside the app already work.</p>'
      : push === 'blocked' ? '<p>Notifications are blocked for this site. Allow them in the browser’s site settings, then come back.</p>' : `<p>Get notified on this device when ${HERE} is closed.</p><button class="btn" data-act="pushon">Turn on here</button>`;
    const ask = S.end_asked_by;
    return { html: head('Settings') + `<section class="card"><h2>Notifications</h2><div class="dev">${dev}</div>
      ${rival() ? `<h3>When ${name(rival())}</h3>${KINDS.map(sw).join('')}<h3>For both of you</h3>` : '<h3>What to tell you</h3>'}${OURS.map(sw).join('')}
      <div class="set"><span>Quiet hours</span><span class="hrs"><label class="sr" for="qf">From</label>${hr('qf', p.quiet_from)} to <label class="sr" for="qt">Until</label>${hr('qt', p.quiet_to)}</span></div><p class="foot">In quiet hours the phone stays silent. What matters arrives when they end.</p></section>
      ${rival() ? `<section class="card"><h2>Base hours</h2>${base(mine())}${base(rival())}<p class="foot">Set in ${APP[mine().app]}, on Saturday from 6 pm to midnight, for the next week.</p></section>` : ''}
      <section class="card"><h2>Account</h2><div class="set"><span>Logged in as</span><b>${esc(Api.me().email || '')}</b></div><div class="set"><span>Rival ID</span><b>${esc(S.rival_id)}</b></div>
      ${rival() ? `<div class="set"><span>Rival</span><b>${esc(rival().name)}, since ${fmt(dayIn(S.rivals_since), { day: 'numeric', month: 'long', year: 'numeric' })}</b></div>` : ''}</section>
      ${rival() ? `<section class="card"><h2>End the rivalry</h2>${!ask ? '<p>Both of you have to agree. The record stays.</p><button class="btn quiet danger" data-act="end">Ask to end it</button>' : ask === S.me.id ? `<p>You asked to end the rivalry. ${name(rival(), 1)} has not agreed yet.</p><button class="btn quiet" data-act="stay">Take it back</button>` : `<p>${name(rival(), 1)} asked to end the rivalry.</p><div class="row"><button class="btn quiet danger" data-act="end">Agree and end it</button><button class="btn quiet" data-act="stay">Keep going</button></div>`}</section>` : ''}${rules()}` };
  }
  async function pushState() {
    if (!canPush) return;
    if (Notification.permission === 'denied') { push = 'blocked'; return; }
    const reg = await navigator.serviceWorker.getRegistration(), sub = reg && await reg.pushManager.getSubscription();
    push = sub && Notification.permission === 'granted' ? 'on' : 'off'; if (push === 'on') await sendSub(sub).catch(() => {});
  }
  const sendSub = s => { const k = s.toJSON().keys; return Api.rpc('rv_push_on', { p_endpoint: s.endpoint, p_p256dh: k.p256dh, p_auth: k.auth }); };
  async function pushOn() {
    if (await Notification.requestPermission() !== 'granted') { await pushState(); return paint(true); }
    const reg = await navigator.serviceWorker.ready, key = Uint8Array.from(atob(S.push_key.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    await sendSub(await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key })); push = 'on'; paint(true); say('Notifications on', 'This device is set');
  }
  async function pushOff() {
    const reg = await navigator.serviceWorker.ready, sub = await reg.pushManager.getSubscription();
    if (sub) { await Api.rpc('rv_push_off', { p_endpoint: sub.endpoint }); await sub.unsubscribe(); } push = 'off'; paint(true);
  }

  /* ---------- before there is anything to show ---------- */
  function gate(title, text, act) {
    $('#top').hidden = true; last = ''; document.body.className = 'gate';
    main.innerHTML = `<section class="stage door cspro-ascension"><div class="fade"></div><div class="in">${LOGO}<h1>${title}</h1><p>${text}</p>${act}</div></section>`;
    Stage($('.stage'), {});
  }
  const connect = () => gate('One moment', 'Your progress has to be saved online once before Rivalry opens.', '<button class="btn light" data-act="again">Try again</button>');
  const offline = () => gate('No connection', 'Rivalry could not reach the scoreboard. Check the internet and try again.', '<button class="btn light" data-act="again">Try again</button>');

  /* ---------- drawing ---------- */
  const VIEW = { home, activity, stats, history, settings };
  function paint(force) {
    if (!S) return;
    document.body.className = ''; document.documentElement.dataset.left = color().left; top(); need();
    const v = VIEW[tab()](), typing = main.contains(document.activeElement) && /INPUT|SELECT/.test(document.activeElement.tagName);
    if (v.html !== last && (force || !typing)) {   // nothing is redrawn while it is in use, or when nothing changed
      const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset : {}, cv = $('.silk');
      if (cv) cv.remove(); main.innerHTML = last = v.html;
      if (f.act) { const b = main.querySelector(`[data-act="${f.act}"]${f.v ? `[data-v="${CSS.escape(f.v)}"]` : ''}`); if (b) b.focus({ preventScroll: true }); }
    }
    const st = $('.stage'); if (st) Stage(st, { ...color(), at: innerWidth < 700 ? .5 + (v.at - .5) * .5 : v.at, alone: v.alone, busy: [!!S.live.me, !!S.live.rival] });
    tick(); main.dataset.view = tab();
  }
  // what the open page needs and does not have yet
  const asked = {};
  function need() {
    const get = (k, fn) => { if (asked[k]) return; asked[k] = 1; fn().then(() => { asked[k] = 0; failed[k] = false; paint(); }, () => { failed[k] = true; setTimeout(() => { asked[k] = 0; }, 5000); if (tab() === 'stats') paint(); }); };
    if (!feed && ['home', 'activity'].includes(tab())) get('feed', async () => { const l = await Api.rpc('rv_feed', { p_limit: 40 }); feedEnd = l.length < 40; feed = l; });
    if (tab() === 'stats' && rival() && allFor !== S.today + S.notice) get('all', async () => { const k = S.today + S.notice; all = await Api.read(`rv_days?select=*&day=gte.${first()}&user_id=in.(${S.me.id},${S.rival.id})&order=day`); allFor = k; });
    if (!weeks && ['home', 'stats', 'history'].includes(tab())) get('weeks', async () => { weeks = await Api.read('rv_weeks?select=*&order=start.desc&limit=500'); });
  }
  function tick() {
    const now = Date.now() + off;
    document.querySelectorAll('[data-since]').forEach(e => { const s = Math.max(0, Math.floor((now - Date.parse(e.dataset.since)) / 1000)), z = n => String(n).padStart(2, '0'); $('b', e).textContent = `${Math.floor(s / 3600)}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; });
    document.querySelectorAll('[data-until]').forEach(e => { e.textContent = hm(Math.max(0, (Date.parse(e.dataset.until) - now) / 60000)) + ' left'; });
  }

  /* ---------- what buttons do ---------- */
  const ACT = {
    again: () => refresh(true),
    copy: async b => { await navigator.clipboard.writeText(b.dataset.v); say('Copied', b.dataset.v); },
    yes: async b => { await Api.rpc('rv_answer_invite', { p_invite: +b.dataset.v, p_accept: true }); await refresh(true); }, no: async b => { await Api.rpc('rv_answer_invite', { p_invite: +b.dataset.v, p_accept: false }); await refresh(true); },
    unsend: async () => { await Api.rpc('rv_cancel_invite'); await refresh(true); },
    scene: async () => { await Api.rpc('rv_act'); await refresh(true); },
    who: b => { who = b.dataset.v; paint(true); },
    reload: () => { failed = {}; asked.all = asked.weeks = 0; paint(true); },
    older: async () => { const l = await Api.rpc('rv_feed', { p_before: feed[feed.length - 1].id, p_limit: 40 }); feedEnd = l.length < 40; feed = feed.concat(l); paint(true); },
    pushon: pushOn, pushoff: pushOff,
    end: async b => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Press again to confirm'; return; } await Api.rpc('rv_end_rivalry', { p_yes: true }); await refresh(true); }, stay: async () => { await Api.rpc('rv_end_rivalry', { p_yes: false }); await refresh(true); },
  };
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
    b.disabled = true;
    try { await ACT[b.dataset.act](b); } catch (x) { x.out ? parent.Login.check() : say('That did not work', x.status ? sentence(x.message) : 'Check the internet and try again', 'alert'); }
    b.disabled = false;
  });
  const sentence = s => s ? s[0].toUpperCase() + s.slice(1) : 'Try again';
  document.addEventListener('submit', async e => {
    e.preventDefault(); if (e.target.id !== 'invite') return;
    const er = $('.err', e.target), b = $('button', e.target); er.textContent = ''; if (!/^(RIVAL-?)?[A-Z0-9]{4}$/i.test($('#rid').value.trim())) { er.textContent = 'Enter the full ID, for example RIVAL-3P8X.'; return $('#rid').focus(); }
    b.disabled = true;
    try { const r = await Api.rpc('rv_invite', { p_rival_id: $('#rid').value }); if (r.ok) { document.activeElement.blur(); await refresh(true); paint(true); } else er.textContent = r.why === 'wait' ? 'Too many tries. Wait an hour, then try again.' : 'No free rival has that ID. Check it with them.'; }
    catch (x) { er.textContent = 'That did not go through. Check the internet and try again.'; }
    b.disabled = false;
  });
  main.addEventListener('change', async e => {
    const p = S && S.prefs, k = e.target.dataset.pref; if (!p || !(k || 'quiet' in e.target.dataset)) return;
    const was = JSON.parse(JSON.stringify(p));
    if (k) p.off = e.target.checked ? p.off.filter(x => x !== k) : [...p.off, k]; else { p.quiet_from = +$('#qf').value; p.quiet_to = +$('#qt').value; }
    try { await Api.rpc('rv_save_prefs', { p_off: p.off, p_quiet_from: p.quiet_from, p_quiet_to: p.quiet_to }); last = settings().html; } catch (x) { S.prefs = was; paint(true); say('Not saved', 'Check the internet and try again', 'alert'); }
  });
  main.addEventListener('toggle', async e => {
    const w = e.target.dataset.week; if (!w) return;
    if (!e.target.open) { open.delete(w); last = history().html; return; }
    if (open.has(w)) return;
    const ids = weeks.find(x => x.start === w).scores.map(s => s.user).join(',');
    try { open.set(w, await Api.read(`rv_days?select=*&day=gte.${w}&day=lte.${add(w, 6)}&user_id=in.(${ids})&order=day`)); paint(true); } catch (x) { e.target.open = false; }
  }, true);
  addEventListener('hashchange', () => { paint(true); scrollTo(0, 0); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S) refresh(); });
  setInterval(tick, 1000);
  setInterval(() => { live.check(); if (!document.hidden && S && (Date.now() - looked > 55000 || !both().every(live.up))) refresh(); }, 12000);

  (async () => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', () => S && refresh());   // a notification arrived (sw.js of the app)
    if (!Api.me().refresh) return parent.Login.check();
    await refresh(); pushState().then(() => paint(), () => {});
  })();
})();

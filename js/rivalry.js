/* rivalry.js — tells the Rivalry app what happens here, so the scoreboard and its notifications fill themselves:
   a session starting, a session ending with its length, the day's hours and productivity, goals reached, a lowered target, new achievements.
   Works once logged in (js/cloud.js). It only reads S; nothing here changes the progress. */
(function () {
  const R = Rules;
  // look: what the app knows now -> { live, ended, week, days, ach }; rpc: the logged-in backend; ready: progress is in step
  // Each thing goes out once. The backend also ignores repeats, so two devices never announce the same thing twice.
  function rivalry(KEY, look, rpc, ready) {
    const mem = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
    const keep = m => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} };
    let busy = false, wait = 0;
    async function run() {
      const uid = ready(); if (!uid || busy || Date.now() < wait) return;
      busy = true;
      let m = mem(); if (m.uid !== uid) m = { uid, days: {}, ev: [] };
      if (m.v !== 2) { m.v = 2; m.days = {}; }   // days are taken from 27 December: tell them again
      const now = Date.now(), n = look();
      // a refusal (a closed day) is final; no connection, or a locked account, is tried again
      const send = async (fn, args) => { try { await rpc(fn, args); } catch (e) { if (e.status !== 400 || e.out || e.message === 'locked') throw e; } };
      const event = async (kind, key, data) => { const k = kind + ':' + key; if (m.ev.includes(k)) return; await send('rv_post_event', { p_kind: kind, p_key: key, p_data: data }); m.ev = [...m.ev, k].slice(-120); keep(m); };
      try {
        const L = n.live, sig = L ? L.id + '|' + L.subject + (L.practice ? '|p' : '') : '';
        if (L ? sig !== m.live || now - m.liveAt > 3600e3 : m.live) {
          await send('rv_live', { p_on: !!L, p_subject: L ? L.subject : '', p_since: new Date(L ? L.since : now).toISOString(), p_practice: !!(L && L.practice) });
          m.live = sig; m.liveAt = now; keep(m);
        }
        // a run of short sessions is announced once: no second start is told within 30 minutes. Practice is never told at its start
        if (L && !L.practice && now - L.since < 30 * 60e3 && !m.ev.includes('session_start:' + L.id)) {
          if (now - m.toldAt < 30 * 60e3) m.ev.push('session_start:' + L.id);
          else { await event('session_start', L.id, { subject: L.subject }); m.toldAt = now; }
          keep(m);
        }
        // a finished session is told with its length; practice only from 30 minutes. Sessions from before this device was connected are not news
        if (!m.fin) m.fin = n.ended.map(s => s.id);
        else for (const s of n.ended) if (!m.fin.includes(s.id)) {
          if (s.minutes >= (s.practice ? 30 : 1)) await event(s.practice ? 'practice_end' : 'session_end', s.id, { subject: s.subject, minutes: s.minutes, end: s.end });
          m.fin = [...m.fin, s.id].slice(-120); keep(m);
        }
        for (const d of n.days) {
          const s = [d.minutes, d.target, d.productivity, d.bubbles].join();
          if (m.days[d.day] !== s && (m.days[d.day] || d.minutes || d.bubbles)) {
            await send('rv_report_day', { p_day: d.day, p_minutes: d.minutes, p_target: d.target, p_productivity: d.productivity, p_bubbles: d.bubbles });
            m.days[d.day] = s; keep(m);
          }
          if (d.lowered) await event('day_lowered', d.day + ':' + d.lowered.now, d.lowered);
          if (d.minutes >= d.target) await event('day_goal', d.day, { minutes: d.target });
        }
        Object.keys(m.days).forEach(k => { if (!n.days.some(d => d.day === k)) delete m.days[k]; });
        if (n.week.minutes >= n.week.target) await event('week_goal', n.week.sunday, { minutes: n.week.target });
        // achievements from before this device was connected are not news
        const had = m.ach; if (!had) m.ach = n.ach.map(a => a.id);
        else for (const a of n.ach) if (!had.includes(a.id)) { if (a.today) await event('achievement', a.id, { name: a.name }); had.push(a.id); }
        keep(m);
      } catch (e) { wait = Date.now() + 30000; }
      busy = false;
    }
    let soon = 0; addEventListener('sd-saved', () => { clearTimeout(soon); soon = setTimeout(run, 150); });   // at once; the timer is the backup
    setInterval(run, 4000); setTimeout(run, 1500);
    document.addEventListener('visibilitychange', () => setTimeout(run, 300)); addEventListener('online', () => { wait = 0; run(); });
    return run;
  }

  const done = d => R.sessionsOn(d).reduce((a, s) => a + (s.end - s.start), 0) / 60000;   // finished sessions only
  const subject = s => { const c = SYLLABUS.all.find(x => x.id === (s.chapterId ? s.chapterId.split('-')[0] : s.subj)); return c ? c.name : ''; };
  function look() {
    const t = Store.today(), sunday = Store.addDays(t, -Store.weekday(t)), r = S.running, c = r && r.chapterId && R.chapter(r.chapterId);
    const day = d => {
      const x = S.days[d] || {}, min = done(d);
      return { day: d, minutes: Math.floor(min + 1e-6), target: R.timerTarget(d), productivity: Math.round(R.avgProductivity(d) * 100) / 100,
        bubbles: (min >= R.baseTarget(d) ? 1 : 0) + (R.bubble2(d) ? 1 : 0),
        lowered: d === t && x.reduced && x.target < S.settings.defaultTarget ? { was: S.settings.defaultTarget, now: x.target } : null };
    };
    return {
      live: r ? { id: r.id, since: r.start, subject: c ? c.course.name : '', practice: !!r.auto } : null,
      ended: S.sessions.filter(s => s.end > Date.now() - 12 * 3600e3).map(s => ({ id: s.id, end: s.end, minutes: Math.floor((s.end - s.start) / 60000), subject: subject(s), practice: !!s.auto })),
      days: [Store.addDays(t, -1), t].filter(d => d >= S.startedOn).map(day),
      week: { sunday, minutes: [0, 1, 2, 3, 4, 5, 6].reduce((a, i) => a + done(Store.addDays(sunday, i)), 0), target: 6 * S.settings.defaultTarget + R.PERFORMANCE_MIN },
      ach: Object.keys(S.ach).map(id => ({ id, name: App.achName(id), today: S.ach[id] === t }))
    };
  }
  window.Rivalry = { look, run: rivalry('sd.rivalry', look, Cloud.rpc, Cloud.ready) };
})();

/* live.js — listens for "look again" messages from the backend (Rivalry backend/006_live.sql), so nothing has to wait for a timer.
   The same file is in Catalyst (js/live.js) and in Rivalry (app/live.js). A message carries no study data; the app then reads as usual.
   Live({ url, key, topics: () => [names], token: async () => access token, on: (name, data) => {} }) -> { check(), up(name) }
   on() also runs, with no data, each time a line comes up, because something may have been missed.
   If a line cannot be had, the timers of the app go on doing the work. */
window.Live = function ({ url, key, topics, token, on }) {
  const P = 'realtime:', AGAIN = 5 * 60000;   // a refused name is asked for again after 5 minutes
  let ws = null, opening = false, tries = 0, next = 0, ref = 0, beat = 0, answered = true, sent = '';
  const lines = {};                            // name -> { state: 'asked'|'up'|'no', ref, at }
  const push = (topic, event, payload) => { ws.send(JSON.stringify({ topic, event, payload, ref: String(++ref), join_ref: lines[topic.slice(P.length)] ? lines[topic.slice(P.length)].ref || String(ref) : null })); return String(ref); };
  const drop = () => { const w = ws; ws = null; clearInterval(beat); Object.keys(lines).forEach(k => delete lines[k]); if (w) { w.onopen = w.onmessage = w.onclose = w.onerror = null; try { w.close(); } catch (e) {} } };
  const lost = () => { drop(); next = Date.now() + Math.min(60000, 1000 * 2 ** tries++) * (.75 + Math.random() / 2); setTimeout(check, next - Date.now() + 50); };

  async function check() {
    const want = topics();
    if (!want.length) return ws && drop();
    if (opening || Date.now() < next || navigator.onLine === false) return;
    if (ws && ws.readyState > 1) return lost();
    if (!ws) {
      opening = true;
      try { await token(); } catch (e) { opening = false; next = Date.now() + 30000; return; }   // logged out or offline: the timers ask again
      opening = false;
      try { ws = new WebSocket(url.replace(/^http/, 'ws') + '/realtime/v1/websocket?vsn=1.0.0&apikey=' + key); } catch (e) { return lost(); }
      answered = true; sent = '';
      ws.onopen = () => { beat = setInterval(pulse, 25000); check(); };
      ws.onclose = ws.onerror = lost; ws.onmessage = hear;
      return;
    }
    if (ws.readyState !== 1) return;
    Object.keys(lines).forEach(n => { if (!want.includes(n)) { push(P + n, 'phx_leave', {}); delete lines[n]; } });
    let t; try { t = await token(); } catch (e) { return; }
    if (!ws || ws.readyState !== 1) return;
    if (sent && t !== sent) Object.keys(lines).forEach(n => { if (lines[n].state === 'up') push(P + n, 'access_token', { access_token: t }); });
    sent = t;
    want.forEach(n => {
      const l = lines[n]; if (l && !(l.state === 'no' && Date.now() > l.at)) return;
      lines[n] = { state: 'asked' };
      lines[n].ref = push(P + n, 'phx_join', { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, postgres_changes: [], private: true }, access_token: t });
    });
  }
  function pulse() { if (!answered) return lost(); answered = false; push('phoenix', 'heartbeat', {}); check(); }
  function hear(e) {
    let m; try { m = JSON.parse(e.data); } catch (x) { return; }
    if (m.topic === 'phoenix') { answered = true; return; }
    const n = m.topic.slice(P.length), l = lines[n]; if (!l) return;
    if (m.event === 'phx_reply' && m.ref === l.ref && l.state === 'asked') {
      if (m.payload.status === 'ok') { l.state = 'up'; tries = 0; on(n, null); } else { l.state = 'no'; l.at = Date.now() + AGAIN; }
    } else if ((m.event === 'phx_close' || m.event === 'phx_error') && (!m.ref || m.ref === l.ref)) { l.state = 'no'; l.at = Date.now() + 5000; setTimeout(check, 5100); }
    else if (m.event === 'broadcast') on(n, (m.payload && m.payload.payload) || {});
  }
  addEventListener('online', () => { next = 0; tries = 0; check(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { next = 0; check(); } });
  return { check, up: n => !!lines[n] && lines[n].state === 'up' };
};

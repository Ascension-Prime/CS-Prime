/* merge.js — combines two versions of the progress. No screen, no storage: Merge.states(base, mine, theirs) -> state.
   base = the last version both sides agreed on (null when there is none). A change on one side only is kept, deletions too.
   When both sides changed the same thing: lists join by id, counters add up both changes, and otherwise the newer writer (mine) wins.
   Without a base nothing counts as deleted, counters take the larger number (so nothing is counted twice), and theirs wins ties. */
(function (root) {
  const isO = v => v && typeof v === 'object' && !Array.isArray(v), A = Array.isArray;
  const sorted = v => A(v) ? v.map(sorted) : isO(v) ? Object.keys(v).sort().reduce((o, k) => { if (v[k] !== undefined) o[k] = sorted(v[k]); return o; }, {}) : v;
  const str = v => JSON.stringify(sorted(v)), eq = (a, b) => a === b || str(a) === str(b);
  const copy = v => v === undefined ? v : JSON.parse(JSON.stringify(v));
  const ADD = new Set(['mcq', 'learn', 'practice', 'wrong', 'secs', 'xp']);
  const keyOf = x => isO(x) ? (x.id != null ? 'i' + x.id : x.at != null ? 't' + x.at : null) : null;
  const when = x => x.start || x.at || 0;

  function list(b, m, t, path, has) {
    const all = [...(b || []), ...m, ...t];
    if (all.length && all.every(x => keyOf(x))) {
      const M = a => new Map((a || []).map(x => [keyOf(x), x])), B = M(b), X = M(m), Y = M(t), out = [];
      new Set([...Y.keys(), ...X.keys()]).forEach(k => { const v = any(B.get(k), X.get(k), Y.get(k), path.concat('*'), has); if (v !== undefined) out.push(v); });
      return out.every(x => when(x)) ? out.sort((p, q) => when(p) - when(q)) : out;
    }
    if (all.every(x => !x || typeof x !== 'object')) {   // plain ids
      const B = new Set(b || []), X = new Set(m), Y = new Set(t);
      return [...new Set([...t, ...m])].filter(v => !B.has(v) || (X.has(v) && Y.has(v)));
    }
    return copy(has ? m : t);
  }

  function any(b, m, t, path, has) {
    if (has ? eq(m, b) : eq(m, t)) return copy(t);
    if (has && eq(t, b)) return copy(m);   // equal changes on both sides still go on: 5 answers here and 5 there make 10
    const k = path[path.length - 1], top = path[0];
    if (top === 'running') return running(b, m, t, has);
    if ((top === 'practice' || top === 'writing') && path.length === 1) return set(b, m, t, has);
    if (top === 'paused' && path.length === 2 && m && t) return copy((m.t || 0) >= (t.t || 0) ? m : t);
    if (k === 'done' && top === 'chapters' && !has) return !!(m || t);
    if (m === undefined || t === undefined) return copy(m === undefined ? t : m);   // removed here, changed there: the change stays
    if (k === 'mix') return copy(t);                                              // a day's fifty is one set: keep the one already shared
    if (isO(m) && isO(t)) {
      const o = {}, B = isO(b) ? b : {};
      new Set([...Object.keys(t), ...Object.keys(m)]).forEach(n => { const v = any(B[n], m[n], t[n], path.concat(n), has); if (v !== undefined) o[n] = v; });
      return o;
    }
    if (A(m) && A(t)) return list(A(b) ? b : null, m, t, path, has);
    if (typeof m === 'number' && typeof t === 'number') {
      if (ADD.has(k)) return has ? Math.max(0, m + t - (typeof b === 'number' ? b : 0)) : Math.max(m, t);
      if (top === 'skips' || path[2] === 'written' || path[2] === 'drafts' || (top === 'sessions' && k === 'end')) return Math.max(m, t);
    }
    if (top === 'ach' || top === 'startedOn') return m < t ? m : t;               // the earlier day
    if (top === 'written' && k === 'draft') return String(m).length >= String(t).length ? m : t;
    return copy(has ? m : t == null ? m : t);
  }

  function running(b, m, t, has) {
    if (!m || !t) return has && b ? null : copy(m || t || null);   // ended on one device: ended
    if (m.id === t.id) return Object.assign({}, copy(t), copy(m), m.prompt === 'ok' || t.prompt === 'ok' ? { prompt: 'ok' } : {});
    return copy(m.start <= t.start ? m : t);                       // two at once: the earlier one covers both
  }

  // the set on screen is one thing: ended on one device, ended; else the one answered last
  function set(b, m, t, has) {
    if (!m || !t) return has && b ? null : copy(m || t || null);
    return copy((m.t || m.start) >= (t.t || t.start) ? m : t);
  }

  // achXp(id) = the XP an achievement gave, so one unlocked on both devices counts once
  function states(base, mine, theirs, achXp, joining) {
    const has = !!base, w = s => (s && s.wiped) || 0;
    if (w(mine) !== w(theirs) && !joining) {   // Start over on one device clears the others
      const side = w(mine) > w(theirs) ? mine : theirs;
      if (w(side) > w(base)) return copy(side);
    }
    const out = any(base || undefined, mine, theirs, [], has) || {};
    if (w(mine) || w(theirs)) out.wiped = Math.max(w(mine), w(theirs));
    const xp = achXp || (() => 0), ach = o => (o && o.ach) || {};
    if (has) { let twice = 0; Object.keys(ach(mine)).forEach(id => { if (ach(theirs)[id] && !ach(base)[id]) twice += xp(id); });
      out.xp = Math.max(0, (mine.xp || 0) + (theirs.xp || 0) - (base.xp || 0) - twice); }
    else out.xp = Math.max(out.xp || 0, Object.keys(ach(out)).reduce((a, id) => a + xp(id), 0));
    if (!has) Object.values(out.days || {}).forEach(d => { if (d && d.mcqIds) d.mcq = Math.max(d.mcq || 0, d.mcqIds.length); });
    // Review: on one side only and not settled by the base -> the latest answer decides
    const rm = mine.review || {}, rt = theirs.review || {}, rb = (base && base.review) || {}, last = {};
    (out.attempts || []).forEach(a => { last[a.qid] = a; });
    Object.keys(out.review || {}).forEach(q => {
      if (!!rm[q] === !!rt[q]) return;
      const here = rm[q] || rt[q], clean = has && !rb[q];   // simply new on one side
      if (!(clean && !answeredBoth(base, mine, theirs, q)) && last[q] && last[q].ok && last[q].at >= (here.added || 0)) delete out.review[q];
    });
    if (out.running && (out.sessions || []).some(s => s.id === out.running.id)) out.running = null;
    return out;
  }
  const news = (b, s, q) => { const old = new Set(((b && b.attempts) || []).map(a => a.id)); return (s.attempts || []).some(a => a.qid === q && !old.has(a.id)); };
  const answeredBoth = (b, m, t, q) => news(b, m, q) && news(b, t, q);

  // put `from` into `to` without replacing the objects a screen may be holding
  function pour(to, from) {
    Object.keys(to).forEach(k => { if (!(k in from)) delete to[k]; });
    Object.keys(from).forEach(k => { to[k] = into(to[k], from[k]); });
    return to;
  }
  function into(a, b) {
    if (isO(a) && isO(b)) return pour(a, b);
    if (A(a) && A(b)) {
      const old = new Map(a.filter(x => keyOf(x)).map(x => [keyOf(x), x])), next = b.map(x => old.has(keyOf(x)) ? pour(old.get(keyOf(x)), x) : x);
      a.length = 0; next.forEach(x => a.push(x)); return a;
    }
    return b;
  }
  root.Merge = { states, pour, eq, copy, str };
})(typeof window === 'undefined' ? globalThis : window);

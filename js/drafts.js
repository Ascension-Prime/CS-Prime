/* drafts.js — Draft drills in Practice (typed, not handwritten).
   Every `draft` block in content/learn/*.js becomes a drill, id `<topicId>~<blockIndex>`.
   Three recall levels:
     1 Grey parts  — the whole document shows; each [[grey part]] is blank and typed in place.
     2 Skeleton    — only short headings and set lines show; every run of body lines is one blank box.
     3 Blank page  — only the title; the whole draft is written in one box.
   Review: Compare turns the page into two columns: my draft as written on the left (read-only,
   the chosen part lit up; a My draft | Model switch), the evaluation on the right (score, structure at level 3, numbered parts,
   the chosen part's model text with missed words underlined, its tick; ← → step). Phone: tabs My draft | Evaluation.
   Level 3 matches each part against the best-fitting stretch of the text (a window of lines or sentences about the part's
   length), not the whole text, and checks the structure (heading, parties, recitals, operative part, closing, execution block,
   only those the model has, and their order); its score = 40% parts + 40% key words + 20% structure.
   Marking: each element (a grey part, or a body run at level 2) is matched against what was typed (80% fuzzy word match,
   Grade.coverage); elements at 60% or more come ticked, the rest unticked, and the ticks can be changed as an examiner would.
   Score = half the share of elements ticked + half the share of the model's key words found. {{fields}} are never compared.
   Attempts: S.drafts[id].tries[] = { at, lv, pct, el, kw }. The return date is worked out from the tries:
   a score under 70% brings the draft back tomorrow; each pass moves it on to 3, 7, 14 and then 30 days (Mastered after four passes).
   Bubble 2 (26 Dec 2026): a compared draft counts toward the day's 50 as 5 questions (Grey parts), 10 (Skeleton) or 15 (Blank page),
   once a day per draft (S.days[d].drafts[id]; a harder level later that day adds the difference). Under 30% it does not count.
   Names, dates, places and other {{fields}} are written too (the exam needs them): they are blanks,
   checked for being filled in (Particulars element), never compared word by word.
   Only DPA is on by default; Settings → Advanced switches each subject (S.settings.draftsOn[courseId]). */
(function () {
  const { $, esc, icon, fmt, toast } = App.h;
  const { today, addDays } = Store;
  const PASS = 70, TICK = .6, INT = [1, 3, 7, 14, 30], MASTERED = 4;
  const WORTH = { 1: 5, 2: 10, 3: 15 }, REAL = 30;   // questions a draft counts as, and the least score that counts
  const LEVELS = [[1, 'Grey parts'], [2, 'Skeleton'], [3, 'Blank page']];

  /* ---------- the index of every draft ---------- */
  let INDEX = null;
  function index() {
    if (INDEX) return INDEX;
    INDEX = [];
    SYLLABUS.courses.forEach(c => c.chapters.forEach(ch => (Learn.topicsOf(ch.id) || []).forEach(t => (t.body || []).forEach((b, bi) => {
      if (b.type === 'draft' && b.lines && b.lines.length) INDEX.push({ id: `${t.id}~${bi}`, course: c, ch, topic: t, b });
    }))));
    return INDEX;
  }
  const byId = id => index().find(d => d.id === id);
  const isOn = courseId => ((S.settings.draftsOn || { drafting: true })[courseId]) === true;
  const live = () => index().filter(d => isOn(d.course.id));
  const idFor = (topicId, bi) => `${topicId}~${bi}`;

  /* ---------- parsing a draft into lines, grey parts and body runs ---------- */
  const NOFIELD = s => s.replace(/\{\{.+?\}\}/g, ' ');
  const strip = l => l.replace(/^[\^>~]\s*/, '');
  const wordsOf = s => NOFIELD(s).replace(/\[\[|\]\]/g, '').split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length;
  function parse(b) {
    const lines = b.lines.map((raw, i) => {
      const align = (raw.match(/^([\^>~])/) || [])[1] || '', t = strip(raw), table = t.startsWith('|');
      const grey = []; t.replace(/\[\[(.+?)\]\]/g, (_, g) => grey.push(g));
      // a "set" line stays visible in the skeleton: no grey part and short (headings, salutations, place/date, signature lines)
      const set = !grey.length && (wordsOf(t) <= 6 || !NOFIELD(t).replace(/[|:.,()\s]/g, '').length);
      const fields = (t.replace(/\[\[.+?\]\]/g, '').match(/\{\{.+?\}\}/g) || []).length;
      return { i, raw, align, t, table, grey, set, fields };
    });
    // grey parts in order, each with a label from the nearest heading and the text in front of it on its line
    const parts = []; let head = '';
    lines.forEach(l => {
      if (l.set && !l.table && !l.t.includes('{{') && l.align !== '>' && NOFIELD(l.t).trim().replace(/[,:]$/, '').length > 1) head = NOFIELD(l.t).replace(/\s+/g, ' ').trim().replace(/[,:]$/, '');
      l.grey.forEach(g => {
        const before = NOFIELD(l.t.split('[[' + g + ']]')[0].split(']]').pop()).replace(/\|/g, ' ').replace(/\s+/g, ' ').trim().slice(-24);
        parts.push({ k: 'p' + parts.length, model: g, label: [head, before].filter(Boolean).join(' · ') });
      });
    });
    // body runs for the skeleton: consecutive lines that are not "set" lines
    const runs = []; let cur = null;
    lines.forEach(l => {
      if (l.set) { cur = null; return; }
      if (!cur) { cur = { k: 'r' + runs.length, lines: [], label: '' }; runs.push(cur); const prev = lines.slice(0, l.i).reverse().find(x => x.set && !x.t.includes('{{') && x.align !== '>' && NOFIELD(x.t).trim().length > 1); cur.label = prev ? NOFIELD(prev.t).replace(/\|/g, ' ').replace(/\s+/g, ' ').trim().replace(/[,:]$/, '') : 'Opening'; }
      cur.lines.push(l); l.run = cur.k;
    });
    runs.forEach(r => { r.model = r.lines.map(l => l.t.replace(/^\|/, '').replace(/\|/g, ' · ').replace(/\[\[|\]\]/g, '')).join('\n'); });
    return { lines, parts, runs };
  }
  const cache = {};
  const P = d => cache[d.id] || (cache[d.id] = parse(d.b));

  /* ---------- attempts and the return date ---------- */
  const rec = id => (S.drafts = S.drafts || {}, S.drafts[id]);
  function sched(id) {
    const r = rec(id); if (!r || !r.tries.length) return { status: 'new', step: 0, due: null, best: {} };
    let step = 0, due = null; const best = {};
    r.tries.forEach(t => {
      const d = Store.dayOf(t.at);
      if (t.pct >= PASS) { step = Math.min(step + 1, MASTERED); due = addDays(d, INT[step]); } else { step = 0; due = addDays(d, INT[0]); }
      best[t.lv] = Math.max(best[t.lv] || 0, t.pct);
    });
    const last = r.tries[r.tries.length - 1];
    return { status: due <= today() ? 'due' : step >= MASTERED ? 'mastered' : 'learning', step, due, best, last };
  }
  // one attempt per sitting: a second Compare or a changed tick updates it
  function record(id, lv, res, at, ticks) {
    S.drafts = S.drafts || {};
    const r = S.drafts[id] || (S.drafts[id] = { tries: [] });
    const t = { at: at || Date.now(), lv, pct: res.pct, el: res.el, kw: res.kw }; if (res.st != null) t.st = res.st; if (ticks && ticks.length) t.got = ticks.map(x => x ? 1 : 0).join('');
    const i = r.tries.findIndex(x => x.at === t.at);
    if (i >= 0) r.tries[i] = t; else r.tries.push(t);
    count(id, t);
    Store.save();
    return t.at;
  }
  function count(id, t) {
    if (t.pct < REAL || Store.dayOf(t.at) !== today()) return;
    const d = S.days[today()] || (S.days[today()] = {}), c = d.drafts || (d.drafts = {}), more = WORTH[t.lv] - (c[id] || 0);
    if (more > 0) { c[id] = WORTH[t.lv]; d.mcq = (d.mcq || 0) + more; }
  }
  const counted = id => ((S.days[today()] || {}).drafts || {})[id] || 0;
  const dueList = () => live().filter(d => sched(d.id).status === 'due');

  /* ---------- marking ---------- */
  const modelWords = m => Grade.words(NOFIELD(m));
  function markEl(model, typed) {
    const n = modelWords(model).length, cov = n ? Grade.coverage(NOFIELD(model), typed || '') : 1;
    return { n, hit: Math.round(cov * n), cov };
  }
  // the model's text with the key words the writer missed underlined; {{fields}} show as fields, never marked
  function missHL(model, typed) {
    const tw = Grade.words(NOFIELD(typed || ''));
    const has = g => tw.some(t => t === g || (Math.abs(t.length - g.length) <= .2 * Math.max(t.length, g.length) && Grade.sim(g, t) >= .8));
    return String(model || '').split(/(\{\{.+?\}\})/).map(x => x.startsWith('{{') ? `<span class="dfield">${esc(x.slice(2, -2))}</span>`
      : x.split(/([A-Za-z0-9₹%]+)/).map((w, i) => { if (!(i % 2)) return esc(w); const g = Grade.words(w)[0]; return g && !has(g) ? `<u>${esc(w)}</u>` : esc(w); }).join('')).join('').replace(/\n/g, '<br>');
  }
  function score(els, ticks, st) {
    const n = els.reduce((a, e) => a + e.n, 0), hit = els.reduce((a, e) => a + e.hit, 0);
    const kw = n ? Math.round(hit / n * 100) : 0, el = els.length ? Math.round(els.filter((e, i) => ticks[i]).length / els.length * 100) : 0;
    return st == null ? { kw, el, pct: Math.round((kw + el) / 2) } : { kw, el, st, pct: Math.round(.4 * kw + .4 * el + .2 * st) };
  }

  /* ---------- level 3: windows of the text, and the structure ---------- */
  // lines of the text; a long line (a draft written as one paragraph) is split into sentences
  function segments(text) {
    const out = [];
    String(text || '').split('\n').forEach((ln, line) => {
      const t = ln.trim(); if (!t) return;
      (t.split(/\s+/).length > 40 ? t.split(/(?<=[.;:?!])\s+(?=[A-Z(“"'])/) : [t]).forEach(x => x.trim() && out.push({ t: x.trim(), line, w: Grade.words(x) }));
    });
    return out;
  }
  function covW(mw, tw) {
    if (!mw.length) return 1;
    const used = new Set(); let hit = 0;
    mw.forEach(w => {
      let best = -1, bs = 0;
      for (let i = 0; i < tw.length; i++) {
        if (used.has(i)) continue; const t = tw[i];
        if (t === w) { best = i; bs = 1; break; }
        if (Math.abs(t.length - w.length) > .2 * Math.max(t.length, w.length)) continue;
        const x = Grade.sim(w, t); if (x > bs) { bs = x; best = i; }
      }
      if (bs >= .8) { hit++; used.add(best); }
    });
    return hit / mw.length;
  }
  // the stretch of consecutive segments (up to 1.6 × the part's key words) that covers the part best
  function bestWindow(model, segs) {
    const mw = Grade.words(NOFIELD(model)), cap = Math.max(6, Math.ceil(mw.length * 1.6));
    const words = (a, b) => segs.slice(a, b + 1).reduce((x, s) => x.concat(s.w), []);
    let best = { cov: 0, from: -1, to: -1 };
    for (let i = 0; i < segs.length; i++) {
      let w = 0, j = i;
      while (j < segs.length && (j === i || w + segs[j].w.length <= cap)) { w += segs[j].w.length; j++; }
      const cov = covW(mw, words(i, j - 1));
      if (cov > best.cov) best = { cov, from: i, to: j - 1 };
    }
    while (best.to > best.from && covW(mw, words(best.from, best.to - 1)) >= best.cov) best.to--;
    return best;
  }
  const SECS = [
    ['heading', 'Heading', null],
    ['parties', 'Parties', /^\s*((by and between|between|versus|in the matter of)\b|vs\.?\s|to,?\s*$)|\b(of the (one|other|first|second) part|hereinafter (called|referred to))\b/i],
    ['recitals', 'Recitals or facts', /^\s*(whereas|recitals?|background|(brief )?facts)\b/i],
    ['operative', 'Operative part', /\b(now (this|therefore|it is)|witnesseth|resolved (that|further)|agreed as follows|it is hereby|hereby (agree|grant|appoint|convey|declare|authori[sz]e|transfer|assign|undertake|confirm|certify)|respectfully (submits?|states?|showeth)|showeth|grounds\b|terms and conditions)/i],
    ['closing', 'Prayer or closing', /^\s*(prayer|it is,? therefore|wherefore|in witness whereof|yours (faithfully|sincerely|truly)|thanking you)\b/i],
    ['execution', 'Execution block', /\b(signed,? sealed|witness(es)?\b|signature|sd\/-|verification|deponent|authori[sz]ed signatory|for and on behalf of|place\s*:|date\s*:)/i]
  ];
  function sectionsIn(lines) {
    const ls = lines.map(x => x.trim()).filter(Boolean), pos = {};
    if (ls.length >= 3 && ls[0].split(/\s+/).length <= 14) pos.heading = 0;
    SECS.forEach(([k, , re]) => { if (!re) return; const i = ls.findIndex(l => re.test(l)); if (i >= 0) pos[k] = i; });
    return pos;
  }
  // only the sections the model has are asked for; order is checked against the model's order
  function structure(d, typed) {
    const mpos = sectionsIn(d.b.lines.map(l => strip(l).replace(/^\|/, '').replace(/\[\[|\]\]/g, '').replace(/\{\{(.+?)\}\}/g, '$1')));
    const asked = SECS.filter(([k]) => mpos[k] != null).sort((a, b) => mpos[a[0]] - mpos[b[0]]);
    if (asked.length < 3) return null;
    const mine = sectionsIn(String(typed || '').split('\n'));
    const secs = asked.map(([k, label]) => ({ k, label, found: mine[k] != null }));
    const at = secs.filter(x => x.found).map(x => mine[x.k]), order = at.every((v, i) => !i || v >= at[i - 1]);
    return { secs, order, pct: Math.max(0, Math.round(at.length / secs.length * 100) - (order ? 0 : 20)) };
  }

  /* ---------- the drill state for the open draft ---------- */
  let D = null;   // { id, lv, texts:{}, at, els, ticks, showModel, mode:'write'|'review', pane:'mine'|'model', tab:'draft'|'eval', sel, st, segs }
  const prefs = () => (S.settings.practice.drafts = Object.assign({ show: 'all', lv: 1 }, S.settings.practice.drafts || {}));
  function open(id) {
    if (!D || D.id !== id) D = { id, lv: prefs().lv, texts: {}, at: null, els: null, ticks: [], showModel: false, mode: 'write', pane: 'mine', tab: 'eval' };
  }

  /* ---------- rendering a level ---------- */
  const inl = s => esc(s).replace(/\{\{(.+?)\}\}/g, (_, f) => `<span class="dfield">${f}</span>`);
  const cls = a => ({ '^': 'c', '>': 'r', '~': 'i' }[a] || '');
  // greyFn renders a [[grey part]]; fieldFn (writing levels) turns a {{field}} outside grey parts into a blank to write in
  function lineHTML(l, greyFn, fieldFn) {
    let pi = 0;
    const body = s => {
      const parts = s.split(/(\[\[.+?\]\])/);
      return parts.map(x => x.startsWith('[[') ? greyFn(pi++) : fieldFn ? esc(x).replace(/\{\{(.+?)\}\}/g, () => fieldFn()) : inl(x)).join('');
    };
    if (l.table) return `<p class="dtrow">${l.t.slice(1).split('|').map(c => body(c.trim())).join('<i> · </i>')}</p>`;
    const c = cls(l.align);
    return `<p${c ? ` class="${c}"` : ''}>${body(l.t) || '&nbsp;'}</p>`;
  }
  const fill = k => `<span class="dfill" contenteditable="plaintext-only" spellcheck="false" role="textbox" aria-label="Write the particulars" data-dk="${k}">${esc(D.texts[k] || '')}</span>`;
  function docL1(d) {
    const p = P(d); let n = 0, f = 0;
    const doc = p.lines.map(l => {
      const start = n; n += l.grey.length;
      return lineHTML(l, j => { const k = 'p' + (start + j); return `<span class="dfocus" contenteditable="plaintext-only" spellcheck="false" role="textbox" aria-label="Write this part" data-dk="${k}">${esc(D.texts[k] || '')}</span>`; }, () => fill('f' + f++));
    }).join('');
    return `<div class="bx draft writing unmasked dr-doc"><div class="draft-doc">${doc}</div></div>`;
  }
  function docL2(d) {
    const p = P(d), seen = new Set(); let f = 0;
    const doc = p.lines.map(l => {
      if (l.set) return lineHTML(l, () => '', () => fill('f' + f++));
      if (seen.has(l.run)) return '';
      seen.add(l.run); const r = p.runs.find(x => x.k === l.run), rows = Math.max(2, Math.min(14, Math.ceil(wordsOf(r.model) / 12) + r.lines.length - 1));
      return `<textarea class="drun" data-dk="${r.k}" rows="${rows}" spellcheck="false" aria-label="Write: ${esc(r.label)}" placeholder="${r.lines.length} line${r.lines.length > 1 ? 's' : ''} here">${esc(D.texts[r.k] || '')}</textarea>`;
    }).join('');
    return `<div class="bx draft writing dr-doc"><div class="draft-doc">${doc}</div></div>`;
  }
  function docL3(d) {
    return `<div class="bx draft writing dr-doc"><div class="draft-head"><span class="bx-l">Draft · blank page</span><h5>${esc(d.b.title)}</h5></div>
      <textarea class="dblank" data-dk="all" rows="22" spellcheck="false" aria-label="Write the whole draft">${esc(D.texts.all || '')}</textarea></div>`;
  }
  // the model with grey parts shown (lineHTML drops them, so rebuild with the text in)
  const modelDoc = d => P(d).lines.map(l => lineHTML(l, j => `<span class="dfocus">${inl(l.grey[j])}</span>`)).join('');
  function modelFull(d) {
    return `<div class="bx draft unmasked dr-model"><div class="draft-head"><span class="bx-l">Model draft</span><h5>${esc(d.b.title)}</h5></div><div class="draft-doc">${modelDoc(d)}</div></div>`;
  }

  /* ---------- compare ---------- */
  function elements(d, lv) {
    const p = P(d);
    const list = lv === 2 && p.runs.length ? p.runs : p.parts.length ? p.parts : p.runs;
    const segs = D.segs = lv === 3 ? segments(D.texts.all) : null;
    const els = list.map(e => {
      if (!segs) return Object.assign({ k: e.k, label: e.label || 'Part', model: e.model, typed: D.texts[e.k] || '' }, markEl(e.model, D.texts[e.k] || ''));
      const w = bestWindow(e.model, segs), n = modelWords(e.model).length;
      return { k: e.k, label: e.label || 'Part', model: e.model, typed: w.from < 0 ? '' : segs.slice(w.from, w.to + 1).map(x => x.t).join(' '), win: w, n, hit: Math.round(w.cov * n), cov: n ? w.cov : 1 };
    });
    const part = particulars(p, lv); if (part) els.push(part);
    return els;
  }
  // names, dates, places, numbering and signature lines: blanks at levels 1–2 (filled or not), signs of them at level 3
  function particulars(p, lv) {
    const label = 'Particulars: names, dates, places, signature';
    if (lv === 3) {
      const t = D.texts.all || '', signs = [/\b\d{1,2}(st|nd|rd|th)?[\s./-]+(\d{1,2}|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s./-]+\d{2,4}\b|\b(19|20)\d{2}\b/i, /\bplace\b/i, /\b(signature|signed|sd\/?-?|deponent|authorised signatory|advocate|for and on behalf)\b/i];
      const hit = signs.filter(r => r.test(t)).length;
      return { k: 'fx', label, model: 'Date and place of execution, names and addresses of the parties, signature block', typed: t, n: signs.length, hit, cov: hit / signs.length, fields: true };
    }
    const total = p.lines.filter(l => lv === 1 || l.set).reduce((a, l) => a + l.fields, 0);
    if (!total) return null;
    const filled = Object.keys(D.texts).filter(k => /^f\d+$/.test(k) && +k.slice(1) < total && D.texts[k].trim()).length;
    return { k: 'fx', label, model: `${filled} of ${total} blanks for names, dates, places and numbering filled in`, typed: '', n: total, hit: filled, cov: filled / total, fields: true };
  }
  function compare() {
    const d = byId(D.id); if (!d) return;
    const fresh = !D.els;
    D.els = elements(d, D.lv);
    D.st = D.lv === 3 ? structure(d, D.texts.all) : null;
    if (fresh || D.ticks.length !== D.els.length) D.ticks = D.els.map(e => e.cov >= TICK);
    const res = score(D.els, D.ticks, D.st ? D.st.pct : null);
    D.at = record(D.id, D.lv, res, D.at, D.ticks);
    D.res = res;
    if (fresh) { D.anim = true; D.mode = 'review'; D.tab = 'eval'; D.pane = 'mine'; const miss = D.ticks.indexOf(false); D.sel = miss < 0 ? 0 : miss; }
  }
  function ring(pct, ok, anim) {
    const len = 2 * Math.PI * 44, cls = ok ? 'pr-ok' : pct >= 50 ? 'pr-mid' : 'pr-no';
    return `<div class="pring dr-ring${anim ? '' : ' still'}"><svg viewBox="0 0 100 100"><circle class="pr-bg" cx="50" cy="50" r="44"/><circle class="pr-fg ${cls}" cx="50" cy="50" r="44" style="--len:${len.toFixed(1)};stroke-dasharray:${len.toFixed(1)};stroke-dashoffset:${(len * (1 - Math.min(100, pct) / 100)).toFixed(1)}"/></svg><div><b>${pct}%</b><span>${ok ? 'Passed' : 'Pass is 70%'}</span></div></div>`;
  }
  /* ---------- review: my draft on the left ---------- */
  const isFx = e => e && e.fields;
  function mineDoc(d) {
    const p = P(d), sel = D.els[D.sel] || {}, fx = isFx(sel);
    const fld = k => { const v = (D.texts[k] || '').trim(); return `<span class="dr-fld${v ? '' : ' empty'}">${v ? esc(v) : '&nbsp;'}</span>`; };
    const mark = (i, text, block) => { const e = D.els[i], t = (text || '').trim(), cls = `dr-mine ${D.ticks[i] ? 'ok' : 'no'}${i === D.sel ? ' hit' : ''}${t ? '' : ' empty'}${block ? ' blk' : ''}`;
      return `<${block ? 'div' : 'span'} class="${cls}" data-act="dr-sel" data-i="${i}" title="${esc(e ? e.label : '')}">${t ? esc(t).replace(/\n/g, '<br>') : 'nothing written'}</${block ? 'div' : 'span'}>`; };
    let html;
    if (D.lv === 3) {
      const segs = D.segs || [], w = !fx && sel.win ? sel.win : { from: -1, to: -1 }, lines = String(D.texts.all || '').split('\n');
      html = lines.map((ln, li) => { const ss = segs.map((x, si) => [x, si]).filter(([x]) => x.line === li);
        return ss.length ? `<p>${ss.map(([x, si]) => `<span class="dr-seg${si >= w.from && si <= w.to ? ' hit' : ''}">${esc(x.t)}</span>`).join(' ')}</p>` : '<p>&nbsp;</p>'; }).join('');
    } else if (D.lv === 1) {
      let n = 0, f = 0;
      html = p.lines.map(l => { const start = n; n += l.grey.length; return lineHTML(l, j => mark(start + j, D.texts['p' + (start + j)]), () => fld('f' + f++)); }).join('');
    } else {
      const seen = new Set(); let f = 0;
      html = p.lines.map(l => {
        if (l.set) return lineHTML(l, () => '', () => fld('f' + f++));
        if (seen.has(l.run)) return '';
        seen.add(l.run); const i = p.runs.findIndex(r => r.k === l.run);
        return mark(i, D.texts[l.run], true);
      }).join('');
    }
    return `<div class="draft-doc${fx ? ' fx' : ''}">${html}</div>`;
  }
  function leftHTML(d) {
    const lv = LEVELS.find(([v]) => v === D.lv)[1], mine = D.pane !== 'model';
    return `<div class="dr-lh"><div class="seg" data-seg="dr-pane"><button class="${mine ? 'on' : ''}" data-act="dr-pane" data-v="mine">My draft</button><button class="${mine ? '' : 'on'}" data-act="dr-pane" data-v="model">Model</button></div>
        <span class="dr-lh-a"><button class="btn quiet" data-act="dr-edit">Edit my draft</button><button class="btn quiet" data-act="dr-reset">Start again</button></span></div>
      <div class="bx draft unmasked dr-sheet${mine ? '' : ' model'}"><div class="draft-head"><span class="bx-l">${mine ? `My draft · ${lv}` : 'Model draft'}</span><h5>${esc(d.b.title)}</h5></div>
        <div id="dr-left-doc">${mine ? mineDoc(d) : `<div class="draft-doc">${modelDoc(d)}</div>`}</div></div>`;
  }

  /* ---------- review: the evaluation on the right ---------- */
  function ring(pct, ok, anim) {
    const len = 2 * Math.PI * 44, cls = ok ? 'pr-ok' : pct >= 50 ? 'pr-mid' : 'pr-no';
    return `<div class="pring dr-ring${anim ? '' : ' still'}"><svg viewBox="0 0 100 100"><circle class="pr-bg" cx="50" cy="50" r="44"/><circle class="pr-fg ${cls}" cx="50" cy="50" r="44" style="--len:${len.toFixed(1)};stroke-dasharray:${len.toFixed(1)};stroke-dashoffset:${(len * (1 - Math.min(100, pct) / 100)).toFixed(1)}"/></svg><div><b>${pct}%</b><span>${ok ? 'Passed' : 'Pass is 70%'}</span></div></div>`;
  }
  function paneHTML(e, i) {
    const n = D.els.length;
    const body = e.fields
      ? `<p class="dr-fxnote">${D.lv === 3 ? `${e.hit} of ${e.n} found: a date, a place and a signature line.` : `${e.hit} of ${e.n} blanks filled in: names, dates, places and numbers.`}</p>`
      : `<div class="dr-q"><h6>Model</h6><p>${e.typed.trim() ? missHL(e.model, e.typed) : missHL(e.model, e.model)}</p></div>
         <div class="dr-q dr-yours"><h6>You wrote</h6><p>${e.typed.trim() ? esc(e.typed).replace(/\n/g, '<br>') : '<span class="dr-none">Nothing written for this part.</span>'}</p></div>`;
    return `<div class="dr-pane">
      <div class="dr-pane-h"><div><span class="dr-step">Part ${i + 1} of ${n}</span><h3>${esc(e.label || 'Part ' + (i + 1))}</h3></div>
        <div class="dr-nav"><button class="dr-navb" data-act="dr-sel" data-i="${i - 1}" ${i ? '' : 'disabled'} aria-label="Previous part">${icon('back')}</button><button class="dr-navb" data-act="dr-sel" data-i="${i + 1}" ${i < n - 1 ? '' : 'disabled'} aria-label="Next part">${icon('next')}</button></div></div>
      ${body}
      <div class="dr-pane-f"><label class="dr-cover"><input type="checkbox" data-act="dr-tick" data-i="${i}" ${D.ticks[i] ? 'checked' : ''}><span>Counts as covered</span></label>
        ${e.fields ? '' : `<span class="muted small">${Math.round(e.cov * 100)}% of its key words · <u>underlined</u> = missed</span>`}</div>
    </div>`;
  }
  function evalHTML(d) {
    const r = D.res, ok = r.pct >= PASS, s = sched(d.id), got = D.ticks.filter(Boolean).length;
    const next = s.due ? (s.due === today() ? 'today' : s.due === addDays(today(), 1) ? 'tomorrow' : Store.parse(s.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })) : '';
    const sel = D.sel = Math.max(0, Math.min(D.els.length - 1, D.sel || 0)), anim = D.anim; D.anim = false;
    const st = D.st;
    return `<div class="dr-sum">${ring(r.pct, ok, anim)}
        <div class="dr-sum-m"><h2>${ok ? 'Well drafted.' : 'Worth another go.'}</h2>
          <div class="dr-facts"><span><b>${got}/${D.els.length}</b> parts</span><span><b>${r.kw}%</b> key words</span>${st ? `<span><b>${st.pct}%</b> structure</span>` : ''}${next ? `<span>Back <b>${next}</b></span>` : ''}</div>
          <p class="muted small">${counted(d.id) ? `Counts as ${counted(d.id)} of today’s ${Rules.DAILY_Q} questions` : `Counts toward today’s ${Rules.DAILY_Q} from ${REAL}%`}</p></div></div>
      ${st ? `<div class="dr-blk"><h6>Structure</h6><ul class="dr-st">${st.secs.map(x => `<li class="${x.found ? 'ok' : 'no'}">${icon(x.found ? 'check' : 'close')}${esc(x.label)}</li>`).join('')}</ul>
        ${st.order ? '' : '<p class="dr-warn">The sections are not in the model\'s order.</p>'}</div>` : ''}
      <div class="dr-blk"><div class="dr-blk-h"><h6>Parts</h6><span class="muted small">Tick or untick each as an examiner would</span></div>
        <div class="dr-chips">${D.els.map((e, i) => `<button class="dr-chip${D.ticks[i] ? ' on' : ''}${i === sel ? ' sel' : ''}" data-act="dr-sel" data-i="${i}" title="${esc(e.label || '')}" aria-label="Part ${i + 1}: ${esc(e.label || '')}">${D.ticks[i] ? icon('check') : i + 1}</button>`).join('')}</div></div>
      ${paneHTML(D.els[sel], sel)}`;
  }
  function reviewHTML(d) {
    const t = D.tab === 'eval' ? 'eval' : D.pane === 'model' ? 'model' : 'draft', b = (v, l) => `<button class="${t === v ? 'on' : ''}" data-act="dr-tab" data-v="${v}">${l}</button>`;
    return `<div class="seg dr-ptabs" data-seg="dr-tab">${b('draft', 'My draft')}${b('model', 'Model')}${b('eval', 'Evaluation')}</div>
      <div class="dr-review" data-tab="${D.tab === 'eval' ? 'eval' : 'draft'}"><div class="dr-left">${leftHTML(d)}</div><aside class="card dr-right" id="dr-res" aria-label="Evaluation">${evalHTML(d)}</aside></div>`;
  }
  // picking a part redraws both columns and brings the lit lines into view
  function redraw(scroll) {
    const d = byId(D.id), r = $('#dr-res'), l = $('#dr-left-doc');
    if (r) r.innerHTML = evalHTML(d);
    if (l && D.pane !== 'model') l.innerHTML = mineDoc(d);
    const c = $(`.dr-chip[data-i="${D.sel}"]`); c && c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (scroll) { const h = $('#dr-left-doc .hit'); if (h && h.offsetParent) { const b = h.getBoundingClientRect(); if (b.top < 70 || b.bottom > innerHeight - 20) h.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
  }

  /* ---------- views ---------- */
  const statusPill = s => s.status === 'new' ? '<span class="pill2 skip">New</span>' : s.status === 'due' ? '<span class="pill2 bad">Due</span>'
    : s.status === 'mastered' ? '<span class="pill2 ok">Mastered</span>' : `<span class="pill2 today">Next ${Store.parse(s.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>`;
  // a page in miniature: the shape of its lines, blue where the part was written from memory last time
  const SHAPE = [92, 100, 86, 100, 97, 72, 100, 58];
  function page(d, s) {
    const got = s.last && s.last.got, pct = s.last ? s.last.el / 100 : 0, w = i => SHAPE[(i + d.id.length) % SHAPE.length];
    return `<span class="px-doc" aria-hidden="true"><i class="h" style="--w:${Math.min(72, 24 + d.b.title.length)}%"></i>${SHAPE.map((_, i) => `<i class="${s.last && (got ? got[Math.floor(i * got.length / SHAPE.length)] === '1' : i < Math.round(pct * SHAPE.length)) ? 'k' : ''}" style="--w:${w(i)}%"></i>`).join('')}<i class="e" style="--w:34%"></i></span>`;
  }
  // one subject's drafts: practice · `<course>:drafts`
  function listView(c) {
    const p = prefs(), mine = live().filter(d => d.course.id === c.id).map(d => ({ d, s: sched(d.id) })), n = {}; mine.forEach(x => { n[x.s.status] = (n[x.s.status] || 0) + 1; });
    if (!mine.length) return `<div class="px">${Practice.head('Drafts', `Draft drills are off for ${esc(c.short)}. <button class="px-lk" data-go="settings">Open Settings</button>`, [c.id, c.short])}</div>`;
    if (p.show !== 'all' && !n[p.show]) p.show = 'all';
    const say = s => s.status === 'new' ? 'New' : `${s.status === 'due' ? 'Due today' : s.status === 'mastered' ? 'Mastered' : `Back ${Store.parse(s.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}, ${s.last.pct}% last time`;
    const card = ({ d, s }) => `<button class="px-dc" data-go="practice" data-arg="d:${d.id}">${page(d, s)}<b>${esc(d.b.title)}</b><span class="px-mu px-sm">${say(s)}</span></button>`;
    const group = (h, list) => list.length ? `<section class="card px-shelfc"><div class="sheet-h"><h2>${h}</h2><span class="px-mu px-sm">${list.length} ${list.length === 1 ? 'draft' : 'drafts'}</span></div><div class="px-docs">${list.map(card).join('')}</div></section>` : '';
    const shown = mine.filter(x => p.show === 'all' || x.s.status === p.show), first = p.show === 'all' ? shown.filter(x => x.s.status === 'due') : [], chs = [...new Set(shown.map(x => x.d.ch))];
    return `<div class="px">${Practice.head('Drafts', 'Write each document from memory, a little more of it every time.', [c.id, c.short])}
      <div class="px-flt"><div class="px-chips" role="group" aria-label="Show">${[['all', 'All'], ['due', 'Due'], ['new', 'New'], ['learning', 'Learning'], ['mastered', 'Mastered']].filter(([v]) => v === 'all' || n[v]).map(([v, l]) => Practice.chip('dl-set', v, p.show === v, `${l} <small>${v === 'all' ? mine.length : n[v]}</small>`, 'data-k="show"')).join('')}</div><span class="px-mu px-sm">Blue lines are parts you wrote from memory last time.</span></div>
      ${group('Due today', first)}${chs.map(ch => group(`Chapter ${ch.n}, ${esc(ch.title)}`, shown.filter(x => x.d.ch === ch && !first.includes(x)))).join('')}</div>`;
  }

  function drillView(id) {
    const d = byId(id);
    if (d && !isOn(d.course.id)) return `<header class="page-head"><button class="link back" data-go="practice" data-arg="${d.course.id}:drafts">${icon('back')}All drafts</button><h1>${esc(d.b.title)}</h1></header>
      <section class="card empty"><b>Draft drills are off for ${esc(d.course.short)}</b><p class="muted">Switch them on in Settings → Advanced.</p><button class="btn" data-go="settings">Open Settings</button></section>`;
    if (!d) return `<header class="page-head"><button class="link back" data-go="practice">${icon('back')}Practice</button><h1>Draft not found</h1></header>`;
    open(id);
    const s = sched(id), pp = P(d);
    const lvls = LEVELS.filter(([v]) => v !== 2 || pp.runs.length).map(([v, l]) => `<button class="${D.lv === v ? 'on' : ''}" data-act="dr-lv" data-v="${v}">${l}${s.best[v] != null ? ` <small>${s.best[v]}%</small>` : ''}</button>`).join('');
    const head = `<header class="page-head dr-head"><button class="link back" data-go="practice" data-arg="${d.course.id}:drafts">${icon('back')}All drafts</button>
        <p class="dr-crumb">${esc(d.course.short)} · Ch ${d.ch.n} · ${esc(d.topic.title)}</p><h1>${esc(d.b.title)}</h1>
        <div class="dr-bar"><div class="seg" data-seg="dr-lv">${lvls}</div>${statusPill(s)}</div></header>`;
    if (D.mode === 'review' && D.els) return head + reviewHTML(d);
    const doc = D.lv === 1 ? docL1(d) : D.lv === 2 ? docL2(d) : docL3(d);
    return `${head}
      ${doc}
      <div class="draft-ctl dr-ctl"><button class="btn" data-act="dr-compare">${icon('check')}${D.els ? 'Compare again' : 'Compare with the model'}</button>
        <button class="btn ghost" data-act="dr-model">${D.showModel ? 'Hide the model' : 'Show the model'}</button>
        <button class="btn quiet" data-act="dr-reset">Start again</button>
        <button class="btn quiet" data-go="learn" data-arg="t:${d.topic.id}">Read the topic</button></div>
      ${D.showModel ? modelFull(d) : ''}`;
  }

  // Practice routes to drafts; a draft opened by name puts a set left on screen away. Due drafts are listed in Review by js/practice.js.
  const base = App.VIEWS.practice;
  App.VIEWS.practice = function (a) {
    if (a && String(a).startsWith('d:')) { Practice.drop(); return drillView(String(a).slice(2)); }
    const busy = Practice.busy();
    const m = /^(\w+):drafts$/.exec(a || ''), c = m && SYLLABUS.courses.find(x => x.id === m[1]);
    return !busy && c ? listView(c) : base(a);
  };

  /* ---------- actions ---------- */
  document.addEventListener('input', e => { const f = e.target.closest('[data-dk]'); if (!f || !D) return; const d = byId(D.id); if (d) Auto.write.begin('d:' + D.id, d.ch.id); D.texts[f.dataset.dk] = f.value != null && f.tagName === 'TEXTAREA' ? f.value : f.textContent; });
  // the drafts due again (from Review): the list of the subject that has most of them
  App.ACT.ptab = a => { if (a.dataset.show) prefs().show = a.dataset.show; Store.save(); const n = {}; dueList().forEach(d => { n[d.course.id] = (n[d.course.id] || 0) + 1; }); const top = Object.keys(n).sort((x, y) => n[y] - n[x])[0]; App.go('practice', top ? top + ':drafts' : ''); };
  App.ACT['dl-set'] = a => { prefs()[a.dataset.k] = a.dataset.v; Store.save(); App.render(); };
  App.ACT['dr-lv'] = a => { const v = +a.dataset.v; if (v === D.lv) return; Auto.write.leave('d:' + D.id, false); D.lv = prefs().lv = v; D.texts = {}; D.at = null; D.els = null; D.ticks = []; D.mode = 'write'; Store.save(); App.render(); };
  App.ACT['dr-compare'] = () => { if (!D) return; const typed = Object.values(D.texts).join(' ').trim(); if (!typed) { toast('Write something first.'); return; } D.els = null; compare(); { const n = D.ticks.length, c = D.ticks.filter(Boolean).length; Auto.write.end('d:' + D.id, { c, w: 0, s: n - c, exp: WORTH[D.lv] * Auto.Q, chs: [byId(D.id).ch.id], unit: 'part' }); } App.render(); setTimeout(() => { const r = $('.dr-ptabs'); r && r.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); };
  App.ACT['dr-tick'] = a => { const i = +a.dataset.i; D.ticks[i] = a.checked; D.res = score(D.els, D.ticks, D.st ? D.st.pct : null); D.at = record(D.id, D.lv, D.res, D.at, D.ticks); redraw(); };
  App.ACT['dr-sel'] = a => { if (!D || !D.els) return; const i = +a.dataset.i; if (i < 0 || i >= D.els.length) return; D.sel = i; redraw(true); };
  App.ACT['dr-edit'] = () => { D.mode = 'write'; App.render(); setTimeout(() => { const f = $('.dr-doc [data-dk]'); f && f.scrollIntoView({ block: 'center' }); }, 60); };
  App.ACT['dr-pane'] = a => { D.pane = a.dataset.v; App.render(); };
  // phone: My draft | Model | Evaluation
  App.ACT['dr-tab'] = a => { const v = a.dataset.v; D.tab = v === 'eval' ? 'eval' : 'draft'; if (v !== 'eval') D.pane = v === 'model' ? 'model' : 'mine'; App.render(); };
  // ← and → step through the parts while the evaluation is open and nothing is being typed
  document.addEventListener('keydown', e => { if (!D || D.mode !== 'review' || !D.els || !$('.dr-review') || e.target.closest('input, textarea, [contenteditable]') || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!k) return; const i = (D.sel || 0) + k; if (i < 0 || i >= D.els.length) return; e.preventDefault(); D.sel = i; redraw(true); });
  App.ACT['dr-model'] = () => { D.showModel = !D.showModel; App.render(); };
  App.ACT['dr-reset'] = () => { Auto.write.leave('d:' + D.id, false); D.texts = {}; D.at = null; D.els = null; D.ticks = []; D.showModel = false; D.mode = 'write'; App.render(); };

  // Learn's own grey-part compare records a level-1 attempt too
  function fromLearn(topicId, bi, perPart, at) {
    const els = perPart.map(x => ({ n: x.n, hit: x.hit })), res = score(els, perPart.map(x => x.cov >= TICK));
    return record(idFor(topicId, bi), 1, res, at, perPart.map(x => x.cov >= TICK));
  }

  window.Drafts = { index, live, isOn, byId, idFor, sched, dueList, record, fromLearn, parse, segments, bestWindow, structure };
})();

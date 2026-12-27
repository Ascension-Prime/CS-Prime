/* content/practice/index.js — Subject-mode practice items, one file per course (content/practice/<course>.js).
   Shape (per chapter id from syllabus.js):

   PRACTICE.compliance['compliance-01'] = [
     { id: 'compliance-01-c001', type: 'cloze', topic: 'compliance-01-t03',
       text: 'The three components are Chart, Advisory and ___.',   // ___ marks the blank
       answer: 'Scorecard', alt: ['Compliance Scorecard'] },          // alt: other accepted answers (optional)
     { id: 'compliance-01-m001', type: 'mcq', topic: 'compliance-01-t03',
       q: 'Which is not a component of the framework?',
       options: ['…', '…', '…', '…'], answer: 3,                      // index of the right option
       why: 'One-line reason shown with feedback.' }                  // optional
   ];

   Ids are permanent (Review and attempts key on them): only append new items, never renumber.
   Course files use PRACTICE.build(chapterId, cloze[], mcq[]) with compact rows:
     cloze row: [n, topicNo, text, answer, alt?, why?, tags?]      mcq row: [n, topicNo, q, options[], answerIndex, why?, tags?]
   tags: space-separated words. What the question rests on, for the four kinds under Provisions: 'sec' a section (an Act, a code or its
   rules), 'reg' a regulation (SEBI, RBI, IRDAI, IFSCA…), 'study' a case study, 'law' a case law; no such tag = a question on the
   concept. 'prov' is the older form of 'sec' or 'reg' (content/practice/sources.js works out which). 'L1' straightforward,
   'L2' intermediate, 'L3' exam-hard; 'new' = rests on a recent change in law (verify against the latest notification).
   Built items carry src, kind, lvl (0–3) and flag. */
window.PRACTICE = {};
/* Rows may be written with the right option anywhere; build() reorders options with a fixed per-id seed so
   right answers spread evenly over A–D and stay put between loads. "All/None/Any of the above" stays last. */
PRACTICE.build = function (ch, cloze, mcq) {
  const pad = n => String(n).padStart(3, '0'), tp = t => `${ch}-t${String(t).padStart(2, '0')}`;
  const seed = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0) / 4294967296); };
  const mix = (id, options, answer) => {
    // ICSI's standard answer sets (Assertion-Reason; 1 only / 2 only / Both / Neither) keep their printed order
    if (/^Both A and R are true/.test(options[0]) || (/^1 only$/.test(options[0]) && /^Neither/.test(options[3] || ''))) return { options, answer };
    const fixed = /^(all|none|any) of the above$/i, rnd = seed(id);
    const free = options.map((o, i) => i).filter(i => !fixed.test(options[i]));
    for (let i = free.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [free[i], free[j]] = [free[j], free[i]]; }
    const order = options.map((o, i) => fixed.test(o) ? i : free.shift());
    return { options: order.map(i => options[i]), answer: order.indexOf(answer) };
  };
  const tag = g => ({ src: (/\b(sec|reg|study|law)\b/.exec(g || '') || [])[1], kind: /\bprov\b/.test(g || '') ? 'prov' : '', lvl: +((/\bL([123])\b/.exec(g || '') || [])[1] || 0), flag: /\bnew\b/.test(g || '') });
  return cloze.map(([n, t, text, answer, alt, why, g]) => ({ id: `${ch}-c${pad(n)}`, type: 'cloze', topic: tp(t), text, answer, alt: alt || [], why: why || '', ...tag(g) }))
    .concat(mcq.map(([n, t, q, options, answer, why, g]) => { const id = `${ch}-m${pad(n)}`; return { id, type: 'mcq', topic: tp(t), q, ...mix(id, options, answer), why: why || '', ...tag(g) }; }));
};

/* Short answers, written in the set and marked point by point (js/practice.js).
   row: [n, topicNo, marks (2 or 5), q, points[], model, tags?, need?]      id: <chapter>-w001
   points: words between *stars* decide the point (a figure, a time limit, "not"); "*fifteen|15*" shows the first form, accepts either.
   need: how many points earn full marks (all of them when absent). */
PRACTICE.write = function (ch, rows) {
  const list = Object.values(PRACTICE).map(c => c && c[ch]).find(Array.isArray), pad = (n, k) => String(n).padStart(k, '0');
  rows.forEach(([n, t, marks, q, points, model, g, need]) => list.push({ id: `${ch}-w${pad(n, 3)}`, type: 'write', topic: `${ch}-t${pad(t, 2)}`, marks, q, points, model, need, why: '', kind: '',
    lvl: +((/\bL([123])\b/.exec(g || '') || [])[1] || 0), flag: /\bnew\b/.test(g || '') }));
};

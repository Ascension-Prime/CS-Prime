/* sample.js — made-up progress for "Look around first": four weeks of study across the first subjects.
   Loaded only inside demo.js's frame, where nothing is stored. */
(function () {
  const { today, addDays, weekday, parse } = Store, t = today();
  const now = Date.now(), START = addDays(t, -27);
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  S.profile.name = 'Aakash'; S.startedOn = START;
  const chs = SYLLABUS.courses.slice(0, 3).flatMap(c => c.chapters.slice(0, 6).map(ch => ch.id)), n = chs.length;
  let k = 0;
  const session = (day, h, mins, ch, kind) => { let start = +parse(day) + h * 3600e3, end = start + mins * 60e3;
    if (end > now) { end = now - 6 * 60e3; start = end - mins * 60e3; }
    S.sessions.push({ id: 's' + k++, start, end, chapterId: ch, kind, productivity: 7 + Math.floor(rnd() * 3) }); };
  for (let i = 0, d = START; d <= t; d = addDays(d, 1), i++) {
    const ch = chs[Math.min(n - 1, Math.floor(i / 28 * n))], prev = chs[Math.max(0, chs.indexOf(ch) - 2)], last = d === t, weak = i === 17;
    session(d, 7, last ? 95 : weak ? 120 : 130, ch, 'study');
    if (!last && !weak) { session(d, 14, 70, ch, 'study'); session(d, 18, 55 + Math.floor(rnd() * 30), prev, 'revision'); if (weekday(d) === 0) { session(d, 9.5, 240, ch, 'study'); session(d, 20.5, 150, prev, 'revision'); } }
    const items = [...Practice.itemsOf(ch), ...Practice.itemsOf(prev)].filter(x => x.type === 'mcq'), day = S.days[d] = { mcq: 0, mcqIds: [] };
    const want = last ? 22 : 52;
    for (let j = 0; j < want && items.length; j++) {
      const x = items[Math.floor(rnd() * items.length)], ok = rnd() < .8; if (day.mcqIds.includes(x.id)) continue;
      const at = Math.min(+parse(d) + (16 + j / 60) * 3600e3, now - (want - j) * 60e3);
      S.attempts.push({ id: 'a' + S.attempts.length, qid: x.id, ok, credit: ok ? 1 : 0, hints: 0, at, mode: 'practice' }); day.mcqIds.push(x.id); S.xp += ok ? 2 : 0;
      if (!ok && (last || i === 26)) S.review[x.id] = { added: at, wrong: 1, from: 'practice' };
    }
    day.mcq = last ? day.mcqIds.length : 52;
    S.lastChapter = ch;
  }
  chs.slice(0, chs.indexOf(S.lastChapter)).forEach((id, i) => { S.chapters[id] = { done: true, doneAt: +parse(addDays(START, 2 + i)) }; });
  App.checkAch();
  setTimeout(() => { document.getElementById('toasts').innerHTML = ''; App.go('today'); window.SAMPLE = 'ready'; }, 300);   // earned already, so no pop-ups
})();

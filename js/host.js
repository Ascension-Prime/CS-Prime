/* host.js — what login.js, demo.js and the Rivalry page need to know about this app. */
window.HOST = {
  name: 'Catalyst', app: 'cspro', look: 'cat', cloud: 'sd.cloud', line: 'Every CS Professional chapter, ready for the exam hall.',
  miss: 'Miss a day’s target, or a week’s Performance Day, and you lose one.', subjects: ['ESG', 'Compliance', 'Drafting'],
  joined: () => !!(window.S && S.profile.name), who: () => window.S ? S.profile.name : '', nameIn: d => d.profile && d.profile.name,
  begin(name) { S.profile.name = name.slice(0, 40); Store.flush(); App.go('today'); },
  /* the guided look around (demo.js); w is the window of the sample */
  tour(w) {
    const q = s => d => [...d.querySelectorAll(s)], head = t => d => q('h2')(d).filter(h => h.textContent.trim() === t).map(h => h.closest('section,.card')), first = () => w.SYLLABUS.courses[0];
    return { go: a => w.App.go(...a), undo: () => w.App.closeModal(), list: [
      { go: ['today'], at: head('Today’s sheet'), t: 'Start here every day.', x: 'Reach the study target, then answer 50 questions and clear the day’s mistakes. Each part fills a bubble.' },
      { go: ['today'], at: q('.hearts-box'), pad: 14, t: 'Protect your hearts.', x: 'You get five a month. A half day costs one, and so does a week without a Performance Day. Run out, or leave three days blank, and you’re locked out.' },
      { go: ['study'], at: d => { const t = q('.st-timer')(d); return t.length ? t : q('.st-focus')(d); }, t: 'Time your study.', x: 'Pick a chapter and start the timer. Each session counts towards your day, your week and that chapter.' },
      { go: ['learn'], at: q('.learn-classes'), t: 'Learn each subject.', x: 'Notes for every subject, chapter by chapter, with the sections of the Acts beside them.' },
      { go: () => ['learn', 'ch:' + first().chapters[0].id], at: q('.topics'), t: 'Open a chapter.', x: 'It is split into short topics. Read one, mark it as read and carry on from there next time.' },
      { go: ['practice'], at: q('.px-duo'), t: 'Fifty questions a day.', x: 'A new mix every day: provisions, concepts, case studies and a past question. Weak chapters are listed next to it.' },
      { go: () => ['practice', first().id], at: d => q('.px-tiles')(d).slice(0, 1), t: 'Practise one skill.', x: 'Inside each subject, work on section numbers, provisions, concepts or written answers on their own.' },
      { go: () => ['practice', first().id + ':papers'], at: q('.px-shelf'), t: 'Write past papers.', x: 'Answer real exam questions in full, against the clock, then see which points earned marks.' },
      { go: ['review'], at: q('.px-duo'), t: 'Mistakes come back.', x: 'Anything you get wrong waits here until you answer it right.' },
      { go: ['dashboard'], at: d => [...q('.db-strip')(d), ...q('.db-month')(d)], t: 'See where you stand.', x: 'Hours, accuracy and every day of the month, full, half or blank.' },
      { go: ['achievements'], at: q('.ach-sum'), t: 'See your work add up.', x: 'Achievements unlock as you study, practise and improve. Each one adds to your level.' },
      { go: ['rivalry'], at: HOST.inRivalry('.stage'), t: 'Beat one person.', x: 'Invite someone who also uses Catalyst and follow each other’s week here. When you both reach the week’s hours, the higher score wins.' }] };
  },
  // something inside the Rivalry page, placed where the page shows it
  inRivalry: s => d => { const f = d.querySelector('#rv'), e = f && f.contentDocument && f.contentDocument.querySelector(s); return e ? [{ getBoundingClientRect() { const a = f.getBoundingClientRect(), b = e.getBoundingClientRect(); return { left: a.left + b.left, right: a.left + b.right, top: a.top + b.top, bottom: Math.min(a.bottom, a.top + b.bottom) }; } }] : []; }
};

// node --test tests/   A chapter's right count, the Mastered test and its days; how two devices combine them.
const test = require('node:test');
const assert = require('node:assert/strict');
const M = require('../js/mastery.js');
require('../js/merge.js');
const Merge = globalThis.Merge;

const CH = 'esg-01', ids = [...Array(20)].map((_, i) => `esg-01-m${101 + i}`), pack = M.pack(ids);
let clock = 0;
const at = (qid, ok, x) => ({ id: 'a' + ++clock, qid, at: clock, ok, mode: 'practice', ...x }), own = (q, ok = true) => at(q, ok, { own: 1 });
const mt = (day, correct, x) => ({ id: day, mt: 'full', chapterId: CH, day, n: 20, correct, known: pack, ...x });
const state = (tests, today, q = ids, right = new Set(q)) => M.state(tests, CH, q, right, today);

test('right counts only in the chapter’s own Practice; wrong or skipped anywhere but in Review takes it off', () => {
  const q = ids[0], has = (l, s) => M.rights(l, s).has(q);
  assert.ok(has([own(q)])); assert.ok(!has([at(q, true)])); assert.ok(!has([at(q, true, { mode: 'review' })]));
  assert.ok(!has([own(q), at(q, false)])); assert.ok(!has([own(q), own(q, false)]));
  assert.ok(has([own(q), at(q, false, { mode: 'review' })]));
  assert.ok(!has([own(q), at(q, false), at(q, true, { mode: 'review' })])); assert.ok(has([own(q), at(q, false), own(q)]));
  const a = own(q); assert.ok(!has([a], { [q]: a.at + 1 })); assert.ok(has([a, { ...own(q), at: a.at + 5 }], { [q]: a.at + 1 }));
});
test('the pass mark is 90%, rounded up', () => assert.deepEqual([47, 124, 12, 10, 9, 5, 1].map(M.need), [43, 112, 11, 9, 9, 5, 1]));
test('ids pack and unpack', () => {
  const p = M.pack(['x-01-m3', 'x-01-m1', 'x-01-m2', 'x-01-c9', 'x-01-w001']); assert.equal(p, 'c9 m1-3 w1');
  const k = M.knows([p, 'm7']); assert.deepEqual(['x-01-m2', 'x-01-m4', 'x-01-m7', 'x-01-w001', 'x-01-c1'].map(k), [true, false, true, true, false]);
});
test('the test opens when every question is right, with the whole chapter', () => {
  const s = state([], '2026-01-01'); assert.equal(s.test, 'full'); assert.equal(s.size, 20); assert.equal(M.pick(s, ids, a => a).length, 20);
  assert.equal(state([], '2026-01-01', ids, new Set(ids.slice(1))).test, null); assert.equal(state([], '2026-01-01', []).test, null);
});
test('Mastered lasts 14, 30, then 60 days', () => {
  const T = [mt('2026-01-01', 18)]; let s = state(T, '2026-01-01');
  assert.ok(s.live); assert.equal(s.until, '2026-01-15'); assert.equal(s.test, null); assert.equal(state(T, '2026-01-14').test, null);
  s = state(T, '2026-01-15'); assert.ok(s.live && s.due); assert.equal(s.test, 'full');
  s = state(T, '2026-01-16'); assert.ok(!s.live && s.retest); assert.equal(s.test, 'full');
  T.push(mt('2026-01-15', 20)); assert.equal(state(T, '2026-01-15').until, '2026-02-14');
  T.push(mt('2026-02-14', 20)); assert.equal(state(T, '2026-02-14').until, '2026-04-15');
  T.push(mt('2026-04-15', 20)); assert.equal(state(T, '2026-04-15').of, 60);
});
test('a fail takes the label away, waits a day and starts again at 14; the chapter stays done', () => {
  const T = [mt('2026-01-01', 18), mt('2026-01-15', 17)]; let s = state(T, '2026-01-15');
  assert.ok(!s.live && s.wait); assert.equal(s.test, null); s = state(T, '2026-01-16'); assert.equal(s.test, 'full'); assert.equal(s.retest, false);
  T.push(mt('2026-01-16', 18)); assert.equal(state(T, '2026-01-16').of, 14);
  assert.deepEqual(M.doneDays(T), { [CH]: '2026-01-01' }); assert.deepEqual(M.doneDays([mt('2026-01-01', 17)]), {});
});
test('new questions get a test of their own, and the label keeps its date', () => {
  const more = [...ids, 'esg-01-m121', 'esg-01-m122'], T = [mt('2026-01-01', 18)];
  let s = state(T, '2026-01-03', more, new Set(ids)); assert.equal(s.test, null); assert.equal(s.fresh.length, 2);
  s = state(T, '2026-01-03', more); assert.equal(s.test, 'new'); assert.equal(s.size, 2);
  T.push({ id: 'n', mt: 'new', chapterId: CH, day: '2026-01-03', n: 2, correct: 2, known: M.pack(more) });
  s = state(T, '2026-01-03', more); assert.equal(s.test, null); assert.equal(s.until, '2026-01-15');
});

const S0 = x => ({ startedOn: '2026-01-01', sessions: [], attempts: [], review: {}, tests: [], skips: {}, practice: null, paused: {}, writing: null, running: null, xp: 0, ach: {}, days: {}, ...x });
test('two devices: a set ended on one is ended; the one carried further wins; tests join', () => {
  const p = (t, i) => ({ id: 'p1', start: 1, t, i });
  assert.equal(Merge.states(S0({ practice: p(1, 0) }), S0(), S0({ practice: p(5, 3) })).practice, null);
  assert.equal(Merge.states(S0({ practice: p(1, 0) }), S0({ practice: p(9, 4) }), S0({ practice: p(5, 3) })).practice.i, 4);
  assert.equal(Merge.states(S0(), S0({ tests: [mt('2026-01-02', 18)] }), S0({ tests: [mt('2026-01-03', 18)] })).tests.length, 2);
  assert.deepEqual(Merge.states(S0({ paused: { [CH]: p(1, 0) } }), S0(), S0({ paused: { [CH]: p(1, 0) } })).paused, {});
  assert.equal(Merge.states(S0(), S0({ skips: { a: 3 } }), S0({ skips: { a: 7 } })).skips.a, 7);
});

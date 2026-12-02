import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const C = require('../src/core.js');
const { pack } = require('../src/content.js');

const item = id => pack.find(i => i.id === id);
const tap = (s, p, n, rt = {}, t0 = 0) => { let r; for (let i = 0; i < n; i++) r = C.registerCount(s, p, t0 + i * 1000, rt); return r; };
const approvedItem = () => ({
  id: 'x1', type: 'lesson', status: 'approved', version: 1,
  original: { text: 'reviewed text', edition: 'named edition' },
  translation: { text: 'reviewed translation', translator: 'named', licence: 'licensed' },
  source: { reference: 'collection and number', grading: 'sahih' },
  rights: { text: 'cleared' }, reviewer: { name: 'A. Reviewer', approvedAt: '2027-01-01' }
});

test('box arrives on the 100th logged count, not before', () => {
  const s = C.newState(0);
  assert.equal(tap(s, 'd1', 99).boxEarned, false);
  assert.equal(C.boxesWaiting(s), 0);
  assert.equal(C.registerCount(s, 'd1', 200000, {}).boxEarned, true);
  assert.equal(C.boxesWaiting(s), 1);
});

test('phrase tallies stay separate while the box uses the total', () => {
  const s = C.newState(0);
  tap(s, 'd1', 40); tap(s, 'd2', 35); tap(s, 'd3', 25);
  assert.deepEqual(s.counts, { d1: 40, d2: 35, d3: 25 });
  assert.equal(C.totalCount(s), 100);
  assert.equal(C.boxesWaiting(s), 1);
});

test('taps faster than a spoken phrase are ignored without penalty', () => {
  const s = C.newState(0), rt = {};
  assert.equal(C.registerCount(s, 'd1', 1000, rt).accepted, true);
  assert.equal(C.registerCount(s, 'd1', 1300, rt).reason, 'too-fast');
  assert.equal(C.registerCount(s, 'd1', 1899, rt).accepted, false);
  assert.equal(C.registerCount(s, 'd1', 1900, rt).accepted, true);
  assert.equal(s.counts.d1, 2);
  assert.equal(C.registerCount(s, 'nope', 9000, rt).reason, 'unknown-phrase');
});

test('counts accumulate across sessions through save and load', () => {
  const store = C.memoryStorage();
  let s = C.newState(0);
  tap(s, 'd2', 60); C.save(store, s, 1);
  s = C.load(store, 2).state;                 // a new session
  assert.equal(tap(s, 'd2', 39).boxEarned, false);
  assert.equal(C.registerCount(s, 'd3', 9e6, {}).boxEarned, true);
  assert.deepEqual(s.counts, { d1: 0, d2: 99, d3: 1 });
});

test('boxes open in a fixed order, only when earned, then sow wildflowers', () => {
  const s = C.newState(0);
  assert.equal(C.openBox(s), null);
  s.counts.d1 = 750;
  const gifts = [];
  for (let i = 0; i < 7; i++) gifts.push(C.openBox(s).gift);
  assert.deepEqual(gifts, [...C.BOX_GIFTS, 'wildflowers']);
  assert.equal(C.openBox(s), null);
  assert.equal(s.wild, 1);
});

test('quiet almanac marks are recorded once, including 50,000', () => {
  const s = C.newState(0);
  s.counts.d1 = 49999;
  const r = C.registerCount(s, 'd1', 5, {});
  assert.deepEqual(r.marks, [50000]);
  C.registerCount(s, 'd1', 5000, {});
  assert.equal(s.almanac.filter(a => a.mark === 50000).length, 1);
});

test('the shipped content pack contains nothing a child build may show', () => {
  assert.equal(pack.length > 0, true);
  assert.equal(C.releasePack(pack, []).length, 0);
  for (const i of pack) {
    const v = C.present(i, 'child', []);
    assert.ok(['placeholder', 'hidden'].includes(v.kind), `${i.id} leaked as ${v.kind}`);
    if (v.kind === 'placeholder') assert.ok(!/allah|subhan|alhamd|akbar|assalamu/i.test(v.label), 'placeholder must be non-religious');
  }
  assert.equal(C.present(item('l1'), 'child', []).kind, 'hidden');
  assert.equal(C.present(item('d1'), 'child', []).label, 'Phrase A');
});

test('drafts appear only in reviewer preview; withheld items never appear', () => {
  assert.equal(C.present(item('d1'), 'review', []).kind, 'draft');
  assert.equal(C.present(item('l4'), 'review', []).kind, 'hidden');
  assert.equal(C.present(item('l4'), 'child', []).kind, 'hidden');
  assert.equal(C.present(undefined, 'review', []).kind, 'hidden');
});

test('approval fails closed when any required field is missing', () => {
  assert.equal(C.present(approvedItem(), 'child', []).kind, 'approved');
  for (const strip of ['reviewer', 'original', 'translation', 'source', 'rights']) {
    const bad = approvedItem(); delete bad[strip];
    assert.equal(C.present(bad, 'child', []).kind, 'hidden', `missing ${strip} must hide the item`);
  }
  const noDate = approvedItem(); noDate.reviewer.approvedAt = '';
  assert.equal(C.isApproved(noDate), false);
  const v0 = approvedItem(); v0.version = 0;
  assert.equal(C.isApproved(v0), false);
});

test('a withdrawal list removes even an approved item', () => {
  assert.equal(C.present(approvedItem(), 'child', ['x1']).kind, 'hidden');
  assert.equal(C.releasePack([approvedItem()], ['x1']).length, 0);
  assert.equal(C.releasePack([approvedItem()], []).length, 1);
});

test('save round-trips and detects tampering', () => {
  const s = C.newState(5); s.counts.d1 = 12; s.quests.water.stage = 'seek'; s.inv.can = true;
  const text = C.serialize(s);
  assert.deepEqual(C.parse(text).counts, s.counts);
  const env = JSON.parse(text); env.data = env.data.replace('"d1":12', '"d1":9912');
  assert.throws(() => C.parse(JSON.stringify(env)), /checksum/);
});

test('a damaged primary save falls back to the backup, then to a fresh garden', () => {
  const store = C.memoryStorage();
  const s = C.newState(0); s.counts.d1 = 5; C.save(store, s, 1);
  s.counts.d1 = 6; C.save(store, s, 2);                    // first save is now the backup
  store.setItem(C.KEYS.primary, '{"v":2,"sum":"00","data":"{broken');
  let r = C.load(store, 3);
  assert.equal(r.source, 'backup'); assert.equal(r.state.counts.d1, 5);
  C.save(store, r.state, 4);                               // bad primary must not overwrite the good backup
  assert.equal(C.parse(store.getItem(C.KEYS.backup)).counts.d1, 5);
  store.setItem(C.KEYS.primary, 'x'); store.setItem(C.KEYS.backup, 'y');
  r = C.load(store, 5);
  assert.equal(r.source, 'fresh'); assert.equal(C.totalCount(r.state), 0);
});

test('version 1 saves migrate without inventing per-phrase tallies', () => {
  const v1 = JSON.stringify({ version: 1, dhikrTotal: 230, boxesOpened: 9, decor: ['tulips', 'dragon'], x: 99999, savedAt: 7 });
  const s = C.parse(v1);
  assert.equal(s.v, 2);
  assert.deepEqual(s.counts, { d1: 0, d2: 0, d3: 0 });
  assert.equal(s.legacyCount, 230);
  assert.equal(C.totalCount(s), 230);
  assert.equal(s.boxesOpened, 2, 'cannot have opened more boxes than were earned');
  assert.deepEqual(s.owned, ['daisies', 'tulips']);
  assert.equal(s.player.x, C.WORLD_W - 40);
});

test('validate repairs nonsense instead of crashing', () => {
  const s = C.validate({ v: 2, counts: { d1: -5, d2: 'many', d3: 3.9 }, quests: { water: { stage: 'flying' } },
    owned: 'all', placed: { 0: 'pond', 9: 'daisies' }, settings: { sessionMin: 999, mode: 'god' }, inv: { found: ['a', 'a', 'z'] } });
  assert.deepEqual(s.counts, { d1: 0, d2: 0, d3: 3 });
  assert.equal(s.quests.water.stage, 'new');
  assert.deepEqual(s.owned, ['daisies']);
  assert.deepEqual(s.placed, {});
  assert.equal(s.settings.sessionMin, 15); assert.equal(s.settings.mode, 'child');
  assert.deepEqual(s.inv.found, ['a']);
});

test('storage that throws never breaks play', () => {
  const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('full'); }, removeItem() { throw new Error('denied'); } };
  const s = C.newState(0);
  assert.equal(C.save(broken, s, 1), false);
  assert.equal(C.load(broken, 2).source, 'fresh');
  assert.equal(C.wipe(broken), false);
});

test('an interruption mid-quest resumes at the same step', () => {
  const store = C.memoryStorage();
  let s = C.newState(0);
  s.quests.water.stage = 'seek'; s.inv.can = true; s.player.x = 1234;
  s.quests.lanterns.stage = 'seek'; C.pickLantern(s, 'b');
  C.save(store, s, 1);
  s = C.load(store, 2).state;                              // app killed and reopened
  assert.equal(s.quests.water.stage, 'seek'); assert.equal(s.inv.can, true);
  assert.deepEqual(s.inv.found, ['b']); assert.equal(s.player.x, 1234);
  assert.deepEqual(C.completeQuest(s, 'water'), { gift: 'tulips', card: 'l1' });
  assert.equal(C.completeQuest(s, 'water'), null, 'a quest pays out once');
});

test('quest helpers: fair sharing, lantern pick-ups, decoration ownership', () => {
  assert.equal(C.seedsSolved([4, 4, 4], 0), true);
  assert.equal(C.seedsSolved([5, 4, 3], 0), false);
  assert.equal(C.seedsSolved([3, 3, 3], 3), false);
  const s = C.newState(0);
  assert.equal(C.pickLantern(s, 'a'), true); assert.equal(C.pickLantern(s, 'a'), false); assert.equal(C.pickLantern(s, 'q'), false);
  assert.equal(C.placeDeco(s, 0, 'pond'), false, 'cannot place what is not owned');
  assert.equal(C.placeDeco(s, 0, 'daisies'), true);
  assert.equal(C.placeDeco(s, 7, 'daisies'), false);
  assert.equal(C.placeDeco(s, 0, null), true); assert.deepEqual(s.placed, {});
});

test('session limit is off at zero and due at the chosen minute', () => {
  assert.equal(C.sessionDue(0, 99e6, 0), false);
  assert.equal(C.sessionDue(0, 15 * 60000 - 1, 15), false);
  assert.equal(C.sessionDue(0, 15 * 60000, 15), true);
});

test('colour choice, box-countdown setting and the finale flag validate safely', () => {
  const s = C.validate({ v: 2, settings: { look: 9, boxBar: 'yes' }, finale: true });
  assert.equal(s.settings.look, 3);
  assert.equal(s.settings.boxBar, false);
  assert.equal(s.finale, false, 'the ending cannot be marked seen before all three quests are done');
  const d = C.newState(0); C.QUESTS.forEach(q => C.completeQuest(d, q)); d.finale = true; d.settings.look = 2; d.settings.boxBar = true;
  const back = C.parse(C.serialize(d));
  assert.equal(back.finale, true); assert.equal(back.settings.look, 2); assert.equal(back.settings.boxBar, true);
  assert.equal(C.newState(0).settings.boxBar, false, 'the countdown to a box is hidden from the child by default');
});

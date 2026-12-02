/* Willow Garden core rules. Pure logic, no DOM. Runs in the browser and in Node tests.
   Everything a reviewer needs to audit lives here: counting, milestones, content gating, saves. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GardenCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SAVE_VERSION = 2;
  var BOX_EVERY = 100;            // a game design choice, not a religious number
  var MIN_COUNT_GAP_MS = 900;     // one count per spoken phrase; fast tapping earns nothing
  var ALMANAC_MARKS = [1000, 5000, 10000, 25000, 50000]; // quiet family milestones, no countdown
  var PHRASES = ['d1', 'd2', 'd3'];
  var QUESTS = ['water', 'seeds', 'lanterns'];
  var STAGES = ['new', 'seek', 'done'];
  var PLOTS = 5;
  var WORLD_W = 2900;
  var LANTERNS = ['a', 'b', 'c'];
  var BOX_GIFTS = ['sunflowers', 'stonebench', 'appletree', 'windmill', 'pond', 'rosearch']; // fixed order, never random, never sold
  var QUEST_GIFTS = { water: 'tulips', seeds: 'birdbath', lanterns: 'lantern' };
  var QUEST_CARDS = { water: 'l1', seeds: 'l2', lanterns: 'l3' };
  var DECOS = ['daisies'].concat(['tulips', 'birdbath', 'lantern'], BOX_GIFTS);
  var SESSION_CHOICES = [0, 10, 15, 20, 30];
  var KEYS = { primary: 'garden.save', backup: 'garden.save.bak' };

  function newState(now) {
    return {
      v: SAVE_VERSION, createdAt: now || 0, updatedAt: now || 0,
      player: { x: 250 },
      quests: { water: { stage: 'new' }, seeds: { stage: 'new' }, lanterns: { stage: 'new' } },
      inv: { can: false, found: [] },
      counts: { d1: 0, d2: 0, d3: 0 },   // one tally per phrase; never merged for display
      legacyCount: 0,                    // only from version 1 saves, which kept one merged number
      boxesOpened: 0, wild: 0,
      owned: ['daisies'], placed: {},
      cards: [], almanac: [], visited: [],
      settings: { sound: true, sessionMin: 15, mode: 'child', look: 0, boxBar: false },
      finale: false,
      stats: { sessions: 0 }
    };
  }

  /* ---------- counting and milestones ---------- */
  function totalCount(s) {
    return PHRASES.reduce(function (n, p) { return n + (s.counts[p] || 0); }, 0) + (s.legacyCount || 0);
  }
  function boxesEarned(s) { return Math.floor(totalCount(s) / BOX_EVERY); }
  function boxesWaiting(s) { return Math.max(0, boxesEarned(s) - s.boxesOpened); }
  function boxProgress(s) { return totalCount(s) % BOX_EVERY; }

  /* rt holds the time of the last accepted count for this sitting only; it is never saved. */
  function registerCount(s, phraseId, nowMs, rt) {
    if (PHRASES.indexOf(phraseId) < 0) return { accepted: false, reason: 'unknown-phrase' };
    if (rt && rt.lastCountAt != null && nowMs >= rt.lastCountAt && nowMs - rt.lastCountAt < MIN_COUNT_GAP_MS) {
      return { accepted: false, reason: 'too-fast' };
    }
    var before = totalCount(s), boxesBefore = boxesEarned(s);
    s.counts[phraseId] += 1;
    if (rt) rt.lastCountAt = nowMs;
    var after = before + 1;
    var marks = ALMANAC_MARKS.filter(function (m) { return before < m && after >= m; });
    marks.forEach(function (m) { s.almanac.push({ mark: m, at: nowMs }); });
    return { accepted: true, total: after, phraseTotal: s.counts[phraseId], boxEarned: boxesEarned(s) > boxesBefore, marks: marks };
  }

  function openBox(s) {
    if (boxesWaiting(s) <= 0) return null;
    var gift = BOX_GIFTS[s.boxesOpened] || null;
    s.boxesOpened += 1;
    if (gift) { if (s.owned.indexOf(gift) < 0) s.owned.push(gift); return { gift: gift }; }
    s.wild += 1;                       // after the six gifts, each box sows more wildflowers
    return { gift: 'wildflowers' };
  }

  /* ---------- quests and decoration ---------- */
  function completeQuest(s, id) {
    var q = s.quests[id];
    if (!q || q.stage === 'done') return null;
    q.stage = 'done';
    var gift = QUEST_GIFTS[id], card = QUEST_CARDS[id];
    if (s.owned.indexOf(gift) < 0) s.owned.push(gift);
    if (s.cards.indexOf(card) < 0) s.cards.push(card);
    return { gift: gift, card: card };
  }
  function seedsSolved(feeders, bag) {
    return bag === 0 && feeders.every(function (n) { return n === feeders[0]; });
  }
  function pickLantern(s, id) {
    if (LANTERNS.indexOf(id) < 0 || s.inv.found.indexOf(id) >= 0) return false;
    s.inv.found.push(id); return true;
  }
  function placeDeco(s, plot, deco) {
    if (!(plot >= 0 && plot < PLOTS)) return false;
    if (deco === null) { delete s.placed[plot]; return true; }
    if (s.owned.indexOf(deco) < 0) return false;
    s.placed[plot] = deco; return true;
  }

  /* ---------- content gating: fail closed ---------- */
  function isApproved(item) {
    return !!item && item.status === 'approved' &&
      !!(item.original && item.original.text && item.original.edition) &&
      !!(item.translation && item.translation.text && item.translation.licence) &&
      !!(item.source && item.source.reference) &&
      !!(item.rights && item.rights.text === 'cleared') &&
      !!(item.reviewer && item.reviewer.name && item.reviewer.approvedAt) &&
      typeof item.version === 'number' && item.version >= 1;
  }
  /* What may be drawn for one content item.
     approved    -> the reviewed record
     draft       -> reviewer preview only, always bannered
     placeholder -> plain non-religious stand-in text so the mechanic can be tested
     hidden      -> nothing at all */
  function present(item, mode, withdrawnIds) {
    if (!item) return { kind: 'hidden' };
    var pulled = item.status === 'withdrawn' || item.status === 'withheld' ||
      (withdrawnIds && withdrawnIds.indexOf(item.id) >= 0);
    if (pulled) return { kind: 'hidden' };
    if (isApproved(item)) return { kind: 'approved', item: item };
    if (mode === 'review') return { kind: 'draft', item: item };
    if (item.placeholder) return { kind: 'placeholder', label: item.placeholder };
    return { kind: 'hidden' };
  }
  function releasePack(pack, withdrawnIds) {   // what a store build is allowed to contain
    return pack.filter(function (i) { return present(i, 'child', withdrawnIds).kind === 'approved'; });
  }

  /* ---------- saves: versioned, checksummed, with a backup slot ---------- */
  function checksum(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  }
  function serialize(s) {
    var data = JSON.stringify(s);
    return JSON.stringify({ v: s.v, sum: checksum(data), data: data });
  }
  function int(v, lo, hi) { v = Math.floor(Number(v)); if (!isFinite(v)) v = lo; return Math.min(hi, Math.max(lo, v)); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }

  function migrate(raw) {
    if (raw && raw.v === SAVE_VERSION) return raw;
    if (raw && raw.version === 1) {
      // Version 1 kept one merged counter. It cannot honestly be split by phrase afterwards,
      // so it is carried as legacyCount: it still counts toward boxes, and shows under no phrase.
      var s = newState(Number(raw.savedAt) || 0);
      s.legacyCount = int(raw.dhikrTotal, 0, 1e7);
      s.boxesOpened = int(raw.boxesOpened, 0, 1e5);
      s.owned = s.owned.concat(arr(raw.decor));
      if (isFinite(raw.x)) s.player.x = Number(raw.x);
      return s;
    }
    throw new Error('unknown save version');
  }
  /* Rebuild a state field by field, so a parseable but odd save can never break the game. */
  function validate(s) {
    var d = newState(Number(s.createdAt) || 0);
    d.updatedAt = Number(s.updatedAt) || 0;
    if (s.player && isFinite(s.player.x)) d.player.x = Math.min(WORLD_W - 40, Math.max(40, Number(s.player.x)));
    QUESTS.forEach(function (q) {
      var st = s.quests && s.quests[q] && s.quests[q].stage;
      if (STAGES.indexOf(st) >= 0) d.quests[q].stage = st;
    });
    d.inv.can = !!(s.inv && s.inv.can);
    d.inv.found = uniq(arr(s.inv && s.inv.found).filter(function (x) { return LANTERNS.indexOf(x) >= 0; }));
    PHRASES.forEach(function (p) { d.counts[p] = int(s.counts && s.counts[p], 0, 1e7); });
    d.legacyCount = int(s.legacyCount, 0, 1e7);
    d.boxesOpened = int(s.boxesOpened, 0, boxesEarned(d));   // can never exceed what was earned
    d.wild = int(s.wild, 0, 200);
    d.owned = uniq(['daisies'].concat(arr(s.owned).filter(function (x) { return DECOS.indexOf(x) >= 0; })));
    for (var i = 0; i < PLOTS; i++) {
      var deco = s.placed && s.placed[i];
      if (d.owned.indexOf(deco) >= 0) d.placed[i] = deco;
    }
    d.cards = uniq(arr(s.cards).filter(function (x) { return typeof x === 'string' && x.length < 16; }));
    d.almanac = arr(s.almanac).filter(function (a) { return a && ALMANAC_MARKS.indexOf(a.mark) >= 0; })
      .map(function (a) { return { mark: a.mark, at: Number(a.at) || 0 }; });
    d.visited = uniq(arr(s.visited).filter(function (x) { return typeof x === 'string' && x.length < 16; }));
    var st = s.settings || {};
    d.settings.sound = st.sound !== false;
    d.settings.sessionMin = SESSION_CHOICES.indexOf(st.sessionMin) >= 0 ? st.sessionMin : 15;
    d.settings.mode = st.mode === 'review' ? 'review' : 'child';
    d.settings.look = int(st.look, 0, 3);
    d.settings.boxBar = st.boxBar === true;                       // the countdown to a box stays hidden from the child unless a grown-up shows it
    d.finale = s.finale === true && QUESTS.every(function (q) { return d.quests[q].stage === 'done'; });
    d.stats.sessions = int(s.stats && s.stats.sessions, 0, 1e6);
    return d;
  }
  function parse(text) {
    var env = JSON.parse(text);
    if (env && env.version === 1) return validate(migrate(env));   // version 1 had no envelope
    if (!env || typeof env.data !== 'string') throw new Error('bad envelope');
    if (checksum(env.data) !== env.sum) throw new Error('checksum mismatch');
    return validate(migrate(JSON.parse(env.data)));
  }
  function load(storage, now) {
    var order = [[KEYS.primary, 'primary'], [KEYS.backup, 'backup']];
    for (var i = 0; i < order.length; i++) {
      var text = null;
      try { text = storage.getItem(order[i][0]); } catch (e) { continue; }
      if (!text) continue;
      try { return { state: parse(text), source: order[i][1] }; } catch (e2) { /* damaged: try the next slot */ }
    }
    return { state: newState(now), source: 'fresh' };
  }
  function save(storage, s, now) {
    s.updatedAt = now;
    var text = serialize(s);
    try {
      var prev = storage.getItem(KEYS.primary);
      if (prev) { try { parse(prev); storage.setItem(KEYS.backup, prev); } catch (e) { /* never back up a bad save */ } }
      storage.setItem(KEYS.primary, text);
      return true;
    } catch (e3) { return false; }
  }
  function wipe(storage) {
    try { storage.removeItem(KEYS.primary); storage.removeItem(KEYS.backup); return true; } catch (e) { return false; }
  }
  function memoryStorage() {
    var m = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null; },
      setItem: function (k, v) { m[k] = String(v); },
      removeItem: function (k) { delete m[k]; }
    };
  }

  /* ---------- session length ---------- */
  function sessionDue(startMs, nowMs, limitMin) { return limitMin > 0 && nowMs - startMs >= limitMin * 60000; }

  return {
    SAVE_VERSION: SAVE_VERSION, BOX_EVERY: BOX_EVERY, MIN_COUNT_GAP_MS: MIN_COUNT_GAP_MS, ALMANAC_MARKS: ALMANAC_MARKS,
    PHRASES: PHRASES, QUESTS: QUESTS, PLOTS: PLOTS, WORLD_W: WORLD_W, LANTERNS: LANTERNS, BOX_GIFTS: BOX_GIFTS,
    DECOS: DECOS, SESSION_CHOICES: SESSION_CHOICES, KEYS: KEYS,
    newState: newState, totalCount: totalCount, boxesEarned: boxesEarned, boxesWaiting: boxesWaiting, boxProgress: boxProgress,
    registerCount: registerCount, openBox: openBox, completeQuest: completeQuest, seedsSolved: seedsSolved,
    pickLantern: pickLantern, placeDeco: placeDeco, isApproved: isApproved, present: present, releasePack: releasePack,
    checksum: checksum, serialize: serialize, migrate: migrate, validate: validate, parse: parse, load: load, save: save,
    wipe: wipe, memoryStorage: memoryStorage, sessionDue: sessionDue
  };
});

/* Willow Garden prototype: drawing, input and screens. All art is drawn in code here; there are no image or audio files.
   Rules live in core.js, religious content records in content.js. */
(function () {
  'use strict';
  var C = GardenCore, PACK = GardenContent.pack, WITHDRAWN = GardenContent.withdrawn;
  var W = C.WORLD_W, GROUND = 300, VIEW_H = 360, MIN_VIEW_W = 300;
  var P = { gate: 140, box: 215, amal: 430, bed: 570, plots: [780, 910, 1040, 1170, 1300], bench: 1500, tariq: 1760,
    feeders: [1850, 1930, 2010], hana: 2260, posts: [2340, 2430, 2520], neighbour: 2610, well: 2760, lan: { a: 690, b: 1640, c: 2130 } };
  var LAND = [['gate', 150, 'Garden gate'], ['bed', 570, "Amal's seedlings"], ['plots', 1040, 'Garden plots'], ['bench', 1500, 'Quiet bench'],
    ['feeders', 1930, 'Bird feeders'], ['posts', 2430, 'Lantern posts'], ['well', 2760, 'Old well']];
  var DECO = { daisies: 'Daisy patch', tulips: 'Tulip bed', birdbath: 'Bird bath', lantern: 'Garden lantern', sunflowers: 'Sunflowers',
    stonebench: 'Stone bench', appletree: 'Apple tree', windmill: 'Little windmill', pond: 'Lily pond', rosearch: 'Rose arch', wildflowers: 'Wildflower seeds' };
  var DONE_TITLE = { water: 'The seedlings are blooming', seeds: 'The birds have come', lanterns: 'The path is glowing' };
  var $ = function (id) { return document.getElementById(id); };
  var cv = $('world'), ctx = cv.getContext('2d'), g = ctx, stage = $('stage'), sheet = $('sheet'), panel = $('panel'),
    speech = $('speech'), toastEl = $('toast'), act = $('act'), restEl = $('rest');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store, persistent = true;
  try { store = window.localStorage; store.setItem('garden.probe', '1'); store.removeItem('garden.probe'); }
  catch (e) { store = C.memoryStorage(); persistent = false; }
  var S, rt = { dir: 0, target: null, face: 1, walk: 0, cam: 0, dusk: 0, sc: 1, last: 0, savedAt: 0, queue: [], countRt: {}, phrase: 'd1', feed: [0, 0, 0], rep: {}, hints: {}, sit: { d1: 0, d2: 0, d3: 0 } };

  /* ---------- small helpers ---------- */
  function el(tag, props, kids) {
    var n = document.createElement(tag), k;
    for (k in (props || {})) {
      var v = props[k];
      if (k === 'class') n.className = v; else if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function p(text, cls) { return el('p', { text: text, class: cls || '' }); }
  function btn(text, fn, cls, label) { return el('button', { type: 'button', text: text, class: cls || '', onclick: fn, 'aria-label': label }); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function item(id) { for (var i = 0; i < PACK.length; i++) if (PACK[i].id === id) return PACK[i]; }
  function view(id) { return C.present(item(id), S.settings.mode, WITHDRAWN); }
  function real(v) { return v.kind === 'approved' || v.kind === 'draft'; }
  function greeting() { var v = view('g1'); return (real(v) ? v.item.transliteration : (v.label || 'Hello')) + '!'; }
  function phraseName(id) { var v = view(id); return real(v) ? v.item.transliteration : (v.label || 'Phrase'); }
  function toast(msg, ms) {
    toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(rt.tt);
    rt.tt = setTimeout(function () { toastEl.classList.remove('on'); }, ms || 3200);
  }
  var ac = null;
  function blip(freq, dur) {
    if (!S.settings.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var o = ac.createOscillator(), gn = ac.createGain(), t = ac.currentTime;
      o.type = 'sine'; o.frequency.value = freq;
      gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(0.1, t + 0.02); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(gn); gn.connect(ac.destination); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* sound is optional */ }
  }
  function chime() { blip(660, 0.25); setTimeout(function () { blip(880, 0.4); }, 150); }
  function changed() { rt.dirty = true; hud(); }
  function saveNow() { rt.saveOk = C.save(store, S, Date.now()); rt.dirty = false; rt.moved = false; rt.savedAt = performance.now(); }

  /* ---------- sheets, speech, HUD ---------- */
  function openPanel(title, kids, o) {
    o = o || {};
    var close = o.noClose ? null : btn(o.closeLabel || 'Close', closePanel, 'quiet');
    panel.replaceChildren(el('div', { class: 'top' }, [el('h2', { id: 'panelTitle', text: title }), close]), el('div', { class: 'stack' }, kids));
    sheet.hidden = false; panel.scrollTop = 0; rt.panel = true; rt.noClose = !!o.noClose; rt.onClose = o.onClose || null;
    var f = panel.querySelector('[data-focus]') || close; if (f) f.focus({ preventScroll: true });
  }
  function closePanel() { sheet.hidden = true; rt.panel = false; var f = rt.onClose; rt.onClose = null; if (f) f(); act.focus({ preventScroll: true }); }
  function say(lines, done) { rt.queue = lines.slice(); rt.done = done || null; nextLine(); }
  function nextLine() {
    var l = rt.queue.shift();
    if (!l) { speech.hidden = true; rt.speaking = false; var d = rt.done; rt.done = null; if (d) d(); return; }
    rt.speaking = true; speech.hidden = false;
    var buttons = l.choices ? l.choices.map(function (c) {
      return btn(c[0], function () { if (c[2]) c[2](); rt.queue = (c[1] || []).concat(rt.queue); nextLine(); }, 'primary');
    }) : [btn(rt.queue.length ? 'Next' : 'OK', nextLine, 'primary')];
    speech.replaceChildren(el('div', { class: 'who', text: l.who }), p(l.text), el('div', { class: 'row' }, buttons));
    buttons[0].focus({ preventScroll: true });
  }
  function line(who) { return function (text, choices) { return { who: who, text: text, choices: choices }; }; }
  var A = line('Amal'), T = line('Tariq'), H = line('Auntie Hana'), SIGN = line('Signpost');
  function hud() {
    var q = S.quests, h;
    if (q.water.stage === 'seek') h = S.inv.can ? 'Bring the watering can back to Amal.' : 'Find the watering can by the old well.';
    else if (q.seeds.stage === 'seek') h = 'Help Tariq share the seeds.';
    else if (q.lanterns.stage === 'seek') h = S.inv.found.length < 3 ? 'Find the missing lanterns: ' + S.inv.found.length + ' of 3.' : 'Take the lanterns to Auntie Hana.';
    else if (C.QUESTS.every(function (k) { return q[k].stage === 'done'; })) h = S.finale ? 'The garden supper is on. Stay, decorate, or rest.' : 'Decorate the plots, or rest at the bench.';
    else h = 'Tonight is the garden supper. Friends are getting ready.';
    $('hint').textContent = h;
    $('banner').hidden = S.settings.mode !== 'review';
  }

  /* ---------- story and quests ----------
     Story spine: tonight is the garden supper, and each friend is getting one thing ready for it.
     Writing rules: one idea per line, about ten words or fewer, concrete words, feelings named out loud.
     Friends thank the child for what the child did, never for what the child is. No reward is promised before helping. */
  var LOOKS = [['#1f8a8a', 'Teal'], ['#c9622f', 'Orange'], ['#6a4c93', 'Purple'], ['#2d6cdf', 'Blue']];
  var SUPPER = { amal: 1575, tariq: 1630, hana: 1690 };
  var THANKS = { water: 'Amal wants you to have some of her tulip bulbs. They can grow on any garden plot.',
    seeds: 'Tariq found an old bird bath for you. It fits on any garden plot.',
    lanterns: 'Auntie Hana kept one lantern for you. It will glow on any garden plot.' };
  function pos(id) { return S.finale ? SUPPER[id] : P[id]; }
  function done(k) { return S.quests[k].stage === 'done'; }
  function allDone() { return C.QUESTS.every(done); }
  /* A friend never says the same line twice running, and each hint is a little clearer than the last. */
  function chat(who, key, lines) { var n = rt.rep[key] || 0; rt.rep[key] = n + 1; say([who(lines[n % lines.length])]); }
  function hint(who, key, lines) { var n = Math.min(rt.hints[key] || 0, lines.length - 1); rt.hints[key] = n + 1; say([who(lines[n])]); }
  function finishQuest(id) {
    var r = C.completeQuest(S, id); if (!r) return;
    if (id === 'water') S.inv.can = false;
    chime(); changed(); saveNow();
    var kids = [el('div', { class: 'gift' }, [el('span', { class: 'tag game', text: 'Garden gift · game' }), el('div', {}, [icon(r.gift)]),
      el('h3', { text: DECO[r.gift] }), p(THANKS[id])])];
    var v = view(r.card);
    if (real(v)) kids.push(lessonCard(v));          // an unapproved lesson is simply absent
    openPanel(DONE_TITLE[id], kids, { closeLabel: 'Lovely', onClose: maybeFinale });
  }
  function maybeFinale() {
    if (S.finale || !allDone()) return;
    say([SIGN('The sky turns gold. The garden supper begins.'), A('You walked all the way to the well for my seedlings.'),
      T('You shared the seeds until it was fair.'), H('And you thought about our neighbour.'),
      H("Come and sit with us. There's room for everyone."), SIGN('Stay, decorate, or rest. The garden is yours to enjoy.')],
      function () { S.finale = true; chime(); changed(); saveNow(); });
  }
  function talkAmal() {
    var q = S.quests.water;
    if (q.stage === 'new') say([A(greeting() + " I'm Amal. These are my seedlings."), A("They look droopy. I think they're thirsty."),
      A("I feel worried. I can't find my watering can."), A('I had it at the old well. Could you look there?')], function () { q.stage = 'seek'; changed(); });
    else if (q.stage === 'seek' && !S.inv.can) hint(A, 'water', ['The well is far along the path. Keep going that way.',
      "Go past Tariq's bird feeders. Then past the tall posts.", 'Look for a little red roof. The can is beside it.']);
    else if (q.stage === 'seek') say([A('You found it! You walked such a long way.'), A("Let's give them a drink. Slowly, like rain.")], function () { finishQuest('water'); });
    else chat(A, 'amal', ['They stand up tall now. I named this one Pip.', 'I told Pip about you. Plants like good news.',
      done('seeds') ? 'Tariq says the birds are back. I can hear them!' : 'Water, sun, and a bit of patience. That is the trick.']);
  }
  function useWell() {
    if (S.quests.water.stage === 'seek' && !S.inv.can) { S.inv.can = true; blip(520, 0.2); toast('You found the watering can.'); changed(); }
    else say([{ who: 'The old well', text: 'The water is cool and clear.' }]);
  }
  function talkTariq() {
    var q = S.quests.seeds;
    if (q.stage === 'new') say([T(greeting() + " I'm Tariq. I look after the birds."), T("Listen. It's too quiet. They are hungry."),
      T('I have twelve seeds and three feeders.'), T('I want it to be fair. Will you help me share?')], function () { q.stage = 'seek'; changed(); openSeeds(3); });
    else if (q.stage === 'seek') say([T('Shall we try the seeds again? No rush.')], function () { openSeeds(3); });
    else chat(T, 'tariq', ["Hear that? That's a thank-you song.", 'I counted nine birds today. Then I lost count.',
      done('water') ? "Amal's flowers are open. The bees found them already." : 'Some birds remember who feeds them. I read that.']);
  }
  function openSeeds(n) { rt.feed = []; for (var i = 0; i < n; i++) rt.feed.push(0); rt.seedTries = 0; rt.seedCounted = false; renderSeeds(); }
  function renderSeeds() {
    var n = rt.feed.length, bag = 12 - rt.feed.reduce(function (a, b) { return a + b; }, 0);
    if (C.seedsSolved(rt.feed, bag)) {
      rt.onClose = null; closePanel();
      if (n === 3) {
        rt.more = false;
        say([T("Four, four and four. That's fair!"), T('You kept moving seeds until it was even.'),
          T('Oh! A wren just landed. Shall we try with four feeders?', [["Yes, let's try", [], function () { rt.more = true; }], ['Not now', [T("That's fine. The wren can share.")]]])],
          function () { if (rt.more) openSeeds(4); else finishQuest('seeds'); });
      } else say([T('Three each. Even the wren gets a fair share.'), T('That one was tricky. You worked it out.')], function () { finishQuest('seeds'); });
      return;
    }
    if (bag > 0) rt.seedCounted = false; else if (!rt.seedCounted) { rt.seedCounted = true; rt.seedTries++; }
    var cells = rt.feed.map(function (c, i) {
      return el('div', {}, [el('div', { class: 'small', text: 'Feeder ' + (i + 1) }), el('div', { class: 'n', text: String(c) }),
        el('div', { class: 'pm' }, [
          btn('−', function () { if (rt.feed[i] > 0) { rt.feed[i]--; renderSeeds(); } }, '', 'Take one seed back from feeder ' + (i + 1)),
          btn('+', function () { if (bag > 0) { rt.feed[i]++; blip(440, 0.1); renderSeeds(); } }, 'primary', 'Put one seed in feeder ' + (i + 1))])]);
    });
    /* No "wrong". Tariq describes what he sees, then offers a clearer nudge only if the child is still stuck. */
    var msg = bag > 0 ? 'Seeds left in the bag: ' + bag + '.' : rt.seedTries < 2 ? 'Hmm. Some have more and some have less. What could we move?' : 'What if every feeder had ' + (12 / n) + '?';
    openPanel('Share the seeds', [p('Twelve seeds. ' + (n === 3 ? 'Three' : 'Four') + ' feeders. Make them the same.'),
      el('div', { class: 'feeders' + (n === 4 ? ' four' : ''), style: 'grid-template-columns:repeat(' + n + ',1fr)' }, cells), el('p', { text: msg, role: 'status' })],
      n === 4 ? { closeLabel: 'Stop here', onClose: function () { finishQuest('seeds'); } } : { closeLabel: 'Come back later' });
  }
  function talkHana() {
    var q = S.quests.lanterns, n = S.inv.found.length;
    if (q.stage === 'new') say([H(greeting() + " I'm Auntie Hana."), H('It will be dusk soon. Our neighbours are coming for supper.'),
      H('But three of my lanterns have wandered off!'), H('If you spot them on the path, bring them here.')], function () { q.stage = 'seek'; changed(); });
    else if (q.stage === 'seek' && n < 3) hint(H, 'lanterns', ['You have ' + n + ' of 3. They like to hide along the path.',
      'One is just before the garden plots. One is a little past the quiet bench.', 'And one is between the bird feeders and here. Look low, by the path.']);
    else if (q.stage === 'seek') say([H('All three! You looked in every corner.'), H("One more thing. Our neighbour's post has no lantern."),
      H('I have one spare. What shall we do?', [
        ["Hang it on the neighbour's post", [H("Yes. Let's do that.")]],
        ['Ask what Auntie Hana thinks', [H("Good idea to ask. I think they'd like it.")]]]),
      /* A perspective question with no wrong answer: every reply is taken seriously. */
      H("How do you think they'll feel when they come home?", [
        ['Happy', [H('I think so too. A light says: someone thought of you.')]],
        ['Surprised', [H('Oh, they will be! A good surprise.')]],
        ['Cared for', [H('Yes. That is just the word. Cared for.')]]])],
      function () { finishQuest('lanterns'); });
    else chat(H, 'hana', ['The path glows now. Nobody will lose their way.', "Sit a while if you like. The garden isn't going anywhere.",
      done('seeds') ? 'Tariq has counted those birds four times. He does love counting.' : 'I do like a lantern. It makes the dark friendly.']);
  }
  function takeLantern(id) {
    if (C.pickLantern(S, id)) { blip(600, 0.2); toast('Lantern ' + S.inv.found.length + ' of 3.'); changed(); }
  }

  /* ---------- the quiet bench: optional counting ----------
     The child sees only this sitting's count and a pace cue. The running total and the countdown to a surprise box
     live in the grown-ups area, because a visible countdown turns counting into a chase. A grown-up can switch it on. */
  function openBench() { rt.sit = { d1: 0, d2: 0, d3: 0 }; renderBench(); }
  function renderBench() {
    var tabs = C.PHRASES.map(function (id) {
      return el('button', { type: 'button', 'aria-pressed': String(rt.phrase === id), text: phraseName(id), onclick: function () { rt.phrase = id; renderBench(); } });
    });
    var v = view(rt.phrase), kids = [p('A quiet place. Sit for as long as you like.'), el('div', { class: 'rowwrap', role: 'group', 'aria-label': 'Choose a phrase' }, tabs)];
    if (real(v)) kids.push(lessonCard(v));
    else kids.push(el('div', { class: 'note', text: 'This phrase is waiting for review, so a plain label stands in for it. You can still practise slow, calm counting.' }));
    kids.push(el('button', { type: 'button', id: 'count', 'data-focus': true, onclick: onCount }, [el('b', { text: String(rt.sit[rt.phrase]) }), el('span', { id: 'countLabel', text: 'Tap' })]));
    kids.push(p('One slow tap each time you say it. Stop whenever you like.'));
    if (S.settings.boxBar) {
      var prog = C.boxProgress(S);
      kids.push(el('div', { class: 'stack' }, [el('div', { class: 'rowwrap' }, [el('span', { class: 'tag game', text: 'Game' }), el('span', { text: 'Surprise box: ' + prog + ' of 100' })]),
        el('div', { class: 'bar', role: 'img', 'aria-label': 'Surprise box progress ' + prog + ' of 100' }, [el('i', { style: 'width:' + prog + '%' })])]));
    }
    if (C.boxesWaiting(S) > 0) kids.push(btn('Open the surprise box', openBoxPanel, 'primary'));
    openPanel('The quiet bench', kids, { closeLabel: 'Stand up' });
  }
  function onCount() {
    var r = C.registerCount(S, rt.phrase, Date.now(), rt.countRt);
    if (!r.accepted) return;                       // resting: nothing happens and nothing is lost
    rt.sit[rt.phrase]++; blip(523, 0.18); changed();
    if (r.boxEarned) { chime(); toast('A surprise box has appeared by the garden gate.'); }
    renderBench();
    $('count').classList.add('rest'); $('countLabel').textContent = 'Breathe';   // a visible pace cue, so a resting button never looks broken
    setTimeout(function () { var c = $('count'); if (c) { c.classList.remove('rest'); $('countLabel').textContent = 'Tap'; } }, C.MIN_COUNT_GAP_MS);
  }
  function openBoxPanel() {
    var r = C.openBox(S); if (!r) return;
    chime(); changed(); saveNow();
    var wild = r.gift === 'wildflowers';
    openPanel('Surprise box', [el('div', { class: 'gift' }, [el('span', { class: 'tag game', text: 'Garden gift · game' }), el('div', {}, [icon(r.gift)]),
      el('h3', { text: DECO[r.gift] }), p(wild ? 'New wildflowers will grow along the path.' : 'Place it on any garden plot.')])], { closeLabel: 'Lovely' });
  }

  /* ---------- decorating, cards, map ---------- */
  function openPlot(i) {
    var tiles = S.owned.map(function (id) {
      return el('button', { type: 'button', class: 'tile', 'aria-pressed': String(S.placed[i] === id), onclick: function () { C.placeDeco(S, i, id); blip(500, 0.15); changed(); closePanel(); } },
        [icon(id), el('span', { text: DECO[id] })]);
    });
    openPanel('Garden plot ' + (i + 1), [p('Choose what grows here. You can change it any time.'), el('div', { class: 'grid' }, tiles),
      S.placed[i] ? btn('Clear this plot', function () { C.placeDeco(S, i, null); changed(); closePanel(); }, 'quiet') : null]);
  }
  function lessonCard(v) {
    var i = v.item;
    function row(a, b) { return [el('dt', { text: a }), el('dd', { text: b })]; }
    return el('div', { class: 'lesson' }, [
      el('div', { class: 'rowwrap' }, [el('span', { class: 'tag lesson', text: i.type === 'lesson' ? 'Lesson' : 'Phrase' }),
        v.kind === 'draft' ? el('span', { class: 'tag draft', text: 'Draft · not reviewed' }) : null]),
      el('h3', { text: i.transliteration || i.title }),
      i.original.text ? el('p', { class: 'ar', lang: 'ar', dir: 'rtl', text: i.original.text }) : p("Original text: to be entered from the reviewer's chosen edition.", 'small'),
      i.translation.text ? p('Meaning: ' + i.translation.text) : null,
      i.childExplanation ? p('Explanation for children: ' + i.childExplanation) : null,
      el('dl', {}, [].concat(row('Source', i.source.reference || 'Not chosen yet'), row('Grading', i.source.grading || 'Not recorded yet'),
        row('Reviewer', i.reviewer.name || 'None yet'), row('Version', String(i.version))))]);
  }
  function openCards() {
    var shown = S.cards.map(view).filter(real), waiting = S.cards.length - shown.length, kids = shown.map(lessonCard);
    if (!S.cards.length) kids.push(p('Lesson cards are shared by friends when you help them.'));
    if (waiting > 0) kids.push(el('div', { class: 'note', text: waiting + (waiting === 1 ? ' card is' : ' cards are') + ' waiting for a qualified reviewer. Cards appear here only after approval.' }));
    openPanel('Lesson cards', kids);
  }
  function openLook(first) {
    var swatches = LOOKS.map(function (l, i) {
      return el('button', { type: 'button', class: 'swatch', style: 'background:' + l[0], 'aria-label': l[1], 'aria-pressed': String(S.settings.look === i),
        onclick: function () { S.settings.look = i; changed(); saveNow(); closePanel(); } });
    });
    openPanel('Pick your colour', [p(first ? 'This is you. Which colour would you like to wear?' : 'Which colour would you like to wear?'),
      el('div', { class: 'rowwrap' }, swatches)], { closeLabel: first ? 'Keep this one' : 'Close' });
  }
  function openMap() {
    var rows = LAND.map(function (l) {
      var seen = S.visited.indexOf(l[0]) >= 0;
      return el('div', { class: 'rowwrap' }, [el('span', { text: seen ? l[2] : 'Somewhere not found yet', style: 'flex:1' }),
        seen ? btn('Walk there', function () { rt.target = l[1]; closePanel(); }) : null]);
    });
    openPanel('Map', [el('div', { class: 'note', text: 'You are in Willow Garden. Places appear here once you have found them.' }), el('div', { class: 'stack' }, rows),
      btn('Change my colour', function () { openLook(false); }, 'quiet'),
      el('h3', { text: 'Further along' }), p('Riverside Village and Hill Orchard are not built yet. This prototype has one area.', 'small')]);
  }

  /* ---------- session end and the grown-ups area ---------- */
  /* Ending play: a heads-up two minutes before, then the limit belongs to the garden ("getting sleepy"), not to the child.
     Stopping is a small goodnight step, never a penalty, and nothing is lost by it. */
  function sessionEnd() { rt.sessionShown = true; saveNow(); say([SIGN('The garden is getting sleepy.'), SIGN('It will stay just as you left it.')], sessionPanel); }
  function moreTime() { rt.sessionStart = Date.now(); rt.sessionShown = false; rt.warned = false; }
  function sessionPanel() {
    openPanel('Time to rest', [p('Everything is saved. Nothing is lost by stopping.'),
      btn('Say goodnight to the garden', function () { closePanel(); rest(); }, 'primary'),
      btn('A grown-up can add more time', function () { gate(moreTime, sessionPanel); }, 'quiet')], { noClose: true });
  }
  function rest() {
    rt.resting = true; restEl.hidden = false;
    restEl.replaceChildren(el('h2', { text: 'Goodnight, garden' }), p('See you next time. Everything is saved.'),
      btn('Grown-ups: keep playing', function () { gate(function () { rt.resting = false; restEl.hidden = true; moreTime(); }); }));
  }
  function gate(then, onCancel) {
    var a = 4 + Math.floor(Math.random() * 6), b = 4 + Math.floor(Math.random() * 6), passed = false;
    var input = el('input', { type: 'number', id: 'gateAnswer', inputmode: 'numeric', 'data-focus': true, 'aria-describedby': 'gateMsg' });
    var msg = el('p', { id: 'gateMsg', role: 'status', text: '' });
    function go(e) { if (e) e.preventDefault(); if (Number(input.value) === a + b) { passed = true; closePanel(); then(); } else { msg.textContent = 'That is not right. Try again.'; input.value = ''; } }
    openPanel('Grown-ups only', [el('form', { class: 'stack', onsubmit: go }, [el('label', { for: 'gateAnswer', text: 'What is ' + a + ' + ' + b + '?' }), input,
      el('button', { type: 'submit', class: 'primary', text: 'Continue' })]), msg],
      { closeLabel: 'Back', onClose: function () { if (!passed && onCancel) onCancel(); } });
    rt.gate = a + b;
  }
  function choice(label, options, current, set) {
    return el('div', { class: 'stack' }, [el('h3', { text: label }), el('div', { class: 'rowwrap', role: 'group', 'aria-label': label }, options.map(function (o) {
      return el('button', { type: 'button', 'aria-pressed': String(o[0] === current), text: o[1], onclick: function () { set(o[0]); changed(); saveNow(); openParent(); } });
    }))]);
  }
  function openParent() {
    function tr(cells, head) { return el('tr', {}, cells.map(function (c) { return el(head ? 'th' : 'td', { text: String(c) }); })); }
    var content = el('table', {}, [tr(['Item', 'Kind', 'Status', 'Shown to children'], true)].concat(PACK.map(function (i) {
      return tr([i.title || i.id, i.type, i.status, C.present(i, 'child', WITHDRAWN).kind === 'approved' ? 'Yes' : 'No']);
    })));
    var tally = el('table', {}, [tr(['Phrase', 'Logged'], true)].concat(C.PHRASES.map(function (id) { return tr([phraseName(id), S.counts[id]]); }),
      S.legacyCount ? [tr(['Earlier merged count (old save)', S.legacyCount])] : [], [tr(['All phrases', C.totalCount(S)]),
        tr(['Counts toward the next surprise box', C.boxProgress(S) + ' of ' + C.BOX_EVERY]),
        tr(['Surprise boxes opened / waiting', S.boxesOpened + ' / ' + C.boxesWaiting(S)]),
        tr(['Family milestones reached', S.almanac.map(function (a) { return a.mark.toLocaleString('en-GB'); }).join(', ') || 'None yet'])]));
    var saveText = el('textarea', { id: 'saveText', readonly: true, 'aria-label': 'Save text', hidden: true });
    var resetBtn = btn('Reset progress', function () {
      if (resetBtn.dataset.sure) { C.wipe(store); S = C.newState(Date.now()); rt.cam = 0; rt.dusk = 0; saveNow(); hud(); closePanel(); toast('The garden has been reset.'); }
      else { resetBtn.dataset.sure = '1'; resetBtn.textContent = 'Tap again to erase this garden'; }
    });
    openPanel('Grown-ups', [
      el('div', { class: 'note', text: 'Prototype for supervised testing. The art is placeholder. Nothing religious in this build has been reviewed or approved by a scholar, so the child build shows plain stand-in text instead.' }),
      choice('Sound', [[true, 'On'], [false, 'Off']], S.settings.sound, function (v) { S.settings.sound = v; }),
      p('This build has no music. Sounds are short tones only.', 'small'),
      choice('Session length', C.SESSION_CHOICES.map(function (m) { return [m, m ? m + ' min' : 'No limit']; }), S.settings.sessionMin, function (v) { S.settings.sessionMin = v; moreTime(); }),
      p('When time is up the game waits for a pause, saves, and suggests stopping. Nothing is lost by stopping or by staying away.', 'small'),
      choice('Build mode', [['child', 'Child build'], ['review', 'Reviewer preview']], S.settings.mode, function (v) { S.settings.mode = v; }),
      p('Child build shows approved content only. Reviewer preview shows drafts under a red banner, for adults checking the content.', 'small'),
      choice('Countdown to the surprise box', [[false, 'Hidden from the child'], [true, 'Shown at the bench']], S.settings.boxBar, function (v) { S.settings.boxBar = v; }),
      p('Hidden by default. A visible countdown can turn counting into a chase for the box. The box still arrives at each 100 logged counts either way.', 'small'),
      el('h3', { text: 'Content review status' }), content,
      el('h3', { text: 'Counting record' }), tally,
      p('The box at each 100 logged counts is a game rule. Tallies are kept per phrase and are not combined to stand for any narrated practice. Nothing here measures sincerity, acceptance or reward.', 'small'),
      el('h3', { text: 'Save' }),
      p((persistent ? 'Progress is saved in this browser on this device.' : 'This browser blocks storage, so progress lasts only until the page closes.') +
        (rt.source === 'backup' ? ' The last save was damaged, so the previous good save was loaded.' : '') + ' Save format version ' + C.SAVE_VERSION + '.', 'small'),
      el('div', { class: 'rowwrap' }, [btn('Show save text', function () {
        saveNow(); saveText.hidden = false; saveText.value = C.serialize(S); saveText.select();
        try { navigator.clipboard.writeText(saveText.value).then(function () { toast('Save text copied.'); }, function () {}); } catch (e) { /* copy by hand */ }
      }), resetBtn]), saveText,
      el('h3', { text: 'Arabic text check' }),
      p('Everyday, non-religious words, to check letter joining, vowel marks and right-to-left order on this device.', 'small'),
      el('p', { class: 'ar', lang: 'ar', dir: 'rtl', text: 'حديقة جميلة · حَدِيقَةٌ جَمِيلَةٌ' }),
      el('p', { text: 'Mixed line: garden = حديقة (3 friends, 5 plots)' }),
      el('h3', { text: 'Privacy' }),
      p('This page sends nothing anywhere. No account, analytics, adverts, chat or microphone. Fonts are the device’s own.', 'small')
    ]);
  }

  /* ---------- drawing ---------- */
  function rr(x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); }
  function circ(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  function oval(x, y, a, b) { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }
  function mix(a, b, t) {
    var pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    function ch(s) { return Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t); }
    return 'rgb(' + ch(16) + ',' + ch(8) + ',' + ch(0) + ')';
  }
  function stem(x, h) { g.strokeStyle = '#3f8f5f'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, GROUND); g.lineTo(x, GROUND - h); g.stroke(); }
  function flowers(x, cols, n, h, centre) {
    for (var i = 0; i < n; i++) {
      var fx = x + (i - (n - 1) / 2) * 9, fh = h + (i % 2) * 4; stem(fx, fh);
      g.fillStyle = cols[i % cols.length]; circ(fx, GROUND - fh, 4);
      if (centre) { g.fillStyle = centre; circ(fx, GROUND - fh, 1.6); }
    }
  }
  function lamp(x, y, lit) {
    if (lit) {
      var gl = g.createRadialGradient(x, y, 2, x, y, 38), a = 0.22 + 0.55 * rt.dusk;
      gl.addColorStop(0, 'rgba(255,214,120,' + a + ')'); gl.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gl; circ(x, y, 38);
    }
    g.fillStyle = '#4a3b2a'; rr(x - 6, y - 9, 12, 3, 1); rr(x - 5, y + 7, 10, 3, 1);
    g.fillStyle = lit ? '#ffd678' : '#c9d3cf'; rr(x - 5, y - 6, 10, 13, 2);
  }
  var DRAW = {
    daisies: function (x) { flowers(x, ['#ffffff'], 5, 12, '#f2c230'); },
    tulips: function (x) { flowers(x, ['#e4572e', '#f08aa0'], 5, 16); },
    wildflowers: function (x) { flowers(x, ['#b388eb', '#f2c230', '#f08aa0'], 5, 10); },
    sunflowers: function (x) { [-16, 0, 16].forEach(function (dx) { var h = dx ? 34 : 40; stem(x + dx, h); g.fillStyle = '#f2c230'; circ(x + dx, GROUND - h, 8); g.fillStyle = '#6b4423'; circ(x + dx, GROUND - h, 3.5); }); },
    birdbath: function (x) { g.fillStyle = '#b8c2c6'; rr(x - 4, GROUND - 24, 8, 24, 2); rr(x - 18, GROUND - 31, 36, 9, 4); g.fillStyle = '#7ec8e3'; rr(x - 14, GROUND - 31, 28, 4, 2); },
    lantern: function (x) { g.fillStyle = '#4a3b2a'; rr(x - 2, GROUND - 32, 4, 32, 1); lamp(x, GROUND - 40, true); },
    stonebench: function (x) { g.fillStyle = '#9aa7ab'; rr(x - 24, GROUND - 17, 48, 7, 2); rr(x - 20, GROUND - 11, 6, 11, 1); rr(x + 14, GROUND - 11, 6, 11, 1); },
    appletree: function (x) { g.fillStyle = '#6b4423'; rr(x - 4, GROUND - 30, 8, 30, 2); g.fillStyle = '#3f8f5f'; circ(x, GROUND - 46, 20); circ(x - 14, GROUND - 34, 12); circ(x + 14, GROUND - 34, 12);
      g.fillStyle = '#d7263d'; [[-8, -48], [7, -40], [-14, -32], [12, -52], [1, -30]].forEach(function (q) { circ(x + q[0], GROUND + q[1], 3); }); },
    windmill: function (x, t) { g.fillStyle = '#8a6d4b'; g.beginPath(); g.moveTo(x - 9, GROUND); g.lineTo(x - 4, GROUND - 40); g.lineTo(x + 4, GROUND - 40); g.lineTo(x + 9, GROUND); g.fill();
      g.save(); g.translate(x, GROUND - 40); g.rotate(reduced ? 0.4 : (t || 0) * 0.0006); g.fillStyle = '#fdf6e3'; for (var i = 0; i < 4; i++) { g.rotate(Math.PI / 2); rr(-3, -22, 6, 20, 2); } g.restore();
      g.fillStyle = '#4a3b2a'; circ(x, GROUND - 40, 3); },
    pond: function (x) { g.fillStyle = '#6bb7d6'; oval(x, GROUND - 3, 28, 8); g.fillStyle = '#3f8f5f'; oval(x - 8, GROUND - 4, 6, 2.5); oval(x + 10, GROUND - 2, 5, 2); g.fillStyle = '#f08aa0'; circ(x - 8, GROUND - 6, 2); },
    rosearch: function (x) { g.strokeStyle = '#3f8f5f'; g.lineWidth = 5; g.beginPath(); g.arc(x, GROUND - 22, 22, Math.PI, 0); g.moveTo(x - 22, GROUND - 22); g.lineTo(x - 22, GROUND); g.moveTo(x + 22, GROUND - 22); g.lineTo(x + 22, GROUND); g.stroke();
      g.fillStyle = '#e85d8a'; for (var i = 0; i <= 8; i++) { var a = Math.PI + i * Math.PI / 8; circ(x + Math.cos(a) * 22, GROUND - 22 + Math.sin(a) * 22, 3.2); } }
  };
  function icon(id) {
    var c = el('canvas', { width: 168, height: 168, role: 'img', 'aria-label': DECO[id] }), keep = g, d = rt.dusk;
    g = c.getContext('2d'); rt.dusk = 0.6;
    g.fillStyle = '#dff0d5'; rr(0, 0, 168, 168, 28); g.fillStyle = '#8fc56e'; rr(0, 128, 168, 40, 0);
    g.setTransform(2.3, 0, 0, 2.3, 84, 130 - GROUND * 2.3); DRAW[id](0, 0);
    g = keep; rt.dusk = d; return c;
  }
  /* Figures are plain paper-doll shapes with no facial features. Character art is an open question for reviewers. */
  function person(x, o) {
    var h = o.h, y = GROUND + 12, hy = y - h + 9, sw = o.swing || 0;
    g.fillStyle = 'rgba(22,50,58,.2)'; oval(x, y + 2, 15, 4);
    g.fillStyle = '#3b4a54'; rr(x - 8 + sw, y - 13, 6, 13, 2); rr(x + 2 - sw, y - 13, 6, 13, 2);
    g.fillStyle = o.tunic; rr(x - 12, y - h + 16, 24, h - 26, 9);
    if (o.scarf) { g.fillStyle = o.scarf; circ(x, hy, 11.5); rr(x - 11, hy, 22, 12, 5); g.fillStyle = o.skin; circ(x + (o.face || 1) * 1.5, hy + 1, 6.8); }
    else { g.fillStyle = o.skin; circ(x, hy, 9.5); g.fillStyle = o.hair; g.beginPath(); g.arc(x, hy - 1, 9.8, Math.PI * 1.02, Math.PI * 1.98); g.fill(); }
  }
  function hill(x, w, h, col) { g.fillStyle = col; g.beginPath(); g.moveTo(x - w / 2, GROUND); g.quadraticCurveTo(x, GROUND - h * 2, x + w / 2, GROUND); g.fill(); }
  function tree(x, s, col) { g.fillStyle = '#5b4630'; rr(x - 3 * s, GROUND - 34 * s, 6 * s, 36 * s, 2); g.fillStyle = col; circ(x, GROUND - 46 * s, 18 * s); circ(x - 13 * s, GROUND - 36 * s, 12 * s); circ(x + 13 * s, GROUND - 36 * s, 12 * s); }
  function layer(f, fn) { g.save(); g.translate(-rt.cam * f, 0); fn(); g.restore(); }
  function post(x, h) { g.fillStyle = '#4a3b2a'; rr(x - 2.5, GROUND - h, 5, h + 8, 1); rr(x - 2.5, GROUND - h, 16, 4, 2); }
  function things() {
    var q = S.quests, list = [
      { id: 'gate', x: P.gate + 46, label: 'Read the signpost', go: openMap }, { id: 'amal', x: pos('amal'), label: 'Talk to Amal', go: talkAmal },
      { id: 'tariq', x: pos('tariq'), label: 'Talk to Tariq', go: talkTariq }, { id: 'hana', x: pos('hana'), label: 'Talk to Auntie Hana', go: talkHana },
      { id: 'bench', x: P.bench, label: 'Sit on the bench', go: openBench },
      { id: 'well', x: P.well, label: q.water.stage === 'seek' && !S.inv.can ? 'Pick up the watering can' : 'Look in the well', go: useWell }];
    P.plots.forEach(function (x, i) { list.push({ id: 'plot' + i, x: x, label: 'Decorate this plot', go: function () { openPlot(i); } }); });
    if (q.lanterns.stage === 'seek') C.LANTERNS.forEach(function (id) {
      if (S.inv.found.indexOf(id) < 0) list.push({ id: 'lan' + id, x: P.lan[id], label: 'Pick up the lantern', go: function () { takeLantern(id); } });
    });
    if (C.boxesWaiting(S) > 0) list.push({ id: 'box', x: P.box, label: 'Open the surprise box', go: openBoxPanel });
    return list;
  }
  function drawWorld(t) {
    var cw = cv.width, ch = cv.height, sc = rt.sc, oy = ch - VIEW_H * sc, d = rt.dusk, vw = cw / sc, q = S.quests, i;
    g = ctx; g.setTransform(1, 0, 0, 1, 0, 0);
    var sky = g.createLinearGradient(0, 0, 0, ch);
    sky.addColorStop(0, mix('#7ec8e3', '#23275c', d)); sky.addColorStop(0.72, mix('#d6f0e6', '#e08a6a', d)); sky.addColorStop(1, mix('#eef9ec', '#f3b97d', d));
    g.fillStyle = sky; g.fillRect(0, 0, cw, ch);
    if (d > 0.3) { g.fillStyle = 'rgba(255,255,255,' + ((d - 0.3) * 0.9) + ')'; for (i = 0; i < 26; i++) g.fillRect((i * 193 % 997) / 997 * cw, (i * 389 % 613) / 613 * (oy + 110 * sc), 2 * sc, 2 * sc); }
    g.fillStyle = mix('#fff3c4', '#ffe2a8', d); g.globalAlpha = 0.92; g.beginPath(); g.arc(cw * 0.78, Math.max(74 * sc, oy * 0.5 + 64 * sc) + d * 90 * sc, 26 * sc, 0, 7); g.fill(); g.globalAlpha = 1;
    g.setTransform(sc, 0, 0, sc, 0, oy);
    layer(0.12, function () { g.fillStyle = 'rgba(255,255,255,' + (0.85 - d * 0.5) + ')'; for (i = 0; i < 9; i++) { var cx = i * 210 + 60, cy = 60 + (i * 37 % 70); oval(cx, cy, 34, 11); oval(cx + 22, cy - 7, 22, 10); } });
    layer(0.3, function () { for (i = 0; i < 9; i++) hill(i * 260 + 80, 420, 62 + (i * 29 % 30), mix('#bfe3c0', '#5b6a9a', d)); });
    layer(0.55, function () { for (i = 0; i < 14; i++) { hill(i * 240 + 40, 330, 34 + (i * 17 % 18), mix('#8fcf9a', '#44608a', d)); tree(i * 240 + 150, 1.2, mix('#4fa56f', '#2f4f6b', d)); } });
    g.fillStyle = mix('#8fc56e', '#4c7a55', d); g.fillRect(0, GROUND - 6, vw, 72);
    g.fillStyle = mix('#e7d7a8', '#a8946f', d); g.fillRect(0, GROUND + 8, vw, 20);
    g.save(); g.translate(-rt.cam, 0);
    if (q.water.stage === 'done' || S.wild) for (i = 0; i < 44; i++) {            // the path blooms once the seedlings are watered
      var fx = 300 + i * 59; if (i % 3 === 0 || i % 5 < S.wild) { stem(fx, 7 + (i % 3) * 2); g.fillStyle = ['#f08aa0', '#ffffff', '#b388eb', '#f2c230'][i % 4]; circ(fx, GROUND - 8 - (i % 3) * 2, 2.6); }
    }
    g.fillStyle = '#6b4f35'; rr(P.gate - 34, GROUND - 92, 9, 100, 3); rr(P.gate + 25, GROUND - 92, 9, 100, 3);          // gate
    g.strokeStyle = '#6b4f35'; g.lineWidth = 9; g.beginPath(); g.arc(P.gate, GROUND - 90, 30, Math.PI, 0); g.stroke();
    g.fillStyle = '#6b4f35'; rr(P.gate + 44, GROUND - 52, 5, 60, 1); g.fillStyle = '#f6e7c1'; rr(P.gate + 26, GROUND - 66, 42, 20, 4);
    g.fillStyle = '#16323a'; rr(P.gate + 32, GROUND - 60, 30, 3, 1); rr(P.gate + 32, GROUND - 54, 20, 3, 1);
    if (C.boxesWaiting(S) > 0) { g.fillStyle = '#c96f4a'; rr(P.box - 14, GROUND - 20, 28, 22, 4); g.fillStyle = '#f0a23b'; rr(P.box - 16, GROUND - 24, 32, 8, 3); rr(P.box - 3, GROUND - 24, 6, 26, 1); }
    g.fillStyle = '#7a5a3a'; rr(P.bed - 74, GROUND - 6, 148, 12, 5);                                                   // seedling bed
    for (i = 0; i < 6; i++) { var bx = P.bed - 58 + i * 23;
      if (q.water.stage === 'done') { stem(bx, 20 + (i % 2) * 5); g.fillStyle = i % 2 ? '#f08aa0' : '#e4572e'; circ(bx, GROUND - 21 - (i % 2) * 5, 5); }
      else { g.strokeStyle = '#7fa35c'; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, GROUND - 4); g.quadraticCurveTo(bx + 2, GROUND - 12, bx + 7, GROUND - 8); g.stroke(); } }
    P.plots.forEach(function (x, n) {                                                                                 // garden plots
      g.fillStyle = '#7a5a3a'; rr(x - 36, GROUND - 4, 72, 10, 5); g.fillStyle = '#cfd6d2'; [-34, -17, 0, 17, 34].forEach(function (dx) { circ(x + dx, GROUND + 6, 3.5); });
      if (S.placed[n]) DRAW[S.placed[n]](x, t); else { g.fillStyle = '#b79b74'; rr(x - 1.5, GROUND - 18, 3, 16, 1); g.fillStyle = '#f6e7c1'; rr(x - 8, GROUND - 24, 16, 9, 2); }
    });
    tree(P.bench - 54, 1.5, mix('#3f8f5f', '#2c5560', d));                                                            // quiet bench
    g.fillStyle = '#8a6d4b'; rr(P.bench - 28, GROUND - 18, 56, 6, 2); rr(P.bench - 28, GROUND - 34, 56, 5, 2); rr(P.bench - 24, GROUND - 14, 5, 16, 1); rr(P.bench + 19, GROUND - 14, 5, 16, 1);
    P.feeders.forEach(function (x, n) {                                                                               // bird feeders
      g.fillStyle = '#6b4f35'; rr(x - 2, GROUND - 46, 4, 52, 1); rr(x - 15, GROUND - 50, 30, 5, 2);
      if (q.seeds.stage === 'done') { g.fillStyle = '#d9b36a'; rr(x - 10, GROUND - 53, 20, 3, 1);
        var hop = reduced ? 0 : Math.abs(Math.sin(t / 420 + n * 2)) * 3; g.fillStyle = ['#d7263d', '#3a7bd5', '#f2c230'][n]; oval(x + 2, GROUND - 58 - hop, 7, 5); circ(x + 8, GROUND - 62 - hop, 3.6);
        g.fillStyle = '#f0a23b'; g.beginPath(); g.moveTo(x + 11, GROUND - 62 - hop); g.lineTo(x + 15, GROUND - 61 - hop); g.lineTo(x + 11, GROUND - 60 - hop); g.fill(); }
    });
    P.posts.concat([P.neighbour]).forEach(function (x) { post(x, 70); if (q.lanterns.stage === 'done') lamp(x + 11, GROUND - 56, true); });  // lantern posts
    g.fillStyle = '#f6e7c1'; rr(P.neighbour - 16, GROUND - 22, 32, 14, 3); g.fillStyle = '#16323a'; rr(P.neighbour - 11, GROUND - 17, 22, 3, 1);
    if (q.lanterns.stage === 'seek') C.LANTERNS.forEach(function (id) { if (S.inv.found.indexOf(id) < 0) lamp(P.lan[id], GROUND - 4, true); });
    g.fillStyle = '#9aa7ab'; rr(P.well - 26, GROUND - 26, 52, 32, 6); g.fillStyle = '#6b7b80'; rr(P.well - 20, GROUND - 22, 40, 8, 4);  // old well
    g.fillStyle = '#6b4f35'; rr(P.well - 24, GROUND - 66, 5, 42, 1); rr(P.well + 19, GROUND - 66, 5, 42, 1);
    g.fillStyle = '#b5533c'; g.beginPath(); g.moveTo(P.well - 36, GROUND - 62); g.lineTo(P.well, GROUND - 88); g.lineTo(P.well + 36, GROUND - 62); g.fill();
    if (!S.inv.can && q.water.stage !== 'done') { g.fillStyle = '#4f9bb8'; rr(P.well - 62, GROUND - 14, 20, 18, 4); g.fillRect(P.well - 44, GROUND - 10, 12, 3); g.strokeStyle = '#4f9bb8'; g.lineWidth = 3; g.beginPath(); g.arc(P.well - 52, GROUND - 14, 8, Math.PI, 0); g.stroke(); }
    if (S.finale) {                                                                                                  // the garden supper
      g.fillStyle = '#b5533c'; oval(1632, GROUND + 15, 96, 9); g.fillStyle = '#8a6d4b'; rr(1594, GROUND - 6, 76, 7, 2); rr(1601, GROUND, 5, 10, 1); rr(1658, GROUND, 5, 10, 1);
      [[1611, '#e4572e'], [1632, '#f2c230'], [1653, '#3f8f5f']].forEach(function (b) { g.fillStyle = '#f6e7c1'; oval(b[0], GROUND - 8, 8, 3); g.fillStyle = b[1]; circ(b[0], GROUND - 10, 3); });
      lamp(1632, GROUND - 28, true);
    }
    person(pos('amal'), { h: 48, tunic: '#f2c230', scarf: '#3f8f5f', skin: '#c68e63', face: -1 });
    person(pos('tariq'), { h: 50, tunic: '#3a7bd5', skin: '#8d5a3b', hair: '#2b2b2b' });
    person(pos('hana'), { h: 62, tunic: '#7a4b8a', scarf: '#e9c46a', skin: '#b97a56', face: -1 });
    var near = rt.near;
    if (near && !rt.speaking && !rt.panel) { var by = GROUND - 96 - (reduced ? 0 : Math.sin(t / 260) * 4); g.fillStyle = '#f0a23b'; g.strokeStyle = '#16323a'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(near.x - 9, by); g.lineTo(near.x + 9, by); g.lineTo(near.x, by + 12); g.closePath(); g.fill(); g.stroke(); }
    var moving = rt.movingNow, px = S.player.x;
    if (S.inv.can) { g.fillStyle = '#4f9bb8'; rr(px + rt.face * 12 - 6, GROUND - 14, 12, 12, 3); }
    person(px, { h: 44, tunic: LOOKS[S.settings.look][0], skin: '#a8714b', hair: '#3a2a1e', swing: moving && !reduced ? Math.sin(rt.walk) * 3 : 0 });
    if (S.inv.found.length && q.lanterns.stage === 'seek') lamp(px - rt.face * 14, GROUND - 16, true);
    g.restore();
  }

  /* ---------- loop and input ---------- */
  function resize() {
    var r = stage.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(240, Math.round(r.width * dpr)); cv.height = Math.max(240, Math.round(r.height * dpr));
    rt.sc = Math.min(cv.height / VIEW_H, cv.width / MIN_VIEW_W);
  }
  function tick(now) {
    var dt = Math.min(0.05, (now - rt.last) / 1000 || 0); rt.last = now;
    var busy = rt.speaking || rt.panel || rt.resting, dir = busy ? 0 : rt.dir;
    if (!busy && !dir && rt.target != null) { var dx = rt.target - S.player.x; if (Math.abs(dx) < 4) rt.target = null; else dir = dx > 0 ? 1 : -1; }
    rt.movingNow = !!dir;
    if (dir) { S.player.x = clamp(S.player.x + dir * 150 * dt, 40, W - 40); rt.face = dir; rt.walk += dt * 10; rt.moved = true; }
    var vw = cv.width / rt.sc, want = clamp(S.player.x - vw / 2 + rt.face * vw * 0.1, 0, Math.max(0, W - vw));
    rt.cam += (want - rt.cam) * Math.min(1, dt * 5);
    rt.dusk += ((S.quests.lanterns.stage === 'done' ? 1 : 0) - rt.dusk) * Math.min(1, dt * 0.7);
    var best = null, bd = 48; things().forEach(function (th) { var dd = Math.abs(th.x - S.player.x); if (dd < bd) { bd = dd; best = th; } });
    if ((best && best.id + best.label) !== rt.nearKey) { rt.nearKey = best && best.id + best.label; act.textContent = best ? best.label : 'Walk to explore'; act.disabled = !best; }
    rt.near = best;
    LAND.forEach(function (l) { if (S.visited.indexOf(l[0]) < 0 && Math.abs(l[1] - S.player.x) < 90) { S.visited.push(l[0]); changed(); if (S.visited.length > 1) toast('Found: ' + l[2]); } });
    if ((rt.dirty && now - rt.savedAt > 400) || (rt.moved && now - rt.savedAt > 4000)) saveNow();
    var lim = S.settings.sessionMin;                                  // a calm heads-up two minutes before the limit
    if (lim >= 10 && !rt.warned && !rt.sessionShown && Date.now() - rt.sessionStart >= (lim - 2) * 60000) { rt.warned = true; toast('Nearly time to rest. Finish what you are doing.', 6000); }
    if (!busy && !rt.sessionShown && C.sessionDue(rt.sessionStart, Date.now(), lim)) sessionEnd();
    drawWorld(now);
    requestAnimationFrame(tick);
  }
  function doAct() {
    if (rt.resting) return;
    if (rt.speaking) { var b = speech.querySelector('button'); if (b && speech.querySelectorAll('button').length === 1) b.click(); return; }
    if (rt.panel) return;
    if (rt.near) { rt.target = null; rt.near.go(); }
  }
  function hold(id, dir) {
    var b = $(id);
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); rt.dir = dir; rt.target = null; });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { b.addEventListener(ev, function () { if (rt.dir === dir) rt.dir = 0; }); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  function bind() {
    hold('left', -1); hold('right', 1);
    act.addEventListener('click', doAct);
    $('btnMap').addEventListener('click', function () { if (!rt.speaking && !rt.resting) openMap(); });
    $('btnCards').addEventListener('click', function () { if (!rt.speaking && !rt.resting) openCards(); });
    $('btnParent').addEventListener('click', function () { if (!rt.speaking && !rt.resting) gate(openParent); });
    cv.addEventListener('pointerdown', function (e) {
      if (rt.speaking || rt.panel) return;
      var r = cv.getBoundingClientRect(); rt.target = clamp((e.clientX - r.left) * (cv.width / r.width) / rt.sc + rt.cam, 40, W - 40);
    });
    sheet.addEventListener('pointerdown', function (e) { if (e.target === sheet && !rt.noClose) closePanel(); });
    window.addEventListener('keydown', function (e) {
      var typing = /INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '');
      if (e.key === 'Escape' && rt.panel && !rt.noClose) { closePanel(); return; }
      if (typing) return;
      if (e.key === 'ArrowLeft' || e.key === 'a') { rt.dir = -1; rt.target = null; }
      else if (e.key === 'ArrowRight' || e.key === 'd') { rt.dir = 1; rt.target = null; }
      else if (e.key === 'e' || ((e.key === 'Enter' || e.key === ' ') && (document.activeElement === document.body || document.activeElement === cv))) { e.preventDefault(); doAct(); }
    });
    window.addEventListener('keyup', function (e) {
      if ((e.key === 'ArrowLeft' || e.key === 'a') && rt.dir === -1) rt.dir = 0;
      if ((e.key === 'ArrowRight' || e.key === 'd') && rt.dir === 1) rt.dir = 0;
    });
    window.addEventListener('resize', resize);
    window.addEventListener('pagehide', saveNow);                       // interruption: save at once
    document.addEventListener('visibilitychange', function () { if (document.hidden) { rt.dir = 0; saveNow(); } });
  }
  function start(hot) {
    var L = C.load(store, Date.now());
    S = hot && hot.v === C.SAVE_VERSION ? C.validate(hot) : L.state;
    rt.source = L.source; rt.sessionStart = Date.now(); rt.savedAt = performance.now();
    var first = L.source === 'fresh' && S.stats.sessions === 0;
    S.stats.sessions += 1;
    resize(); rt.cam = clamp(S.player.x - cv.width / rt.sc / 2, 0, W); rt.dusk = S.quests.lanterns.stage === 'done' ? 1 : 0;
    bind(); hud(); saveNow();
    if (first) say([SIGN('Welcome to Willow Garden.'), SIGN('Tonight is the garden supper. Friends are getting ready.'), SIGN('Walk with the arrows. Or tap where you want to go.')], function () { openLook(true); });
    else { toast(['The garden is just as you left it.', 'Amal waves hello.', 'The birds are singing today.'][S.stats.sessions % 3]); if (allDone() && !S.finale) maybeFinale(); }
    /* Test hook for automated checks in this prototype. A store build would not ship it. */
    window.__garden = { state: function () { return S; }, core: C, warp: function (x) { S.player.x = x; rt.target = null; rt.cam = clamp(x - cv.width / rt.sc / 2, 0, W); }, act: doAct, save: saveNow, rt: rt };
    requestAnimationFrame(tick);
  }
  var hotApi = window.claude && window.claude.hot;
  if (hotApi && hotApi.snapshot) hotApi.snapshot(function () { return S; });
  if (hotApi && hotApi.ready) hotApi.ready(start); else start((hotApi && hotApi.data) || null);
})();

# Willow Garden prototype

A browser prototype of the smallest playable slice for the children's garden adventure (working title under review).
It exists to test the play loop with families. It is not the production game and contains no approved religious content.

## Status

| Stage | Reached | Why |
| --- | --- | --- |
| Prototype-ready | Yes | Builds reproducibly; 19 rule tests and 52 browser checks pass |
| Family-test-ready | No | Needs a device check, consent forms, and either reviewed content or an agreed test script |
| Store-submission-ready | No | No native build, billing, policies or signed release |
| Publicly released | No | |

## Build and test

Requires Node 22 or later. No packages to install.

```
node build.mjs                      # writes dist/index.html, prints its size and hash
node --test tests/core.test.mjs     # 19 rule tests
python3 tests/browser_check.py      # 52 end-to-end checks; needs Playwright for Python and Google Chrome
```

The build is deterministic: the same sources give the same `dist/index.html` bytes. It fails if a content record is
marked approved while any required field is missing.

## Layout

| Path | Holds |
| --- | --- |
| `src/core.js` | Rules with no DOM: counting, milestones, content gating, quests, saves, migration |
| `src/content.js` | Content records. Every one is a draft or withheld |
| `src/game.js` | Drawing, input and screens |
| `src/index.template.html` | Page shell and styles |
| `tests/` | Rule tests (Node) and one browser pass (Playwright) |
| `build.mjs` | Inlines everything into one file |

## Rules worth knowing

- **Fail closed.** A record shows to children only when status is approved and original text, edition, translation,
  licence, source, cleared rights, named reviewer and approval date are all present. Withheld and withdrawn records never show.
- **Stand-ins.** In the child build, unapproved phrases appear as "Phrase A/B/C" and friends say "Hello". Lessons are absent.
- **Reviewer preview.** A grown-ups setting shows drafts under a red banner. It is for adults checking content.
- **Counting.** One tally per phrase. Taps closer than 900 ms are ignored. The surprise box uses the total and opens
  gifts in a fixed order. The 100 threshold is a game rule.
- **Saves.** Version 2 JSON with a checksum and one backup slot. Version 1 saves migrate; their merged count is kept
  as `legacyCount` and is never shown under a phrase.

## Writing and child-experience rules

- **Story.** Tonight is the garden supper. Each quest gets one thing ready, and the friends gather at dusk when all three are done.
- **Lines.** One idea per line, 12 words or fewer per sentence (the browser pass checks this), feelings named aloud.
- **Thanks, not prizes.** Friends thank the child for what the child did. No reward is promised before helping.
- **Hints grow.** Asking a friend again gets a clearer hint. Nothing is ever called wrong.
- **The bench.** The child sees this sitting's count and a "Breathe" pace cue. The running total and the countdown to a box sit in the grown-ups area; a grown-up can show the countdown.
- **Stopping.** A heads-up two minutes before the limit, then a goodnight step. Nothing is lost by stopping.

These follow published child-development principles and have not been reviewed by a child psychologist or tried with a child.

## Limitations

- Not tested on any phone or tablet, with any child, with a screen reader, or in iOS Safari.
- Browser storage is per browser and can be cleared by the browser. The production game needs on-device files.
- No voice or music. Sounds are generated tones.
- Art is placeholder. Figures have no facial features because character art is an open review question.
- `window.__garden` is a test hook and would not ship.
- The session timer runs only while the page is open.

## Asset provenance

| Asset | Origin | Licence |
| --- | --- | --- |
| All artwork | Drawn in code in `src/game.js` for this prototype | Owned by the project |
| Sounds | Generated at run time with Web Audio | None needed |
| Fonts | The device's own system fonts; nothing is downloaded | Not distributed |
| Religious text | None included. Records hold draft transliterations and topics only | Rights not cleared |
| Third-party code | None | |

The page makes no network requests.

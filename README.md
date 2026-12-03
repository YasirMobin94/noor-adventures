# Noor Adventures (working title)

Investment brief, financial model and playable prototype for a calm Islamic garden adventure for children aged 6 to 9.

**Current position, 3 December 2026: build a small, complete, purchasable one-island game of "The Little Dhow", an Islamic learning adventure in Unity 3D, then run a market test. Estimated at about £15,200. Unity access is not yet established and no game code exists.** Read `docs/final-assessment/README.md`, then `11-mvp-delivery-plan.md`. Earlier rounds are kept and marked as superseded. Demand, learning and profit are all unproven.

"Noor Adventures" is a working title. The brief recommends replacing it before any public test, because it collides with two existing children's Islamic brands.

## What is here

| Path | Holds |
| --- | --- |
| `docs/review-guide.md` | Start here if you are reviewing: reading order, how far to trust each part, and the questions most worth challenging |
| `docs/final-assessment/` | **Current.** Founder vision, competitor evidence, learning design, curriculum matrix, story bible, playable script, Unity plan, team plan, economics and the investment decision |
| `docs/assessment-round-2.md` | Superseded. The round-2 challenge: audience narrowed to ages 6 and 7, assumption register, business model, recommendation, five questions for the founder |
| `docs/story-directions.md` | Superseded. Three different story concepts, scored, with a recommendation |
| `docs/story-bible.md` | Superseded. The round-2 story: pitch, world rules, characters, six chapters, content map |
| `docs/playable-script.md` | Superseded. The opening ten minutes and chapter 1, scene by scene |
| `docs/concept-test-plan.md` | Partly superseded. How to test the three stories with children and parents, and how to read the results |
| `concept-tests/` | The test kit: one web page with three comparable story packages, and its check |
| `docs/investment-brief.md` | Verdict, corrected concept, competitor evidence, religious and child-experience corrections, market model, validation plan, feasibility, research instruments. Snapshot of 2 December 2026 |
| `model/` | `model_v3.py` is the current economics. `model.py` is the earlier model, kept as the record |
| `game/` | The Unity project. Today it holds only an access check that has never been compiled |
| `prototype/` | Willow Garden browser prototype: source, tests, build script, built page |
| `prototype-3d/` | A 3D test of the same garden: one HTML file of plain WebGL, no libraries, with a load check |

## Status

| Item | State |
| --- | --- |
| Customer validation | Not started. No parent, child, payment or scholar has been involved |
| Religious content | Nothing approved. The child build shows plain stand-in text only |
| Prototype | Prototype-ready. 19 rule tests and 52 browser checks pass. Not tested on a real device or with a child. It still holds the old story and the gift box |
| Story test kit | Built. 34 checks pass. Not used with any child or opened on a real device |
| Production game | Does not exist. Proposed route: Unity 6.3 LTS in 3D. No Unity project exists and nothing has been compiled |

## Run it

Requires Node 22 or later and Python 3. Nothing to install for the build or the rule tests.

```
cd prototype
node build.mjs                      # writes dist/index.html
node --test tests/core.test.mjs     # 19 rule tests
python3 tests/browser_check.py      # 52 end-to-end checks; needs Playwright for Python and Google Chrome

cd ../model
python3 model_v3.py                 # current economics: three scenarios, writes model_v3_out.json and economics-v3.csv
python3 model.py                    # earlier model, kept as the record

cd ../concept-tests
python3 check.py                    # 34 checks on the story test kit; same needs as the browser check
```

Open `concept-tests/index.html` in a browser for the story test kit, or `prototype/dist/index.html` for the earlier prototype. The page makes no network requests.

## Ground rules carried by the code

- Unapproved religious content fails closed and never reaches the child build.
- The 100-count surprise box is a game rule, not a religious number. Tallies are kept per phrase.
- No ads, analytics, accounts, chat, microphone or paid randomness.
- Every figure in the model is an assumption until real families replace it.

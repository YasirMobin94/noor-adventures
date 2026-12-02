# Noor Adventures (working title)

Investment brief, financial model and playable prototype for a calm Islamic garden adventure for children aged 6 to 9.

**Current position, round 2: test the story with children before building anything more.** Three story directions are ready as a test kit. The earlier decision to release as an Android app first is paused until that test is done. Read `docs/assessment-round-2.md` first. A funded build is not supported by the evidence, and with founder time counted the zero-budget route is not yet a business either.

"Noor Adventures" is a working title. The brief recommends replacing it before any public test, because it collides with two existing children's Islamic brands.

## What is here

| Path | Holds |
| --- | --- |
| `docs/review-guide.md` | Start here if you are reviewing: reading order, how far to trust each part, and the questions most worth challenging |
| `docs/assessment-round-2.md` | The round-2 challenge: audience narrowed to ages 6 and 7, assumption register, business model, recommendation, five questions for the founder |
| `docs/story-directions.md` | Three different story concepts, scored, with a recommendation |
| `docs/story-bible.md` | The chosen story: pitch, world rules, characters, six chapters, content map |
| `docs/playable-script.md` | The opening ten minutes and chapter 1, scene by scene |
| `docs/concept-test-plan.md` | How to test the three stories with children and parents, and how to read the results |
| `concept-tests/` | The test kit: one web page with three comparable story packages, and its check |
| `docs/investment-brief.md` | Verdict, corrected concept, competitor evidence, religious and child-experience corrections, market model, validation plan, feasibility, research instruments. Snapshot of 2 December 2026 |
| `model/` | Financial model as a script, its results, and the generator for the spreadsheet formulas |
| `prototype/` | Willow Garden browser prototype: source, tests, build script, built page |
| `prototype-3d/` | A 3D test of the same garden: one HTML file of plain WebGL, no libraries, with a load check |

## Status

| Item | State |
| --- | --- |
| Customer validation | Not started. No parent, child, payment or scholar has been involved |
| Religious content | Nothing approved. The child build shows plain stand-in text only |
| Prototype | Prototype-ready. 19 rule tests and 52 browser checks pass. Not tested on a real device or with a child. It still holds the old story and the gift box |
| Story test kit | Built. 34 checks pass. Not used with any child or opened on a real device |
| Production game | Does not exist. Route: the 2D web codebase packaged as an Android app. No Android build has been made or run |

## Run it

Requires Node 22 or later and Python 3. Nothing to install for the build or the rule tests.

```
cd prototype
node build.mjs                      # writes dist/index.html
node --test tests/core.test.mjs     # 19 rule tests
python3 tests/browser_check.py      # 52 end-to-end checks; needs Playwright for Python and Google Chrome

cd ../model
python3 model.py                    # prints ten scenarios, writes model_out.json and financial-model.csv

cd ../concept-tests
python3 check.py                    # 34 checks on the story test kit; same needs as the browser check
```

Open `concept-tests/index.html` in a browser for the story test kit, or `prototype/dist/index.html` for the earlier prototype. The page makes no network requests.

## Ground rules carried by the code

- Unapproved religious content fails closed and never reaches the child build.
- The 100-count surprise box is a game rule, not a religious number. Tallies are kept per phrase.
- No ads, analytics, accounts, chat, microphone or paid randomness.
- Every figure in the model is an assumption until real families replace it.

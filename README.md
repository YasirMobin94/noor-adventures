# Noor Adventures (working title)

Investment brief, financial model and playable prototype for a calm Islamic garden adventure for children aged 6 to 9.

**Decision: build it in 2D with web technology and release it as an Android app first, with a web link for trying it, no hires and near-zero cash, in small steps tested with families.** iPhone and iPad follow. A funded build is not supported by the evidence; a zero-budget one risks little but time. Read `docs/investment-brief.md` first.

"Noor Adventures" is a working title. The brief recommends replacing it before any public test, because it collides with two existing children's Islamic brands.

## What is here

| Path | Holds |
| --- | --- |
| `docs/review-guide.md` | Start here if you are reviewing: reading order, how far to trust each part, and the questions most worth challenging |
| `docs/investment-brief.md` | Verdict, corrected concept, competitor evidence, religious and child-experience corrections, market model, validation plan, feasibility, research instruments. Snapshot of 2 December 2026 |
| `model/` | Financial model as a script, its results, and the generator for the spreadsheet formulas |
| `prototype/` | Willow Garden browser prototype: source, tests, build script, built page |
| `prototype-3d/` | A 3D test of the same garden: one HTML file of plain WebGL, no libraries, with a load check |

## Status

| Item | State |
| --- | --- |
| Customer validation | Not started. No parent, child, payment or scholar has been involved |
| Religious content | Nothing approved. The child build shows plain stand-in text only |
| Prototype | Prototype-ready. 19 rule tests and 52 browser checks pass. Not tested on a real device or with a child |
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
```

Open `prototype/dist/index.html` in a browser to play. The page makes no network requests.

## Ground rules carried by the code

- Unapproved religious content fails closed and never reaches the child build.
- The 100-count surprise box is a game rule, not a religious number. Tallies are kept per phrase.
- No ads, analytics, accounts, chat, microphone or paid randomness.
- Every figure in the model is an assumption until real families replace it.

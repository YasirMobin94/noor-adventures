# Guide for an independent reviewer

Written 2 December 2026. This guide tells a consultant what is in the repository, how far to trust each part, and where a second opinion is most wanted.

## What you are reviewing

A proposal for a calm Islamic garden game for Muslim children aged 6 to 9, where parents pay and children play. The working title is "Noor Adventures". The founder has no budget for hires, so the plan is a 2D game built with web technology. A second review on the same day paused the app build until three story ideas have been tried with children.

Everything here was drafted by Claude, an AI model, working with the founder. No human expert has reviewed any of it yet. You are the first.

## Read in this order

| Step | File | Time | What it gives you |
| --- | --- | --- | --- |
| 1 | `README.md` | 3 min | Decision, status and how to run things |
| 2 | `docs/assessment-round-2.md` | 15 min | The latest position. It challenges the audience, the assumptions and the business model, and replaces parts of the brief |
| 3 | `docs/story-directions.md`, `docs/story-bible.md`, `docs/playable-script.md` | 30 min | Three story concepts, the chosen one in full, and its first chapter as a script |
| 4 | `docs/concept-test-plan.md` and `concept-tests/index.html` | 15 min | The next experiment and the kit for it. Open the page in a browser at phone width |
| 5 | `docs/investment-brief.md` | 30 min | The original verdict, competitors, religious rules, market model and platform research |
| 6 | `model/model.py` and `model/financial-model.csv` | 15 min | Ten financial scenarios and every assumption behind them |
| 7 | `prototype/dist/index.html` | 10 min | The earlier playable prototype. It still holds the old story |
| 8 | `prototype/README.md` | 5 min | Game rules, writing rules and known limits |
| 9 | `prototype-3d/index.html` | 2 min | A 3D test scene, kept for reference. 3D was dropped |

## How far to trust each part

| Part | State |
| --- | --- |
| Customer evidence | None. No parent, child, teacher or scholar has been contacted |
| Funnel and revenue figures | Assumptions. None is measured |
| Competitor and platform facts | From public sources read on the dates shown. Some figures came from search listings and were not opened at the source |
| Hadith references | Checked by Claude against published online collections. That is not scholarly approval, and no religious text is approved for children |
| Religious text in the prototype | Plain stand-in wording only. The build blocks unapproved content |
| Prototype | 19 rule tests and 52 browser checks pass in headless Chrome. Never run on a phone or tablet, and never played by a child |
| Android app | Does not exist. No build has been made, and the plan to build one is paused |
| New story and script | Design documents. No child has seen them |
| Story test kit | 34 checks pass in headless Chrome. Never used with a child or on a real device |
| Legal and privacy reading | A layperson's summary of public guidance. Not legal advice |

## Where a second opinion is most wanted

1. **Is the concept test the right next step?** Round 2 pauses the Android build and tests three stories with 8 to 10 children first. Is that the best use of the founder's next 25 hours?
2. **The funnel.** The zero-budget scenario assumes 20 madrasa contacts, six unpaid creator posts and 150 families a month arriving unprompted. Which assumption is most likely wrong?
3. **Platform order.** Android first, then iPhone and iPad. Does that fit families in Germany, the UK, the US, Canada and Australia?
4. **Children's privacy.** What is missing from the reading of the UK Children's Code, COPPA, GDPR and the store rules for children's apps?
5. **Religious review.** Is the review process strict enough, and who is qualified to act as reviewer?
6. **Child experience.** Does anything in the prototype pressure, frighten or over-reward a child?
7. **Price and competitors.** Is the price credible against what Muslim families already pay for?

## Run the checks

Requires Node 22 or later and Python 3. The browser checks also need Playwright for Python and Google Chrome.

```
cd prototype
node build.mjs
node --test tests/core.test.mjs
python3 tests/browser_check.py
cd ../model
python3 model.py
cd ../concept-tests
python3 check.py
```

## Known gaps

- The live spreadsheet version of the model is not in the repository. `model/financial-model.csv` holds its values and `model/model.py` reproduces them.
- The name collides with two existing children's Islamic brands and should change before any public test.
- The friends have no recorded voices, and the game has no music.

# Guide for an independent reviewer

Written 2 December 2026 and updated 3 December 2026. This guide tells a consultant what is in the repository, how far to trust each part, and where a second opinion is most wanted.

## What you are reviewing

A proposal for an Islamic learning adventure game for Muslim children, where parents pay and children play. It began as a small garden game under the working title "Noor Adventures" and has been through three rounds. The current one, in `docs/final-assessment/`, follows the founder's vision of a 3D adventure in which Islamic learning is central.

Everything here was drafted by Claude, an AI model, working with the founder. No human expert has reviewed any of it yet. You are the first.

## Read in this order

| Step | File | Time | What it gives you |
| --- | --- | --- | --- |
| 1 | `README.md` | 3 min | Decision, status and how to run things |
| 2 | `docs/final-assessment/README.md`, then its ten documents | 90 min | **The current position.** A learning-first 3D adventure: vision, competitors, learning design, story, Unity plan, economics and the investment decision |
| 2b | `docs/assessment-round-2.md` | 15 min | Superseded. An earlier, smaller direction, kept as the record |
| 3 | `docs/story-directions.md`, `docs/story-bible.md`, `docs/playable-script.md` | 30 min | Superseded. The round-2 garden story |
| 4 | `docs/concept-test-plan.md` and `concept-tests/index.html` | 15 min | Partly superseded. The testing method still applies; the three stories do not |
| 5 | `docs/investment-brief.md` | 30 min | The original verdict, competitors, religious rules, market model and platform research |
| 6 | `model/model_v3.py` and `model/economics-v3.csv` | 15 min | The current economics. `model.py` is the earlier model |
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
| Final assessment | Desk analysis and design. Nothing in it is implemented, and no Unity project exists |
| Proposed duas and hadith | Eight source pages were opened and their subject checked. Wording, grading and suitability are for a qualified reviewer |
| Cost and sales figures | My estimates and assumptions. No quotes, no price tests |
| Android app | Does not exist |
| Round 2 story and script | Superseded design documents |
| Story test kit | 34 checks pass in headless Chrome. Never used with a child or on a real device |
| Legal and privacy reading | A layperson's summary of public guidance. Not legal advice |

## Where a second opinion is most wanted

1. **Is a £7,000 vertical slice the right next step?** The final assessment gives a conditional go for one slice of a Unity 3D learning adventure, with gates before any further spend. Are the conditions, ceilings and gates the right ones?
2. **The funnel.** The lean case assumes 12,000 families install the free chapters in year one and 4% of them unlock the game. Which number is more likely wrong, and by how much?
3. **Platform order.** Android first, then iPhone and iPad. Does that fit families in Germany, the UK, the US, Canada and Australia?
4. **Children's privacy.** What is missing from the reading of the UK Children's Code, COPPA, GDPR and the store rules for children's apps?
5. **Religious review.** Is the review process strict enough, and who is qualified to act as reviewer?
6. **Learning and child experience.** Is the learning loop sound for ages 7 and 8? Do the rewards risk crowding out a child's own interest?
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

# Final pre-investment assessment

Written 3 December 2026. This folder is the current position of the project. It follows the founder's learning-first vision and supersedes the round 2 documents in `docs/`.

**Nothing in this folder is implemented.** It is an assessment and a plan. No parent, child, scholar, supplier or buyer has been consulted, and no Unity project exists.

## The eight points

1. **This is the game.** "The Little Dhow", a working title. A child spends the holiday as crew on their grandmother's small boat, sailing a ring of islands to finish a chart their grandfather left incomplete. A stylised 3D adventure in Unity for ages 7 and 8, with exploring, puzzles, building, choices and a boat to make their own.
2. **This is what children learn.** 24 items: 12 duas for daily moments, 4 adhkar and everyday expressions, and 8 hadith teachings on character. For each one: how it sounds, what it means, when it is used, and how it applies. Each returns after days and weeks.
3. **This is why playing should be enjoyable.** The learning happens inside the adventure. The words are heard in the moments they belong to, and the teachings bear on choices the child has just made. There are funny characters, a mystery, and things to build and own.
4. **This is how we can build it.** One implementation lead with Unity on a real computer, an AI agent writing and testing code and content beside them, a 3D artist for a few weeks, the founder on voices and testing, and a reviewer approving six items at a time.
5. **This is the realistic cost.** About £7,000 for the first playable slice. About £43,500 in cash to finish if the founder leads the build, plus about 2,400 hours of the founder's time. About £128,000 with a hired lead.
6. **This is what evidence supports it.** Research supports the general methods. Parents pay for Islamic children's products. Unity suits the game. Eight proposed sources were checked for subject.
7. **These are the remaining uncertainties.** Whether children enjoy it, remember anything, and come back. Whether parents pay £20. Whether families can be reached cheaply. Whether the build is as fast as assumed. Whether a reviewer will take it on.
8. **This is the investment decision.** A conditional go, first set as a slice capped at about £7,000. On 3 December the founder changed the delivery to a launchable one-island game at about £15,200, followed by a market test; see document 11. No commitment to further islands until that test passes its criteria. At the assumptions used, the full game does not earn back its cost in two years.

## Documents

| File | What it holds |
| --- | --- |
| `01-founder-vision.md` | The vision restated: fixed requirements, hypotheses, and what changed from round 2 |
| `02-competitor-evidence.md` | The pioneer claim tested. Eleven Islamic products, faith games outside Islam, and a statement that can be defended |
| `03-learning-design.md` | Seven learning outcomes, the six-stage loop, revisiting, the microphone question, research and its limits, and rewards |
| `04-curriculum-to-gameplay-matrix.md` | All 24 items, the first six in full, with sources that were topic checked |
| `05-story-bible.md` | Three directions scored, the pitch, world rules, characters and eight chapters |
| `06-playable-script.md` | The opening 15 minutes and three missions, each tied to a learning objective |
| `07-unity-architecture.md` | Version, licence, camera, devices, structure, content gate, Arabic, saves, privacy, testing and how AI fits |
| `08-human-and-ai-responsibilities.md` | The smallest team, who does what, voices, the reviewer workflow and prices |
| `09-revised-economics.md` | Four offers, three cost scenarios, results, sensitivities and the first channel |
| `10-investment-decision.md` | The decision by category, conditions, the milestone, ceilings, gates and stop rules. Its delivery route is replaced by document 11 |
| `11-mvp-delivery-plan.md` | **The current delivery plan.** A small, complete, purchasable game of one island, then a market test: Unity access, scope, offer and price, costed milestones, launch prerequisites and decision criteria |
| `12-reviewer-pack-first-six.md` | A pack for a qualified reviewer covering the first six items. Not yet sent |

The calculation behind document 9 is `model/model_v3.py`, and behind document 11 is `model/model_mvp.py`. The untested Unity access check is in `game/`.

## What is superseded

| Earlier document | Status |
| --- | --- |
| `docs/investment-brief.md` | Round 1. Kept as the record. Its competitor table and platform research are still used |
| `docs/assessment-round-2.md` | Superseded. It recommended a smaller game with learning in optional slots |
| `docs/story-directions.md`, `docs/story-bible.md`, `docs/playable-script.md` | Superseded. The garden story is not learning-led |
| `docs/concept-test-plan.md` and `concept-tests/` | The story kit is superseded. The testing method and note sheets still apply |
| `prototype/` | A 2D prototype of the old concept. Its content gate and save rules are the model for the Unity versions |
| `model/model.py` | Superseded by `model/model_v3.py` |

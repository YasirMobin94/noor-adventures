# 11. MVP delivery plan and market test

Written 3 December 2026. This changes the delivery strategy in `10-investment-decision.md` from "a vertical slice, then a decision" to **a small, complete game that parents can buy, followed by a real market test.** The vision is unchanged: a Unity 3D adventure in which Islamic learning comes first.

**Status.** A plan, plus an untested Unity access check in `game/`. No game code exists. Costs are my estimates; no quotes were obtained. The calculation is in `model/model_mvp.py`.

## 1. Unity access: not yet established

| Check | Result |
| --- | --- |
| Unity in this cloud workspace | None. It cannot be installed here |
| A link to the founder's computer | Not linked |
| GitHub's build service | Reachable. A build workflow was added and ran. It stopped, as designed, because the Unity licence secrets are not set. I can read its results and logs |

**What was prepared.** A minimal Unity 6.3 project in `game/` and a workflow that builds it for Android. Neither has been compiled.

**What demonstrates access.** The build service produces an installable Android file, the founder installs it on a real device, a figure walks to a tap at about 30 frames a second, and its position survives closing the app.

**What it needs from the founder.** Three repository secrets, which only the owner can add: the Unity licence file's contents, and the Unity account email and password. I must not see or handle that password. The licence file comes from a computer where Unity Hub has been signed in once; Unity no longer issues it for free accounts through its website ([Unity discussion](https://discussions.unity.com/t/unity-no-longer-supports-manual-activation-of-personal-licenses/926760), [GameCI set-up guide](https://dev.to/ankursheel/unity-cicd-demystified-part-1-one-time-setup-47j)).

Game development starts only after this check passes.

## 2. The MVP scope, tested against effort and learning

| Proposed | Verdict | Adjustment within the vision |
| --- | --- | --- |
| One island and an explorable, customisable family boat | Keep | The boat is a deck and one cabin. Customising means a flag, a sail pattern and six deck decorations |
| One complete chapter with three varied missions | Keep | Three mechanics that share one set of basic actions: carry, stack, weigh, choose. That limits new engineering |
| Six reviewer-approved items across duas, adhkar and hadith | Keep | Three duas, one dhikr, two hadith teachings. Two missions are led by a teaching |
| Meaning, contextual use, practice and later recall | Keep, with one addition | **Later recall needs days to pass.** A chapter played in two sittings cannot show it. Add "harbour days": short repeatable errands on the island, where due items come back after about 3 days, 1 week and 3 weeks |
| Tokens, a small outfit collection, boat decorations | Keep | Shells; eight outfit pieces; one stall |
| Narration, simple controls, saves, offline, parent controls | Keep | Every line voiced. Tap to move. No microphone |
| Cast | Trim | Nana, Zaki, Uncle Jamal, Grandpa on the radio, three islanders and the pelican. Layla waits for a second island. This saves one child voice and one character |
| Platform | Decide | Android first. iPhone and iPad add about £600 and need a Mac or rented build time. About half of UK phones are iPhones |

**Excluded from this release:** multiplayer, open-ended AI dialogue, microphone assessment, subscriptions, and any catalogue beyond this chapter.

### The six learning items

| Item | Kind | Candidate source | Where it lives |
| --- | --- | --- | --- |
| The greeting of peace and its reply | Dua | Reviewer to select | Every arrival |
| Words before eating | Dua | Reviewer to select | Breakfast; the welcome meal |
| Words for setting out | Dua | Reviewer to select | Casting off |
| Words of praise and thanks | Dhikr | Reviewer to select | After eating; when a job is done |
| Everyday kindness counts as charity, including clearing harm from a path | Hadith | [Bukhari 2989](https://sunnah.com/bukhari:2989), topic checked | Mission 1 |
| Wanting for others what you want for yourself | Hadith | [Bukhari 13](https://sunnah.com/bukhari:13), topic checked | Mission 2 |

This swaps "thanking a person" from the earlier first set for a second hadith. The reviewer may change any of them. `12-reviewer-pack-first-six.md` is ready to send once the founder has someone to send it to.

### The three missions

| Mission | What the child does | Learning |
| --- | --- | --- |
| 1. The stuck cart | Clears a blocked lane by carrying, stacking and propping, or goes round | The first hadith: met as a situation, then heard, then explained to Zaki |
| 2. Fair shares | Splits the season's first fruit on a balance scale between the crew, a family and the school, and chooses who gets the best | The second hadith, in the same pattern |
| 3. The welcome meal | Gathers ingredients by helping stallholders, cooks with Jamal, and hosts islanders on deck | Greeting, words before eating, praise and thanks: used, recalled and taught |

Each of the six items passes through hearing, meaning, use, say-along recall and teaching Zaki. Recall is only ever what the child or a parent reports.

## 3. The offer

| | The family gets |
| --- | --- |
| **Free introduction** | Home Harbour: the boat, the sea chest with three outfit pieces, casting off, breakfast, the logbook and the sail to Market Island. About 15 to 20 minutes. Four of the six items are heard, and two are taught for meaning |
| **One-time unlock** | The Market Island chapter: three missions, about 60 to 75 minutes of story. All six items taught through to recall, with revisits over at least three weeks. Harbour days. The stall, with all eight outfit pieces, six decorations, flags and sails. The parent area, including each item's source and reviewer. Offline play. One purchase covers the family's devices on the same store account |

**Not promised:** more islands, more items, or any future content. The purchase is described and justified by what is in it on the day.

### Price: £4.99 recommended

| Anchor | Price | Source |
| --- | --- | --- |
| A full phonics adventure, hours long, sold once | $8.99 in the US | [App Store](https://apple.co/32lwvyr) |
| Its sister games | Free to download, then one purchase after a demo | [Teach Your Monster](https://help.teachyourmonster.org/en/articles/10260379-app-pricing) |
| A single children's play app, before bundling | €2.99 | [appgefahren](https://www.appgefahren.de/?p=141954) |
| One month of an Islamic children's library | £6.99 to £8.99 | `docs/investment-brief.md` |

- **£4.99 sits between a toy app and a full learning game,** and under one month of a library. That fits an hour of story plus weeks of revisiting.
- **The business keeps about £3.39** after VAT, a 15% store fee and refunds.
- **Do not price for content that does not exist.** £19.99 was for eight chapters.
- **Test £5.99 or £6.99 later,** with the store's own price experiments, once conversion at £4.99 is known.

**This release will not pay for itself.** At £4.99 it would need about 4,500 buyers to repay its cost. Its job is to produce evidence cheaply.

## 4. Costed plan

| Milestone | Weeks | What exists at the end | Exit test | Cash |
| --- | --- | --- | --- | --- |
| 0. Access | 0 to 1 | The access check on a real device | Walks, 30 frames a second, position saved | £0 |
| 1. Grey-box chapter | 2 to 7 | The whole chapter playable in plain shapes with stand-in text: three missions, logbook, shells, stall, saves, content gate, parent area | The founder plays it start to finish on a device. Automated tests pass in every build | About £750 |
| 2. Art, voices and review | 8 to 15 | Modelled characters, boat and island; recorded voices; six approved items with approved audio | No stand-ins remain. The reviewer has seen every scene | About £8,400 |
| 3. Family testing | 16 to 19 | Fixes from 10 to 12 supervised families | Children can play unaided, and nothing found blocks release | About £800 |
| 4. Release candidate | 20 to 24 | Purchase and restore working; privacy notice; store listing; Google's 14-day closed test done | Section 5 complete. The founder approves or rejects | About £1,700 |
| Market test | 8 weeks after launch | Evidence against section 6 | | About £1,000 |
| Contingency | | | | £2,540 |

### Budget

| Line | Estimate |
| --- | --- |
| 3D artist and animator, 18 days | £4,500 |
| Licensed art, animation and sound packs | £1,200 |
| Voices: microphone and two performers | £720 |
| Religious reviewer and reciter, one batch of six | £800 |
| Independent Unity review and child-experience review | £1,200 |
| Privacy notice, terms and trademark | £1,500 |
| Two test devices | £350 |
| Tools, build time and AI subscriptions, six months | £1,200 |
| Google Play developer account | £20 |
| Family-test thank-yous | £200 |
| Market test | £1,000 |
| Contingency, 20% | £2,540 |
| **Total** | **£15,200** |
| With iPhone and iPad | £15,800 |

Founder time: about 300 hours over six months. Nothing is spent until milestone 0 passes, and each purchase needs the founder's separate go-ahead.

### The risk that matters most

I have not built a Unity scene for this project, and I cannot see the game as a player does. I work from build logs, automated tests and screenshots, and the founder's eyes on a device. Milestone 1 exists to find out, at almost no cost, whether that loop is fast enough to make something polished.

## 5. Before public launch

| # | Requirement | Owner | Evidence |
| --- | --- | --- | --- |
| 1 | Every religious wording, explanation and recording approved | Reviewer | Each content record shows a name and date. The build fails otherwise |
| 2 | Supervised family testing with consent | Founder | Signed consent forms; note sheets; results against the gates |
| 3 | Real devices: usability, speed, saves, offline play, purchase and restore | Founder, with my test scripts | A signed checklist for each of two devices |
| 4 | Privacy, platform and release requirements | Claude drafts; founder and a lawyer approve | Privacy notice, store data forms, children's policy answers, the closed test |
| 5 | A release candidate | Claude | One build, its test report and its known issues, for the founder's decision |

Publication is the founder's act. It needs explicit authorisation, as do recruitment, any personal data, purchases and accepting payments.

## 6. Commercial decision criteria, set before launch

### Three groups that must not be confused

| Group | Definition | Where the number comes from |
| --- | --- | --- |
| Free-introduction users | Installs that opened the app | The store console |
| Purchasers | Unlocks not refunded after 14 days | The store console |
| Active children | Children who played on two or more separate days in a week | Only from families who choose to share a summary, or who agreed to follow-up |

The game collects nothing automatically. The parent area can produce a summary with no names or identifiers, which a parent may choose to send. Families who send one are keener than average, so their numbers are an upper bound.

### Minimum evidence before funding another island

| Criterion | Measure | Threshold |
| --- | --- | --- |
| Enough people | Free-introduction installs from outside the founder's own circle | 500 or more |
| Conversion | Purchasers divided by free-introduction users | 10% or more: at least 50 of 500. That count puts the true rate between about 8% and 12% |
| Acquisition cost | Cash, plus founder time at the minimum wage, for each purchaser on one repeatable channel that brought 100 or more installs | £3.39 or less, which is the net proceeds of a sale |
| Repeat play | Sharing families whose child played on four or more separate days | 18 of 30 or more. That count is consistent with 45% to 73% |
| Completion | Sharing families whose child finished all three missions | 18 of 30 or more |
| Delayed understanding | Children who chose correctly for at least 4 of 6 items at a revisit a week or more after first learning | 18 of 30 or more. Parent-heard recall is reported beside it |
| Refunds | Refunds divided by purchases | 5% or less |
| Defects | Open faults that lose a save or a purchase | None. Crash-free sessions at 99% or more |
| Parent feedback | Store rating | 4.3 or more from at least 25 ratings, and no unresolved complaint about religious content |
| Cost truth | Actual cash and hours for this island | Recorded, and the next island re-costed from them |

**All of these, not most.** Downloads alone prove nothing. Nor do a handful of purchases from friends.

**Even a pass is a bet.** Fifty buyers bring in about £170. Another island costs about £5,200 and needs about 1,500 buyers at this price to repay. Passing shows the rates are healthy at small scale. It does not show they hold at thirty times the audience.

**If it does not pass:** fix and retest, change the price or offer, look for a publisher or school partner, or stop.

## 7. Founder tasks

1. **Now:** add the three Unity secrets, or tell me another way to reach a Unity Editor. Then install the access check and report what you see.
2. **This month:** find a qualified reviewer and send them the reviewer pack.
3. **Decide:** faces on characters, music, and whether iPhone is in the first release.
4. **During milestone 1:** play each build on a device and say what feels wrong.
5. **During milestone 2:** record your voice parts; find the voices for Nana and Zaki; approve the artist.
6. **Milestone 3:** recruit and sit with 10 to 12 families. Needs your separate authorisation.
7. **Milestone 4:** open the store account, read and approve the privacy notice and listing, and decide on publication.
8. **Market test:** speak to ten weekend-school teachers.

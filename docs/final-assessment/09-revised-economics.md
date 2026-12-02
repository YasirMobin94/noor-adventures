# 9. Revised economics

Written 3 December 2026. Every number here is an assumption or my own estimate, except where a source is named. No quotes were obtained, no price has been tested and no family has been asked. The calculation is in `model/model_v3.py`, and its results are in `model/economics-v3.csv`. The earlier `model/model.py` is kept as the record of the garden-game economics and is superseded.

## The short version

- **At the assumptions used, no scenario earns back its cost within two years of launch.**
- **The lean route risks the least cash:** about £43,500, plus about 2,400 hours of unpaid founder work.
- **To repay that cash, the game must sell about 3,200 copies** at £19.99. The lean case assumes about 1,100 in two years.
- **The numbers that decide everything are unknown:** how many families try the free chapter, and how many of them buy.
- **So the first spend should be small.** About £6,800 buys a vertical slice that can measure both.

## What each offer buys

| Offer | The family gets | The family pays |
| --- | --- | --- |
| A. Pay first | The whole game: eight chapters, 24 learning items, free sailing | £19.99 once, before playing |
| **B. Free first chapters, then unlock** | The prologue and Market Island free, about an hour. Then the same whole game as A | Nothing, then £19.99 once |
| C. Subscription | Everything in A, plus a new island every two months | £39.99 a year |
| D. School or madrasa licence | The whole game on up to 30 devices in one place, with a teacher's summary | £120 a year for each site, sold directly |

**Recommendation: B, with D offered alongside.**

- **B lets a parent see the child play before paying.** A is the same product with a harder first step, and nothing exists to estimate how much harder.
- **C needs a content promise the team cannot yet keep.** See below.
- **D is an extra route, not the business.** It also turns teachers into the first channel.

### What the business keeps on one £19.99 sale

| Step | Amount |
| --- | --- |
| Shelf price | £19.99 |
| After 20% VAT | £16.66 |
| After a 15% store fee | £14.16 |
| After 4% refunds | £13.59 |

## Cost to build, in three scenarios

Slice and full release together, in pounds.

| Cost line | Lean: founder leads | Expected: contract lead | Ambitious: UK-rate team, five markets |
| --- | --- | --- | --- |
| Implementation lead | 0 | 53,300 | 96,000 |
| 3D artist and animator | 10,750 | 15,500 | 45,000 |
| Licensed assets | 3,300 | 4,000 | 6,500 |
| Voices, sound and recording | 3,000 | 5,000 | 15,000 |
| Religious reviewer and reciter | 3,000 | 4,000 | 10,000 |
| Independent technical and child-experience review | 3,200 | 4,200 | 2,000 |
| Legal, privacy and trademark | 3,500 | 4,500 | 9,000 |
| Test devices and QA | 1,800 | 3,300 | 11,500 |
| Tools and AI subscriptions | 3,600 | 3,600 | 5,900 |
| Store and developer accounts | 300 | 300 | 300 |
| Playtest thank-yous | 800 | 1,300 | 3,500 |
| Launch marketing | 3,000 | 8,000 | 35,000 |
| Second language, German | 0 | 0 | 15,000 |
| Contingency, 20% | 7,250 | 21,400 | 50,940 |
| **Cash to full release** | **43,500** | **128,400** | **305,640** |
| of which the vertical slice | 6,840 | 23,160 | 40,800 |

### The four kinds of cost

| Kind | Lean | Expected | Ambitious |
| --- | --- | --- | --- |
| Cash spending | £43,500 | £128,400 | £305,640 |
| Unpaid founder work | 2,400 hours | 800 hours | 900 hours |
| That work at the minimum wage of £12.71 an hour ([GOV.UK](https://www.gov.uk/national-minimum-wage-rates?type=legal)) | £30,500 | £10,200 | £11,400 |
| That work at an assumed contractor rate of £45 an hour | £108,000 | £36,000 | £40,500 |

**Unknown costs, not in any figure:** the reviewer's real terms; re-recording if voices test badly; extra work if the game runs poorly on cheap tablets; a Mac or rented Mac for iPhone builds; music, if the founder wants it; company accounts and insurance; customer support once there are customers.

## Sales and the result after two years

Offer B. Units are families who unlock the full game.

| Line | Lean | Expected | Ambitious |
| --- | --- | --- | --- |
| Families who install the free chapters, year 1 | 12,000 | 40,000 | 150,000 |
| Share who unlock | 4% | 4% | 4% |
| Unlocks in two years | 1,100 | 3,680 | 13,800 |
| Net revenue in two years | £15,000 | £50,000 | £187,600 |
| Running and acquisition costs in those two years | £12,000 | £64,000 | £240,000 |
| **Cash position two years after launch** | **−£40,500** | **−£142,400** | **−£358,100** |
| Unlocks needed to repay the build alone | 3,200 | 9,450 | 22,500 |
| Unlock share needed to break even in two years | 15% | 15% | 12% |

- **Installs are guesses.** The lean figure assumes weekend schools, unpaid posts and word of mouth across four English-speaking countries. No channel has been tried.
- **4% is a guess.** For comparison, the median for free apps that sell subscriptions is about 2% (earlier brief). A one-off unlock for a keen niche could be higher or lower.
- **Second-year installs are assumed to grow 30%.**

### What moves the lean case

| Change | Unlocks in two years | Cash position after two years |
| --- | --- | --- |
| As modelled | 1,100 | −£40,500 |
| 8% unlock | 2,200 | −£25,500 |
| 2% unlock | 550 | −£48,000 |
| Twice the installs | 2,200 | −£25,500 |
| Price £24.99 | 1,100 | −£36,700 |

Even doubling a key input leaves the lean case short after two years. It breaks even at about 15% unlock, or about four times the installs, or a mix. That is possible for a product families love and tell each other about. Nothing yet shows this is one.

## Why not a subscription

| Figure | Amount |
| --- | --- |
| Kept from a £39.99 yearly subscription | £27.19 |
| Value of a subscriber over two years at 28% renewal | £34.81 |
| Lean cash cost of one new island | about £5,200, plus about 300 founder hours |
| Subscribers needed just to fund six new islands a year | about 1,160 |

A subscriber is worth about two and a half times a one-off buyer. But the subscription obliges the team to ship an island every two months for ever, each needing art, voices and review. A two-person team cannot promise that before the first island exists. Sell extra islands later as one-off add-ons if families ask for more.

## School licences

At £120 a site, sold directly, about £97 is kept. Fifty sites would bring about £4,850 a year. That does not carry the business, but each site puts the game in front of 30 families whose teacher chose it.

## Does an AI-led build really change the economics?

| Earlier estimate (round 1) | Now |
| --- | --- |
| £135,000 to build one small 2D area with contractors | £43,500 in cash for an eight-chapter 3D game, lean |
| £88,000 a year to run | £6,000 a year, lean |

- **Most of the saving is unpaid work.** The lean plan replaces a paid engineer with 2,400 founder hours. Priced at a contractor's rate, that is £108,000.
- **Some of it is AI.** Code, tests, mission data, scripts and documents no longer need a second engineer or a writer.
- **None of it touches art, voices, review, testing or marketing.** Those are £29,000 of the lean cash before contingency.
- **The productivity is assumed.** The expected scenario gives a contractor 205 days for a game that might normally take a small team a year or more. No one has yet built a Unity island this way on this project.
- **If the build takes half as long again,** the lean case costs about 1,200 more founder hours and a few thousand pounds, and the expected case about £27,000 more.

## The first channel, and what would prove it

**Weekend Islamic schools and their parent groups.** The game teaches what they teach, so a teacher's recommendation is believable, and the free chapters let a teacher try it in class.

| Evidence | Threshold, set now as a hypothesis |
| --- | --- |
| Teachers willing to share it | 3 or more of 10 asked |
| Installs from those schools | 100 or more |
| Unlocks among those installs | 8 or more in every 100 |
| Founder time for each unlock | Under 30 minutes |

If this channel fails, creators who are parents are the second. Paid adverts come last, and only once the unlock share is known.

## What can be said now

- The cost to find out is small: about £6,800 for the lean slice.
- The cost to finish is about £43,500 in cash and a great deal of the founder's time.
- Whether it pays depends on two numbers nobody has measured.

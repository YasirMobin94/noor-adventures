# Noor Adventures — Investment Brief and Build Plan

Snapshot of the live brief as of 2 December 2026. "Noor Adventures" is a working title that this brief recommends replacing.

- Live brief: https://claude.ai/artifact/PPeHXVtid2wc7eeXDx5UBv
- Financial model sheet: https://claude.ai/artifact/HhMDvQspF31SHpEcTPP5zv
- Playable prototype: https://claude.ai/artifact/UiX6o2dmYUUu4V1KiKDt45
- 3D test scene: https://claude.ai/artifact/FoQVUpzWzJME5gmk8bacgE

The three links are private to the owner until shared.

## Final assessment: read this first

On 3 December 2026 the founder set a learning-first vision: a 3D adventure in which duas, adhkar and hadith are central. The current position is in `docs/final-assessment/`, starting with its README. This brief and the round 2 update below are kept as the record. Round 2's recommendations are superseded.

## Round 2 update, superseded

A second, more sceptical review on 2 December 2026 changed several positions in this brief. The detail is in `assessment-round-2.md`.

- **Audience.** Ages 6 and 7, in English, in the UK first. Ages 6 to 9 is two audiences.
- **Story.** A new story, "The Garden of Little Wonders", replaces the garden supper. See `story-bible.md` and `playable-script.md`.
- **Gifts for dhikr.** Recommended for removal. The decision is the founder's and a reviewer's.
- **Business model.** Test a one-off purchase with a free first chapter before any subscription.
- **Next step.** A concept test with 8 to 10 children, using the kit in `concept-tests/`. The Android build is paused until then.
- **Validation criteria.** Those in this brief are replaced by `concept-test-plan.md`.

Everything below is kept as the record of how the project reached this point.

## Decision: 2D, as a phone and tablet app, with no hires

**GO, in small steps, at near-zero cash.** With no money to spend, the game is built in 2D with web technology and released as an Android app first, with the same game on the web as a try-it link. The verdict further down was written for a build that put £100,000 or more at risk. With about £300 a year at risk, the right move is to keep building and test each step with families.

Claude can build it. Nobody can be 100% confident it will succeed before families have played it.

### Why this route

- **2D costs nothing extra.** The prototype is already 2D and all its art is drawn in code. 3D needs a character artist.
- **One codebase, two ways in.** The game is written once in web technology, which can be built and tested without hires. It is then packaged as an Android app with the game inside it, so it works offline and sits on the home screen.
- **Almost no cash is at risk.** About £300 a year for a domain and small tools, plus Google's one-off $25 developer fee. Free tiers exist on common static hosts.
- **iPhone and iPad come second.** Apple charges about $99 a year and needs a Mac-based build, and Apple can reject apps that feel like a wrapped website. It follows as soon as the Android app works on real devices.

### App or web: what the research says

The founder's instinct is right: release it as an app. The web version stays as a link for trying the game and for playtests. Researched 2 December 2026.

| Question | Finding | Source |
| --- | --- | --- |
| What do young children play on? | Mostly tablets. 76% of UK 5 to 7 year-olds use one. In the US, 58% have their own tablet by age 4. In Germany, 42% of 6 to 9 year-olds own a tablet and 17% a smartphone | [Ofcom](https://www.ofcom.org.uk/media-use-and-attitudes/media-habits-children/a-window-into-young-childrens-online-worlds), [Common Sense Media, 2025](https://www.commonsensemedia.org/press-releases/digital-childhood-starts-at-age-two-landmark-study-shows-evolution-of-young-childrens-media-use), [Bitkom, December 2024](https://www.bitkom.org/index%2ephp/Presse/Presseinformation/Ab-10-Jahren-haben-meisten-Kinder-eigenes-Smartphone) |
| iPhone or Android? | It differs by country. iPhones are about 51% of UK phones and 65% of Canadian phones. Android is 60 to 70% in Germany. The US and Australia were not checked | Statcounter, mid-2026: [UK](https://gs.statcounter.com/os-market-share/mobile/united-kingdom), [Germany](https://gs.statcounter.com/os-market-share/mobile/germany) |
| Which tablets do children have? | Buying guides name iPads and Amazon Fire Kids tablets most often. No ownership survey by brand was found | [Tom's Guide, 2026](https://tomsguide.com/best-picks/best-tablets-for-kids) |
| Can a web game keep a child's garden? | Not reliably on iPhone and iPad. Safari clears a site's saved data after seven days of browser use without a visit, unless the site was added to the home screen | [Ionic on WebKit's storage policy](https://ionic.io/blog/is-apple-trying-to-kill-pwas) |
| Can a supervised child open a web game? | Usually. A parent who chose "Only allow approved sites" in Family Link must approve the site first | [Google Family Link help](https://support.google.com/families/answer/7680868) |
| What does Google Play ask of a new solo developer? | $25 once, then a closed test with at least 12 testers opted in for 14 days running before public release | [Play Console help](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en-GB) |
| Does Google accept a game built with web technology? | Yes, when the game is inside the app. A children's app that only shows a website is not allowed | [Google Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335) |
| What about Amazon Fire tablets? | They have no Google Play. Amazon's own store takes the same Android file, and its developer account is free | [Amazon Appstore docs](https://developer.amazon.com/docs/app-submission/submitting-apps-to-amazon-appstore) |
| What does Apple ask? | About $99 a year. Reviewers reject apps that feel like a wrapped website, under guideline 4.2 | [Apple review guidelines](https://developer.apple.com/support/downloads/terms/app-review-guidelines/App-Review-Guidelines-English-UK.pdf), [MobiLoud, 2026](https://www.mobiloud.com/blog/app-store-review-guidelines-webview-wrapper) |

- **An app is where saves are safe.** A garden lost after a week away would break the promise that staying away costs nothing.
- **One Android build reaches two stores.** Google Play costs $25 once. Amazon's store is free and reaches Fire tablets.
- **The 12-tester rule fits the plan.** The first test families can be the 12 testers.
- **iPhone and iPad cannot wait long.** About half of UK phones and two-thirds of Canadian phones are iPhones. Until that app exists, those families use the web link, added to the home screen.
- **Android needs no hire.** The app is the web game bundled inside a thin Android shell, and GitHub's build service can produce the installable file. This is untested: the first build can only run once the repository exists.
- **Claude cannot test on a phone or tablet.** The founder installs each test build on an Android device and reports what happens.
- **Still unknown:** which devices the target families' children actually use. The first parent conversations should ask.

### What it can earn

| Zero-budget route, base assumptions | Year 1 | Year 2 |
| --- | --- | --- |
| New paying families | 143 | 185 |
| Net revenue | £3,500 | £6,100 |
| Cash costs | £300 | £300 |

This assumes the founder contacts 20 madrasas, six creators post without payment, and 150 families a month find it unprompted. None of that is measured. If it holds, the project pays its own way but is not an income. The founder's time is the real cost. The scenario is in `model/model.py`.

### What still needs the founder: no money, some time

1. Create the empty GitHub repository, so the work is backed up.
2. Play the prototype on a phone for five minutes and report what happens. That is the first test on a real device. Later, install each Android test build and do the same.
3. Show it to five known families, with a parent beside each child.
4. Ask one qualified person, such as an imam or madrasa teacher, to review the religious content as a volunteer.
5. Later, record the friends' voices on a phone, open a Google Play developer account ($25, one-off) before the family test, and open a payment account when it is time to charge.

### Two rules that do not bend

- No religious text reaches a child until a named, qualified reviewer has approved it. Until then the game shows stand-ins.
- Nothing goes public until at least five families have tried it.

### What is weaker without a budget

- Art stays simple shapes drawn in code.
- No lawyer checks the privacy wording. The game collects no data, which keeps that risk low but not zero.
- No paid marketing. Growth depends on the founder's community and word of mouth.
- Germany waits until the English version has users.
- 3D waits too. The 3D test stays as proof that it is possible later.

## Verdict

**CONDITIONAL GO, for validation only.** The evidence supports a few weeks and a few thousand pounds of testing with real families. It does not support funding the full game, and nothing beyond a prototype should be built until the tests in this brief pass.

### Why it is not a NO-GO

- **Parents already pay in this category.** Miraj and Muslim Kids TV have sold subscriptions since 2017. They and Ali Huda now list at about £7 to £9 a month in the UK. NOOR is subscription-only at $49.99 a year and is listed at 1,000,000+ Android downloads.
- **There is a real gap.** The paid products are video and story libraries, Quran-learning drills, or printed books. None is a calm exploration and decoration game with reviewed lessons.

### Why it is not a GO

- **A gap is not a market.** The closest existing game, a free 2D good-deeds platformer released in May 2025, shows about 2,000 Android installs and roughly 113 monthly users on a third-party estimate.
- **The base case loses money.** On my assumptions a UK launch needs about 2,450 paying families held continuously to cover running costs, and reaches about 750 by the end of year two. Cash needed through year two is about £320,000.
- **Most acquisition does not pay back.** At base assumptions a paying family is worth about £33 over two years. Paid social costs about £57 per paying family and madrasa partnerships about £86. Only creator partnerships and organic installs come in under £33.
- **Retention benchmarks are harsh.** RevenueCat's 2026 data shows 27 to 28% of yearly subscribers still paying after one year. A small game runs out of content faster than a library does.
- **The headline mechanic is the weakest.** Tapping a counter is thin play for a seven-year-old, and rewarding worship with game gifts is the most religiously sensitive choice in the design.
- **The name is taken twice.** Noor Kids and NOOR both serve the same parents and the same age band.

### What remains unvalidated

Everything that involves a real person. No parent has been interviewed. No child has played. Nobody has been asked to pay. No scholar has reviewed a line of content. Every retention, conversion and acquisition figure here is an assumption, not a measurement. This is desk research and a prototype, not customer validation.

### What would turn this into a funded build

1. The five decision criteria in the validation plan are met with real families.
2. A named, qualified reviewer approves the first lesson set and the dhikr reward design.
3. The economics have a route to break-even: a lean build with running costs near £30,000 a year, or a launch across the UK, US, Canada and Australia. The model shows the standard UK-only build does not get there in two years.

## Update: five markets, 3D and a Claude-led build

The verdict is still CONDITIONAL GO for validation. What changed is the route: with Claude doing the building and five markets in play, the model reaches enough paying families to cover running costs by the end of year two. No family has tested any of it.

### Can it be 3D?

Yes. A 3D test of the same garden (`prototype-3d/index.html`, also at https://claude.ai/artifact/FoQVUpzWzJME5gmk8bacgE) runs in a browser with about 19,000 triangles and no libraries. Its speed on a real phone has not been measured.

- **Use a fixed camera.** A diorama that follows the child, as in the test. Free-roaming 3D asks a young child to steer a camera as well as a character.
- **Characters are the cost.** Scenery can be built in code. Modelled, rigged and animated characters need an artist.
- **Do not wait for 3D to validate.** The look is not the riskiest assumption. Test with the 2D prototype now and show families the 3D test beside it.

### The five markets

| Market | Muslim population | Launch language | What it adds |
| --- | --- | --- | --- |
| UK | About 4 million (MCB) | English | Madrasa network |
| USA | About 3.5 million (Pew, 2017; from memory, not re-checked) | English | COPPA consent rules |
| Canada | 1,775,715 in the 2021 census; 26.3% are under 15 ([Statistics Canada](https://www150.statcan.gc.ca/n1/pub/11-627-m/11-627-m2024058-eng.htm)) | English | French later |
| Australia | 813,392 in the 2021 census (secondary source) | English | Small, and no translation needed |
| Germany | 5.3 to 5.6 million ([BAMF study](https://deutsche-islam-konferenz.de/EN/DatenFakten/daten-fakten_node.html)) | German | Text, voice and scholarly review redone in German |

Launch the four English-speaking markets together. Germany is the largest community on the list but needs a second language, so test it first with a German offer page before paying for localisation. Population is context, not revenue.

### What Claude can and cannot do

| Claude does | A person must do |
| --- | --- |
| Game code, tests, build scripts and tools | Run builds on real phones, sign them and submit to the stores |
| Story, quests, dialogue and screen text, with German drafts | Native German edit, voice acting, recitation |
| Content records and lesson drafts | Scholarly approval |
| Privacy, consent and store documents as drafts | Legal sign-off |
| Scenery and placeholder 3D art in code | Final characters, rigging, animation, art direction |
| Research, modelling, test plans, analysis of results | Interviews, child playtests, payments, partnerships, support |

"Everything A to Z" is not possible. Roughly the first half of the alphabet is.

### Budget

All figures are estimates. No quotes were obtained.

| Cash cost to first release, five markets, 3D | Estimate |
| --- | --- |
| 3D characters, rigging and animation | £12,000 |
| Art direction and hero scenery | £5,000 |
| Voice in English and German, recitation licence | £6,500 |
| Scholarly review in English and German | £5,000 |
| German translation and native QA | £3,500 |
| Legal: privacy in UK, EU and US, terms, trademarks | £9,000 |
| Part-time engineer for device builds and store release | £8,000 |
| Test phones, a Mac for iOS builds, store accounts, admin | £3,000 |
| Validation with families | £4,000 |
| Tools and AI usage | £2,000 |
| Contingency | £7,000 |
| **Total** | **£65,000** |

A realistic range is £45,000 to £95,000, plus about £42,000 a year to run. The same game built by contractors is about £240,000 to build and £130,000 a year.

| Two years after launch, base funnel across five markets | Lean build with Claude | Contractor build |
| --- | --- | --- |
| New paying families, year 1 | 1,557 | 2,651 |
| Net revenue, year 1 and year 2 | £35,800 and £61,900 | £60,900 and £105,400 |
| Profit, year 1 and year 2 | −£40,400 and −£24,500 | −£165,800 and −£150,300 |
| Total cash needed through year 2 | £130,000 | £556,000 |
| Paying families needed to cover running costs | 1,171 | 3,624 |
| Paying families active, end of year 2 | 1,977 | 3,366 |

Plan for about £130,000 in total on the lean route: £65,000 to build and about £65,000 of losses before the subscriber base carries the running costs. This rests on five markets delivering 4.5 times the UK volume at the same conversion, which is unproven. Founder time is not costed. Both scenarios are in `model/model.py`.

### "Addictive" is the wrong target

Compulsion will not be built into this game: no streaks, countdowns, random rewards or fear of missing out. It harms children, the original brief rules it out, and the parent is the buyer. The ICO also asks game makers for break prompts that guard children's wellbeing ([ICO](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/02/new-guidance-to-industry-issued-for-game-developers-on-protecting-children)).

The target is a game a child asks to play again, measured by the week-3 criterion in the validation plan. What earns that: a world that remembers the child, a new story in each area, things to make, and friends who notice what the child did.

## The corrected concept

A calm 2D exploration game for ages 6 to 9, where the play is helping, puzzling and decorating, and the Islamic learning sits in clearly framed, reviewed lesson cards. The promise to parents: a gentle game your child asks to play, with short Islamic lessons you can check yourself.

**The loop.** Explore, meet a friend with a small problem, solve it by searching, helping or a simple puzzle, receive a short lesson card, watch the garden change, then decorate and discover more.

| Element | In the game | What it never is |
| --- | --- | --- |
| Exploration | Side-scrolling gardens and villages joined by a world map | Enemies, timers or fail states |
| Friends | Three fictional Muslim characters with pre-written lines | Prophets, companions, angels or AI companions |
| Quests | Find, fetch, sort, share, mend | Worship used as a game mechanic |
| Lessons | Cards with original text, translation, a labelled child explanation and source | Generated text, or anything unapproved |
| Dhikr corner | A quiet bench where a child may count a phrase by tapping at speaking pace | Required for progress, verified, or microphone-based |
| Rewards | Garden gifts: plants, lanterns, benches, paths. A free surprise box at each 100 logged repetitions | Divine reward, purchasable, or paid randomness |
| Persistence | The garden stays exactly as left | Decay, streaks or guilt |
| Parent area | Behind a gate: audio, session length, reset, lessons seen, review status of each lesson | A place where child data leaves the device by default |

### What changed from the supplied thesis

1. **Quests and decoration carry the fun.** Counting is optional and gates nothing. A game whose main verb is tapping a counter will not hold a seven-year-old, and it invites speed over meaning.
2. **Lessons are gifts, not prizes.** A friend shares a lesson because the story reached it. The game reward for a quest is a change in the world.
3. **The working title must change.** "Noor" collides with two established children's Islamic brands in the same age band: [Noor Kids](https://help.noorkids.com/support/solutions/articles/13000117713-subscription-plans-pricing) and [NOOR](https://www.noor.vip/plans). A trademark search comes before any public test.
4. **The parent promise is modest.** Enjoyable learning and something to talk about together. Nothing about faith, forgiveness, acceptance or Paradise.

## Competitor evidence

Parents pay £70 to £80 a year for breadth or for a measurable Quran outcome, and the only games close to this concept are free and tiny. Prices and counts below were read from the linked pages, or from their search listings where a page was not opened, on 2 December 2026. "Official claim" means the company says it; nothing here is audited.

| Product | What the child actually does | Ages | Price | Languages and offline | Scale evidence |
| --- | --- | --- | --- | --- | --- |
| [Miraj](https://apps.apple.com/gb/app/id1222528421) | Listens, watches and reads a library; mini-games, puzzles, colouring | 4 to 9 | £6.99 a month, £69.99 a year; lower tiers down to £24.99 a year are listed | English; offline not stated | 555 UK App Store ratings, 4.6 |
| [Muslim Kids TV](https://apps.apple.com/gb/app/muslim-kids-tv/id1189900377) | Watches video and TV channels; some games and e-books | 2 to 12 | £7.99 to £8.99 a month, £74.99 to £79.99 a year | English; phone, web and TV | 558 UK ratings, 4.5. Official claim: 15,000+ resources |
| [Ali Huda](https://apps.apple.com/gb/app/ali-huda/id1243697319) | Watches video; quizzes | Children | £7.99 a month; £72.99 to £92.99 a year | English | UK reviews include billing and restore complaints |
| [NOOR](https://www.noor.vip/plans) | Quran quests: Qaida, memorisation with mistake tracking, XP, map; parent dashboard; AI pronunciation coaching | 5 to 14 | $29.99 a quarter or $49.99 a year; no free tier | iOS and Android; up to 3 children | [AppBrain](https://www.appbrain.com/app/pray-more-stress-less-boraq/com.kaderisoft.islam) lists 1,000,000+ Android downloads (search listing, page not opened) |
| [Noor Kids](https://help.noorkids.com/support/solutions/articles/13000117713-subscription-plans-pricing) | Reads a printed activity book each month | 4 to 9 | $40 for 4 months, $89.99 a year | English; US and Canada by post | Official claim: nearly 10,000 families a month |
| [Abdullah & Fatima Adventures](https://appgoblin.info/apps/productions.sidr.abdullahnfatima) | 2D platformer; earns tokens for good deeds; timed run to the mosque | 4+ | Free, no purchases | English | About 2,000 installs, about 113 monthly users (AppGoblin estimate) |
| [YaqeenKids](https://yaqeenkids.com/en/) | Stories, 29 games, colouring, surah memorisation | 3 to 10 | Free tier plus a family plan; price not published | Arabic and English; plays offline | None found |
| [Muslim Steps](https://apps.apple.com/us/app/muslim-steps/id6781111674) | Explores an interactive village; Shia curriculum | Children and families | Free with purchases | Not checked | None found; store description only |
| [Journey2Jannah](https://journey2jannah.com/home) | Safar syllabus as videos and quizzes; coins, badges, leaderboards, avatar store | 5 to 12 | 14-day trial; price not on the page | English | Testimonials from maktab heads (official) |
| [Kiitab](https://apps.apple.com/app/id6760694060) | Gamified Qaida to Quran; records recitation for teacher feedback | 6 to 8 | Listing shows $14.99 and a $24.99 monthly plan | English | 1 rating; new |
| [Pok Pok](https://apps.apple.com/gb/app/id1550204730) | Open-ended digital toys; no levels, winning or losing | 2 to 8 | £6.99 to £12.99 a month, £45.99 to £79.99 a year, £89.99 lifetime | No in-app language; 7 store languages | About 2,600 UK ratings, 4.7; App Store Award 2023 |
| [Bible App for Kids](https://www.klove.com/news/faith/bible-app-for-kids-hits-100m-installs-worldwide--families-learn-the-bible-together-42328) | Taps through 41 interactive Bible stories | Young children | Free, donor-funded | Many languages | 100 million installs reported in May 2023 |

### What the evidence says

- **Libraries and outcomes sell.** The paid Islamic products offer either hundreds of items or a result a parent can name, such as reading Quran. A small game offers neither by default.
- **Islamic games are not self-distributing.** The closest match to this concept is free and has barely been found. Distribution, not design, is the first problem to solve.
- **Calm play can command a price.** Pok Pok charges library-level prices for low-stimulation play, with new content each month and a general audience many times larger.
- **A free faith product can dominate.** The Bible App for Kids is free and reports 100 million installs. A charity could do the same here.
- **School products own the curriculum.** Journey2Jannah and Kiitab come from UK publishers that madrasas already trust. They are possible partners as much as rivals.

### Not found

No audited revenue, subscriber or retention figure exists for any Islamic children's app in this set. Third-party revenue estimates exist and are not used here. Downloads, ratings and population are not treated as revenue.

## Religious and child-experience corrections

Two of the three supplied references stand with corrected wording; the third is misattributed and is withheld. Each was checked against its source page on 2 December 2026. That is source checking, not scholarly approval: every item stays blocked in child-facing builds until a named, qualified reviewer signs it off.

| Reference | What the source page says | Correction | Status |
| --- | --- | --- | --- |
| [Sahih al-Bukhari 3293](https://sunnah.com/bukhari:3293) | Abu Hurayrah narrates the full tahlil (the long form affirming Allah's oneness, dominion, praise and power) said 100 times in a day: reward like freeing ten slaves, 100 good deeds written, 100 bad deeds erased, protection until evening. | Ten slaves, never 100. Full phrase only; the short form must not be substituted. | Blocked pending review |
| [Sahih al-Bukhari 6405](https://sunnah.com/bukhari:6405) | Abu Hurayrah narrates "Subhan Allahi wa bihamdihi" 100 times a day, with sins removed even if as much as sea foam. | Teach it as a narration. The game never shows a forgiveness state, tick or message about the child. | Blocked pending review |
| [Sunan an-Nasa'i 998](https://sunnah.com/nasai:998) | Jabir's report about Mu'adh ibn Jabal lengthening Isha, and the advice to recite shorter surahs. Graded sahih (Darussalam). Nothing about al-Ikhlas ten times. | Misattributed. Reference removed. | Removed |
| Al-Ikhlas ten times, "a palace in Paradise" | Reported in Musnad Ahmad 15610. [Islamweb fatwa 84441](https://www.islamweb.net/en/fatwa/84441) records Shu'ayb al-Arna'ut grading it weak, and a mursal version in al-Darimi that Ibn Kathir called a good mursal. Other sites say al-Albani authenticated it; I have not verified that. | Grading is disputed among scholars. | Withheld from every build until a scholar rules |

Exact Arabic is not typed into this brief from memory. It enters the content store only from the reviewer's chosen edition.

### Design rules that follow

- **The 100-count box is a game rule.** The parent area says so in plain words. No screen links the box to a narration or to "100 in a day".
- **Counters stay separate per phrase.** The box advances on total logged repetitions across sessions; each phrase keeps its own tally, and no tally is shown as fulfilling a narrated daily practice. A reviewer should confirm this split.
- **Counting registers at speaking pace.** Taps faster than a spoken phrase do not count, so speed earns nothing. This is a hypothesis to test with children.
- **Boxes are free, cosmetic and never sold.** Contents are garden decorations. Nothing random is ever paid for.
- **No absence penalty.** No streaks, daily resets, wilting gardens or disappointed characters. A returning child is greeted, and the gap is never mentioned.
- **Friends speak only approved, pre-written lines.** No free-text or generated dialogue, and no generated religious wording of any kind.
- **Teaching and fiction look different.** Lessons sit in a framed card with source and reviewer. Game rewards carry a "garden gift" label and never borrow religious language.
- **The 50,000 milestone stays quiet.** It lives in a family almanac with no countdown, no bar and no prompt to catch up.

### Excluded outright

Enslaved or created "souls", chains and ascension rewards; cleaning or repairing Jannah; any depiction of Allah; characters presented as prophets, companions or angels; scripture as weapons or spells; salah as a combat move or a button sequence standing in for prayer; faith, acceptance or Paradise meters; runtime generation of hadith, rulings or Quranic wording.

### Content record, one per religious item

| Field | Rule |
| --- | --- |
| Original text | Exact, from a named edition, with the edition recorded |
| Translation | Translator and licence recorded |
| Child-friendly explanation | Stored and displayed separately, labelled as explanation |
| Source and reference | Collection, number, in-book reference |
| Grading | Grader named; disagreement recorded, not hidden |
| Rights | Text, audio recording and artwork each cleared in writing |
| Reviewer and status | Named reviewer; draft, in review, approved or withdrawn |
| Version and history | Every change versioned, with publication dates |

The build tool drops anything not marked approved, and the game checks again at load. A withdrawal list removes an item from installed copies at the next content update.

### Open questions for a qualified reviewer

- Whether illustrated human characters with faces are acceptable to the target families, and in what style.
- Whether audio defaults to voice-only, with music opt-in, or the reverse.
- Which translation the product standardises on, and its licence terms.
- Whether rewarding logged dhikr with a game gift is acceptable at all, or should attach to learning and kindness quests instead.

## Customer problem, differentiation and the case against

The problem is a hypothesis until parents confirm it: Muslim parents of 6 to 9 year-olds want screen time they need not police, that reinforces what home and madrasa teach. Today they choose between passive video libraries, drill-style Quran apps and mainstream games with no link to their values.

### Differentiation

- **Play first.** Exploring, helping and decorating a persistent world, not a video catalogue or a quiz.
- **Trust made visible.** Each lesson shows its source, grading and named reviewer. Unreviewed content cannot appear.
- **Calm by design.** No ads, streaks, timers, chat or paid randomness. Sessions end gracefully.
- **A reason to talk.** A short card after each quest gives a parent something to ask about.

### The strongest argument against building it

The business needs thousands of paying families, and nothing shows that a game can reach them.

1. **Reach.** The nearest equivalent game is free and has about 2,000 installs. Islamic games have not travelled by word of mouth or store search.
2. **Unit economics.** A UK family is worth about £33 over two years. Only near-free channels pay back, and those are slow.
3. **Content treadmill.** A child finishes an area in an afternoon. Each new area needs art, audio and scholarly review before it ships. A video library licenses existing content instead.
4. **Free substitutes.** YouTube channels, mosque classes and a subscription the family may already hold.
5. **Platform risk.** A children's faith product faces two store reviews and the strictest privacy rules, for a small audience.

Read soberly, this looks more like a lean, mission-led product, or a play layer inside an existing publisher's offer, than a standalone venture-scale business.

### Key assumptions

| Assumption | Kind | How it gets tested |
| --- | --- | --- |
| Children enjoy the quest and decoration loop without combat or scores | Educational | Supervised playtests |
| Children recall a lesson card a week later | Educational | Follow-up question in week 2 |
| Counting at speaking pace feels calm, not dull | Educational | Playtest observation |
| Parents trust a named-reviewer record more than a "scholar approved" badge | Commercial | Parent interviews |
| Parents pay £30 to £50 a year for a game rather than a library | Commercial | Offer page with a real, refundable pre-order |
| Creator and community channels deliver paying families for under £33 each | Commercial | Small authorised test after validation |
| 30% of annual payers renew | Commercial | Not testable before launch; the main residual risk |
| A qualified reviewer can support two new areas a year at an affordable cost | Operational | Reviewer conversations |

## Initial market and reachable-market model

Start in the UK, in English, on the assumption that the founder is UK-based. That assumption comes only from a London time zone; if the founder's access to families is elsewhere, the market choice should move with it.

### Why the UK first

- **One language covers it.** 99% of British-born Muslims in England and Wales have English as their main language or speak it well ([MCB census summary](https://mcb.org.uk/wp-content/uploads/2025/03/Census-Report-Summary-2025-.pdf)). Arabic appears only in reviewed source text.
- **A physical channel exists.** About 250,000 children attend about 2,000 madrassas ([IPPR, 2011](https://gulbenkian.pt/uk-branch/inside-madrassas-understanding-and-engaging-with-british-muslim-faith-supplementary-schools)). The figure is 15 years old and the government holds no register.
- **The audience is young.** About 4 million Muslims live in the UK, and 10% of school-age children are Muslim (MCB).
- **Price anchors exist.** UK listings sit at £7 to £9 a month and £70 to £80 a year.
- **The rules are known.** One regulator and a published Children's Code.

The UK alone is small. The same English build serves the US, Canada and Australia, so store listings should cover all four from day one, with acquisition spend held to the UK until the funnel is measured.

### Reachable paying families, year 1, base assumptions

| Channel | Reach logic | Installs | Paying families | Cost per paying family |
| --- | --- | --- | --- | --- |
| Madrasa and mosque partners | 60 partners × 35 families in the age band × 15% install × 10% pay | 315 | 32 | £86 |
| Parent creators | 15 posts × 250 installs × 4% pay | 3,750 | 150 | £25 |
| Paid social | £15,000 ÷ £2.00 an install × 3.5% pay | 7,500 | 263 | £57 |
| Organic, store search, word of mouth | 300 installs a month × 4% pay | 3,600 | 144 | No direct cost |
| **Total** | | **15,165** | **588** | **£36 blended** |

Every rate in this table is an assumption. The 35 families per madrasa comes from the IPPR average of 125 children, with four of twelve age years in the 6 to 9 band.

### What the model says

- **Madrasas build trust, not volume.** All 2,000 madrassas at base rates would yield about 1,050 paying families.
- **588 is a quarter of break-even.** Running costs need about 2,450 paying families held continuously.
- **Population is context, not revenue.** My rough estimate is 0.3 million Muslim children aged 6 to 9 in England and Wales. It is my arithmetic from the MCB share, not a published count, and the model does not use it.

## Financial assumptions and scenarios

No scenario repays the build within two years of launch, and only the optimistic one makes a profit in year two. Every input is an assumption. The live model with formulas is the Financial Model sheet; the same calculation is in `model/model.py` in this repository, and the two were checked against each other.

### Net realised price, UK

| Step | Annual plan | Monthly plan |
| --- | --- | --- |
| Shelf price including VAT | £39.99 | £5.99 |
| After 20% VAT | £33.33 | £4.99 |
| After 15% store fee | £28.33 | £4.24 |
| After 4% refunds | £27.19 | £4.07 |

The business keeps 68% of the shelf price. The 15% is Apple's Small Business Program rate, and Google Play's 10% service fee plus 5% billing fee in force since 30 June 2026 ([Android Developers Blog](https://android-developers.googleblog.com/2026/06/play-expanded-billing.html)). Prices are set below the libraries because a single game offers less content.

### Three scenarios, two years after launch

| Line | Conservative | Base | Optimistic |
| --- | --- | --- | --- |
| Annual renewal rate | 20% | 30% | 45% |
| Monthly churn on the monthly plan | 20% | 14% | 9% |
| Share of payers choosing annual | 50% | 60% | 70% |
| New paying families, year 1 | 78 | 588 | 2,738 |
| Blended cost per paying family | £103 | £36 | £16 |
| Two-year value per paying family | £26 | £33 | £42 |
| Net revenue, year 1 | £1,600 | £13,500 | £68,800 |
| Net revenue, year 2 | £2,000 | £23,400 | £155,200 |
| Build cost before launch | £174,000 | £135,000 | £105,000 |
| Running cost per year | £115,000 | £88,000 | £66,000 |
| Profit, year 2 | −£121,000 | −£92,500 | +£20,800 |
| Peak cash needed | £416,000 | £323,000 | £145,000 |
| Paying families needed to cover running costs | 3,055 | 2,453 | 1,938 |
| Paying families active, end of year 2 | 63 | 746 | 5,146 |

Annual prepayment is counted as cash when received and is never treated as proof of renewal. Renewal is its own assumption, set against RevenueCat's 2026 benchmark of 27 to 28% of yearly subscribers retained after a year ([RevenueCat](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026)).

### Sensitivity from the base case

| Change from base | New paying families, year 1 | Peak cash needed | Families needed ÷ families active, end of year 2 |
| --- | --- | --- | --- |
| None (base) | 588 | £323,000 | 3.3 |
| Weak retention: renewal 15%, monthly churn 22% | 588 | £328,000 | 3.9 |
| Costly acquisition: installs cost double, conversion falls 40% | 229 | £352,000 | 8.4 |
| Four English-speaking markets: volume × 3.5, running cost +20% | 2,053 | £390,000 | 1.1 |
| Lean build: £45,000 to build, £30,000 a year to run | 588 | £117,000 | 1.1 |

Fixed costs dominate. Weak retention moves the cash need by £5,000, because revenue is small either way. Expensive acquisition cuts paying families by 61%. Only two changes bring break-even within reach: selling beyond the UK, and a much leaner cost base. Neither is proven.

### Cost assumptions, base case

| Cost | Before launch | Per year after |
| --- | --- | --- |
| Engineering | £68,000 | £42,000 |
| Art and animation | £35,000 | £35,000 for two new areas, with audio and review |
| Audio and voice | £7,000 | Included above |
| Content writing and scholarly review | £10,000 | Included above |
| QA, devices, tools, accounts | £4,000 | £3,000 |
| Legal, privacy, trademark | £6,000 | £2,000 |
| Brand, store assets, support | £5,000 | £6,000 |
| **Total** | **£135,000** | **£88,000** |

These are my estimates from assumed UK contractor day rates of about £380 for an engineer and £270 for an artist. No quotes were obtained. Tax, founder pay and financing are not modelled.

## Validation plan

Eight weeks, about £2,000 to £5,000, with every outward step waiting on founder authorisation. None of it has happened: no family contacted, no child recruited, no data collected, no money taken. The samples are exploratory, not statistically representative.

1. **Week 0: prepare.** Done here. The interview guide, playtest protocol, consent outline, offer copy and playable prototype are in the appendix and the linked build.
2. **Weeks 1 to 2: 15 parent interviews.** Parents of 6 to 9 year-olds, 30 minutes each, a mix of madrasa and non-madrasa families. Recruit through the founder's network and two madrasa heads.
3. **Weeks 2 to 3: reviewer conversations.** Two or three qualified scholars or educators on the dhikr reward design, imagery, audio, cost and turnaround.
4. **Weeks 3 to 4: supervised playtests with 8 to 12 children.** Parent present, written consent, 25 minutes of play and 5 of talk. Observe; do not lead.
5. **Weeks 3 to 8: adult-facing offer test.** A plain page that states the real status, "in development, early access planned". Four arms by link: £29.99, £39.99 and £49.99 a year, and a one-off £14.99. Real card pre-order, fully refundable, said plainly.
6. **Weeks 4 to 8: take-home follow-up.** The same families keep the prototype for three weeks. No reminders. Parents log play days, a recall question in week 2, and whether the child asked to play in week 3.
7. **Week 8: decide.** Compare results with the criteria below and write up what failed as well as what passed.

### Decision criteria

Every threshold is a hypothesis, proposed before any data exists so that results cannot bend it.

| Criterion | Measure | Proposed threshold | Why this level |
| --- | --- | --- | --- |
| Child engagement | Finish two quests in 25 minutes without adult help | 7 of 10 children | The loop must work unaided at this age |
| Comprehension | A week later, can say what one friend needed and why | 6 of 10 children | Tests that the lesson landed, not only the play |
| Parent trust | Would allow solo play after seeing the review record | 12 of 15 parents | Trust is the product's main claim |
| Voluntary return | Asks to play in week 3, unprompted | 5 of 10 children | Novelty has gone by week 3 |
| Payment | Completes a refundable pre-order after seeing a price | 5% of price viewers, and at least 30 pre-orders | Above the 2.1% freemium median; the floor of 30 guards against luck |
| Acquisition cost | Cost per pre-order from creator and community links | £33 or less | Two-year value of a paying family at base |
| Content cost | Reviewer quote for a three-lesson area | £1,500 or less, within 3 weeks | Keeps two new areas a year inside budget |

A miss on trust, voluntary return or payment means PIVOT or stop. It does not mean build anyway.

### Pivots worth holding ready

- License the play layer to a publisher that already owns curriculum and audience.
- Sell once at about £15 instead of subscribing.
- Release free with a charity or donor partner, as the Bible App for Kids does.
- Drop counting entirely and keep quests, lessons and decoration.

### Needs explicit authorisation

Contacting families, recruiting children, collecting any personal data, running paid campaigns and taking payments.

## Evidence: verified, claimed, assumed, unknown

The verified facts describe competitors and rules. Everything about this product's customers is assumption or unknown.

| Claim | Status | Basis |
| --- | --- | --- |
| UK prices for Miraj, Muslim Kids TV, Ali Huda and Pok Pok | Verified | App Store UK listings, read 2 December 2026 |
| NOOR is subscription-only at $29.99 a quarter or $49.99 a year | Verified | NOOR plans page |
| Google Play takes 10% plus a 5% billing fee on UK subscriptions since 30 June 2026 | Verified | Android Developers Blog, 24 June 2026 |
| Bukhari 3293 says ten slaves; Nasa'i 998 is unrelated to al-Ikhlas | Verified against the source pages | sunnah.com. Not scholarly approval |
| Godot 4.7.2 is the newest 4.x release, dated 18 August 2026 | Verified | [godotengine.org](https://godotengine.org/blog/release) |
| 27 to 28% of yearly subscribers are retained after a year | Published benchmark | RevenueCat 2026, all app categories |
| Amended COPPA rule compliance date was 22 April 2026 | Verified | [Federal Register](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) |
| Noor Kids reaches nearly 10,000 families a month | Official claim | Company page; unverified |
| Muslim Kids TV holds 15,000+ resources | Official claim | Store listing; unverified |
| NOOR has 1,000,000+ Android downloads | Store band | Downloads are not users or payers |
| Abdullah & Fatima Adventures has about 2,000 installs and 113 monthly users | Third-party estimate | AppGoblin |
| 250,000 children attend 2,000 UK madrassas | Dated estimate | IPPR 2011; no current register exists |
| Every conversion, retention, install-cost and cost figure in the model | Assumption | Mine; no quotes or tests |
| The founder is UK-based with access to UK families | Assumption | Time zone only |
| Any competitor's revenue, subscribers or retention | Unknown | Not published |
| Whether parents want a game rather than a library | Unknown | Needs interviews and a payment test |
| Whether scholars accept game gifts for logged dhikr | Unknown | Needs reviewer conversations |
| Whether families accept drawn characters, voices or music | Unknown | Needs interviews |
| How Apple and Google will treat a children's faith game at review | Unknown | Known only on submission |
| Whether any chosen name is free to use | Unknown | Needs a trademark search |

## Implementation feasibility

Build the production game in Godot 4.7 with GDScript, Android first, with no child data leaving the device by default. This recommendation rests on documentation, not a build: no Godot binary and no devices were available, so nothing native has been compiled or run.

### Engine choice

| Criterion | Godot 4.7 | Unity 6 |
| --- | --- | --- |
| Cost | MIT licence, no fees or royalties | Free up to $200,000 in revenue and funding; Pro is $2,310 a seat per year above that ([Unity](https://unity.com/products/pricing-updates)) |
| Arabic shaping, vowel marks, right-to-left | Built in. The default text server uses HarfBuzz and ICU for BiDi and complex layout ([Godot docs](https://docs.godotengine.org/en/4.1/classes/class_textserveradvanced.html)) | Not verified here. Historically needed a plugin for Arabic shaping |
| Low-cost Android | Small runtime and a GLES3 compatibility renderer | Heavier baseline, proven at scale |
| Billing and restore | Play Billing and StoreKit through plugins; fewer turnkey services | Mature purchasing package and third-party services |
| SDK privacy surface | Nothing phones home by default | Engine services must be switched off and audited |
| Hiring | Smaller talent pool | Larger |

Godot wins on Arabic text, cost and privacy surface, which matter most here. Unity wins on billing maturity and hiring. A web stack in a native shell is not justified: weaker performance on low-cost Android under the same store rules.

### Architecture

- **Devices.** Android 8 and later, 2 GB RAM, 720p. Two reference low-cost phones to be bought and used for every release check. iOS stays portable and untested.
- **Art and animation.** Flat 2D drawn at double size, packed into atlases, animated as cut-out skeletons. One style sheet. Every character reviewed by a person before use.
- **Arabic text.** Arabic appears only inside reviewed records. Bundle an open-licence Naskh font with full vowel-mark coverage. Screenshot-test every record on a device and have a native reader proof it.
- **Audio.** Prerecorded voice for every line; reciter recordings licensed in writing. Separate voice, effects and ambience channels. Music-free is the default; any music is an opt-in pack.
- **Saves.** Versioned JSON with checksum, atomic write, one rolling backup and a migration per version. The prototype core already implements and tests this.
- **Accounts and sync.** None at launch. A later optional parent account uses an adult email and syncs only the save file.
- **Billing.** Store subscriptions, with the entitlement cached on the device with an expiry and grace period so offline play continues. Restore purchases sits in the grown-ups area.
- **Content approval and withdrawal.** A signed manifest lists approved record ids and versions. The build fails if an approved record is incomplete. A withdrawal list is fetched when online and applied at next launch.
- **Performance targets.** 60 frames a second on the reference phone, under 150 MB installed, cold start under 4 seconds. All to be measured.
- **Accessibility.** Text at 16 sp or larger, captions for all voice, no time pressure, cues that do not rely on colour, reduced motion, left-handed layout.
- **Data and deletion.** No analytics SDK at launch. Local reset in the grown-ups area. If accounts arrive, a deletion route arrives with them.
- **Release.** Play App Signing with the upload key held by the founder, separate debug and release keys, staged rollout, rollback by halting the rollout and withdrawing content.

### Rules that shape the build

| Rule | What it asks | Design response |
| --- | --- | --- |
| [Google Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en-GB) | Applies when children are a target audience; limits ad SDKs and identifiers | No ads, no advertising ID, no third-party SDK with network access |
| [Apple Kids Category, 1.3 and 5.1.4](https://developer.apple.com/app-store/kids-apps/) | No third-party ads or analytics beyond narrow exceptions; parental gate before links and purchases | No third-party analytics; gate before the store and any link |
| [UK Children's Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-code/) | 15 standards for services children are likely to use | Impact assessment before any data collection; collect nothing by default |
| Amended COPPA rule, if sold in the US | Verifiable parental consent before collecting a child's personal information | Collect nothing from children; a real consent method before any account feature |

A parental gate keeps a child out of an adult area. It is not consent, and no data feature should rely on it.

### Effort and what needs people

| Work | Range | Assumes |
| --- | --- | --- |
| Vertical slice rebuilt in Godot on a real phone | 6 to 10 weeks | One engineer, half an artist |
| First release with three areas | 6 to 9 months | The base-case team and budget |

People are required for art review, scholarly approval, child testing, legal and privacy review, store developer accounts and signing keys.

## Smallest playable scope and slice status

A browser prototype of the slice is built and passes its checks. Its source is in `prototype/` in this repository. It is prototype-ready and not yet family-test-ready. It was built as a cheap instrument for the playtests, since children cannot test a document, and it is not the production game.

| Slice item | In the prototype | Status |
| --- | --- | --- |
| One explorable area | Willow Garden, a side-scrolling path that turns from day to lantern-lit dusk | Built; placeholder art |
| One controllable character | Arrow pad, tap-to-walk and keyboard | Built |
| Three fictional friends | Amal, Tariq and Auntie Hana, with pre-written lines | Built; no voice yet |
| Three quests | Fetch the watering can, share 12 seeds fairly, find lanterns and make a kind choice | Built |
| Three dhikr activities, manual counting | Three phrase slots with separate tallies and speaking-pace taps | Mechanic built; phrases blocked, plain stand-in labels shown |
| 100-count surprise box | Cumulative across sessions, gifts in a fixed order | Built and tested |
| Reviewed lesson collection | Card frame and gating | Empty by design; nothing is approved |
| Map and decoration | Landmark map, five plots, ten decorations | Built |
| Local save and load | Versioned, checksummed, backup slot, migration | Built and tested |
| Parent controls | Gate, sound, session length, reset, build mode, content status | Built |
| Reward and teaching kept apart | "Garden gift, game" labels against framed lesson cards | Built |

### What was checked

- **19 rule tests pass.** Milestone counting, separate tallies, tap pacing, content gating, withdrawal, save round-trip, backup recovery, version migration, interruption mid-quest.
- **52 end-to-end checks pass** in headless Chrome at 390 by 780. They play all three quests, count to a box, decorate, reload mid-quest, recover a damaged save and switch to reviewer preview.
- **The child build shows no religious text.** Friends say "Hello", phrases read "Phrase A", and lesson cards are absent until a record is approved.

### What was not checked

No real phone or tablet. No child. No screen reader. No iOS Safari. No audio output. Arabic rendering has a check screen in the grown-ups area but has not been viewed on a device. The Godot build does not exist.

### Where it stands

| Stage | Reached | What is missing |
| --- | --- | --- |
| Prototype-ready | Yes | |
| Family-test-ready | No | A device check, consent forms, and reviewed content or an agreed test script |
| Store-submission-ready | No | Native build, billing, policies, signed release |
| Publicly released | No | |

### Known limits

Browser storage is per browser and can be cleared. Art is placeholder, and figures have no faces because character art is an open review question. Sounds are generated tones.

## Writing and child-development pass

The prototype's story, dialogue and feedback were rewritten on 2 December 2026 using published child-development principles. I am not a child psychologist. A qualified one should review these choices, and only playtests can show whether they work.

| Change | What the child now meets | Principle behind it |
| --- | --- | --- |
| A story with an ending | Tonight is the garden supper. Each quest gets one thing ready, and the friends gather at dusk | A clear purpose and a sense of closure |
| Three distinct voices | Amal names her seedlings, Tariq counts everything, Auntie Hana is unhurried and wry | Characters worth returning to |
| Short lines | Every spoken sentence is 12 words or fewer, checked by test | Emerging readers aged 6 and 7. Recorded voice is still needed |
| Feelings named aloud | "I feel worried." "Cared for." | Builds emotion vocabulary |
| Thanks for what the child did | "You kept moving seeds until it was even" | Process praise rather than praise of the person (Mueller and Dweck, 1998) |
| Gifts as thanks, never promised | No reward is mentioned before helping. The gift arrives as a friend's thank-you | Expected rewards can crowd out a child's own motivation (Lepper, Greene and Nisbett, 1973) |
| No countdown at the bench | The box still arrives at each 100 counts. The child no longer sees a progress bar; a grown-up can switch it on | The same principle. It removes the reason to rush |
| A visible pace cue | The count button reads "Breathe" while it rests | A silently ignored tap looks broken to a child |
| Hints that grow | A friend's first hint is gentle; asking again gets a clearer one | Scaffolding: just enough help to succeed |
| No "wrong" | Tariq describes what he sees: "Some have more and some have less" | Mistakes as information, not failure |
| An optional harder round | Tariq offers four feeders after three. "Not now" is accepted | Stretch for older children, with choice |
| A perspective question | "How do you think they'll feel when they come home?" Every answer is taken seriously | Perspective-taking |
| A choice of colour | The child picks what their character wears | Autonomy and ownership |
| A gentle end to play | A heads-up two minutes before, then "the garden is getting sleepy" and a goodnight step | Warnings and rituals ease transitions. The [ICO](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2023/02/new-guidance-to-industry-issued-for-game-developers-on-protecting-children) also asks games for age-appropriate break prompts |

The two studies are cited from memory and were not re-read for this pass.

### For a qualified child psychologist to review

- **Faces.** The figures have no facial features. Children read feelings from faces, so this may blunt the emotional beats. It trades against the open question on character art.
- **Reading load.** Six-year-olds may still not manage the text alone. Recorded voice is the real fix.
- **The hidden countdown.** Test both settings in playtests and compare tapping speed and mood.
- **The perspective question.** It may be too abstract at six and too easy at nine.
- **Individual differences.** Sensory needs, attention and anxiety were not designed for beyond sound-off and reduced motion.
- **The playtest protocol itself**, including the consent wording and stop rules.

## What is done, what can come next, and what needs the founder

Everything reversible and desk-based is done. Every remaining step that matters involves a real person, money or an account, and waits for the founder's decision.

### Done

- Competitor, pricing, platform-fee and privacy-rule research from dated sources.
- Source check of the three supplied hadith references.
- Financial model with seven scenario columns, cross-checked by script.
- Validation plan with pre-set criteria, and the instruments in the appendix.
- Playable prototype with rule tests, a browser pass, build script and source.

### Can be done next without further authorisation

- Draft the privacy impact assessment, privacy policy and store listing text.
- Write the adult-facing offer page, unpublished, in four price arms.
- Prepare the reviewer pack: one record template per proposed lesson, with blanks for text, grading and rights.
- Port the core rules to GDScript with tests. It stays unverified until someone runs it in Godot.
- Shortlist replacement names for a trademark search.

### Needs real-world participation

Parents, children, scholars, a lawyer, an artist, two test phones, store developer accounts, signing keys and a payment provider.

### Decisions for the founder, batched

| # | Decision | Recommendation |
| --- | --- | --- |
| 1 | Proceed to validation? | Yes. Eight weeks, capped at £5,000 |
| 2 | Where are you based, and which families can you reach? | This confirms or moves the UK choice |
| 3 | Replace the working title | Yes. Drop "Noor" before any public test |
| 4 | Who reviews religious content? | Name one reviewer and one second reader before a child sees any phrase |
| 5 | Keep a game gift for logged dhikr? | Ask reviewers first. If in doubt, reward quests only |
| 6 | Character art and audio | Settle faces, voices and music with reviewers and the interviews |
| 7 | Which business model to test | Annual subscription against a one-off price, with donor funding as a fallback |
| 8 | Who builds | A lean founder-led build is the only UK-only case near break-even. Contractors need four markets |
| 9 | Authorise contact with families and supervised child playtests | Needed for steps 2, 4 and 6 of the plan |
| 10 | Authorise refundable pre-orders and a creator test of up to £2,500 | Needed for the payment and acquisition criteria |
| 11 | Buy two reference Android phones, about £200 | Needed before any family test |
| 12 | Use Similarweb credits for competitor traffic? | Optional. It adds independent scale evidence |

Nothing has been made public, sent, bought or collected. No interview, playtest, payment, review or permission in this brief is real until the founder authorises it and it happens.

## Appendix: research instruments

These are drafts ready for edits and a legal read. None has been used with anyone.

### Parent interview guide, 30 minutes

Open by saying who you are, that nothing is for sale today, that notes are kept without names, and that they can stop at any point. Ask about what they did, not what they would do.

1. Tell me about your child's last week with screens. What did they use, and when?
2. Which of those are you glad about, and which do you put up with?
3. What Islamic learning happens at home, at madrasa and online?
4. Which Islamic apps or channels have you tried? What made you keep or drop each?
5. Have you paid for any? How much, and was it worth it?
6. When you judge whether Islamic content can be trusted, what do you look for?
7. Show the review record. What does this tell you? What is missing?
8. Show two minutes of play. What would your child do with this?
9. What would worry you about it?
10. Show the bench. How do you feel about a game gift after counting?
11. Drawn people, voices, music: what is welcome in your home?
12. Name one price arm. What would you compare that with, and what would you expect for it?
13. Who else would you ask before buying?

Never ask "would you buy this?". Record past behaviour, and let the pre-order test answer the rest.

### Child playtest protocol, 30 minutes, parent present

- **Before.** Parent signs consent. Ask the child in plain words, and say they can stop any time. No photos or video. One observer takes notes.
- **Set-up.** Child build on a phone or tablet, sound low. Observer beside the child, parent behind.
- **Opening line.** "This is a garden game someone is still making. There is no right or wrong. Show me what you would do." Give no hints for three minutes.
- **Observe and tick.** Time to first movement. Talks to a friend. Finishes quest 1, 2, 3. Reads or skips text. Reaction to a gift. Finds the bench. Taps per minute at the bench. Decorates. Response to the stop prompt. Any confusion or upset.
- **Ask after.** What was the game about? Who did you help, and what did they need? What was the best bit? Was anything boring or tricky? Who would you show it to?
- **Week 2, asked by the parent.** "What did Amal need? Why did you help?"
- **Stop rules.** End at any sign of distress. Never press a child to continue. Never quiz a child on religion.

### Adult-facing offer, page copy

- **Headline.** A gentle garden adventure for Muslim children aged 6 to 9.
- **Line beneath.** Explore, help friends and decorate a garden. Short Islamic lessons, each checked by a named scholar you can look up.
- **Status, shown plainly.** In development. Early access is planned. This page measures interest.
- **What you get.** One garden area at early access, more through the year. No adverts, chat or data collection. Works offline.
- **Price.** One arm per link: £29.99, £39.99 or £49.99 a year, or £14.99 once.
- **Button.** Pre-order, fully refundable until launch.
- **Small print.** Adults only. Refund at any time by one email. If the game is not built, every pre-order is refunded automatically.

The page makes no claim about faith, reward, forgiveness or Paradise, and none about a child's progress in religion.

### Consent outline, for legal review before use

- Who is running the session and how to reach them.
- What happens: 25 minutes of play, 5 minutes of questions, a parent present throughout.
- What is noted: age and observer notes. No names, photos, audio or video unless agreed separately.
- Taking part is voluntary. Either parent or child can stop at any time without giving a reason.
- Notes are kept for 90 days, then deleted. How to ask for earlier deletion.
- A £20 thank-you voucher is given whether or not the session is completed.
- Parent signature, date, and a line where the child's own agreement is recorded.

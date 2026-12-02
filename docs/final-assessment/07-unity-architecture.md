# 7. Unity production plan

Written 3 December 2026. **Status: a plan on paper.** No Unity project exists. This environment has no Unity Editor, no .NET and no Android tools, so nothing here has been compiled, run or tried on a device.

## Engine, version and licence

| Topic | Decision | Basis |
| --- | --- | --- |
| Version | Unity 6.3 LTS | The current long-term release, supported until December 2027. Unity 6.0 LTS support ended in October 2026. A 6.7 LTS is announced; consider it only if it ships before production starts ([Unity](https://unity.com/en/releases/unity-6/support)) |
| Plan | Unity Personal, free | Open to those with up to $200,000 in revenue and funding. The splash screen is optional in Unity 6 ([Unity pricing](https://unity.com/en/products/pricing-updates)) |
| When Pro is required | Above $200,000 of revenue or funding in the last 12 months: $2,310 a seat a year | Same source |
| Whose money counts | The whole business, not this game. A contractor working for the founder is bound by the founder's finances too ([Unity plans](https://unity.com/products)) | If the founder's company already exceeds the limit through other work, Pro applies from day one |

## Camera and controls, chosen for ages 7 and 8 on a phone

- **Camera.** A fixed, slightly raised view that follows the child's character, like looking into a model village. The child never has to turn the camera.
- **Moving.** Tap where to go. The character finds the path. A hold-and-drag stick is an option in settings.
- **Acting.** Tap a thing to use it. Drag to carry, stack or dig.
- **Sailing.** Drag to point the sail. The boat cannot crash or sink.
- **No jumping, timing or two-thumb controls.**

### Accessibility

- Every line spoken, with captions that can be switched on.
- Touch targets at least 9 mm across.
- No meaning carried by colour alone.
- Reduced motion, left-handed layout, sound and music switches.
- No time limits anywhere.

## Rendering and target devices

| Topic | Plan |
| --- | --- |
| Pipeline | Universal Render Pipeline, forward rendering |
| Look | Stylised low-detail models, flat colour, baked light, one real-time sun with a single shadow |
| Frame rate | 30 a second, locked |
| Reference devices | A mid-range Android phone from about 2020 with 4 GB of memory; a basic iPad; an Amazon Fire HD 8 as the low end |
| Budgets, to be tuned on devices | About 100,000 triangles and 80 draw calls on screen; download under 400 MB; memory under 1.2 GB |

The Fire tablet is the risk. If the slice cannot hold 30 frames a second on it, it is dropped as a target rather than degrading the game for everyone.

## Project structure

| Part | Design |
| --- | --- |
| Scenes | One always-loaded core scene for the boat, the child and the interface. Each island loads on top of it and unloads on leaving |
| Missions | Data, not code: a mission is a list of steps, each a small reusable action such as "carry", "stack", "choose" or "hear" |
| Dialogue | Lines live in a table with an ID, speaker, text and audio file. The game plays lines by ID |
| Learning items | One record per item with every review field. See below |
| Revisit scheduler | Plain C# with no Unity dependency, so it can be unit-tested anywhere |
| Shells and unlocks | One small economy module with fixed prices in data |
| Saves | Versioned JSON with a checksum and one backup copy, written atomically to the device. A damaged save falls back to the backup |
| Content delivery | Everything ships inside the app. The game runs fully offline |

### The learning-content system

- **The record.** Original text and edition, translation and licence, child explanation, source, grading and grader, rights, reviewer, status, version.
- **The gate at build time.** A child build fails if any included item is not approved or has an empty field.
- **The gate at start.** The game checks again and hides anything that fails.
- **Withdrawal.** A list shipped with each update removes an item from play.
- **This already exists in miniature.** The 2D prototype in `prototype/` implements the same rule in JavaScript with tests. It would be ported to C#.

### Arabic text and sound

- **Text.** Approved Arabic, with its vowel marks, is rendered to images when the app is built, from the reviewer's file. The reviewer sees the exact images that ship. This avoids the letter-joining errors that game text engines are known for. Unity 6 may shape Arabic correctly in its newer text system; that was not verified and is not relied on.
- **Sound.** Each Arabic phrase is recorded by a qualified reciter or a voice the reviewer has passed, and checked again after editing.
- **Transliteration.** Off by default. A parent can switch it on.

### Voice pipeline

1. The script table produces a recording list by character.
2. Each take is saved under its line ID.
3. An import check flags missing, duplicated, clipped or over-long files.
4. A build check fails if any line in a child build has no audio.

### Characters and animation

- One shared skeleton for all people, so every animation works on every character.
- About 15 movements cover the whole game: walk, carry, pull, point, sit, laugh and so on.
- Environments from licensed stylised packs, with bespoke pieces only for the boat and each island's landmark.
- A register lists every outside asset with its source, licence and receipt.
- Whether people have faces is an open question for the founder and reviewer. It must be settled before any character is modelled.

## Parent area, purchase and privacy

| Topic | Plan |
| --- | --- |
| Parent gate | A check a young child cannot pass by chance. It is a convenience, not consent |
| Parent area | Each item's source and reviewer; what the child has heard, chosen and reported; listening checks; session length; sound; transliteration; reset; purchase and restore; privacy notice |
| Purchase | One non-consumable unlock of the full voyage, through the stores' own billing. "Restore purchase" on the same screen. No account |
| Data | No accounts, adverts, analytics or chat. Nothing leaves the device |
| To verify before submission | What the engine and the billing package send by default, and how to switch off anything not needed. This has not been checked |

## Build, test and release

- **Source control.** Git, with large files stored separately.
- **Automated tests.** Rule tests for the scheduler, saves, economy and content gate. Play tests that load each island and walk each mission by script.
- **Builds.** Android builds from the command line on the lead's computer, or on a build service. iPhone and iPad builds need a Mac or a rented one.
- **Devices.** Each milestone is installed and played on the three reference devices by a person.
- **Release path.** Internal testing, then Google's closed test with 12 testers for 14 days, then production. Apple's review follows.

## How AI fits, and what it cannot replace

The workable arrangement is an AI coding agent running on the implementation lead's own computer, where Unity is installed. There it can edit code and data, run Unity from the command line to compile, test and build, and read the results. Unity's pricing page also lists connections for outside AI agents on its plans. I have not tried either route for this project.

| Check | Who does it | What it catches | What it cannot |
| --- | --- | --- | --- |
| Automated checks | Scripts, on every change | Broken rules, saves, missing audio, unapproved content | Whether anything is fun or looks right |
| Independent AI review | A second AI session that did not write the change | Logic errors, risky code, drift from these documents | The same blind spots as the first AI |
| Human visual judgment | The lead and the founder | Ugly, confusing or janky moments | Scale: people are slow |
| Scholarly approval | The reviewer | Wrong or unsuitable religious content | Nothing replaces it |
| Child playtests | Real children with a parent | Boredom, confusion, what is remembered | Nothing replaces it |
| Device verification | A person with the device | Speed, heat, touch, sound | Nothing replaces it |

**What an AI agent cannot do today for this project:** see the running game as a player does, judge whether sailing feels good, approve religious content, or hold a tablet.

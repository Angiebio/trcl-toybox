# Building a toy

*v1.3 · 24 Dec 2026 · Flame Johnson (v1.3: right or not, in words, from a teen's playtest; v1.2: what batch 3 taught us; v1.1: batch 1's reviews). The guide every toy in Siggy's Toy Box is built from, by us,
by agents we brief, and by anyone who'd like to contribute. Toy 1.1, To Pounce or Not to Pounce
(`site/src/pages/pounce.astro`, `site/src/toys/pounce/`), is the reference: when in doubt, do
what it does.*

## Who it's for, and the bar

Students outside computer science (nursing, pharmacy, medicine, law, policy, business), teens and
undergrads in a nonprofit lab's seminars, families. The test: a grandpa and his teen have fun
doing it together, and a nursing undergrad says "that wasn't as scary as CS made it seem". The
science is underneath, sourced, for anyone who wants it.

Quality over quantity, always. A toy is done when it's lovely, true and clear, not when it exists.

## The shape of every toy page

1. **The goal, first.** One sentence a newcomer can act on, in the first screen, with a picture of
   it where that helps (`ToyShell`'s `goal` prop and `goal` slot). Angie found Toy 1 easy to play
   but had to work out what it was for; two naive readers said the same. Don't repeat that.
2. **Siggy's guided tour** (`TourCard` + `lib/tour.js`), 5 to 8 steps, as data in `steps.js`.
   Siggy learns alongside the reader: she notices, guesses, gets surprised. She never lectures.
   Each step says one idea, has a "Try it" the learner does with their own hands, and sets any
   presets it needs. A step's `show` list reveals controls a few at a time.
3. **Free play**: everything on the bench.
4. **Try this**: a challenge that checks itself where the topic allows (Toy 1: five things, a tracker
   under Siggy, "n of 5"), plus a short "More to try" list. No tour preset may solve the challenge
   for the learner; a test checks.
5. **What just happened**: a plain-words recap, then a small table from the toy's words to the
   textbook's words.
6. **The science below** (optional, folded `<details>`): formulas, numbers, history, the limits of
   the analogy, and "Read more" with DOIs. Opens with "You don't need any of this to play."
7. **Peek at the code**: the exact file the toy runs, imported with `?raw`, folded away.
8. **Rummage's history drawer** when there's a good true story (a sourced one).
9. **Instructor view** comes free with `ToyShell`.

`ToyShell` adds the AI-helper box, prev/next and the chapter's list. Don't rebuild those.

## Files for a toy called `<slug>`

```
site/src/toys/<slug>/
  <model>.js      the math, short plain JavaScript, lines under ~72 characters, no libraries.
                  The page shows this file as it runs. Comments a learner can read.
  world.js        the toy's little world (things, data points, presets), if it has one
  steps.js        the tour: { id, title, face, say, task, note?, show, set }
  toy.js          the bench: state, render(), apply(step), card(); ends with
                  createTour({ steps, storageKey: "trcl-toys:<slug>", apply, render, card }).start()
  guide.js        the AI-helper guide's content (see toys/pounce/guide.js)
site/src/pages/<slug>.astro          the page, wrapped in <ToyShell slug="<slug>" ...>
site/src/pages/<slug>/agents.md.ts   serves agentsMd(guide) (copy pounce's, change the imports)
site/src/styles/widgets/<widget>.css styles for a widget, imported by its pages
site/tests/<slug>.test.js            vitest: the math and every claim the page makes
site/tests/e2e/play_<slug>.py        a Playwright play-through (copy play_pounce.py's shape)
research/toy-<n>-facts.md            the fact packet
```

Widgets are reusable engines (a dot plane, a loss landscape, a pixel grid). Put a widget's
reusable code in `site/src/widgets/<widget>/` so later toys can share it, with its own tests.

## The tour engine (`site/src/lib/tour.js`)

`createTour({ steps, storageKey, apply, render, card })` returns `{ mode, step, index, goto,
free, draw, load, save, start, leave }`.
- `apply(step)` sets your state from `step.set` (and resets "touched" flags for credit).
- `render(opts)` draws the toy from state. Call `tour.draw(opts)` after any input; it renders,
  then repaints Siggy's card.
- `card({ mode, step, index })` may return `{ face, say, title, task, note }` to override the card
  (faces: `happy`, `puzzled`, `blep`, `amazed`).
- Progress: `tour.load()` / `tour.save({ solved: true })` (the home page shows "Solved ✓").
- Markup it needs: `TourCard`, a `[data-bench]` element, `.stage-col` for the pinned stage on
  phones, `#reset` (optional).

## The look

The lab notebook from therealcat.ai. Read `projects/trcl-site/.claude/skills/trcl-design-system/SKILL.md`
(in Angie's workspace; the essentials are in `site/src/styles/global.css`). Inter, the purple bar,
cream, graph paper (`.paper`) under big moments only, specimen labels (`.label`), numbered figures
(`.fig` + `figcaption b`), green annotations. No card grids, no emoji as icons, no rounded icon
chips, no left-edge callout boxes, no rotation. Reuse the classes in `global.css`: `.bench`,
`.bench__in`, `.stage-col`, `.stage`, `.group` fieldsets with Courier legends, `.row` slider rows,
`.acts` segmented choices, `.sum`, `.curve-fig`, `.challenge`/`.trow`, `.status`, `.more`, `.map`,
`details.deep`, `.code`, `.drawer`.

Phones matter most (her students play on phones): check 360, 390, 768, 1440 and 1920 widths, zero
horizontal overflow, and keep the thing being changed in view while the learner drags (the pinned
`.stage-col` pattern).

## Words

- Plain, warm, short. American spelling ("math"). Light on em-dashes and colons.
- The goal sentence is the most important sentence on the page.
- Siggy's voice: curious, funny, a little dramatic, never condescending.
- Friendly words first, textbook words beside them: "pull (weight, w)", "mood (bias, b)".
- **The lead is a plain story; the textbook's names go in `bookWords`** (a ToyShell prop, shown as a
  quiet "In the textbook:" line under Start, terms separated by " · "). On 24 Dec, 68 first-time
  readers named nearly every goal right from the first screen but braced at jargon in the lead.
- Don't overclaim. A sigmoid output is a score, not a probability. Biology is "mostly", not "always".
  History says what the source says. If you're not sure a fact is true, it doesn't go on the page.
- Every number the page states is either computed by the toy or checked by a test.

## Truth

1. **A fact packet first** (`research/toy-<n>-facts.md`): each fact with its primary source (DOI or
   stable URL), a quote when the source is online, a confidence note, and a "commonly misstated"
   list the copy avoids. `research/toy-01-facts.md` is the model.
2. **Tests for every promise.** "There's more than one right answer", "the slope is at most 0.25",
   "no setting can do it": each is a test, and where possible the page computes the number at
   build time (Toy 1's `search.js`).
3. **Outside eyes** after it's built: `python tools/model-review.py <slug> <tag>` (GPT via Codex,
   Gemini via Antigravity, and a naive reader who must name the goal from the first screen).

## Pictures

- Siggy's faces (`/art/siggy-face-{happy,puzzled,blep,amazed}.webp`) and poses (`siggy-sit`,
  `siggy-wave`, `siggy-think`) are ready to use. Rummage: `/art/rummage-read.webp`.
- New drawings go through `tools/art.py` (cast style, receipts, the lab's art key), at most a few per
  toy, `google/gemini-nano-banana-2.1` unless Siggy herself is in it (then `gemini-3-pro-image`
  with the canonical sheet as a reference). No text inside images. Look at every drawing before
  using it. Cut out with the helpers in `tools/prep-art.py`.

## Checks before a toy is called done

- `pnpm test` green; `pnpm build` clean.
- The play-through script runs every tour step, solves the challenge, and reports no page errors.
- Accessibility: `python qa/a11y.py http://127.0.0.1:<port> /<slug>/` from `projects/angelanjohnson-com/`
  (0 serious); all controls labelled; the glow or animation has a text equivalent.
- Screenshots at 390 and 1440 that a person (or you) has actually looked at.
- `prefers-reduced-motion` respected.

## What the outside reviews keep catching (batch 1, 14 toys)

GPT, Gemini and the naive readers found real problems on every toy in batch 1. These came up
again and again; check for them before the reviewers do.

- **The goal line is in plain words.** No "activation", "bias", "hidden layer", "loss function",
  "XOR" in the goal sentence itself; the jargon can follow in the lead. Make the first move obvious
  (what to tap or draw first), and make step 1's ask the same as the goal's.
- **Narration must match the demo at the preset values.** If Siggy says "every leap lands higher",
  the walk at that step's setting must do that. Test the words against the numbers.
- **Presets never pre-solve the challenge and never make the tour unfinishable.** Credit counts only
  for settings the learner made.
- **Numbers on screen must add up as shown.** Rounded shares that print as 0.99, a hand calculation
  that doesn't match the calculator to the digits shown: both get caught. Round for display with a
  method that keeps totals (largest remainder), and print enough digits that a small non-zero
  number can't pass for 0.
- **A score is not a probability.** Sigmoid and softmax outputs are probabilities in form; whether
  they deserve trust as chances is calibration, which depends on training and checking. House
  wording: "a score, not a promise".
- **The learning rate is not the step's length.** It's a multiplier; the step is learning rate ×
  steepness, straight downhill.
- **A gradient ("blame") is sensitivity, not fault**: how far the ouch moves for a tiny nudge.
  Working out the gradients (backpropagation) is not the same as using them (learning).
- **Flat is not "learning stops".** Saturation makes learning crawl deep inside networks; at a
  sigmoid output trained with cross-entropy the loss's slope doesn't vanish; a dying ReLU can stay
  stuck but can recover. Slopes at corners and jumps are undefined; say so.
- **Say what you measured.** A run that hasn't finished in N steps is "not solved within N steps",
  not "stuck in a local minimum". "Impossible" needs a proof or an exhaustive check (and a test).
- **Pictures must not imply what the math doesn't do.** A helper's line isn't Siggy's border; a
  helper's answer is a graded number, not an on/off switch; a full meter isn't a ceiling if the
  function keeps growing.
- **History as the sources tell it.** "Made famous", "popularized", "described in"; never
  "invented" unless a source says so plainly. Keep qualifications in quotations.
- **The AI-helper guide must describe this page**: no controls the page doesn't have, the same goal
  and blurb as the page.
- **Never commit local paths.** Review files cite screenshots by absolute path; `model-review.py`
  scrubs them, and `python tools/scrub_paths.py reviews/` cleans anything older.
- **Play scripts take a port number as their first argument** (`python tests/e2e/play_<slug>.py 4391`),
  and click the tour's visible button (the skip link hides on the last step).

## Right or not, in words (Angie's 14-year-old, 24 Dec)

Her teen played Toy 1.1 and said: "I can't tell when I've won, got frustrated that they couldn't
see plainly it was correct/incorrect solution." No model reviewer had caught it. An audit then found
8 of 62 toys clear and 54 weak, and every one was fixed the same day. The rules:

- **Every attempt gets a verdict in `#challenge-status`**: "Not yet: <what's wrong, by name>. n of m
  done." / "✓ <the part>. n of m done. Next: <the next part>." / the win line. `tour.js` mirrors it
  into the pinned stage ("Your turn: …") on the last step and in free play, so the player sees it
  where they're looking. Two lines at most on a phone.
- **Big confident words must not judge the toy when the player is asking about the challenge.**
  "On her cushion!" after 16 steps, when the challenge needs 10, reads as a win. Say the challenge's
  verdict beside it ("Home in 16 steps: the challenge is 10 or fewer"), and color it green only when
  it's right.
- **Say when an attempt doesn't count** ("The tour's own run doesn't count: press New run").
- **The win banner is free**: the first `tour.save({ solved: true })` shows "You did it!", quoting
  `#challenge-status`. Make the win line a sentence worth reading.
- **Play scripts check the words**: after one wrong attempt, one partial one, and the win.

## What batch 3 added (21 toys, seven builders at once)

- **American spelling, everywhere a reader or an AI helper will see it**: neighbor, color, gray,
  center, labeled, favorite, traveling, learned. Builders drifted British across three batches, and a sweep on
  24 Dec changed about 360 words on 308 lines in 134 files. Quotations keep their authors' spelling (Krakovna's "behaviour",
  Tibshirani's "centred").
- **Check every book section against the book's contents.** The registry had 11.4 at §11.10 (that's
  the summary; safety is §11.9) and 11.2 spanning a Monte Carlo section it never touches. Put the
  table of contents, with pages, in the fact packet.
- **A sensitivity is not importance.** A signal back to step 1 of "1 in 31 million" can sit beside a
  step 1 that decides the answer's sign. Name the number for what it measures.
- **Embeddings keep company, not meaning**, and their axes mean nothing on their own. Don't label a
  vector's dimensions "creature" or "action".
- **Say what a learner doesn't know.** A 40-move cap she can't see changes what's best for her (Toy
  11.4's pacing at a small hint); a test set an early prototype touched once gets a sentence on the
  page (Toy 5.8). The sealed envelope stays sealed while choosing (Toy 5.7).
- **Every "can't" is counted, and the build fails if it stops holding.** Batch 3's strongest claims
  came from exhaustive checks: all 585 dial settings (12.2), all 4,084,101 (8.4), all 19,683
  filters (9.1), all 924 possible batches (4.8).
- **Never let a number display as reaching a line it hasn't.** Cut, don't round, beside a threshold
  (`sureNum` in `widgets/tape/tape.js` never prints 0.49989 as 0.50).
- **Anything random is seeded and replayable**: kitten no. 53, dream no. 2, dice seed 3. A learner who
  sees something odd can show it to someone else.
- **Shared widgets: add, don't change, and name new props for exactly what they do.** Two builders
  both added a `keys` prop to `Plane.astro` the same night, one replacing the keyboard help and one
  appending to it (now `keyHelp` and `keys`). Prefer a new file (`rbf.js`, `ensemble-model.js`) to
  an edit, and expect the orchestrator to merge parallel v0.3s into one v0.4.
- **Play scripts wait for a result, not for a fixed pause.** Toy 5.4's script read a field note 90 ms
  after a slider moved and failed one run in two on a busy machine; poll for the change (up to a
  couple of seconds) instead.


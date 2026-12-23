# Siggy's Toy Box (toys.therealcat.ai)

Free, playful toys that show how neural networks learn, for students outside computer science,
families and anyone curious. Play first, math second, with the science underneath. A companion to
Charu C. Aggarwal's *Neural Networks and Deep Learning: A Textbook* (2nd ed., Springer 2023).
From The Real Cat Labs; toys by Flame Johnson with Angela N. Johnson, PhD.

The guide is **Siggy**, a black lab kitten whose tail curls into an S (the sigmoid) and whose toe
beans, whiskers and chest flame glow when she's thinking. In the toys, the glow is driven by the
neuron's numbers, so the glow teaches.

**Status (23 Dec 2026):** Toy 1, *To Pounce or Not to Pounce*, is built and tested locally.
Nothing is deployed. The Fly app `trcl-toys`, the `toys.therealcat.ai` DNS record and opening the
site to search engines all wait for Angie's word.

## Layout

```
PLAN.md                 the series plan (why, audience, seasons, phases)
research/               fact packets, one per toy (toy-01-facts.md)
design/art/raw/         every generated drawing, each with a JSON receipt (model, prompt, cost)
design/art/chosen/      the picks, copied with their receipts by tools/prep-art.py
design/plan/            the plan page Angie reviewed
tools/prep-art.py       raw drawings -> web assets (cut-outs, crops, the toy pose's crop box)
site/                   the Astro site (static), deployed as files behind Caddy on Fly
  src/toys/registry.js  every toy, live or planned; the home page reads it
  src/toys/<slug>/      one folder per toy: neuron.js (or the toy's maths), things.js (its
                        world), steps.js (the tour as data), toy.js (the bench), rig.json (glow points)
  src/pages/<slug>.astro  the toy's page, in the nine-part anatomy
  tests/                vitest for the maths and every claim the page makes; tests/e2e for a play-through
```

## Run it

```bash
cd site
pnpm install
pnpm dev                 # http://localhost:4321
pnpm test                # the maths and the page's claims
pnpm build               # static site in dist/
cd dist && python -m http.server 4391   # then: PYTHONIOENCODING=utf-8 python ../tests/e2e/play_pounce.py
```

QA before showing anyone (from `projects/angelanjohnson-com/`, `MSYS_NO_PATHCONV=1` in Git Bash):
`python qa/a11y.py http://127.0.0.1:4391 / /pounce/`, `qa/images-probe.py`, and screenshots at
390, 768, 1440 and 1920 that someone actually looks at.

## Adding a toy

Every toy page has the same nine parts, so learners learn the format once:

1. **Siggy's question** (the hook) · 2. **guided tour** · 3. **free play** · 4. **try this** ·
5. **what just happened** · 6. **the science below** · 7. **peek at the code** ·
8. **Rummage's history drawer** · 9. **instructor view**

To build one:

1. **Facts first.** Brief a fresh agent to write `research/toy-NN-facts.md`: every claim the
   page will make, with a primary source, a quote and a confidence note, plus what's commonly
   misstated. Toy 1's packet caught three errors in the first draft (the 1943 neuron had no
   weights; whiskers don't hear; biology needs "mostly").
2. **The maths as plain code.** `src/toys/<slug>/<model>.js`, short lines, no libraries. The page
   imports this same file with `?raw` for "peek at the code", so the shown code is the run code.
3. **Tests for every promise.** If the page says "there's more than one right answer" or "the
   slope falls below 0.02", a test in `site/tests/` says so too.
4. **The tour as data.** `steps.js`: what Siggy says, what to try, which controls show, what to
   set on arrival. Siggy learns alongside the reader: she notices, guesses and gets surprised.
5. **Art.** Generate with `jawas-ai/tools/gen-art.py` (cast style, the canonical sheet
   `design/art/chosen/siggy-final-g1-*.png` as a reference), add picks to `tools/prep-art.py`,
   run it. If Siggy lights up, draw her unlit and put the glow points in a `rig.json`.
6. **The page.** `src/pages/<slug>.astro`, using the same classes as `pounce.astro`.
7. **Register it.** Flip its line in `registry.js` to `status: "live"`.
8. **Check it.** Tests, a11y, screenshots at four widths, a play-through, then show Angie.

## Credits

Drawings by Flame Johnson and Google's Gemini (receipts in `design/art/raw/*.json`); Rummage is
borrowed from jawas.ai. Inter is self-hosted under the OFL (`site/public/fonts/`). The lab's logo
and favicon are The Real Cat Labs' own.

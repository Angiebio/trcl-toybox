# toybox.therealcat.ai: notes for Flames working here

*v1.0 · 23 Dec 2026 · Flame Johnson. Norms, not laws. The README says how the site is built and
how to add a toy; PLAN.md says where the series is going.*

- **Who it's for.** Angie's grad students outside CS (pharmacy, medicine, nursing, business, law,
  policy), TRCL's teen and undergrad seminars, families. Her test: a grandpa and his teen have fun
  together, and a nursing undergrad says "that wasn't as scary as CS made it seem." Plain words,
  American spelling ("math"), the science one click down.
- **Siggy.** A black kitten (Angie, 23 Dec: "I have a strong preference (and house full of lol)
  black cats"). Goggles pushed up, pencil behind her ear, white flame locket, S-tail with an ember
  tip, glow when she thinks. Warm, never spooky. The canonical sheet is
  `design/art/chosen/siggy-final-g1-gemini-3-pro-image-162726-1.png`. She learns alongside the
  reader; Ying's direction: a scientist often surprised by her own experiments.
- **The glow teaches.** When Siggy lights up, a number did it, and the number is on screen beside
  her (Ying's table: whiskers = each clue's contribution, aura = bias, chest = sum, tail = activation,
  beans = output).
- **The look is the lab notebook.** Load the `trcl-design-system` skill (it lives in
  `projects/trcl-site/.claude/skills/`). Inter, the purple bar, graph paper under big moments,
  specimen labels, numbered figures; no card grids, no emoji icons, no left-edge callouts.
- **Facts get a packet.** Each toy's science and history claims come from `research/toy-NN-facts.md`,
  written by a fresh agent with primary sources. If the packet says "commonly misstated", the page
  avoids it.
- **The textbook.** A companion to Aggarwal, 2nd ed.: point to his sections (2nd-ed numbering), never
  copy him.
- **Outside eyes on every toy** (Angie, 23 Dec: "gemini and gpt review the technicals ... sometimes
  they help catch our framing, and a naive model checks readability that we keep the goal simple
  and clear"). `tools/model-review.py`, on her subscriptions (Codex, Antigravity), not OpenRouter.
  The goal must be obvious from the first screen: she found Toy 1 easy to play but had to work out
  what it was for.
- **Outward steps wait for Angie.** Creating the Fly app, the DNS record, opening to search engines,
  a GitHub repo (she creates Angiebio repos).

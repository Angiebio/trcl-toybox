// guide.js · Toy 1.7's briefing for a learner's AI helper, served as /layers/agents.md.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: graded scores, lines multiply, from the outside reviews)
// Practical: everything here is read from the toy's own files or checked by tests/layers.test.js.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { CLUES, THINGS, PARTS, RANGES, net, collapse, SQUEAK_AND_SIZE } from "./world.js";

export function layersGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "layers") };
  const one = collapse(net({ ...SQUEAK_AND_SIZE, bend: "none" }));
  const row = (t) => `| ${t.name} | ${t.clues.map((v) => v.toFixed(2)).join(" | ")} | ${PARTS.map((p) => (p.lightsFor.includes(t.key) ? (p.key === "siggy" ? "pounce" : "light") : (p.key === "siggy" ? "stay put" : "dark"))).join(" | ")} |`;
  return {
    toy,
    code,
    goal: "Give Siggy, a cartoon black kitten, two helper neurons in a hidden layer: make helper A a toy spotter (it lights up for the toy mouse and the feather wand, and nothing else) and helper B a danger spotter (it lights up for the robot vacuum and the big dog next door, and nothing else). Then set Siggy's own pulls on her two helpers so she pounces on the two toys and leaves everything else alone. Along the way they build a 3-2-1 feed-forward network by hand.",
    tutoring: [
      "Ask before telling. \"Which clue do the mouse and the feather both have?\" works better than the answer.",
      "Don't hand over a full setting unless they ask outright. There are many. A hint ladder: helper A works with a positive pull on \"wiggle\", a negative pull on \"huge\" and a sleepy (negative) mood, so the breezy sock stays dark (squeak is optional); helper B works with just a positive pull on \"huge\" and a negative mood; Siggy works with a positive pull on A, a negative pull on B and usually a slightly negative mood, because her helpers are never fully dark (an S never reaches 0).",
      "A helper \"lights up\" when its total is above zero, which for the S means a score above 0.5. Siggy pounces by the same rule. But helpers aren't on/off switches: Siggy receives their graded scores, so even a dark helper's 0.2 still pushes on her total.",
      "Every circle and line is tappable: a line sets a pull (weight), a helper or Siggy sets a mood (bias), a clue sets that clue. Tapping a helper writes its sum out, the same way Toy 1.1 did.",
      "The challenge step starts blank (every pull and mood at zero), and no tour step solves it. Credit only counts settings the learner made.",
      `Step 6 removes the helpers' bend (activation "none"): the network then equals one neuron, and the toy shows its pulls live. For the tour's helpers that's pulls ${one.pull.join(", ")} and mood ${one.mood}. This is a preview of Toy 1.8: without a nonlinearity, layers add nothing a single neuron couldn't do.`,
      "These five things can be sorted by one neuron (that was Toy 1.1), so here the hidden layer makes the decision easier to read rather than possible. Don't claim the hidden layer is necessary for this task.",
      "Use their words. The toy says clue, pull, mood, helper and answer; the textbook words are input, weight, bias, hidden unit and activation.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Three clues, each from 0 (not at all) to 1 (very): ${CLUES.map((c) => c.label.toLowerCase()).join(", ")} (the same clues and things as Toy 1.1). Pulls run ${RANGES.pull.min} to ${RANGES.pull.max} in steps of ${RANGES.pull.step}; moods run ${RANGES.mood.min} to ${RANGES.mood.max}.

| Thing | ${CLUES.map((c) => c.key).join(" | ")} | Helper A should | Helper B should | Siggy should |
|---|---|---|---|---|---|---|
${THINGS.map(row).join("\n")}

The network: 3 clues → 2 helpers (sigmoid, or "none" in step 6) → Siggy (sigmoid). A neuron lights up when its total is above zero.`,
    glow: "Every circle's number is a score from 0 to 1 (with the S); a circle lights up above 0.50, which is the same as its total being above zero. Each line multiplies what passes along it: orange lines by a positive pull, lilac by a negative one, thicker for a bigger pull, a dashed hairline for zero. So a lilac line usually holds a neuron back, but with the S switched off a helper can send a negative number, and negative times negative adds. Each neuron's mood is printed under it. Siggy's face is the output neuron, with her score under it. \"Run it forward\" lights the layers one at a time, and the moving dashes take the colour of what each line adds.",
    science: [
      "Helper j: h_j = σ(w_j1·x1 + w_j2·x2 + w_j3·x3 + b_j). Siggy: ŷ = σ(v1·h1 + v2·h2 + c). In matrix form, a layer is h = σ(Wx + b).",
      "Without a nonlinearity, layers collapse: v·(Wx + b) + c = (vW)·x + (v·b + c), one neuron. Goodfellow et al. §6.1: \"Clearly, we must use a nonlinear function to describe the features.\"",
      "Universal approximation (Cybenko 1989; Hornik, Stinchcombe & White 1989): with enough hidden units, one hidden layer with a squashing activation can approximate any continuous function on a bounded region. It says nothing about how many units, or whether training finds the weights (Hornik et al.: \"Our results do not address the issue of how many units are needed\").",
      "Rumelhart, Hinton & Williams (1986): trained hidden units \"come to represent important features of the task domain\". In their family-tree example, one unit was \"primarily concerned with the distinction between English and Italian\", one encoded generation and one encoded branch; three of the six units shown were interpreted.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§1.4 multilayer networks, §1.4.1 the network as a computational graph, §1.5 the importance of nonlinearity).",
      "Rumelhart, Hinton & Williams 1986, Nature 323:533–536, doi:10.1038/323533a0; and \"Learning internal representations by error propagation\", PDP vol. 1 ch. 8 (MIT Press 1986), pp. 318–362.",
      "Goodfellow, Bengio & Courville, Deep Learning (MIT Press 2016), §6.1, https://www.deeplearningbook.org/contents/mlp.html",
      "Cybenko 1989, doi:10.1007/BF02551274; Hornik, Stinchcombe & White 1989, doi:10.1016/0893-6080(89)90020-8.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-1.7-2.1-2.2-facts.md",
    ],
  };
}

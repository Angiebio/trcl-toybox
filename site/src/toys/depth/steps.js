// steps.js · the guided tour of Toy 4.1, "Why Go Deep?", as data.
// v0.1 · 24DEC2026 · Flame Johnson (pixels2 builder, batch 4)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`)
// and what to set on arrival (`set`: mode "deep" or "wide", folds, target, jiggle (0 = off, else the
// jiggle's number), on (the wide layer's pegs; a step that shows the wide layer always clears them)).
// Every number Siggy says here is checked against the code by tests/depth.test.js, and no step's
// presets tick anything in "Your turn" (the same file checks).
//
// Philosophical: Siggy expects the wide layer to win. Most people do: more neurons side by side
// sounds like more power. The surprise is the point, and so is the catch that follows it.

export const SHOW_ALL = ["mode", "fold", "wide", "jiggle", "bill", "net"];
const NONE = [false, false, false, false, false, false, false, false];

export const STEPS = [
  {
    id: "ramp",
    title: "A strip of paper",
    face: "happy",
    say: "This is my strip, from 0 to 1. Every spot on it goes into a network and comes out as an answer, drawn above it. With no layers yet, the answer is just the spot: one straight piece. Each layer I add will be two neurons, and a neuron can bend a line in one place.",
    task: "Press Fold to add the first layer of two neurons.",
    show: ["fold"],
    set: { mode: "deep", folds: 0, jiggle: 0 },
  },
  {
    id: "tent",
    title: "Two neurons, one tent",
    face: "amazed",
    say: "One layer, two neurons. One climbs from the start; the other wakes up at the middle and pulls the line back down. Together they make a tent: up to 1 and back to 0. Two straight pieces, one corner, one tooth.",
    task: "Press Fold again, and watch the dashed line. The new layer only sees the tent, and it folds the top half down over that line, then stretches.",
    show: ["fold", "net"],
    set: { mode: "deep", folds: 1, jiggle: 0 },
  },
  {
    id: "double",
    title: "Every fold doubles",
    face: "blep",
    say: "Two folds: four straight pieces, two teeth. The second layer did to my tent what the first did to the strip: folded it in half. So every fold doubles the pieces, and every fold costs the same two neurons.",
    task: "Keep folding until the zigzag has 16 teeth. How many neurons did that take? The counts are under the graph.",
    show: ["fold", "net"],
    set: { mode: "deep", folds: 2, jiggle: 0 },
  },
  {
    id: "paper",
    title: "Real paper does it too",
    face: "happy",
    say: "Under the graph is my strip, opened out flat, with a crease at every corner of the zigzag. Fold a real strip of paper in half three times and open it: 7 creases, every eighth of the way along. My three-fold zigzag has its 7 corners in exactly those spots.",
    task: "Press Unfold until there are 3 folds, and count the creases on the strip under the graph. Got a strip of paper? Fold it in half three times and check.",
    show: ["fold", "net"],
    set: { mode: "deep", folds: 5, jiggle: 0 },
  },
  {
    id: "wide",
    title: "Now spread out",
    face: "puzzled",
    say: "What if I don't stack my neurons? A wide network puts them all side by side in one layer, and each one reads the strip itself. Each neuron bends the line in one spot only, its own. I'll work out their pulls so the line passes through my tent at every neuron's spot. You choose the spots.",
    task: "Tap the pegs under the graph to switch neurons on. Copy my one-tooth tent (the dashed line) with as few neurons as you can.",
    show: ["mode", "wide", "net"],
    set: { mode: "wide", target: 1, on: NONE, jiggle: 0 },
  },
  {
    id: "bill",
    title: "The bill",
    face: "amazed",
    say: "For one tooth both ways cost 2 neurons, and for two teeth, 4. Then they part. For 4 teeth my stack spends 6, and one wide layer needs 8: a neuron for every straight piece. At 10 folds it's 20 neurons against 1,024.",
    task: "Fold all the way to 10 and find that row in the bill. If you like, switch to the wide layer and try the 4-tooth zigzag yourself.",
    show: ["mode", "fold", "wide", "bill", "net"],
    set: { mode: "deep", folds: 3, jiggle: 0 },
  },
  {
    id: "jiggle",
    title: "Depth isn't free",
    face: "puzzled",
    say: "Here's the catch. My zigzag needs exactly the right pulls and moods. Jiggle no. 1 nudged every one of them by a small random amount, most of them less than a tenth: my 64 straight pieces became 35. Whole stretches went flat, and the teeth that are left are lopsided.",
    task: "Press New jiggle a few times and watch the count of pieces. How many keep all 64? Then switch the jiggle off.",
    note: "Real training never hands a network numbers this exact. Researchers who jiggled a zigzag network like mine saw it fall apart the same way, and found that ordinary networks, random or trained, make far fewer pieces than the most they could.",
    show: ["fold", "jiggle", "net"],
    set: { mode: "deep", folds: 6, jiggle: 1 },
  },
  {
    id: "turn",
    title: "Your turn",
    face: "happy",
    say: "Your turn. Copy my 2-tooth zigzag with one wide layer and no spare neurons. Then copy the 4-tooth one. Then, below the bench, predict the bill for 12 folds.",
    task: "Pick a zigzag to copy above the pegs, then tap pegs. The tracker under the graph ticks each one you finish.",
    show: SHOW_ALL,
    set: { mode: "wide", target: 2, on: NONE, jiggle: 0 },
  },
];

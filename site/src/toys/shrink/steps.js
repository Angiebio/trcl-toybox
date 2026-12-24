// steps.js · the guided tour of Toy 5.4, "Shrink the Weights", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/shrink-gemini/): step 1 says 24 checks (12 practice, 12 quiz) and leaves the
//   shapes' algebra for its note; "the quiz miss", not "the hidden miss"; the leash never goes slack
//   (L2 tugs like elastic, L1 with a steady force); Fig. 4's length tightens the other way; with 11
//   terms the diamond's corners and edges all sit on zeros; the look-alikes step names what L1 does
//   at its own preset (keeps u⁶ and u¹¹, drops u⁷ to u¹⁰).
// v0.1: first tour.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// kind, strength, dots, chart, weights, leash) and what to set on arrival (`set`: kind is none, l2
// or l1; at is the strength slider's notch in LEASH, 0 = none). Every step goes back to day 1's dots.
// No preset earns a field note (tests check), and every claim the narration makes about day 1 is a
// test in tests/shrink.test.js.
//
// Philosophical: Siggy keeps her wild curve's wiggle and asks its weights to earn their size. The
// lesson lands when she sees L1 drop a term to exactly zero and wants to know why.

export const SHOW_ALL = ["kind", "strength", "dots", "chart", "weights", "leash"];

export const STEPS = [
  {
    id: "wild",
    title: "Remember this curve?",
    face: "puzzled",
    say: "We made up 24 checks of how lively I was through a day. The curve learns from the 12 filled dots; the 12 hollow ones are my quiz, to choose with. This is my wild curve from Too Good to Be True: it mixes 11 bendy shapes, with huge weights pulling against each other, to hit every practice dot, and it flunks the quiz. Each bar in Fig. 2 is one shape's weight: how much of it goes into the curve (a negative weight flips it). This time I'll keep all 11 shapes and put the weights on a leash.",
    task: "Look at Fig. 2. How many bars run off the chart? Then pick L2 and drag the leash strength.",
    note: "The shapes are u, u², u³ … u¹¹, where u is the hour squeezed to run from −1 to 1. A miss is the gap between the curve and a dot, in liveliness points. The typical miss combines them all, counting big gaps extra. Lower is better. It never includes the leash's price.",
    show: ["kind", "strength", "weights"],
    set: { kind: "none", at: 0 },
  },
  {
    id: "l2",
    title: "A gentle leash on every weight",
    face: "happy",
    say: "The L2 leash adds a cost for big weights: their squares, added up. The weights get pulled toward zero as a group, the biggest hardest: this leash never goes slack, it tugs like elastic, harder the farther a weight strays. Even the faintest leash on the slider, a billionth, calms the curve a little, and the quiz miss drops.",
    task: "Drag the strength up a notch at a time. Each notch makes the leash about three times stronger. Watch the curve settle and the bars shrink.",
    show: ["kind", "strength", "weights"],
    set: { kind: "l2", at: 1 },
  },
  {
    id: "chart",
    title: "How tight?",
    face: "puzzled",
    say: "Fig. 3 shows every strength at once. The practice miss rises as the leash tightens: the curve can't chase every dot anymore. The quiz miss (the hollow dots) drops fast, wobbles along the middle, and rises again at the top, where the leash is so tight the curve goes nearly flat.",
    task: "Find the strength where the quiz line in Fig. 3 is lowest, and set it.",
    note: "I'm choosing the leash with the hollow dots, so they're my quiz now. A sealed envelope (Toy 5.2) would give the honest final score.",
    show: ["kind", "strength", "chart", "weights"],
    set: { kind: "l2", at: 8 },
  },
  {
    id: "l1",
    title: "A leash that drops terms",
    face: "amazed",
    say: "Now the L1 leash: a cost for each weight's size, not its square. It tugs every weight toward zero with the same steady force, small ones too, and a weight that can't pull back hard enough lands on exactly zero. Its term is dropped from the curve.",
    task: "Drag the strength up and count the terms in use, under the paper, as bars vanish. Then switch to L2 at the same strength. Any bars at exactly zero?",
    show: ["kind", "strength", "chart", "weights"],
    set: { kind: "l1", at: 13 },
  },
  {
    id: "why",
    title: "Why exactly zero?",
    face: "puzzled",
    say: "Fig. 4 is a curve with just two terms, u and u², so every pair of weights fits on a map. The purple rings join pairs with equal practice miss around the no-leash best (the plus). The green diamond is every pair an L1 leash of this length allows; the dot is the best pair inside. Shorten the leash and the diamond shrinks, until the dot catches on a corner, on an axis, where one weight is exactly zero.",
    task: "Shorten the leash with the slider under Fig. 4 and watch the dot. Then pick L2: its shape is a circle, with no corners to catch on.",
    note: "Here the leash is a length rather than a strength: the shape holds every pair of weights small enough to fit, and shorter is tighter (on the main slider, bigger is tighter). Every length matches some strength. It's a picture for two terms. With 11, the diamond has 22 corners and 220 edges, and every one of them sits where most of the weights are exactly zero, which is why zeros come up so often.",
    show: ["kind", "strength", "weights", "leash"],
    set: { kind: "l1", at: 16, len: 20 },
  },
  {
    id: "lookalikes",
    title: "Don't read too much into a zero",
    face: "puzzled",
    say: "Careful, though. On my day the high powers come in look-alike families: u⁷, u⁹ and u¹¹ rise and fall almost exactly together, and so do u⁶, u⁸ and u¹⁰. At this leash L1 keeps u¹¹ and u⁶ and drops u⁷ to u¹⁰, but nudge a dot and the family member it keeps can change. A zero means \"not needed, given the others, at this leash\", not \"doesn't matter\".",
    task: "Drag one practice dot up or down a little and watch the Kept list under the paper (and the bars in Fig. 2).",
    show: ["kind", "strength", "dots", "weights"],
    set: { kind: "l1", at: 14 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes: L2 at its best for the quiz, L1 down to a few terms, the two-weight dot on a corner, and a leash so tight it drops everything.",
    task: "Your own moves count, even during the tour; the tour's own settings don't. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { kind: "none", at: 0 },
  },
];

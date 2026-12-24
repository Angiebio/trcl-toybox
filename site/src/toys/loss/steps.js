// steps.js · the guided tour of toy 1.6, "The Ouch Meter", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: `show` reveals controls (truth, legend, focus, readings); `set` puts the truth, her
// lean, the curves (and meters) on show and the slope's focus where the step needs them. Every
// preset leaves her a little wrong (how right between -3 and 0), the one stretch where no reading
// of the challenge is showing, so the tour never hands one over (tests/loss.test.js checks).
// Philosophical: Siggy starts every step slightly wrong, because that's where learning starts.

export const SHOW_ALL = ["truth", "legend", "focus", "readings"];

export const STEPS = [
  {
    id: "lean",
    title: "How wrong was I?",
    face: "puzzled",
    say: "Something rustled in the grass and I had to guess: toy or not? My guess is a lean. Above zero I lean \u201ctoy\u201d, below zero \u201cnot a toy\u201d, and the further out, the surer I am. Then out it came: the toy mouse. My ouch meter says how wrong I was.",
    task: "Drag my lean along the graph. Where does the ouch meter read zero?",
    show: [],
    set: { truth: "mouse", lean: -1, losses: ["squared"], focus: "squared" },
  },
  {
    id: "truth",
    title: "Now it's the dog",
    face: "puzzled",
    say: "Same kind of guess, different truth. What matters is how right I was: my lean times the truth, +1 for a toy and \u22121 for anything else. Here I leaned \u201ctoy\u201d and it was the big dog, so how right I was is negative. Ouch.",
    task: "Switch the truth back to the mouse, then to the dog again. What happens to the curve? Where is its bottom?",
    show: ["truth"],
    set: { truth: "dog", lean: 1, losses: ["squared"], focus: "squared" },
  },
  {
    id: "squared",
    title: "Too right hurts?",
    face: "amazed",
    say: "The squared meter is (1 \u2212 how right)\u00b2. It's happiest when I'm right by exactly 1. But keep going, totally right and very sure, and it says ouch again! That's strange for a yes-or-no question. Being surer of the right answer shouldn't hurt.",
    task: "Make me right by 3. What does squared say? Then make me wrong by 3.",
    show: ["truth"],
    set: { truth: "mouse", lean: -0.5, losses: ["squared"], focus: "squared" },
  },
  {
    id: "hinge",
    title: "Right by enough is enough",
    face: "happy",
    say: "The hinge meter is kinder to confidence. Once I'm right by 1 or more, it reads zero and stops caring. When I'm wrong, it grows in a straight line. Its graph bends at one spot, like a door on a hinge, which is where the name comes from.",
    task: "Find the spot where hinge stops caring. Then compare hinge with squared when I'm very wrong.",
    show: ["truth"],
    set: { truth: "mouse", lean: -1.5, losses: ["squared", "hinge"], focus: "hinge" },
  },
  {
    id: "log",
    title: "Never quite done",
    face: "blep",
    say: "Log loss never quite reaches zero: the more right I am, the smaller it gets, forever. When I'm wrong, it grows almost in a straight line. It's the usual partner for a sigmoid answer like my tail in Toy 1.1. The green dash is its slope: how hard learning would push me, and which way.",
    task: "Drag right until log loss reads under 0.1. Is it zero yet? Keep going and watch the slope.",
    show: ["truth", "focus"],
    set: { truth: "mouse", lean: -2, losses: ["squared", "hinge", "log"], focus: "log" },
  },
  {
    id: "shares",
    title: "From leans to shares",
    face: "amazed",
    say: "Put my lean through my sigmoid tail and you get my share for the truth. Log loss is minus the log of that share: a share of 0.01 for the truth costs 4.61, and 0.001 costs 6.91. It never tops out. Squared error on my share, the dashed lilac line, can never go past 1. So when the answer is a share, log loss is the one that really punishes a confident mistake.",
    task: "Make me confidently wrong. Compare the log loss meter with \u201csquared, on her share\u201d.",
    show: ["truth", "legend", "focus"],
    set: { truth: "mouse", lean: -2.5, losses: ["squared", "hinge", "log", "share"], focus: "log" },
  },
  {
    id: "readings",
    title: "Your turn: five readings",
    face: "happy",
    say: "Now find five readings on my three meters: on the fence; right, but not by enough; hinge stops caring; too right?!; and a confident mistake. The list under the bench says exactly what each one looks like.",
    task: "Drag my lean, and flip the truth if you like. The tracker under the graph ticks each reading you find.",
    show: SHOW_ALL,
    set: { truth: "mouse", lean: -1, losses: ["squared", "hinge", "log"], focus: "squared" },
  },
];

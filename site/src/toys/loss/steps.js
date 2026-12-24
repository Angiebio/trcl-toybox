// steps.js · the guided tour of toy 1.6, "The Ouch Meter", as data.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (reviews/loss-v1/, Flame's verdicts): the sigmoid gives her chance of "toy", and we score
//   the chance she gave to what appeared; the slope (how steeply the ouch changes) is kept apart
//   from the direction of learning (downhill, against the slope); step 6's numbers are ones the
//   slider can reach; the challenge names its readings and says when finds count.
// v0.1: first build.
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
    say: "Something rustled in the grass and I had to guess: toy or not? My guess is a lean. Above zero I lean \u201ctoy\u201d, below zero \u201cnot a toy\u201d, and the further from zero, the more strongly I lean. Then out it came: the toy mouse. My ouch meter says how wrong I was.",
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
    say: "The squared meter is (1 \u2212 how right)\u00b2. It's happiest when I'm right by exactly 1. But keep going, totally right and very sure, and it says ouch again! That's because we wrote \u201ctoy\u201d as the number +1, and squared error treats +1 as an exact number to hit, so +3 counts as overshooting by 2. For a yes-or-no question that's strange: being surer of the right answer shouldn't hurt.",
    task: "Make me right by 3 (with the mouse, that's a lean of +3). What does squared say? Then make me wrong by 3.",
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
    say: "Log loss never quite reaches zero: the more right I am, the smaller it gets, forever. When I'm wrong, it grows almost in a straight line. It's the usual partner for a sigmoid answer like my tail in Toy 1.1. The green dash shows its slope: how steeply the ouch changes as my lean moves. Learning heads downhill, against the slope, and a steeper hill means a stronger nudge.",
    task: "Drag right until log loss reads under 0.1. Is it zero yet? Keep going and watch the slope shrink.",
    show: ["truth", "focus"],
    set: { truth: "mouse", lean: -2, losses: ["squared", "hinge", "log"], focus: "log" },
  },
  {
    id: "shares",
    title: "From leans to chances",
    face: "amazed",
    say: "My sigmoid tail turns my lean into a chance of \u201ctoy\u201d: lean 0 gives 0.50, lean 2 gives 0.88, and the rest goes to \u201cnot a toy\u201d. Once the truth is out, we score the chance I gave to what really appeared. Log loss is minus the log of that chance. Make me wrong by 4 and I gave the truth only 0.02: log loss reads 4.02, and it would keep climbing if the graph went further. Squared error on that chance, the dashed lilac bonus meter, can never pass 1: here it reads 0.96. So when the guess is a chance, log loss is the one that really punishes a confident mistake.",
    task: "Make me wrong by 4 (with the mouse, a lean of \u22124). Compare log loss with the lilac bonus meter.",
    show: ["truth", "legend", "focus"],
    set: { truth: "mouse", lean: -2.5, losses: ["squared", "hinge", "log", "share"], focus: "log" },
  },
  {
    id: "readings",
    title: "Your turn: five readings",
    face: "happy",
    say: "Now the challenge, and from here on your finds count. Find five readings on my three meters: on the fence (my lean exactly 0); right, but hinge still says ouch; hinge says 0 while log loss is still over 0.1; right, and squared still says 1 or more; and wrong, with squared, hinge and log loss all at 3 or more.",
    task: "Drag my lean, and flip the truth if you like. The tracker under the graph ticks each reading you find.",
    show: SHOW_ALL,
    set: { truth: "mouse", lean: -1, losses: ["squared", "hinge", "log"], focus: "squared" },
  },
];

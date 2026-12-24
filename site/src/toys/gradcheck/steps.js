// steps.js · the guided tour of Toy 2.5, "Check Your Homework", as data.
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: { id, title, face, say, task, note?, show, set }. `set` may hold the relay's settings
// (inputs), the picked step, the nudge (k: 1 = a tenth ... 15 = a quadrillionth) and the way ("one" or
// "both"). `show` reveals the bench a few pieces at a time: "check" (the nudge panel), "chart" (the
// valley), "both" (the one-way/both-ways switch), "digits" (the cancelling digits), "sheet" (the
// homework sheet, for grading). Every number Siggy says is worked out here from the presets, and
// tests/gradcheck.test.js checks the words against the numbers.
//
// Philosophical: Siggy isn't a teacher here, she's a student who wants to know if she got it right, and
// she's a little nervous. The nudge is the friend who checks.

import { START, check, valley } from "./homework.js";
import { gapWords, NUDGE_WORDS } from "../../widgets/graph/words.js";
import { verdict } from "../../widgets/graph/check.js";

const at = (k, way) => check(START, "b", k, way);
const two = at(2, "one"), tenth = at(1, "one"), both2 = at(2, "both");
const v = valley(START, "b");
// Step 5's claims are stated with room to spare ("within 1 part in 10 billion", "more than 10% off"):
// the tiniest nudges depend on the last digits of Math.exp, which the JavaScript rulebook lets browsers
// round differently (fact packet F3.3). The tests hold the words to the numbers in Node, Chrome's engine.
const sig4 = (x) => Number(x.toPrecision(4)).toString();
export const SAID = {
  hw: sig4(two.homework),
  moved: two.moved.toFixed(6), measured2: sig4(two.slope), gap2: gapWords(two.gap), verdict2: verdict(two.gap),
  diff2: Math.abs(Number(sig4(two.slope)) - Number(sig4(two.homework))).toFixed(4),
  gapTenth: gapWords(tenth.gap), verdictTenth: verdict(tenth.gap),
  gapBoth2: gapWords(both2.gap),
  bestTenThousandth: v.bothWays[3], tinyOneWay: v.oneWay[14], nudgeWord4: NUDGE_WORDS[4],
  // the clue at its closest, one way or both, at any nudge: a floor, so "at least" stays true
  clueLeast: Math.floor(100 * Math.min(...Object.values(valley(START, "x")).flat())),
};

export const SHOW_ALL = ["check", "chart", "both", "digits", "sheet"];

export const STEPS = [
  {
    id: "homework",
    title: "My homework",
    face: "puzzled",
    say: `Here's how I decide about the robot vacuum: the clue (how much it wiggles) times my pull, plus my mood, goes through my S into a score from 0 to 1. My ouch is how far my score is from what I should have done (0, stay put), squared. For four steps, I worked out by hand how fast my ouch changes when that step is nudged: my score, my mood, the clue and my pull. My slopes are in green. Are they right?`,
    task: "Tap my mood to see my slope for it. Then tap the other green steps.",
    show: [],
    set: { inputs: START, picked: "b", k: 2, way: "one" },
  },
  {
    id: "nudge",
    title: "Nudge and divide",
    face: "happy",
    say: `Here's my check: nudge my mood up by a hundredth and see how far my ouch moves. It moved ${SAID.moved}. Divide by the nudge, 0.01, and I measure ${SAID.measured2} per unit of nudge. My homework says ${SAID.hw}. They differ by ${SAID.diff2}; as a share of the bigger one, that's ${SAID.gap2.replace("off by ", "")}. Close, but not a match.`,
    task: "Change the nudge to a thousandth. Does the measurement land closer to my homework, or further?",
    show: ["check"],
    set: { inputs: START, picked: "b", k: 2, way: "one" },
  },
  {
    id: "bend",
    title: "Too big a nudge bends it",
    face: "amazed",
    say: `Smaller lands closer: about ten times closer for each step down. Bigger is worse. A tenth lands ${SAID.gapTenth}, and by the rule of thumb in Stanford's course notes that says “${SAID.verdictTenth}”! The trouble is the nudge, not my homework: my S curves, so a straight-line measurement over a big nudge cuts the corner. The chart shows the gap for every nudge size.`,
    task: "Drag the nudge smaller, one step at a time, and follow the orange dot down the chart.",
    show: ["check", "chart"],
    set: { inputs: START, picked: "b", k: 2, way: "one" },
  },
  {
    id: "both",
    title: "Nudge both ways",
    face: "happy",
    say: `A better trick: nudge up and down, and divide what moved by the whole distance, twice the nudge. The corner I cut on one side mostly cancels the corner on the other. With a hundredth, both ways lands ${SAID.gapBoth2}, and each step smaller lands about a hundred times closer.`,
    task: "Switch between one way and both ways. Which line on the chart drops faster?",
    show: ["check", "chart", "both"],
    set: { inputs: START, picked: "b", k: 2, way: "both" },
  },
  {
    id: "drown",
    title: "Too small a nudge drowns",
    face: "amazed",
    say: "So smaller is always better? No! The computer keeps only about 16 digits of every number. With a tiny nudge, the two ouches agree on almost all of them, and subtracting cancels the digits they share. What's left is mostly rounding. Here, both ways does best around a ten-thousandth, within 1 part in 10 billion. One way, at a quadrillionth, my check lands more than 10% off.",
    task: "Keep shrinking the nudge and watch the grey digits take over. Where does the chart start climbing again?",
    show: ["check", "chart", "both", "digits"],
    set: { inputs: START, picked: "b", k: 9, way: "both" },
  },
  {
    id: "bug",
    title: "A real mistake",
    face: "puzzled",
    say: `Now my clue. At every nudge size, one way or both, my slope stays at least ${SAID.clueLeast}% off. On the chart, the line never comes down: the problem isn't the nudge, it's my working. A good check can't tell me where I went wrong, only that I did.`,
    task: "Try every nudge size on my clue. Then compare the clue's chart with my mood's.",
    show: ["check", "chart", "both", "digits"],
    set: { inputs: START, picked: "x", k: 5, way: "both" },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four missions. Make a big one-way nudge call a right slope “probably wrong”. Make a tiny nudge drown a right slope in rounding (“uncomfortable” or worse). Find the sweet spot for my mood. And grade my homework, all four slopes. Be warned: one of my mistakes is sneaky. A check that passes builds confidence; it doesn't prove anything.",
    task: "Tap a step, pick a nudge, check. Mark my slopes on the homework sheet. The missions below tick themselves.",
    show: SHOW_ALL,
    set: { inputs: START, picked: null, k: 2, way: "one" },
  },
];

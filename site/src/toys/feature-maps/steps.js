// steps.js · the guided tour of Toy 9.5, "What the Filters Saw", as data.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3: a "Your turn" step at the end, naming the three cover finds
//   as the challenge, on the trained network; an audit found the tour never said there was one)
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
//   v0.2 (GPT's review): the arithmetic before filter 5; "a a" fixed; training pictures, not lessons;
//   a cover makes unfamiliar patterns (not just an unseen picture); the sweep is cover positions;
//   an 8 "might look like" a 6; the untrained network shows the maps aren't the test, the scores are.
//   Gemini's review: the scoring layer after the maps, named; zero on blank paper is the sum plus the
//   bias, not the filter's numbers; step 6 compares both fills on one spot.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// "pick", "filter", "cover", "before", "bars" in the panel), which sits first (`focus`), and what to
// set on arrival (`set`):
//   digit: [d, n]   the n-th example of digit d (world.js EXAMPLES); misread: n for a misread
//   filter: k       the filter shown up close (0-based; the page numbers them 1 to 6)
//   fill            "paper" or "ink" for the cover; net: "trained" or "blank"; sweep: true/false
// No step places a cover: every cover that earns credit is the learner's own (tests check that,
// and that every step's claim holds for the digit it sets). Numbers come from world.js.
// Philosophical: Siggy opens the network hoping to find a little dictionary inside, a "loop
// finder", a "7 detector". She finds something stranger and more honest: patterns, and a test
// that can fool you if you aren't careful.

import { SCORE, FACTS, favoriteDigits, FILTERS } from "./world.js";

export const SHOW_ALL = ["pick", "filter", "cover", "before", "bars"];
export const STAR = 4; // the filter the tour looks at: ink above, paper below
const fav = favoriteDigits(STAR);
const kinds = [...new Set(fav)];
const an = (d) => (d === 8 ? `an ${d}` : `a ${d}`);
const listOf = (xs) => xs.slice(0, -1).map(an).join(", ") + " and " + an(xs[xs.length - 1]);

export const STEPS = [
  {
    id: "maps",
    title: "Six filters, six maps",
    face: "amazed",
    say: `This reader learned from ${SCORE.train.n.toLocaleString("en-US")} digits by 30 people. It's the same kind of filter network as Toy 9.4, with six filters, and it reads ${SCORE.test.pct}% of ${SCORE.test.n.toLocaleString("en-US")} strangers' digits right. Here's a stranger's 3, and the six maps its filters made: each map is bright where its filter's little pattern matches the picture. After the maps comes a scoring layer, ${(10 * 486 + 10).toLocaleString("en-US")} more learned numbers, that weighs every spot of all six maps to vote for a digit.`,
    task: "Look at the six maps. Which are bright along the 3's strokes, and which only along some edges of them?",
    focus: "bars",
    show: ["bars"],
    set: { digit: [3, 0], filter: STAR, fill: "paper", net: "trained", sweep: false },
  },
  {
    id: "filter",
    title: `What filter ${STAR + 1} looks for`,
    face: "puzzled",
    say: `Here's how a map is made: ink on a plus number adds, ink on a minus takes away, paper adds nothing; then a small starting amount (its bias), and anything below 0 becomes 0. Filter ${STAR + 1}'s nine numbers: plus (orange) along the top, minus (purple) along the bottom. So it's brightest where there's ink above and paper below: the bottom edge of a stroke.`,
    task: `Find filter ${STAR + 1}'s brightest squares on its map. Are they under the bottoms of strokes? Then try another filter's numbers.`,
    focus: "filter",
    show: ["filter", "bars"],
    set: { filter: STAR },
  },
  {
    id: "favorites",
    title: "Its favorite spots",
    face: "blep",
    say: `Among all ${SCORE.train.n.toLocaleString("en-US")} training pictures, filter ${STAR + 1}'s eight strongest spots (several tied) were at the bottom of ${listOf(kinds)}. It isn't a "${kinds[0]} finder" or a "${kinds[1]} finder". It finds one small pattern that turns up in many digits. Calling it a "bottom-edge finder" is my guess about it, not something it knows.`,
    task: "Look at the favorite spots of two other filters. Would you give either one a name? Would the name fit all eight spots?",
    focus: "filter",
    show: ["filter", "bars"],
    set: { filter: STAR },
  },
  {
    id: "cover",
    title: "Cover it up",
    face: "puzzled",
    say: "Here's a test people really use: cover part of the picture and watch the answer. Matthew Zeiler and Rob Fergus slid a gray square over photos this way, in a paper published in 2014. If covering a spot changes the answer, that spot mattered to it. Or did it?",
    task: "Tap this 9 to put a 4-by-4 paper cover on it. Find a spot that changes its answer.",
    focus: "cover",
    show: ["cover", "bars"],
    set: { digit: [9, 1], fill: "paper", sweep: false },
  },
  {
    id: "sweep",
    title: "Cover every spot",
    face: "amazed",
    say: "Now the patient version: put the whole cover at every one of its 289 positions in turn, and color each by how much the right digit's share changed: warm where it fell, cool where it rose. Zeiler and Fergus drew maps like this for photos of dogs and cars. A share can fall without the answer changing, so the count of changed answers is under the map too.",
    task: "Look at the sweep on this 9. Is the warmest spot where you'd look to read it? Then pick a 3 and a 7 and compare.",
    focus: "cover",
    show: ["pick", "cover", "bars"],
    set: { digit: [9, 1], fill: "paper", sweep: true },
  },
  {
    id: "fill",
    title: "Paper or ink?",
    face: "puzzled",
    say: "Careful, though. The network practiced on ordinary handwriting, and a square of solid ink or a sudden gap makes patterns unlike anything it practiced on. So a drop can mean “this part mattered” or just “this looks strange now”. Paper and ink ask different questions. And sometimes a cover really does change the digit: rub out part of an 8's top loop and it might look like a 6.",
    task: "Put a cover on one spot, then switch between Paper and Ink. Find a spot where the two fills give different answers.",
    focus: "cover",
    show: ["pick", "cover", "bars"],
    set: { digit: [8, 2], fill: "ink", sweep: false },
  },
  {
    id: "blank",
    title: "Before its lessons",
    face: "amazed",
    say: `Here's the same network before it learned anything: its starting numbers, picked at random, filters and scoring layer alike. Look at the maps. They still look like the digit! Blank paper is all zeros, and before training each filter's bias is 0 too, so away from the ink every spot works out to 0. But it reads just ${SCORE.blank.pct}% of the strangers' digits right: tracing the ink isn't reading. Even a network that learned nothing makes convincing maps; to see whether training helped, you count how often each one reads new handwriting right.`,
    task: "Switch between Trained and Before its lessons. What changes in the maps? What changes in the answer?",
    focus: "before",
    show: SHOW_ALL,
    set: { net: "blank", sweep: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find with a cover, on the trained network. Change its mind: on a digit it reads right, a cover that changes its answer. Fix a misread: on a digit it reads wrong, a cover that makes it right. And Paper or ink?: a spot where a paper cover and an ink cover give different answers.",
    task: "Tap the digit to put a cover on it, and tap again to move it. The line under the pictures says what each cover found. For a misread, press “One it gets wrong”.",
    focus: "cover",
    show: SHOW_ALL,
    set: { net: "trained", sweep: false },
  },
];

export { FACTS };

// steps.js · the guided tour of Toy 9.5, "What the Filters Saw", as data.
// v0.1 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4)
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
    say: `This reader learned from ${SCORE.train.n.toLocaleString("en-US")} digits by 30 people. It's the same kind of filter network as Toy 9.4, with six filters, and it reads ${SCORE.test.pct}% of ${SCORE.test.n.toLocaleString("en-US")} strangers' digits right. Here's a stranger's 3, and the six maps its filters made: each map is bright where its filter's little pattern matches the picture.`,
    task: "Look at the six maps. Which are bright along the 3's strokes, and which only along some edges of them?",
    focus: "bars",
    show: ["bars"],
    set: { digit: [3, 0], filter: STAR, fill: "paper", net: "trained", sweep: false },
  },
  {
    id: "filter",
    title: `What filter ${STAR + 1} looks for`,
    face: "puzzled",
    say: `Filter ${STAR + 1}'s nine numbers: orange (plus) along the top, purple (minus) along the bottom. So it's bright where there's ink above and paper below: the bottom edge of a stroke. Its map lights up under the 3's curves.`,
    task: `Find filter ${STAR + 1}'s brightest squares on its map. Are they under the bottoms of strokes? Then try another filter's numbers.`,
    focus: "filter",
    show: ["filter", "bars"],
    set: { filter: STAR },
  },
  {
    id: "favorites",
    title: "Its favorite spots",
    face: "blep",
    say: `Where, in all ${SCORE.train.n.toLocaleString("en-US")} lessons, did filter ${STAR + 1} light up most? At the bottom of a ${listOf(kinds)}. It isn't a "${kinds[0]} finder" or a "${kinds[1]} finder". It finds one small pattern that turns up in many digits. Calling it a "bottom-edge finder" is my guess about it, not something it knows.`,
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
    say: "Now the patient version: cover every spot in turn, and color each by how much the right answer's share dropped. The darkest spots are where a cover hurt most. Zeiler and Fergus drew maps like this for photos of dogs and cars.",
    task: "Look at the sweep on this 9. Is the darkest spot where you'd look to read it? Then pick a 3 and a 7 and compare.",
    focus: "cover",
    show: ["pick", "cover", "bars"],
    set: { digit: [9, 1], fill: "paper", sweep: true },
  },
  {
    id: "fill",
    title: "Paper or ink?",
    face: "puzzled",
    say: "Careful, though. A covered digit is a picture it never saw in its lessons, so a drop can mean “this part mattered” or just “this looks strange now”. Covering with paper and covering with ink ask different questions. And sometimes a cover really does make a different digit: an 8 with its top rubbed out is a 6.",
    task: "Switch the cover to Ink. Find a spot where a paper cover and an ink cover give different answers.",
    focus: "cover",
    show: ["pick", "cover", "bars"],
    set: { digit: [8, 2], fill: "ink", sweep: false },
  },
  {
    id: "blank",
    title: "Before its lessons",
    face: "amazed",
    say: `Here's the same network before it learned anything: its starting numbers, picked at random. Look at the maps. They still look like the digit! With nothing on the paper, every one of these filters adds up to 0, so its map can only light up near ink. But it reads just ${SCORE.blank.pct}% of the strangers' digits right. A pretty map isn't proof a network learned something.`,
    task: "Switch between Trained and Before its lessons. What changes in the maps? What changes in the answer?",
    focus: "before",
    show: SHOW_ALL,
    set: { net: "blank", sweep: false },
  },
];

export { FACTS };

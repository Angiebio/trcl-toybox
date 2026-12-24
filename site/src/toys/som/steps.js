// steps.js · the guided tour of Toy 12.6, "A Map That Sorts Itself", as data.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/som-v1/, GPT and Gemini): a neighbor closes a share of its own gap, not a share
//   of the best match's move; squares stay put and only their colors change; a crayon goes back in
//   the box; New map changes the start and the draw order; the twist count is one check, not a
//   proof; hurrying is "may never line up", not "freezes"; the challenge keeps the learner's map.
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`),
// which part sits first under the card (`focus`), and what to set on arrival (`set`):
//   seed: n          the map number (its random start and the order crayons are drawn in)
//   trained: bool    start from the messy map (false) or from the finished one (true)
//   keep: true       leave the learner's map and dials as they are (the challenge does this, so a
//                    map hurried in step 6 can be untwisted in step 7)
// Every other step puts the dials back to the defaults (start 5, ordering 1,000). Presets never
// tick the challenge: a map counts only after the learner moves a dial or presses New map
// (world.js), and tests/som.test.js walks every step to prove it. Every number Siggy says here
// (the schedule, "none of my 200", "not one of 200", where orange lands on maps 1 and 2) is
// checked against the code by tests/som.test.js.
//
// Philosophical: Siggy sorts her own crayons here, and she's honestly surprised twice: that the
// map finds an order nobody gave it, and that it finds a different one every time.

export const SHOW_ALL = ["step", "net", "schedule", "read", "new", "shelf", "dials"];

export const STEPS = [
  {
    id: "mess",
    title: "A messy map",
    face: "amazed",
    say: "This is my crayon box: 200 crayons. Every one has the same amount of green; they differ in how much red and how much blue they have. And this is my map: 100 squares, each holding a random mix of red and blue. Nobody tells the map where any color goes. Can it sort itself so that colors that look alike end up side by side?",
    task: "Press Train and watch.",
    show: [],
    set: { seed: 1, trained: false },
  },
  {
    id: "step",
    title: "One crayon at a time",
    face: "blep",
    say: "Here's the whole trick. I take one crayon out of the box at random (it goes back in afterward) and find the square whose color is closest to it: the best match. The squares never move; their colors do. The best match changes its color half of the way toward the crayon. Its neighbors on the grid change too, each a smaller share of its own way, smaller the farther it is. Then the next crayon.",
    task: "Press Step a few times. The orange box is the best match and the dashed circle shows the reach: a square on the circle goes about 61% as large a share of its way as the best match does. The line under the map gives the numbers.",
    focus: "read",
    show: ["step", "read"],
    set: { seed: 2, trained: false },
  },
  {
    id: "wide",
    title: "Wide, then narrow",
    face: "amazed",
    say: "At first the pull is strong and reaches far, about 5 squares: half the map. Whole regions change together, so the map gets its rough order first. Over the first 1,000 steps the reach shrinks to 1 square and the pull fades from half the way (0.50) to a twentieth (0.05). Then 2,000 gentle steps tidy up the detail.",
    note: "The net (Fig. 2) is the same map drawn another way: each knot is a square, placed by how much red (across) and blue (up) it holds, and tied to its neighbors on the grid. The dots are the crayons.",
    task: "Press Train and watch the net spread out over the crayons. Press Pause early, somewhere around step 200: is the rough order already there?",
    focus: "schedule",
    show: ["step", "read", "net", "schedule"],
    set: { seed: 2, trained: false },
  },
  {
    id: "check",
    title: "Did it sort?",
    face: "happy",
    say: "How can I check that the map sorted itself? Here's one test. For every crayon, find its best square and its runner-up. On a sorted map those two touch, side by side or corner to corner. If they're far apart, the map has a twist there: two separate places that both look right for the same crayon. On this map, none of my 200 crayons is twisted. That's a good sign, not a proof; the net and the colors tell you more.",
    task: "Tap a few squares to read their colors and how many crayons call each one home, or turn on Names.",
    focus: "read",
    show: ["step", "read", "net", "schedule"],
    set: { seed: 1, trained: true },
  },
  {
    id: "many",
    title: "No single right map",
    face: "puzzled",
    say: "Here's what surprised me. Map no. 1 put orange toward its top-right corner. Press New map: same crayons, same rules, but a different random start and a different order of crayons. A square can be turned four ways and flipped, eight ways in all, and Teuvo Kohonen, who introduced this kind of map, saw in 1982 that his maps came out in any of the eight. Which one is right? Every one that keeps alike colors together.",
    task: "Press New map, then Train. Where did orange land this time? Make a few maps and compare them on the shelf.",
    focus: "shelf",
    show: ["step", "read", "net", "schedule", "new", "shelf"],
    set: { seed: 1, trained: true },
  },
  {
    id: "hurry",
    title: "In a hurry",
    face: "puzzled",
    say: "What if I rush? Squeeze the ordering into 20 steps instead of 1,000. Both the reach and the pull fade before the map has found its overall direction. It keeps learning for 2,000 more gentle steps, but some patches never line up. Of 200 maps I made like that, not one came out with no twisted crayons. On the net, a twist looks like a fold.",
    note: "Starting with a small reach does it too. Kohonen warned that if the neighborhood is too small to start with, the map won't be ordered all over; it breaks into patches.",
    task: "Drag Ordering time down to 20 steps or fewer, then press Train. How many crayons are twisted? Each dark line joins a twisted crayon's two best squares (one line can stand for several crayons; the counter has the total).",
    focus: "dials",
    show: ["step", "read", "net", "schedule", "new", "shelf", "dials"],
    set: { seed: 10, trained: false },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to find. Twist a map, so that at least 10 crayons are twisted. Untwist it: the same map number with no twisted crayons, by dials you choose. And make two maps with no twisted crayons that are laid out differently. A map counts once you've moved a dial or pressed New map yourself.",
    task: "The tracker under the map ticks each one. Your map from the last step is still here. The same map number means the same messy start and the same crayons in the same order, so only your dials change; the shelf can bring back an earlier map number.",
    focus: "dials",
    show: SHOW_ALL,
    set: { keep: true },
  },
];

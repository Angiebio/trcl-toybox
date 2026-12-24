// steps.js · the guided tour of Toy 6.1, "Bumps That Bend Space", as data.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2 (GPT's and Gemini's reviews): the score, the decision and the border told apart, with pull
//   (weight) and mood (bias) said plainly; with one bump, one number per spot and a cutoff; the
//   circle's conditions (a flipped pull puts cozy outside); what the rings mean (0.61, 0.14); the
//   width step honest that "too wide" still works on this map; XOR defined; tanh helpers described
//   correctly; both bumps on the fun map.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: `show` reveals parts of the bench (line: the room map shows one straight line; hand:
// its knobs; bumps: the bump count and width; bspace: Fig. 2, bump space, with its training bar;
// map: the map chooser; points: the brushes). `set` can choose a map (with its own starting bumps,
// never where they help), a mode ("line" or "bumps"), a bump count, and a width index; it also
// starts the bump-space cut over. A step with no `set` keeps going from the last one. No preset
// separates any map (tests/bumps.test.js checks the best cut in bump space at every preset).
//
// Philosophical: the order is the argument: a line can't; one bump turns distance into a number
// and a cutoff on that number draws a circle; two bumps need two numbers, and a straight cut in
// that plane draws a curve. Bend the space, and straight is enough.

export const SHOW_ALL = ["bumps", "bspace", "map", "points"];

export const STEPS = [
  {
    id: "circle",
    title: "The cozy circle",
    face: "happy",
    say: "Here's where I nap on the lab floor. The orange circles are cozy spots, close to the old radiator; the lilac squares are chilly ones, further away in every direction. I want a border with every cozy spot on one side and every chilly spot on the other.",
    task: "Drag the two round knobs to move my straight line. How many of the 22 spots can you get onto their own side?",
    show: ["line", "hand"],
    set: { map: "circle", mode: "line" },
  },
  {
    id: "bump",
    title: "Warmth is a bump",
    face: "amazed",
    say: "No straight line can do it: the cozy spots are surrounded. But warmth fades the further you walk from the radiator, the same in every direction, and a bump does that too: a closeness reading, 1 right on it, about 0.61 at its solid ring, 0.14 at the dashed one, fading toward 0 beyond, in a bell shape. (Real heat fades its own way; the bump just borrows the idea.) Fig. 2 re-plots every spot by its closeness to bump A, across. That's bump space.",
    task: "Drag bump A (the green ring with an A) onto the radiator, the faint picture among the cozy spots. Watch the spots slide across Fig. 2.",
    note: "With one bump there's only one number per spot, so every spot sits on the bottom edge of Fig. 2.",
    show: ["bumps", "bspace"],
    set: { map: "circle", mode: "bumps", bumps: 1, wi: 4 },
  },
  {
    id: "cut",
    title: "A straight cut in bump space",
    face: "happy",
    say: "With only bump A, every spot has one number, so they all sit along the bottom edge of Fig. 2: the cozy ones on the right, close to the bump, the chilly ones on the left. A cutoff in the gap splits them. My cut finds it like Toy 1.2's perceptron: each closeness times a pull (a weight), plus a mood (the bias), gives a score; above 0 means cozy, below means chilly, and after every mistake the pull and mood get a nudge.",
    task: "Press Play under Fig. 2 and let the cut learn. Then look at the room: what shape is my border there?",
    note: "Cozy when closeness is above the cutoff means cozy when closer than some distance: a circle around the bump. (If the pull is flipped, cozy is outside the circle instead; and a cutoff off the 0-to-1 scale draws no border at all.)",
    show: ["bumps", "bspace"],
  },
  {
    id: "width",
    title: "How wide?",
    face: "puzzled",
    say: "Every bump has a width: how gently its closeness fades. Too narrow, and every spot more than a little way off reads almost exactly 0, so they crowd together at the left of Fig. 2 and my cut has to squeeze between nearly equal numbers. Very wide, and everything reads close to 1 and crowds at the right. On this map that still works; on the next one it won't.",
    task: "Slide the width both ways and watch Fig. 2. Then press Reset under Fig. 2 and Play: at which widths does my cut learn slowly?",
    show: ["bumps", "bspace"],
  },
  {
    id: "two",
    title: "Two cozy spots",
    face: "amazed",
    say: "Now two warm places: the radiator and the sunny window, with chilly spots between them. One bump makes one circle, and any circle big enough for both warm spots holds the chilly spot halfway between them. So: two bumps. Fig. 2 now has two directions, closeness to A across and closeness to B up.",
    task: "Put one bump on each warm spot, then press Play under Fig. 2.",
    show: ["bumps", "bspace"],
    set: { map: "two", mode: "bumps", bumps: 2, wi: 4 },
  },
  {
    id: "network",
    title: "That's a network",
    face: "happy",
    say: "Each bump is a helper, a hidden unit whose answer is a closeness. My output weighs those answers with its pulls, adds its mood, and gives a score; the cut, and my border in the room, is where that score is exactly 0. Together they're a radial basis function network. Remember Toy 1.8's fun puzzle? A thing is fun if it wiggles or makes noise, but not both: exclusive-or, XOR. Its helpers turned a straight-line score into a smooth reading between −1 and 1; mine give a reading that fades in every direction from a centre.",
    task: "On the fun map, drag bumps A and B to two corners you think will help, then press Play under Fig. 2.",
    note: "Play moves only the cut, never your bumps. If the status under Fig. 2 says no cut can split them, move the bumps.",
    show: ["bumps", "bspace", "map"],
    set: { map: "fun", mode: "bumps", bumps: 2, wi: 4 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three maps, three borders: the cozy circle with one bump, the two cozy spots with two, and the fun map with two. The tracker under the map ticks each one.",
    task: "The details are just below the bench, under “Try this”.",
    show: SHOW_ALL,
    set: { map: "circle", mode: "bumps", bumps: 1, wi: 4 },
  },
];

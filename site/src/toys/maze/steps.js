// steps.js · the guided tour of toy 11.2, "Siggy's Maze", as data.
// v0.2 · 24DEC2026 · Flame Johnson (rl builder) (v0.2: the reviews' corrections, reviews/maze-v1/)
//
// Practical: `show` reveals parts of the bench (the board and the tallies are always there; then
// play, route, eps, gamma, alpha, floor, log, cases); `set` puts the bench in a known place:
//   alpha, gamma, eps   the three dials; slip: 0 (dry floor) or SLIP (mopped)
//   seed                which kitten; a new seed means a brand-new Siggy who knows nothing
//   keep                true: keep what she learned in the step before
// Every claim a step makes is checked in tests/maze.test.js at its preset (and over many seeds
// where it says "usually"), and no preset clears a challenge.
// Philosophical: Siggy starts knowing nothing at all, not even that walls are walls. Everything she
// learns, she learns from treats and scares, and the learner can watch each lesson land on a square.

import { SEEDS, SLIP, START } from "./world.js";

export const SHOW_ALL = ["play", "route", "eps", "gamma", "alpha", "floor", "log", "cases"];
const base = { ...START };

export const STEPS = [
  {
    id: "first",
    title: "Siggy's first trip",
    face: "amazed",
    say: "Somewhere in this room is a whole bowl of treats. I don't know where, and I'll never draw myself a map, not even of the walls. All I can do is try a move and see what happens. Each square has four triangles, one for each move I could make from it. Right now they're all blank: every guess is zero.",
    task: "Press Step a few times, then Play. Watch what happens to the triangles when my trip ends at something.",
    show: ["play"],
    set: { ...base, seed: SEEDS.first },
  },
  {
    id: "spread",
    title: "News travels backward",
    face: "happy",
    say: "When a move leads me to a treat, that move's triangle turns orange: good news. A move that leads me to the vacuum turns lilac. The next time I make a move that lands me on that square, that move learns from it too: “this leads somewhere good”. So the news creeps backward, one square at a time, but only along moves I happen to try.",
    task: "Press Fast-forward and let me make about 20 trips, then pause. Where has the orange spread? The arrows show my favorite move in each square.",
    show: ["play", "log"],
    set: { ...base, keep: true },
  },
  {
    id: "trap",
    title: "The treat by the door",
    face: "puzzled",
    say: "I found a treat two squares from the door, so I keep going back for it. The green dashed line is my route now: my favorite move on every square, with no exploring and no slips. I only wander off at random one move in ten. Is there something better out there?",
    task: "Fast-forward about 200 trips. Where does my route go? Did I ever find the bowl?",
    show: ["play", "route", "eps", "log"],
    set: { ...base, eps: 0.1, seed: SEEDS.trap },
  },
  {
    id: "wander",
    title: "Wander more",
    face: "blep",
    say: "Here's the surprise. Even if every move I make is random, my triangles still learn which moves are best, because each one learns from the best guess where I land, not from what I'll actually do next. So I can wander everywhere and still learn the best route. Textbooks call that learning off-policy.",
    task: "Turn exploring all the way up to 100% and fast-forward about 100 trips. Then look at my route. Finally turn exploring down to 0 and press Play to watch me walk it.",
    show: ["play", "route", "eps", "log"],
    set: { ...base, eps: 0.1, seed: SEEDS.wander },
  },
  {
    id: "patience",
    title: "A treat now, or a bowl later?",
    face: "puzzled",
    say: "Patience says how much waiting shrinks a treat. A treat on my very next move counts in full; each extra move of waiting multiplies its worth by my patience. The bowl is worth 10 but it's six moves away; the treat by the door is worth 3 and two moves away. Which wins depends on how patient I am.",
    task: "Slide patience down to 0.60 and fast-forward about 50 trips (I need time to relearn). Where does my route go now? Can you find the patience where I change my mind?",
    show: ["play", "route", "eps", "gamma", "log"],
    set: { ...base, eps: 1, seed: SEEDS.patience },
  },
  {
    id: "rate",
    title: "A slippery floor",
    face: "amazed",
    say: "The vacuum just mopped. Now one move in five, I slide sideways instead of where I meant. The learning rate says how much one move's news changes my guess for that move. At 1, I replace the old guess completely with the newest news, so a single surprising slide can flip a square's arrow, and on a slippery floor that keeps happening.",
    task: "Fast-forward and watch the count of arrows that changed. Then slide the learning rate down to 0.20 and fast-forward about 300 trips more. Do my arrows settle?",
    show: ["play", "route", "eps", "gamma", "alpha", "floor", "log"],
    set: { alpha: 1, gamma: 0.9, eps: 1, slip: SLIP, seed: SEEDS.rate },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Three things to teach me, each starting from a brand-new Siggy (press New Siggy). One: on the dry floor, a route to the bowl in 6 moves. Two: a short-sighted Siggy whose route goes to the treat by the door because she's impatient, not because she's stuck. Three: on the mopped floor, a route to the bowl with steady arrows: fewer than 10 arrow changes in all over my last 20 trips.",
    task: "Set the dials, press New Siggy, and fast-forward. The tracker under the maze ticks each one.",
    show: SHOW_ALL,
    set: { ...base, eps: 0.1, seed: SEEDS.challenge },
  },
];

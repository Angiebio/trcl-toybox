// steps.js · the guided tour of Toy 6.2, "Connect the Bumps", as data.
// v0.2 · 24DEC2026 · Flame Johnson (bumps builder)
//   v0.2 (GPT's and Gemini's reviews): a bump is a hill of height 1 and its weight stretches or flips
//   it (they were blurred); shakiness is a worst-case warning, and Nudge shows one real change; the
//   wobbly day's target is that day's best curve through every dot, not a fixed 0.8; the leash step
//   asks the learner to go past their best and watch the curve lose her busy times.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// data, width, bumps, leash, show, nudge, weights, gauge) and what to set on arrival (`set`: data is
// "exact" or "day"; wi and li are indexes into world.js WIDTHS and LEASHES; mode is "every" or
// "few"; parts and truth switch on the thin bumps and the dashed rhythm). No preset earns a field
// note (they count only after the learner sets something; tests/interpolate.test.js checks that
// no preset would earn one even if it did count, except where a step's point is to show the problem).
//
// Philosophical: Siggy starts out wanting to pass through every dot, because that feels like
// respect for the data. By the end she knows when that's respect and when it's just copying noise.

export const SHOW_ALL = ["data", "width", "bumps", "leash", "show", "nudge", "weights", "gauge"];

export const STEPS = [
  {
    id: "fence",
    title: "Connect the dots",
    face: "happy",
    say: "Twelve readings of how lively I am, one every two hours. These are exact: my real rhythm with no wobble at all, which only a made-up world can give you. I'll put a bump on every dot: a little hill of height 1, tallest right on its dot. Each bump gets a weight that stretches it, shrinks it or flips it upside down, and I choose all twelve weights together so that their sum, the orange curve, passes through every dot.",
    task: "My bumps start very narrow. Look between the dots. Then widen the bumps until the gaps fill in.",
    show: ["width"],
    set: { data: "exact", mode: "every", wi: 0, li: 0, parts: false, truth: false },
  },
  {
    id: "parts",
    title: "Adding up the bumps",
    face: "amazed",
    say: "Here's each bump times its weight: the thin purple curves. Where they overlap, they add up to the orange curve. These bell-shaped bumps have a useful property: with one sitting on each of twelve different hours, exactly one set of weights makes the sum land on every dot. The dashed green line is my real rhythm, the thing I'm trying to draw.",
    task: "Find a width where the orange curve hugs the dashed green line. 'Off my real rhythm', under the paper, is the typical gap between them.",
    show: ["width", "show"],
    set: { data: "exact", mode: "every", wi: 4, li: 0, parts: true, truth: true },
  },
  {
    id: "wide",
    title: "Too much of a good thing",
    face: "puzzled",
    say: "Wider bumps reach further, so neighbours overlap more and more, until they look almost like copies of each other. To still land on every dot, the weights have to get big, some up and some down, and cancel each other out. Watch the weights in Fig. 2 and my shakiness number in Fig. 3.",
    task: "Widen to 4 hours or more, until I say Shaky. Then press Nudge a dot: it lifts the 1 pm dot by one hundredth of a point.",
    note: "Shakiness is a warning number (the condition number): in the worst case, a small slip in the dots can grow about that many times over in the weights, measured as a share of their size. Past a million, a computer that keeps 16 digits can lose about 6 of them. Nudge shows what one real change does.",
    show: ["width", "show", "nudge", "weights", "gauge"],
    set: { data: "exact", mode: "every", wi: 5, li: 0, parts: true, truth: true },
  },
  {
    id: "giveup",
    title: "When I can't trust my own sums",
    face: "puzzled",
    say: "Wider still, and my curve starts drifting toward the one polynomial of degree 11 or less that passes through all twelve dots: the too-wiggly curve from Toy 5.1. The weights head into the millions. A computer keeps about 16 digits, and a fit this shaky can use most of them up, so past a point I'd rather not draw than draw nonsense.",
    task: "Keep widening until I refuse to draw. Then come back to a width I trust.",
    note: "The trouble is the recipe, not the curve: mathematicians have found other ways to work out the very same curve without the huge weights.",
    show: ["width", "show", "nudge", "weights", "gauge"],
    set: { data: "exact", mode: "every", wi: 11, li: 0, parts: true, truth: true },
  },
  {
    id: "wobbles",
    title: "Real checks wobble",
    face: "amazed",
    say: "Now one real-looking day: checks at the same twelve hours, each with that day's wobble on top of my rhythm. A bump on every dot still passes through every one of them, wobbles and all. I've worked out the best any curve through every dot can do today; it's under The dots.",
    task: "Try every width. How close to my real rhythm can a curve through all twelve dots get?",
    show: ["data", "width", "show", "weights", "gauge"],
    set: { data: "day", mode: "every", wi: 5, li: 0, parts: false, truth: true },
  },
  {
    id: "leash",
    title: "Loosen the grip",
    face: "happy",
    say: "What if my curve didn't have to pass through every dot? A leash on the weights, the same idea as in Toy 5.4, lets the curve miss each dot a little in exchange for calmer weights. Then the wobbles can partly cancel instead of being copied.",
    task: "Raise the leash a notch at a time, and beat today's best curve through every dot. Then keep going past your best: can the weights get calmer while the curve gets worse? What happens to my two busy times?",
    note: "Another way to loosen up: use a few bumps spread evenly instead of one on every dot (in free play, under Bumps).",
    show: ["data", "width", "leash", "show", "weights", "gauge"],
    set: { data: "day", mode: "every", wi: 9, li: 0, parts: false, truth: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four field notes: a picket fence, a curve that hugs my rhythm without getting shaky, a shaky one, and a wobbly day smoothed closer to my rhythm than any curve through every dot can get that day.",
    task: "Use the controls yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { data: "exact", mode: "every", wi: 4, li: 0, parts: false, truth: true },
  },
];

// steps.js · the guided tour of Toy 6.2, "Connect the Bumps", as data.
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
    say: "Twelve readings of how lively I am, one every two hours. These are exact: my real rhythm with no wobble at all, which only a made-up world can give you. I'll put a bump on every dot, a little hill that's tallest right on its dot, and add them all up. Each bump gets a weight, chosen so the total passes through its dot.",
    task: "My bumps start very narrow. Look between the dots. Then widen the bumps until the gaps fill in.",
    show: ["width"],
    set: { data: "exact", mode: "every", wi: 0, li: 0, parts: false, truth: false },
  },
  {
    id: "parts",
    title: "Adding up the bumps",
    face: "amazed",
    say: "Here's every bump on its own: the thin purple hills. Where they overlap, they add up, and the weights are tuned so the total lands exactly on every dot. With twelve different hours there's always exactly one set of weights that does it. The dashed green line is my real rhythm, the thing I'm trying to draw.",
    task: "Find a width where the orange curve hugs the dashed green line. 'Off my real rhythm', under the paper, says how close.",
    show: ["width", "show"],
    set: { data: "exact", mode: "every", wi: 4, li: 0, parts: true, truth: true },
  },
  {
    id: "wide",
    title: "Too much of a good thing",
    face: "puzzled",
    say: "Wider bumps reach further, so neighbours overlap more and more, until they look almost like copies of each other. To still land on every dot, the weights have to get big, some up and some down, and cancel each other out. Watch the weights in Fig. 2 and the shakiness in Fig. 3.",
    task: "Widen to 4 hours or more, until I say Shaky. Then press Nudge a dot: it lifts the 1 pm dot by one hundredth of a point.",
    note: "Shaky means a tiny change to one dot could be magnified more than a million times in the weights.",
    show: ["width", "show", "nudge", "weights", "gauge"],
    set: { data: "exact", mode: "every", wi: 5, li: 0, parts: true, truth: true },
  },
  {
    id: "giveup",
    title: "When I can't trust my own sums",
    face: "puzzled",
    say: "Wider still, and my curve starts drifting toward the one polynomial that passes through all twelve dots: the too-good curve from Toy 5.1. The weights head into the millions. A computer keeps about 16 digits, and a fit this shaky can use most of them up, so past a point I'd rather not draw than draw nonsense.",
    task: "Keep widening until I refuse to draw. Then come back to a width I trust.",
    note: "The trouble is the recipe, not the curve: mathematicians have found other ways to work out the very same curve without the huge weights.",
    show: ["width", "show", "nudge", "weights", "gauge"],
    set: { data: "exact", mode: "every", wi: 11, li: 0, parts: true, truth: true },
  },
  {
    id: "wobbles",
    title: "Real checks wobble",
    face: "amazed",
    say: "Now one real-looking day: checks at the same twelve hours, each with that day's wobble on top of my rhythm. A bump on every dot still passes through every one of them, wobbles and all.",
    task: "Try every width. Can a curve through all twelve dots get within 0.8 of my real rhythm?",
    show: ["data", "width", "show", "weights", "gauge"],
    set: { data: "day", mode: "every", wi: 5, li: 0, parts: false, truth: true },
  },
  {
    id: "leash",
    title: "Loosen the grip",
    face: "happy",
    say: "What if my curve didn't have to pass through every dot? A leash on the weights, the same idea as in Toy 5.4, lets the curve miss each dot a little in exchange for calmer weights. Then the wobbles can partly cancel instead of being copied.",
    task: "Raise the leash a notch at a time. Watch 'off my real rhythm', the weights, and the shakiness.",
    note: "Another way to loosen up: use a few bumps spread evenly instead of one on every dot (in free play, under Bumps).",
    show: ["data", "width", "leash", "show", "weights", "gauge"],
    set: { data: "day", mode: "every", wi: 9, li: 0, parts: false, truth: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four field notes: a picket fence, a curve that hugs my rhythm without getting shaky, a shaky one, and a wobbly day smoothed closer to my rhythm than any curve through every dot can get.",
    task: "Use the controls yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { data: "exact", mode: "every", wi: 4, li: 0, parts: false, truth: true },
  },
];

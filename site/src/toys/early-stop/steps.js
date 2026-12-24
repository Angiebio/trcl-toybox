// steps.js · the guided tour of Toy 5.7, "Know When to Stop", as data.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// train, stop, keep, envelope, world, chart) and what to set on arrival (`set`: fresh starts the
// page's world over; auto turns on stopping by patience; pi is an index into world.js PATIENCES;
// train: k trains the world silently to patience k's stop, for the envelope step). A step with no
// `set` keeps going from where the last one left off. No preset trains with a patience that earns a
// field note, and notes count only for the learner's own moves (tests/early-stop.test.js).
//
// Philosophical: Siggy wants to keep practicing because practice keeps paying off, on practice.
// The quiz is the friend who says "that was your best; the rest is showing off."

export const SHOW_ALL = ["train", "stop", "keep", "envelope", "world", "chart"];

export const STEPS = [
  {
    id: "practice",
    title: "Practice makes perfect?",
    face: "happy",
    say: "My notebook has 30 checks of how lively I was. 20 are practice (the filled dots) and 10 are a quiz (the hollow ones) that my network never trains on. My network has 24 helpers, each bending the hour its own way, and it starts out as a flat line at my average. Every step nudges all of them to fit the practice dots a little better.",
    task: "Press Play. Watch my practice miss (purple) and my quiz miss (orange) in Fig. 2.",
    note: "Each mark along the bottom of Fig. 2 is ten times more steps than the last: 1, 10, 100, 1,000, 10,000. Training speeds up as it goes, so you don't wait all day.",
    show: ["train", "chart"],
    set: { fresh: true, auto: false, pi: 2 },
  },
  {
    id: "turn",
    title: "The quiz turns around",
    face: "puzzled",
    say: "Practice keeps getting better, step after step. The quiz got better for a while too, and then it turned around. Late in training my curve bends toward single practice dots, wobbles and all, and that makes it worse at checks it never practiced on.",
    task: "Let it play to the end, 50,000 steps. The green ring in Fig. 2 marks the quiz's best so far.",
    show: ["train", "chart"],
  },
  {
    id: "rule",
    title: "A rule for stopping",
    face: "happy",
    say: "Stopping at the very best moment takes hindsight. Here's a rule that doesn't: I check my quiz every 10 steps and keep a copy of the best curve so far. When the quiz hasn't beaten that best for a while, I stop and keep the copy. How long 'a while' is, counted in checks, is my patience.",
    task: "Set patience to 1 check, then press Play. Where do I stop?",
    show: ["train", "stop", "keep", "chart"],
    set: { fresh: true, auto: true, pi: 2 },
  },
  {
    id: "patience",
    title: "Patience",
    face: "amazed",
    say: "Real quiz curves wobble. Lutz Prechelt, who compared stopping rules in 1998, showed a real one with 16 dips before it truly turned around. More patience rides out the wobbles, at the price of training longer.",
    task: "Set patience to 30 checks and press Play from the start.",
    show: ["train", "stop", "keep", "chart"],
    set: { fresh: true, auto: true, pi: 2 },
  },
  {
    id: "honest",
    title: "Is the quiz score honest now?",
    face: "puzzled",
    say: "I've stopped with patience 30 and kept my best curve. But my quiz chose which moment to keep: of all the moments I checked, I kept the one where the quiz looked best, partly by luck. So the quiz score of the kept curve flatters it. The sealed envelope's 20 checks played no part in choosing. That's my honest score.",
    task: "Press Open the envelope, and compare it with the quiz.",
    note: "Opening it also shows something nobody gets in real life: the curve's real miss on brand-new checks, worked out from my true rhythm.",
    show: ["train", "stop", "keep", "envelope", "chart"],
    set: { train: 3 },
  },
  {
    id: "worlds",
    title: "Every world wobbles differently",
    face: "happy",
    say: "One world is one story. In some, the quiz bottoms out early; in others it dips, rises and dips again. Over 200 made-up worlds, patience 30 usually kept exactly the same curve as patience 3, but when they differed, patience 30's was usually the better one. It never stopped sooner, so it always cost at least as many steps.",
    task: "Press New world a few times. Race patience 3 against patience 30.",
    note: "Prechelt's own count, over 1,296 training runs: waiting longer bought about 4% better results for about 4 times the training.",
    show: SHOW_ALL,
    set: { fresh: true, auto: true, pi: 2 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Four field notes: overtrain me on purpose, catch an impatient stop, make a patient one, and open the envelope only after stopping.",
    task: "Use the controls yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { fresh: true, auto: false, pi: 2 },
  },
];

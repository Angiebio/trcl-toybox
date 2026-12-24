// steps.js · the guided tour of Toy 5.2, "Hide Some Answers", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (Gemini's review): step 6 opens the envelope at the turns' pick, wiggle 6, the curve step 5
//   just chose, not at an underfit 4 (from 4, peeking looked like it found a better curve); it asks
//   the learner to note the honest numbers first, and says why peeks use 30 checks at a time. "The
//   lowest average" is "the lowest all-turns miss" (it pools all 40 quiz misses).
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// wiggle, mode, chart, envelope, peek) and what to set on arrival (`set`: degree is the wiggle; mode
// is "all", "quiz" or "turns"; quiz and folds are shuffle numbers; open opens the envelope as a
// preset, which never earns the honest note). Every step starts from the page's world and envelope
// 1 with no peeks. No preset sets the wiggle the quiz or the turns would pick before the learner has
// found it (step 6 opens at the turns' pick on purpose, after step 5 asked for it; a preset never
// earns the honest note), and field notes count only for what the learner does (tests check).
//
// Philosophical: Siggy invents hold-out testing for herself, finds its weak spot (luck), fixes it
// (taking turns), and then, given a sealed envelope, does what everyone is tempted to do.

export const SHOW_ALL = ["wiggle", "mode", "chart", "envelope", "peek"];

export const STEPS = [
  {
    id: "notebook",
    title: "Siggy's notebook",
    face: "happy",
    say: "Here's my notebook: 40 checks on how lively I was, from the same made-up rhythm as last time. My lab partner also sealed 20 more checks in an envelope. My plan: choose my curve's wiggle using only the notebook, then open the envelope once to see how I really did.",
    task: "Move the wiggle. With every dot in practice, the practice miss never goes up (Fig. 2). So how can I choose?",
    note: "Each dot is how lively I was at one hour; the orange curve is my guess. If it guesses 4 and I scored 6, that's a miss of 2. The typical miss combines them all, counting big misses extra. Lower is better.",
    show: ["wiggle", "chart"],
    set: { degree: 1, mode: "all" },
  },
  {
    id: "quiz",
    title: "Hide some answers",
    face: "amazed",
    say: "Idea! I'll hide a quarter of my own notebook from my curve. The 10 hollow dots are my quiz: the curve practices on the other 30 and never sees them. Now the quiz miss can tell me when I've wiggled too far.",
    task: "Find the wiggle with the lowest quiz miss in Fig. 2, and set it.",
    show: ["wiggle", "mode", "chart"],
    set: { degree: 2, mode: "quiz", quiz: 1 },
  },
  {
    id: "luck",
    title: "The luck of the draw",
    face: "puzzled",
    say: "Hmm. Which ten checks landed in my quiz was pure luck. If I'd hidden a different ten, would I still pick the same wiggle?",
    task: "Press Reshuffle a few times. Watch where the quiz line in Fig. 2 bottoms out. Does it stay put?",
    show: ["wiggle", "mode", "chart"],
    set: { degree: 3, mode: "quiz", quiz: 1 },
  },
  {
    id: "turns",
    title: "Take turns",
    face: "happy",
    say: "Fairer: take turns. I deal my notebook into five groups of 8 (the five shapes). Each group sits out once as the quiz while the curve practices on the other 32, and then I put all 40 quiz misses together into one typical miss. Every check gets quizzed exactly once, so one unlucky group can't decide alone.",
    task: "Slide Turn from 1 to 5 to watch each group sit out. Then find the wiggle with the lowest all-turns miss.",
    note: "This is k-fold cross-validation, with k = 5. When you've chosen, the final curve practices on all 40 checks.",
    show: ["wiggle", "mode", "chart"],
    set: { degree: 2, mode: "turns", folds: 1 },
  },
  {
    id: "envelope",
    title: "The sealed envelope",
    face: "happy",
    say: "Now the envelope: 20 checks that played no part in choosing. I'll choose my wiggle with the turns first, then open it, once. Whatever it says is an honest score for the curve I chose.",
    task: "Set the wiggle the turns pick, then press Open the envelope.",
    note: "When you open it, the toy also shows something nobody sees in real life: the curve's real miss on new checks, worked out from my true rhythm.",
    show: ["wiggle", "mode", "chart", "envelope"],
    set: { degree: 3, mode: "turns", folds: 1 },
  },
  {
    id: "peek",
    title: "Just one more peek",
    face: "amazed",
    say: "It's open now, at the turns' pick, and it's so tempting. What if I tried lots of curves, different wiggles practiced on different handfuls of my notebook (30 checks at a time, so there are plenty of curves to try), and kept whichever one the envelope likes best? Each peek, my favorite's envelope score can only get better...",
    task: "First note wiggle 6's two numbers under the envelope. Then press Peek 10 more twice. In Fig. 3, watch my favorite's envelope score (gold) against its real miss on new checks (green). Which way did each move?",
    show: ["wiggle", "chart", "envelope", "peek"],
    set: { degree: 6, mode: "turns", folds: 1, open: true },
  },
  {
    id: "why",
    title: "The envelope stopped being a test",
    face: "puzzled",
    say: "The envelope's checks didn't change; I did. My curves still learned only from the notebook, but I used the envelope to pick a winner, so it became one more quiz, and a winner's quiz score flatters it. The cure is checks that played no part in choosing: a fresh envelope. Real labs slip too. When we built Toy 1.9, a bug meant we saw its test score twice before we fixed it, and we wrote that down.",
    task: "Press Seal a new envelope, choose with the turns again, and open it once.",
    show: ["wiggle", "mode", "chart", "envelope", "peek"],
    set: { degree: 2, mode: "turns", folds: 1 },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes: a quiz pick, the luck of the draw, an honest score from the envelope, and peeking caught flattering.",
    task: "Use the wiggle, the quiz, the turns and the envelope yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { degree: 1, mode: "quiz", quiz: 1, folds: 1 },
  },
];

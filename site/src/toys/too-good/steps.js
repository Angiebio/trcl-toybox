// steps.js · the guided tour of Toy 5.1, "Too Good to Be True", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (Gemini's review): step 1 says the curve only practices on the filled dots; sliding refits
//   the faint days too, and step 6 says so; the average curve is "the dotted purple curve", not
//   "the purple dots" (the practice dots are purple dots).
//
// Practical: each step says what Siggy says, what to try, which parts of the bench show (`show`:
// wiggle, dots, days, chart, bv) and what to set on arrival (`set`: degree is the wiggle; truth
// shows her real rhythm and the average of every possible day). Every step goes back to day 1 at
// the usual hours with no faint days on the paper. Field notes count only for settings the learner
// makes after a step's preset (tests/too-good.test.js checks no preset earns one).
// Every claim in the narration is checked against day 1's numbers by the tests.
//
// Philosophical: Siggy is a scientist who gets fooled by her own best result. She is thrilled by a
// perfect score for exactly one beat, and then she looks at the dots she couldn't see.

import { RULES } from "./world.js";

export const SHOW_ALL = ["wiggle", "dots", "days", "chart", "bv"];

export const STEPS = [
  {
    id: "log",
    title: "Siggy's busy day",
    face: "happy",
    say: "I'm studying my own zoomies! Each filled dot is a check on how lively I was at that hour, from 0 (very quiet) to 10 (bouncing off the walls). The hollow dots are checks my lab partner kept hidden from me: the curve only ever practices on the filled ones. I want a curve that guesses my liveliness at any hour, so the hidden dots are the real test.",
    task: "Move the wiggle slider and watch both misses under the chart: practice (the filled dots) and hidden (the hollow ones).",
    note: "A miss is how far the curve is from a dot: if the curve guesses 7 and I scored 4, that's a miss of 3. The typical miss combines all of them, counting big misses extra (it's the square root of the average squared miss). Lower is better.",
    show: ["wiggle"],
    set: { degree: 0 },
  },
  {
    id: "stiff",
    title: "Too stiff",
    face: "puzzled",
    say: "A straight line can only tilt. It slices right through my dawn and dusk peaks. It misses the practice dots about as badly as the hidden ones: it isn't memorizing anything, it just can't make the shape.",
    task: "Try wiggles 1, 2 and 3. Can any of them make two humps?",
    note: `To make two humps with a dip between, a curve has to turn around three times. A wiggle of 2 can bend once, 3 twice, 4 three times, so it takes a wiggle of 4 or more. That's why the field note counts ${RULES.stiff} or less as too stiff.`,
    show: ["wiggle"],
    set: { degree: 1 },
  },
  {
    id: "bend",
    title: "Bendy enough",
    face: "happy",
    say: "At a wiggle of 4 the curve can finally turn three times, and both misses drop. A bit more wiggle and it follows my morning and evening peaks nicely.",
    task: "Slide up from 4, one notch at a time. Where does the hidden miss stop getting better?",
    show: ["wiggle"],
    set: { degree: 4 },
  },
  {
    id: "perfect",
    title: "Too good to be true",
    face: "amazed",
    say: "Wiggle 11! My practice miss is 0.00: the curve goes through every single practice dot. Perfect! ...But look at the hidden dots. Between my checks it swoops off the paper, and it misses the hidden dots worse than my flat line from step 1 did. Hitting every dot means it copied my day's wobble too, and the wobble won't be there tomorrow.",
    task: "Drag one practice dot up or down a little. Watch how far the curve swings. (Or tap the paper to add a dot.)",
    note: "With 12 practice dots, a wiggle of 11 has exactly enough freedom to hit all 12. That's not a sign it's right; it's a sign it can hit anything.",
    show: ["wiggle", "dots"],
    set: { degree: 11 },
  },
  {
    id: "chart",
    title: "The practice score can't tell",
    face: "puzzled",
    say: "Here's every wiggle at once (Fig. 2). The practice miss never goes up: a wigglier curve can always copy the one before it, and then some. The hidden miss zigzags down as the curve learns my two humps, has a low spot, then climbs and shoots up at the end. If I only looked at practice, I'd always wiggle more.",
    task: "Find the wiggle where the hidden line in Fig. 2 is lowest. Is it the one with the best practice score?",
    note: "Careful: once I use the hidden dots to pick my wiggle, they stop being a fair final test. They've become a quiz, and the winner's score flatters it a little. Toy 5.2 is about exactly that.",
    show: ["wiggle", "dots", "chart"],
    set: { degree: 3 },
  },
  {
    id: "days",
    title: "Another day, another curve",
    face: "amazed",
    say: "What if I checked myself again tomorrow, at the very same times? Same rhythm, different wobble. Each New day gives me fresh dots and a fresh curve, and the faint lines are the days before.",
    task: "At wiggle 1, press New day five times. Then slide to 10, which refits those same days. Which curves agree with each other, and which go their own way?",
    show: ["wiggle", "days", "chart"],
    set: { degree: 1 },
  },
  {
    id: "bias",
    title: "Bias and variance",
    face: "happy",
    say: "Now you can see my real rhythm (green dashes), which only the toy knows, and the dotted purple curve: my average curve over every possible day. How far that average sits from my rhythm is bias: a stiff curve's average misses my humps. How far one day's curve strays from the average is variance. Fig. 3 adds them up, with my wobble, as squared misses.",
    task: "Set wiggle 3, then 8. Watch the dotted purple curve move toward my rhythm while the orange part of Fig. 3, the day-to-day spread, grows.",
    note: "Fig. 3 is worked out exactly from the toy's rule for making days, not estimated from a few days.",
    show: ["wiggle", "days", "bv"],
    set: { degree: 3, truth: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes: a perfect practice score, a curve too stiff for two humps, the sweet spot for the hidden dots, and five days stiff next to five days wild.",
    task: "Your own moves count, even during the tour; the tour's own settings don't. For the days: set a wiggle of 3 or less, add five days, then slide to 9 or more.",
    show: SHOW_ALL,
    set: { degree: 1 },
  },
];

// steps.js · the guided tour of Toy 5.1, "Too Good to Be True", as data.
// v0.1 · 23DEC2026 · Flame Johnson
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
    say: "I'm studying my own zoomies! Each filled dot is a check on how lively I was at that hour, from 0 (fast asleep) to 10 (bouncing off the walls). The hollow dots are checks my lab partner kept hidden from me. I want a curve that guesses my liveliness at any hour, so the hidden dots are the real test.",
    task: "Move the wiggle slider and watch both misses under the chart: practice (the filled dots) and hidden (the hollow ones).",
    note: "A miss is how far the curve is from a dot. The typical miss averages them all (the square root of the average squared miss), in liveliness points.",
    show: ["wiggle"],
    set: { degree: 0 },
  },
  {
    id: "stiff",
    title: "Too stiff",
    face: "puzzled",
    say: "A straight line can only tilt. It slices right through my dawn and dusk peaks. It misses the practice dots about as badly as the hidden ones: it isn't memorizing anything, it just can't make the shape.",
    task: "Try wiggles 1, 2 and 3. Can any of them make two humps?",
    note: `To make two humps with a dip between, a curve has to turn around three times. A curve with a wiggle of d can turn at most d − 1 times, so it takes a wiggle of 4 or more. That's why the field note counts ${RULES.stiff} or less as too stiff.`,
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
    say: "Wiggle 11! My practice miss is 0.00: the curve goes through every single practice dot. Perfect! ...But look at the hidden dots. Between my checks it swoops off the paper, and it misses the hidden dots worse than my flat line from step 1 did. It learned my day's wobble, not my rhythm.",
    task: "Drag one practice dot up or down a little. Watch how far the curve swings. (Or tap the paper to add a dot.)",
    note: "With 12 practice dots, a wiggle of 11 has exactly enough freedom to hit all 12. That's not a sign it's right; it's a sign it can hit anything.",
    show: ["wiggle", "dots"],
    set: { degree: 11 },
  },
  {
    id: "chart",
    title: "The practice score can't tell",
    face: "puzzled",
    say: "Here's every wiggle at once (Fig. 2). The practice miss only ever goes down: a wigglier curve can always copy the one before it, and then some. The hidden miss falls as the curve learns my two humps, bottoms out, then climbs, and shoots up at the end. If I only looked at practice, I'd always wiggle more.",
    task: "Find the wiggle where the hidden line in Fig. 2 is lowest. Is it the one with the best practice score?",
    show: ["wiggle", "dots", "chart"],
    set: { degree: 3 },
  },
  {
    id: "days",
    title: "Another day, another curve",
    face: "amazed",
    say: "What if I checked myself again tomorrow, at the very same times? Same rhythm, different wobble. Each New day gives me fresh dots and a fresh curve, and the faint lines are the days before.",
    task: "At wiggle 1, press New day five times. Then slide to 10. Which curves agree with each other, and which go their own way?",
    show: ["wiggle", "days", "chart"],
    set: { degree: 1 },
  },
  {
    id: "bias",
    title: "Bias and variance",
    face: "happy",
    say: "Now you can see my real rhythm (green dashes), which only the toy knows, and the purple dots: my average curve over every possible day. A stiff curve is wrong the same way every day: that's bias. A wigglier curve is closer on average, but any one day's curve jumps around: that's variance. Fig. 3 adds them up.",
    task: "Set wiggle 3, then 8. Watch the purple dots move toward my rhythm while the orange part of Fig. 3, the day-to-day spread, grows.",
    note: "Fig. 3 is worked out exactly from the toy's rule for making days, not estimated from a few days.",
    show: ["wiggle", "days", "bv"],
    set: { degree: 3, truth: true },
  },
  {
    id: "challenge",
    title: "Your turn",
    face: "happy",
    say: "Fill in my four field notes: a perfect practice score, a curve too stiff for two humps, the sweet spot for the hidden dots, and five days stiff next to five days wild.",
    task: "Use the wiggle slider, the dots and New day yourself. The notes under the paper tick themselves.",
    show: SHOW_ALL,
    set: { degree: 1 },
  },
];

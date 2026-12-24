// steps.js · the guided tour of Toy 10.2, "Neighborhood Watch", as data.
// v0.2 · 24DEC2026 · Flame Johnson (graph builder)
//   v0.2 (reviews/graph-conv-v1/): reaching a member isn't the same as giving it a guess; an average
//   divides by the listener's friends only; step 5 compares two voices at member 32; step 6 moves
//   halfway each round (weights 0.5), so the scores really do settle, and lands on round 13.
//
// Practical: `show` reveals parts of the bench (rounds, check, reveal, how, member, jobs); `set`
// puts it back to a known place: which two members are revealed, how messages count (add up,
// average, GCN), the two dials, round 0, the map showing guesses, and the member whose panel is
// open. No preset does a job (tests/graph-conv.test.js checks, for every round up to 100), and jobs
// count only from the learner's own moves, in the last step or free play. Every number Siggy says
// at a preset is computed in guide.js facts() and checked at build time.
//
// Philosophical: these were real people. Siggy says so once, plainly, and then treats them the way
// the field always has: by number, with the two pseudonyms Zachary gave the leaders.

export const SHOW_ALL = ["rounds", "check", "reveal", "how", "member", "jobs"];
export const BASE = { revealed: [0, 33], how: "sum", self: 1, friend: 1, view: "guess", picked: 0 };

export const STEPS = [
  {
    id: "reveal",
    title: "Two clues, 32 guesses",
    face: "happy",
    say: "This is a real friendship map: a university karate club that the anthropologist Wayne Zachary watched from 1970 to 1972. A line means two members spent time together outside the club. The club split in two after a dispute between the instructor, Mr. Hi (member 1), and the president, John A. (member 34): Zachary's made-up names for them. I'll reveal which side just those two took: Mr. Hi scores +1, John A. −1, everyone else 0. Each round, every member, the two revealed included, adds its friends' scores to its own.",
    task: "Press One round. A score above 0 guesses Mr. Hi's club (purple), below 0 the officers' club (orange), and exactly 0 is a tie (=). Who gets a guess?",
    show: ["rounds"],
    set: { ...BASE },
  },
  {
    id: "check",
    title: "How far do two clues travel?",
    face: "amazed",
    say: "Each round crosses one friendship (one hop): after one round only the leaders' friends have heard, and after two rounds every member is within two friendships of Mr. Hi or John A. Being reached isn't the same as getting a guess, because a +1 and a −1 can cancel, but with these two clues everyone has a guess by round 2. Zachary recorded which club each member really joined, so we can check every guess. A ✗ marks a wrong one.",
    task: "Press One round twice. How many of the 32 are right? Then switch the map to The real clubs and compare.",
    show: ["rounds", "check"],
    set: { ...BASE },
  },
  {
    id: "loud",
    title: "One loud voice",
    face: "puzzled",
    say: "Now reveal member 25 for the officers instead of John A. Member 25 has 3 friends; Mr. Hi has 16. Adding up lets the popular member's side swallow the club: his +1 reaches 16 members in the first round, and their totals feed everyone they know. Watch the biggest score balloon, too: a member with many friends adds up many numbers.",
    task: "Press One round a few times. What's the most you can get right? How big is the biggest score by round 5?",
    show: ["rounds", "check", "reveal", "member"],
    set: { ...BASE, revealed: [0, 24], picked: 24 },
  },
  {
    id: "average",
    title: "Average instead?",
    face: "puzzled",
    say: "GraphSAGE (2017) can average the friends' scores instead of adding them, so a member with 16 friends doesn't get a sixteen-times bigger total than a member with one. It keeps one weight for a member's own score and another for its friends': the two dials, which you set by hand (a trained network learns its weights from examples). But averaging divides each message by how many friends the listener has, and makes no adjustment for how popular the speaker is.",
    task: "Run some rounds and try the two dials. Can averaging get past 21 of 32 with these two revealed?",
    show: ["rounds", "check", "reveal", "how", "member"],
    set: { ...BASE, revealed: [0, 24], how: "mean", picked: 24 },
  },
  {
    id: "gcn",
    title: "Turn down the popular voices",
    face: "amazed",
    say: "Thomas Kipf and Max Welling's graph convolution (2017) counts each member as one more of its own friends, then divides every message by the square root of both members' friend counts (each plus one). A message from a member with 16 friends gets divided by more than a message from a member with 3, so popular voices are turned down. It has just one weight, shared by a member and its friends. Here Mr. Hi faces member 26, another quiet officer with 3 friends.",
    task: "Member 32 is friends with both clues. In the panel, how much does Mr. Hi's message count for member 32, and how much does member 26's? Switch between Add them up, Average and the GCN and compare.",
    show: ["rounds", "check", "reveal", "how", "member"],
    set: { ...BASE, revealed: [0, 25], how: "gcn", picked: 31 },
  },
  {
    id: "long",
    title: "Talking too long, again",
    face: "puzzled",
    say: "Mix for too many rounds and everyone's scores blend together: over-smoothing (Toy 10.1 has more). With Mr. Hi and John A. revealed, each member now moves halfway toward its friends' average every round (both weights 0.5). The guesses are great by round 2. Keep going and every score heads for the same tiny number, −0.0064, slightly orange because John A. has 17 friends to Mr. Hi's 16, until Mr. Hi's whole club gets the wrong guess. More rounds aren't always better. (Every step starts again at round 0.)",
    task: "Press 10 rounds once, then One round at a time until the count of right guesses drops. Then jump ahead with 10 rounds to round 80.",
    show: ["rounds", "check", "reveal", "how"],
    set: { ...BASE, how: "mean", self: 0.5, friend: 0.5 },
  },
  {
    id: "jobs",
    title: "Your turn: three jobs",
    face: "happy",
    say: "From here on, your finds count. Within earshot: reveal two members, neither Mr. Hi nor John A., so that everyone has heard from one of them by round 2. Quiet the crowd: with Mr. Hi and member 25 revealed, get at least 28 of the other 32 right. Perfect score: reveal any two members, one from each club, and get all 32 right.",
    task: "Pick the two revealed members in the panel (or tap a member and reveal it). The tracker under the map ticks each job.",
    show: SHOW_ALL,
    set: { ...BASE },
  },
];

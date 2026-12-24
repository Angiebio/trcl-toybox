// steps.js · the guided tour of Toy 8.2, "Guess the Next Letter", as data.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (GPT's and Gemini's reviews): periods, not full stops; a share is a bet, not a score; the memory changes, the
//   weights stay put; bits from 0 (sure and right) to 4.81 (blind), and why a miss can cost more or less; hot and cold
//   said plainly; the copy meter compares exact wording over the first 150 symbols, and claims no originality; "in our
//   tries", not "never"; repeats, not loops.
//
// Practical: makeSteps(N) builds the tour from N, the numbers world.js's pageNumbers() computes (the page computes
// them once at build time and hands them to the bench as JSON, so a phone never runs a thousand writings). Each step
// is { id, title, face, say, task, note?, show, set }. `set` holds the bench's mode ("guess", "read" or "write"),
// the story in the game (passage, a key from PASSAGES), the words on the tape in read mode (text), the symbol to
// look at (look), and the writing's start, temperature and seed. `show` reveals the bench a few controls at a time:
// "keys" (the game), "type" (the words box), "stories" (put a story on the tape), "look" (one symbol up close),
// "shares", "surprise" (the row of bits), "write", "written", "mode" (the switch) and "challenge" (the tracker).
// tests/next-letter.test.js holds every number Siggy says to the bench.
//
// Philosophical: Siggy starts by playing against her model, and ends by catching it out. In between she opens it up
// and finds the plainest machine: a memory carried letter to letter, and a bet on the next one.

import { PASSAGES, START, LOOP, NEW_WORD_MIN, GAME_MIN, SURE, TORN, WRITE_LENGTH } from "./world.js";
import { shareNum, bitsNum } from "../../widgets/tape/lettertape.js";

export const SHOW_ALL = ["mode", "keys", "type", "stories", "look", "shares", "surprise", "write", "written", "challenge"];
export const DEMO = "siggy found a red ball.";
const pct = (v) => `${Math.round(v * 100)}%`;
const two = (v) => v.toFixed(2);
const one = (v) => v.toFixed(1);
/** A share in Siggy's words: as the tape prints it, but "more than 0.99" instead of ">0.99". */
export const inWords = (p) => (p > 0.99 ? "more than 0.99" : shareNum(p));

export function makeSteps(N) {
  const old = PASSAGES.find((p) => p.key === "old1"), nu = PASSAGES.find((p) => p.key === "new1");
  const W = N.writing;
  return [
    {
      id: "guess",
      title: "Guess the next letter",
      face: "happy",
      say: `I wrote ${N.piles.learn + N.piles.validation + N.piles.test} little stories about my days in the lab, and a tiny model read ${N.piles.learn} of them, one letter at a time, until it got good at guessing what comes next. This story is one it has never read. Let's play: you guess the next letter, it guesses too, and then we see the real one. You go first, so its guess can't sway you. Spaces (shown as \u2423) and periods count as letters.`,
      task: "Guess the first 10 letters: tap a key below, or type. Who's ahead?",
      show: ["keys"],
      set: { mode: "guess", passage: "new1" },
    },
    {
      id: "memory",
      title: "It reads one letter at a time",
      face: "amazed",
      say: `Here's what's inside. It reads one symbol at a time, and under each one is its memory after reading it: ${N.units} numbers, drawn as a little grid, warm above zero and cool below. The memory is carried from each letter to the next, and it's all the model knows about what came before. Look at "siggy": after the first g, its favorite for the next letter is another g (${inWords(N.afterSig.p)}). After the second g, it's y (${inWords(N.afterSigg.p)}). Same letter, different memory, different guess.`,
      task: "Tap the two g's on the tape (or slide to them) and compare the guesses under them.",
      note: "While you play, the memory changes with every letter, but the weights it learned in training stay put. We haven't worked out what any one square tracks, so read the grid as a whole.",
      show: ["look"],
      set: { mode: "read", text: DEMO, look: 3 },
    },
    {
      id: "shares",
      title: "Shares, not just one guess",
      face: "puzzled",
      say: `Under each letter the tape shows only its favorite. Really it shares its belief out over all 28 symbols, and the shares add up to 1 (softmax, from Toy 1.5). After "sigg" it gives y ${inWords(N.afterSigg.p)}. After "siggy" and a space it's torn: its favorite, ${N.afterSiggySpace.c}, gets only ${shareNum(N.afterSiggySpace.p)}. A share is its bet, not a promise. Still, on the stories it never read, when its favorite had 0.9 or more, it was right ${N.test.sure90.right} times out of ${N.test.sure90.letters}.`,
      task: "Type your own words in the box. Where is it nearly sure? Where is it torn?",
      show: ["look", "type", "shares"],
      set: { mode: "read", text: DEMO, look: 6 },
    },
    {
      id: "surprise",
      title: "Surprise, counted in bits",
      face: "amazed",
      say: `When the real letter comes, I count how surprised it was, in bits: a share of 1/2 costs 1 bit, 1/4 costs 2, 1/64 costs 6, and a sure, right bet costs 0. So two misses aren't equal, and training is just making the average, its bits per letter, small on the stories it reads (guessing blind would cost ${(Math.log2(28)).toFixed(2)}). On the ${N.piles.learn} it studied it averages ${two(N.learn.bits)} bits, with its favorite right ${pct(N.learn.right / N.learn.letters)} of the time. On the ${N.piles.test} it never read: ${two(N.test.bits)} bits, ${pct(N.test.right / N.test.letters)} right. It knows its own stories best.`,
      task: `This is studied story A, "${old.title}". Put new story 1, "${nu.title}", on the tape and compare the bits and the right guesses.`,
      note: `Word starts are its hardest letters: on the new stories it got ${pct(N.test.wordStarts.right / N.test.wordStarts.letters)} of them right, against ${pct(N.test.insideWords.right / N.test.insideWords.letters)} of letters inside words.`,
      show: ["look", "type", "stories", "shares", "surprise"],
      set: { mode: "read", text: old.text, look: 1 },
    },
    {
      id: "write",
      title: "Let it write",
      face: "happy",
      say: `It can write, too: it guesses, rolls the dice to pick a symbol by its shares (the dart on a ruler, from Toy 12.3), reads what it picked, and goes again. The temperature dial reshapes the shares before each roll: below 1 (cold) the big shares get bigger, above 1 (hot) they even out. Cold, it plays safe until it goes around in circles: at 0.2, ${pct(W.t02.loops)} of its writings say a stretch of ${LOOP} letters twice. At 1, the shares just as it learned them, ${pct(W.t1.newShare)} of its words are words it never read.`,
      task: "Turn the temperature down to 0.2, then up to 1 and 1.5. Watch the words.",
      show: ["write", "written", "look", "shares"],
      set: { mode: "write", start: START, temperature: 0.5, seed: 1 },
    },
    {
      id: "copy",
      title: "Copied, or new?",
      face: "puzzled",
      say: `Did it copy my stories? The copy meter looks up every stretch of its writing in the ${N.piles.learn} stories it studied. At 0.5, over ${W.t05.seeds} writings of ${WRITE_LENGTH} symbols, its longest exact match averaged ${one(W.t05.meanLongest)} letters, and ${pct(W.t05.newShare)} of its words were new to it. The first ${WRITE_LENGTH} symbols of my ${N.hand.stories} stories it never studied match ${one(N.hand.meanLongest)} letters on average, with ${pct(N.hand.newShare)} new words. So by the meter, its writing and mine share about as much exact wording with the old stories. Read them both aloud, though: whose makes more sense?`,
      task: "Write with a few different dice (New dice). Find the copied stretch, underlined in green, and the words it made up, dotted.",
      note: `It didn't recite a story in our tries: started on the opening words of ${N.recite.stories} stories it studied, at cold temperatures, its longest exact match in ${N.recite.writings} writings was ${N.recite.maxLongest} letters (a story is 300 or more). Big language models can recite long passages; this one is too small to hold a story.`,
      show: ["write", "written", "look", "shares"],
      set: { mode: "write", start: START, temperature: 0.5, seed: 1 },
    },
    {
      id: "challenge",
      title: "Your turn: four things to find",
      face: "happy",
      say: `Four things to find, with your own hands. Beat my model at the guessing game on a story it never read (${GAME_MIN} letters or more). In words you type yourself, find a place where it's nearly sure (a share of ${two(SURE)} or more) and one where it's torn (its favorite gets less than ${two(TORN)}). Catch it repeating itself (a stretch of ${LOOP} letters said twice). And catch it inventing a word of ${NEW_WORD_MIN} letters or more that it never read.`,
      task: "Find all four. The tracker under the tape counts them; switch between Guess, Read and Write above the controls.",
      show: SHOW_ALL,
      set: { mode: "guess", passage: "new2" },
    },
  ];
}

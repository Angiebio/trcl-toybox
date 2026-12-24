// steps.js · the guided tour of Toy 8.2, "Guess the Next Letter", as data.
// v0.1 · 24DEC2026 · Flame Johnson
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

import { PASSAGES, START, LOOP, NEW_WORD_MIN, GAME_MIN, SURE, TORN } from "./world.js";
import { shareNum, bitsNum } from "../../widgets/tape/lettertape.js";

export const SHOW_ALL = ["mode", "keys", "type", "stories", "look", "shares", "surprise", "write", "written", "challenge"];
export const DEMO = "siggy found a red ball.";
const pct = (v) => `${Math.round(v * 100)}%`;
const two = (v) => v.toFixed(2);
const one = (v) => v.toFixed(1);

export function makeSteps(N) {
  const old = PASSAGES.find((p) => p.key === "old1"), nu = PASSAGES.find((p) => p.key === "new1");
  const W = N.writing;
  return [
    {
      id: "guess",
      title: "Guess the next letter",
      face: "happy",
      say: `I wrote ${N.piles.learn + N.piles.validation + N.piles.test} little stories about my days in the lab, and a tiny model read ${N.piles.learn} of them, one letter at a time, until it got good at guessing what comes next. This story is one it has never read. Let's play: you guess the next letter, it guesses too, and then we see the real one. You go first, so its guess can't sway you. Spaces and full stops count as letters.`,
      task: "Guess the first 10 letters: tap a key below, or type. Who's ahead?",
      show: ["keys"],
      set: { mode: "guess", passage: "new1" },
    },
    {
      id: "memory",
      title: "It reads one letter at a time",
      face: "amazed",
      say: `Here's what's inside. It reads one symbol at a time, and under each one is its memory after reading it: ${N.units} numbers, drawn as a little grid, warm above zero and cool below. The memory is carried from each letter to the next, and it's all the model knows about what came before. Look at "siggy": after the first g, its favorite for the next letter is another g (${shareNum(N.afterSig.p)}). After the second g, it's y (${shareNum(N.afterSigg.p)}). Same letter, different memory, different guess.`,
      task: "Tap the two g's on the tape (or slide to them) and compare the guesses under them.",
      note: "No single number in the memory means anything on its own. What matters is that it changes with every letter, and carries on.",
      show: ["look"],
      set: { mode: "read", text: DEMO, look: 3 },
    },
    {
      id: "shares",
      title: "Shares, not just one guess",
      face: "puzzled",
      say: `Under each letter the tape shows only its favorite. Really it shares its belief out over all 28 symbols, and the shares add up to 1 (softmax, from Toy 1.5). After "sigg" it gives y ${shareNum(N.afterSigg.p)}. After "siggy" and a space it's torn: its favorite, ${N.afterSiggySpace.c}, gets only ${shareNum(N.afterSiggySpace.p)}. A share is a score, not a promise. Still, on the stories it never read, when its favorite had 0.9 or more, it was right ${N.test.sure90.right} times out of ${N.test.sure90.letters}.`,
      task: "Type your own words in the box. Where is it nearly sure? Where is it torn?",
      show: ["look", "type", "shares"],
      set: { mode: "read", text: DEMO, look: 6 },
    },
    {
      id: "surprise",
      title: "Surprise, counted in bits",
      face: "amazed",
      say: `When the real letter comes, I count how surprised it was, in bits: a letter it gave a share of 1/2 costs 1 bit, 1/4 costs 2 bits, 1/8 costs 3. Its average is the bits per letter, and training is nothing but making that number small on the stories it reads. On the ${N.piles.learn} it studied it averages ${two(N.learn.bits)} bits, and its favorite is right ${pct(N.learn.right / N.learn.letters)} of the time. On the ${N.piles.test} it never read: ${two(N.test.bits)} bits, ${pct(N.test.right / N.test.letters)} right. It knows its own stories better than stories in general.`,
      task: `This is studied story A, "${old.title}". Put new story 1, "${nu.title}", on the tape and compare the bits and the right guesses.`,
      note: "Its biggest surprises come at the starts of words, where a new word could be almost anything.",
      show: ["look", "type", "stories", "shares", "surprise"],
      set: { mode: "read", text: old.text, look: 1 },
    },
    {
      id: "write",
      title: "Let it write",
      face: "happy",
      say: `It can write, too: it guesses, rolls the dice to pick a symbol by its shares (the dart on a ruler, from Toy 12.3), reads what it picked, and goes again. The temperature dial reshapes the shares before each roll. Turn it cold and it plays safe until it goes around in circles: at 0.2, ${pct(W.t02.loops)} of its writings say a stretch of ${LOOP} letters twice. Turn it to 1, the shares just as it learned them, and ${pct(W.t1.newShare)} of its words are words it never read.`,
      task: "Turn the temperature down to 0.2, then up to 1 and 1.5. Watch the words.",
      show: ["write", "written", "look", "shares"],
      set: { mode: "write", start: START, temperature: 0.5, seed: 1 },
    },
    {
      id: "copy",
      title: "Copied, or new?",
      face: "puzzled",
      say: `Did it copy my stories? The copy meter looks up every stretch of its writing in the ${N.piles.learn} stories it studied. At 0.5, over ${W.t05.seeds} writings, its longest copied stretch averaged ${one(W.t05.meanLongest)} letters, and ${pct(W.t05.newShare)} of its words were new to it. My own ${N.hand.stories} stories that it never read share ${one(N.hand.meanLongest)} letters on average with the ones it studied, and ${pct(N.hand.newShare)} of their words are new. So by the meter it's about as original as I am. Read it aloud, though: it's mostly my words and phrases, glued together, and it doesn't mean much.`,
      task: "Write with a few different dice (New dice). Find the copied stretch, underlined in green, and the words it made up, dotted.",
      note: `It never recites a whole story. Started on the opening words of ${N.recite.stories} stories it studied, at cold temperatures, the longest stretch it copied in ${N.recite.writings} writings was ${N.recite.maxLongest} letters.`,
      show: ["write", "written", "look", "shares"],
      set: { mode: "write", start: START, temperature: 0.5, seed: 1 },
    },
    {
      id: "challenge",
      title: "Your turn: four things to find",
      face: "happy",
      say: `Four things to find, with your own hands. Beat my model at the guessing game on a story it never read (${GAME_MIN} letters or more). In words you type yourself, find a place where it's nearly sure (a share of ${two(SURE)} or more) and one where it's torn (its favorite gets less than ${two(TORN)}). Catch it in a loop (a stretch of ${LOOP} letters said twice). And catch it inventing a word of ${NEW_WORD_MIN} letters or more that it never read.`,
      task: "Find all four. The tracker under the tape counts them; switch between Guess, Read and Write above the controls.",
      show: SHOW_ALL,
      set: { mode: "guess", passage: "new2" },
    },
  ];
}

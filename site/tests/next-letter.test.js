// tests/next-letter.test.js · the little model and every promise the "Guess the Next Letter" page makes.
// v0.2 · 24DEC2026 · Flame Johnson (v0.2: the reviews' corrections: >0.99, repeats beside the unseen stories, the
// same-context pair, the shortest story, every share on screen in Write at the writing temperature)
// Practical: the browser's forward pass against Python's on sealed stories; the model's shape and size; the stories
// and their three piles; the numbers model-facts.json recorded, recomputed here from the JavaScript model; the copy
// meter, the loop finder and the new-word finder against slow brute force; the challenge's rules (presets never
// pre-solve it, and every item can be found by hand); the tour's words against the bench; the AI-helper guide.
// Philosophical: the page says a 64-number memory beats a counter, that it doesn't recite its stories, and that a
// share is a score, not a promise. Each of those is a measurement, so each is a test that fails if it stops holding.

import { describe, expect, it } from "vitest";
import { read, step, guess, blank, write, surprise } from "../src/widgets/tape/charrnn.js";
import { shareNum, bitsNum, barNum } from "../src/widgets/tape/lettertape.js";
import weights from "../src/toys/next-letter/model-weights.json";
import facts from "../src/toys/next-letter/model-facts.json";
import heldout from "./fixtures/next-letter-heldout.json";
import {
  NET, ALPHABET, UNITS, STORIES, PILES, PASSAGES, LEARNED_TEXT, LEARNED_WORDS, clean, reading, favorite, pileNumbers,
  writeFrom, longestCopied, newWords, wholeWords, longestRepeat, sameLetterTwoGuesses, gameScore, judge, newProgress, done,
  solvedCount, pageNumbers, wordStart, insideWord, reduced, expand, GAME_MIN, SURE, TORN, LOOP, NEW_WORD_MIN, TEMPS, START, WRITE_LENGTH,
} from "../src/toys/next-letter/world.js";
import { makeSteps, SHOW_ALL, DEMO, inWords } from "../src/toys/next-letter/steps.js";
import { nextLetterGuide, GOAL } from "../src/toys/next-letter/guide.js";
import { agentsMd } from "../src/lib/agents.js";

const N = pageNumbers();
const STEPS = makeSteps(N);

describe("the model (charrnn.js) against the Python that trained it", () => {
  it("gives numpy's shares at every step of two sealed stories (120 symbols each)", () => {
    expect(heldout.cases).toHaveLength(2);
    for (const c of heldout.cases) {
      const r = read(NET, c.text);
      expect(r.guesses).toHaveLength(c.text.length + 1);
      c.shares.forEach((row, t) => row.forEach((v, k) => expect(r.guesses[t][k], `${c.title}, step ${t}, symbol ${k}`).toBeCloseTo(v, 5)));
    }
  });
  it("gives numpy's memory at four steps", () => {
    for (const c of heldout.cases) {
      const r = read(NET, c.text);
      for (const [t, mem] of Object.entries(c.memory)) mem.forEach((v, j) => expect(r.memory[+t][j]).toBeCloseTo(v, 5));
    }
  });
  it("the fixture's stories are sealed ones, never studied", () => {
    for (const c of heldout.cases) expect(facts.split.test).toContain(c.title);
  });
  it("is 28 symbols in, 64 memory numbers, 28 shares out: the parameter count the page states", () => {
    expect(ALPHABET).toBe("abcdefghijklmnopqrstuvwxyz .");
    expect(UNITS).toBe(64);
    expect([weights.Wxh.length, weights.Wxh[0].length, weights.Whh.length, weights.Whh[0].length, weights.Why.length, weights.Why[0].length, weights.bh.length, weights.by.length])
      .toEqual([64, 28, 64, 64, 28, 64, 64, 28]);
    expect(64 * 28 + 64 * 64 + 28 * 64 + 64 + 28).toBe(facts.model.parameters);
    expect(facts.model.hidden).toBe(64);
  });
  it("its weights have at most 3 decimals (what the page says the browser runs)", () => {
    for (const k of ["Wxh", "Whh", "Why"]) for (const row of weights[k]) for (const v of row) expect(Math.abs(v * 1000 - Math.round(v * 1000))).toBeLessThan(1e-6);
  });
  it("shares are all above 0 and add up to 1; memory stays between -1 and 1; unknown symbols fail loudly", () => {
    const r = read(NET, "siggy found a red ball.");
    for (const sh of r.guesses) {
      expect(sh.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
      for (const v of sh) expect(v).toBeGreaterThan(0);
    }
    for (const m of r.memory) for (const v of m) expect(Math.abs(v)).toBeLessThan(1);
    expect(() => step(NET, blank(NET), "Q")).toThrow(/doesn't know/);
  });
  it("the first guess comes from the blank memory alone: softmax of the output nudges", () => {
    const g = guess(NET, blank(NET));
    const e = NET.by.map((b) => Math.exp(b - Math.max(...NET.by))), s = e.reduce((a, b) => a + b, 0);
    g.forEach((v, k) => expect(v).toBeCloseTo(e[k] / s, 12));
  });
  it("surprise is -log2 of the share: 1/2 is 1 bit, 1/4 is 2, 1/8 is 3 (Siggy's examples)", () => {
    expect(surprise(0.5)).toBe(1); expect(surprise(0.25)).toBe(2); expect(surprise(0.125)).toBe(3);
  });
});

describe("the stories and the piles", () => {
  it("70 stories, all in the 28 symbols, split 59 / 5 / 6 exactly as the training recorded", () => {
    expect(STORIES).toHaveLength(70);
    for (const s of STORIES) expect([...s.text].every((c) => ALPHABET.includes(c)), s.title).toBe(true);
    const all = [...facts.split.learn, ...facts.split.validation, ...facts.split.test];
    expect(new Set(all).size).toBe(70);
    expect(all.sort()).toEqual(STORIES.map((s) => s.title).sort());
    expect([PILES.learn.length, PILES.validation.length, PILES.test.length]).toEqual([59, 5, 6]);
  });
  it("the symbol counts match what the Python counted", () => {
    expect(STORIES.reduce((a, s) => a + s.text.length, 0)).toBe(facts.symbols.all);
    expect(PILES.learn.reduce((a, s) => a + s.text.length, 0)).toBe(facts.symbols.learn);
    expect(PILES.test.reduce((a, s) => a + s.text.length, 0)).toBe(facts.symbols.test);
  });
  it("the game's new stories are the six sealed ones, and its studied ones were studied", () => {
    expect(PASSAGES.filter((p) => !p.seen).map((p) => p.title)).toEqual(facts.split.test);
    for (const p of PASSAGES.filter((q) => q.seen)) expect(facts.split.learn).toContain(p.title);
  });
});

describe("the numbers the page states", () => {
  it("recomputed in JavaScript, every pile matches the Python's bits and right guesses", () => {
    for (const k of ["learn", "validation", "test"]) {
      const js = pileNumbers(PILES[k]), py = facts.measured[k];
      expect(js.letters).toBe(py.letters);
      expect(js.bits).toBeCloseTo(py.bits, 3);
      expect(js.right).toBe(py.right);
      expect(js.wordStarts).toEqual(py.wordStarts);
      expect(js.insideWords).toEqual(py.insideWords);
    }
  });
  it("it beats the best counter (chosen on validation) on the sealed stories, in bits and in right guesses", () => {
    const best = facts.counters[String(facts.bestCounter)];
    expect(N.test.bits).toBeLessThan(best.test.bits);
    expect(N.test.right).toBeGreaterThan(best.test.right);
    // and the counter was chosen on validation, not on the sealed stories
    const byVal = Object.entries(facts.counters).sort((a, b) => a[1].validation.bits - b[1].validation.bits)[0][0];
    expect(byVal).toBe(String(facts.bestCounter));
  });
  it("studied stories are easier than new ones (the overfitting the page names)", () => {
    expect(N.learn.bits).toBeLessThan(N.validation.bits);
    expect(N.learn.right / N.learn.letters).toBeGreaterThan(N.test.right / N.test.letters);
  });
  it("the model's biggest weakness is the start of a word, as in Shannon's and Elman's papers", () => {
    expect(N.test.wordStarts.right / N.test.wordStarts.letters).toBeLessThan(N.test.insideWords.right / N.test.insideWords.letters);
    expect(N.big.wordStarts / N.big.letters).toBeGreaterThan(N.test.wordStarts.letters / N.test.letters);
  });
  it("when its favorite had 0.9 or more on new stories, it was right the number of times the page says", () => {
    expect(N.test.sure90.letters).toBeGreaterThan(100);
    expect(N.test.sure90.right / N.test.sure90.letters).toBeGreaterThan(0.9);
  });
  it("before any letter its favorite is the space, the most common symbol in what it studied", () => {
    expect(N.blank.c).toBe(" ");
    const counts = {};
    for (const c of LEARNED_TEXT) counts[c] = (counts[c] || 0) + 1;
    expect(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]).toBe(" ");
  });
  it("the uniform yardstick is log2 28", () => {
    expect(facts.uniformBits).toBeCloseTo(Math.log2(28), 4);
  });
  it("the training stopped at the step with the lowest validation bits", () => {
    const best = facts.curve.reduce((a, b) => (b.validation < a.validation ? b : a));
    expect(best.step).toBe(facts.model.bestStep);
  });
});

describe("writing, and the copy meter", () => {
  it("the same start, temperature and seed always write the same thing; another seed writes something else", () => {
    const a = writeFrom({ temperature: 0.7, seed: 5 }), b = writeFrom({ temperature: 0.7, seed: 5 }), c = writeFrom({ temperature: 0.7, seed: 6 });
    expect(a).toBe(b);
    expect(a).not.toBe(c);
    expect(a).toHaveLength(WRITE_LENGTH);
    expect([...a].every((ch) => ALPHABET.includes(ch))).toBe(true);
    expect(write(NET, START, { temperature: 0.7, seed: 5, length: 20 })).toBe(a.slice(0, 20));
  });
  it("longestCopied finds the true longest stretch (checked by brute force on writings)", () => {
    const brute = (t) => {
      let best = 0;
      for (let i = 0; i < t.length; i++) for (let j = i + 1; j <= t.length; j++) if (LEARNED_TEXT.includes(t.slice(i, j))) best = Math.max(best, j - i); else break;
      return best;
    };
    for (const [T, s] of [[0.3, 1], [1, 2], [1.5, 3]]) {
      const t = writeFrom({ temperature: T, seed: s }).slice(0, 80);
      const r = longestCopied(t);
      expect(r.length).toBe(brute(t));
      expect(LEARNED_TEXT.includes(r.piece)).toBe(true);
      expect(t.slice(r.at, r.at + r.length)).toBe(r.piece);
    }
    expect(longestCopied("xqzxqz").length).toBe(1);
  });
  it("longestRepeat finds a loop, and only one that starts after the first has finished", () => {
    expect(longestRepeat("and the wall and the wall")).toBe("and the wall");
    expect(longestRepeat("aaaa")).toBe("aa");
    expect(longestRepeat("abcdef")).toBe("");
    const brute = (t) => {
      let best = 0;
      for (let i = 0; i < t.length; i++) for (let L = 1; i + 2 * L <= t.length; L++) if (t.indexOf(t.slice(i, i + L), i + L) >= 0) best = Math.max(best, L);
      return best;
    };
    for (const s of [1, 2, 3, 4]) { const t = writeFrom({ temperature: 0.3, seed: s }); expect(longestRepeat(t).length).toBe(brute(t)); }
  });
  it("newWords counts whole words it never read, not a word cut off at the end or the start's own word", () => {
    expect(LEARNED_WORDS.has("siggy")).toBe(true);
    expect(newWords(" siggy zorbled the mous")).toEqual(["zorbled"]);
    expect(newWords("gy zorbled the")).toEqual(["zorbled"]);   // "gy" carries on from the start; "the" might go on
    expect(wholeWords(" siggy zorbled the mous")).toBe(3);
  });
  it("clean() makes typing readable: lowercase, ! ? as periods, other symbols skipped and counted", () => {
    expect(clean("Siggy, the CAT!")).toEqual({ text: "siggy the cat.", dropped: 1 });
    expect(clean("it's 9 o'clock?")).toEqual({ text: "its oclock.", dropped: 4 });
  });
  it("cold loops, hot invents, and hotter writing copies shorter stretches (the page's table)", () => {
    const W = N.writing;
    expect(W.t02.loops).toBeGreaterThan(0.5);
    expect(W.t1.loops).toBeLessThan(0.05);
    expect(W.t1.newShare).toBeGreaterThan(0.3);
    expect(W.t02.newShare).toBeLessThan(0.1);
    expect(W.t02.meanLongest).toBeGreaterThan(W.t1.meanLongest);
    expect(W.t1.meanLongest).toBeGreaterThan(W.t15.meanLongest);
  });
  it("at 0.5 it's about as new by the meter as the stories it never read (within 3 letters and 5 points)", () => {
    expect(Math.abs(N.writing.t05.meanLongest - N.hand.meanLongest)).toBeLessThanOrEqual(3);
    expect(Math.abs(N.writing.t05.newShare - N.hand.newShare)).toBeLessThanOrEqual(0.05);
    expect(N.hand.stories).toBe(11);
  });
  it("it didn't recite in our tries: started on studied stories' openings, cold, no match reaches 40 letters, and every story is over 300", () => {
    expect(N.recite.writings).toBe(720);
    expect(N.recite.maxLongest).toBeLessThan(40);
    expect(Math.min(...STORIES.map((s) => s.text.length))).toBeGreaterThan(300);
  });
  it("cold writing repeats itself far more often than the stories it never studied do", () => {
    expect(N.hand.loops).toBeLessThan(0.2);
    expect(N.writing.t02.loops).toBeGreaterThan(4 * N.hand.loops);
  });
  it("the same last four symbols, two different bets, in a sealed story (more than a three-letter counter can do)", () => {
    const p = N.pair;
    expect(p.ctx).toHaveLength(4);
    expect(p.a.c).not.toBe(p.b.c);
    const s = PILES.test.find((q) => q.title === p.title).text;
    expect(s.slice(p.a.at - 4, p.a.at)).toBe(p.ctx);
    expect(s.slice(p.b.at - 4, p.b.at)).toBe(p.ctx);
    const r = reading(s);
    expect(favorite(r.guesses[p.a.at]).c).toBe(p.a.c);
    expect(favorite(r.guesses[p.b.at]).c).toBe(p.b.c);
    expect(PASSAGES.find((q) => q.label === N.pairStory && !q.seen).title).toBe(p.title);
  });
});

describe("the challenge", () => {
  const P = (key) => PASSAGES.find((p) => p.key === key);
  it("beating it needs your own guesses: at least 30 letters of a story it never read, as many right as it", () => {
    const p = P("new2");
    const perfect = [...p.text.slice(0, GAME_MIN)];
    expect(judge(newProgress(), { kind: "game", passage: p, guesses: perfect.slice(0, GAME_MIN - 1) }).beat).toBe(false);
    expect(judge(newProgress(), { kind: "game", passage: p, guesses: perfect }).beat).toBe(true);
    expect(judge(newProgress(), { kind: "game", passage: p, guesses: new Array(GAME_MIN).fill("z") }).beat).toBe(false);
    expect(judge(newProgress(), { kind: "game", passage: P("old1"), guesses: [...P("old1").text.slice(0, 40)] }).beat).toBe(false);
    const s = gameScore(p, perfect);
    expect(s.you).toBe(GAME_MIN);
    expect(s.model).toBe(N.games.find((g) => g.key === "new2").first30);
  });
  it("sure and torn count only in words the learner typed, after a letter, with the page's thresholds", () => {
    expect(judge(newProgress(), { kind: "read", text: "siggy ", by: "tour" })).toEqual(newProgress());
    expect(judge(newProgress(), { kind: "read", text: "siggy ", by: "story" })).toEqual(newProgress());
    const q = judge(newProgress(), { kind: "read", text: "siggy ", by: "hand" });
    expect(q.sure && q.torn).toBe(true);
    expect(reading("sigg").next.c).toBe("y");
    expect(reading("sigg").next.p).toBeGreaterThanOrEqual(SURE);
    expect(reading("siggy ").next.p).toBeLessThan(TORN);
    expect(done(q).sure).toBe(true);
  });
  it("loops and new words count only for writing at settings the learner changed", () => {
    const loopy = writeFrom({ temperature: 0.2, seed: 1 });
    expect(longestRepeat(loopy).length).toBeGreaterThanOrEqual(LOOP);
    expect(judge(newProgress(), { kind: "write", text: loopy, by: "tour" }).loop).toBe(false);
    expect(judge(newProgress(), { kind: "write", text: loopy, by: "hand" }).loop).toBe(true);
    const inventive = writeFrom({ temperature: 1, seed: 1 });
    expect(newWords(inventive, { min: NEW_WORD_MIN }).length).toBeGreaterThan(0);
    expect(judge(newProgress(), { kind: "write", text: inventive, by: "hand" }).invent).toBe(true);
  });
  it("no tour preset solves anything: every step's settings, judged as the tour, give no credit", () => {
    for (const s of STEPS) {
      const set = s.set;
      let p = newProgress();
      if (set.mode === "read") p = judge(p, { kind: "read", text: set.text, by: PASSAGES.some((q) => q.text === set.text) ? "story" : "tour" });
      if (set.mode === "write") p = judge(p, { kind: "write", text: writeFrom({ start: set.start, temperature: set.temperature, seed: set.seed }), by: "tour" });
      if (set.mode === "guess") p = judge(p, { kind: "game", passage: P(set.passage), guesses: [] });
      expect(solvedCount(p), s.id).toBe(0);
    }
  });
  it("four items, all findable by hand", () => {
    let p = newProgress();
    p = judge(p, { kind: "game", passage: P("new1"), guesses: [...P("new1").text.slice(0, GAME_MIN)] });
    p = judge(p, { kind: "read", text: "siggy ", by: "hand" });
    p = judge(p, { kind: "write", text: writeFrom({ temperature: 0.2, seed: 1 }), by: "hand" });
    p = judge(p, { kind: "write", text: writeFrom({ temperature: 1, seed: 1 }), by: "hand" });
    expect(solvedCount(p)).toBe(4);
  });
});

describe("the tour's words against the bench", () => {
  const say = (id) => STEPS.find((s) => s.id === id).say;
  it("seven steps; each shows only controls the page has; the challenge shows everything", () => {
    expect(STEPS).toHaveLength(7);
    for (const s of STEPS) for (const g of s.show) expect(SHOW_ALL).toContain(g);
    expect(STEPS.at(-1).show).toEqual(SHOW_ALL);
    for (const s of STEPS) if (s.set.mode === "write") expect(TEMPS).toContain(s.set.temperature);
  });
  it("step 1: the counts of stories", () => {
    expect(say("guess")).toContain("70 little stories");
    expect(say("guess")).toContain("read 59 of them");
  });
  it("step 2: after the first g it bets on g, after the second on y, with the shares as printed", () => {
    const r = reading(DEMO);
    expect(favorite(r.guesses[3]).c).toBe("g");
    expect(favorite(r.guesses[4]).c).toBe("y");
    expect(say("memory")).toContain(`another g (${inWords(favorite(r.guesses[3]).p)})`);
    expect(say("memory")).toContain(`it's y (more than 0.99)`);
    expect(favorite(r.guesses[4]).p).toBeGreaterThan(0.99);
    expect(sameLetterTwoGuesses(DEMO).some((x) => x.letter === "g" && x.first === 2 && x.second === 3)).toBe(true);
  });
  it("step 3: torn after \"siggy \", with the favorite and share it names", () => {
    const f = favorite(reading(DEMO).guesses[6]);
    expect(say("shares")).toContain(`its favorite, ${f.c}, gets only ${shareNum(f.p)}`);
    expect(f.p).toBeLessThan(TORN);
    expect(say("shares")).toContain(`right ${N.test.sure90.right} times out of ${N.test.sure90.letters}`);
  });
  it("step 4: the bits and right-guess rates it states", () => {
    expect(say("surprise")).toContain(`${N.learn.bits.toFixed(2)} bits`);
    expect(say("surprise")).toContain(`${N.test.bits.toFixed(2)} bits`);
    expect(say("surprise")).toContain(`${Math.round((100 * N.test.right) / N.test.letters)}% right`);
  });
  it("steps 5 and 6: the writing numbers they state", () => {
    expect(say("write")).toContain(`${Math.round(N.writing.t02.loops * 100)}% of its writings`);
    expect(say("write")).toContain(`${Math.round(N.writing.t1.newShare * 100)}% of its words`);
    expect(say("copy")).toContain(`averaged ${N.writing.t05.meanLongest.toFixed(1)} letters`);
    expect(say("copy")).toContain(`match ${N.hand.meanLongest.toFixed(1)} letters`);
    expect(STEPS.find((s) => s.id === "copy").note).toContain(`${N.recite.maxLongest} letters`);
  });
  it("the strip prints shares cut, never rounded up to 1.00, and bits sensibly", () => {
    expect(shareNum(0.9976)).toBe(">0.99");
    expect(shareNum(0.99)).toBe("0.99");
    expect(shareNum(0.95)).toBe("0.95");
    expect(shareNum(0.2999)).toBe("0.29");
    expect(bitsNum(0.04)).toBe("0.04");
    expect(bitsNum(0.004)).toBe("<0.01");
    expect(barNum(0.99953)).toBe(">0.999");
    expect(barNum(1)).toBe(">0.999");
    expect(barNum(0.9989)).toBe("0.998");
    expect(barNum(9.7e-9)).toBe("<0.001");
    expect(barNum(0.0012)).toBe("0.001");
    // every share the bars can show, over a whole cold writing, prints readably (no 1.000 for less than 1, no 0)
    const r = read(NET, START + writeFrom({ temperature: 0.2, seed: 1 }));
    const sh = [...r.guesses.flat(), ...r.memory.flatMap((h) => guess(NET, h, 0.2))];
    for (const p of sh) { const s = barNum(p); expect(s === "<0.001" || s === ">0.999" || (Number(s) > 0 && Number(s) < 1)).toBe(true); }
    expect(bitsNum(4.96)).toBe("5.0");
  });
  it("word starts are counted as the Python counts them", () => {
    expect(wordStart("ab cd", 0)).toBe(true);
    expect(wordStart("ab cd", 3)).toBe(true);
    expect(wordStart("ab cd", 1)).toBe(false);
    expect(insideWord("ab cd", 1)).toBe(true);
    expect(insideWord("ab cd", 2)).toBe(false);
  });
});

describe("the history drawer: Shannon's reduced text and the identical twin", () => {
  it("a second copy of the model reads the dashes back into every sealed story, letter for letter", () => {
    let dashes = 0, letters = 0;
    for (const s of PILES.test) {
      const line = reduced(s.text);
      expect(expand(line)).toBe(s.text);
      dashes += line.filter((x) => x === null).length;
      letters += line.length;
    }
    expect(letters).toBe(N.test.letters);
    expect(dashes).toBe(N.test.right);
  });
  it("a wrong twin can't: change one weight and the story comes back garbled", () => {
    const s = PILES.test[0].text, line = reduced(s);
    const keep = NET.by[26];
    NET.by[26] += 3; // a twin who loves spaces a little more
    try { expect(expand(line)).not.toBe(s); } finally { NET.by[26] = keep; }
    expect(expand(line)).toBe(s);
  });
});

describe("the AI-helper guide", () => {
  const md = agentsMd(nextLetterGuide("// code"));
  it("states the page's goal and names only controls the page has", () => {
    expect(GOAL).toMatch(/^guess the next letter/);
    expect(md).toContain("Guess the Next Letter");
    for (const c of ["Guess / Read / Write", "New dice", "Start this story again", "temperature slider"]) expect(md).toContain(c);
    expect(md).not.toMatch(/full stop/i);
    expect(md).not.toMatch(/underline each letter/i); // the game marks the learner's guess in its own row now
    expect(md).not.toMatch(/learning rate slider|hidden size slider/i);
  });
  it("uses American spelling", () => {
    expect(md).not.toMatch(/\b(colour|favourite|behaviour|neighbour|centre|grey|labelled|learnt)\b/i);
  });
});

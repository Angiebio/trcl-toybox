// world.js · Toy 8.2's world: Siggy's stories, the little model that read them, the guessing game, the copy meter.
// v0.2 · 24DEC2026 · Flame Johnson (facts from research/toy-8-facts.md, section 4)
//   v0.2 (the reviews): periods, not full stops; the unseen stories' repeats beside the model's; contextPair(), the
//   same last four symbols with two different bets (what a counter of the last three letters can't do).
//
// Practical: the model itself is charrnn.js in the tape widget; its numbers are model-weights.json, and everything
// tools/train-next-letter.py measured is model-facts.json. Here: the stories (parsed exactly as the Python parses
// them), the three piles (learned, validation, sealed), cleaning what a learner types, a reading with every number
// the page shows, the copy meter (the longest stretch of a writing found letter for letter in the stories it
// learned from, and the words it never read), the challenge's rules, and the statistics the page quotes, each
// computed from the same code the bench runs. tests/next-letter.test.js holds every claim to these numbers.
//
// Philosophical: the copy meter is the honest heart of this toy. A model that writes "siggy sat on the shelf" might
// be clever or might be reciting, and the only way to know is to look it up. So we look it up, every time.

import weights from "./model-weights.json";
import facts from "./model-facts.json";
import storiesRaw from "./stories.txt?raw";
import { read, write, surprise, step, guess, blank } from "../../widgets/tape/charrnn.js";

export const NET = weights;
export const FACTS = facts;
export const ALPHABET = weights.alphabet;
export const UNITS = weights.bh.length;

/** The stories, parsed as tools/train-next-letter.py parses them: "## title", then lines joined with spaces. */
export function parseStories(raw) {
  const out = [];
  let cur = null;
  for (const line of raw.split(/\r?\n/)) {
    if (line.startsWith("## ")) { cur = { title: line.slice(3).trim(), lines: [] }; out.push(cur); }
    else if (line.startsWith("#") || !line.trim()) continue;
    else cur.lines.push(line.trim());
  }
  return out.map((s) => ({ title: s.title, text: s.lines.join(" ") }));
}
export const STORIES = parseStories(storiesRaw);
const byTitle = new Map(STORIES.map((s) => [s.title, s]));
const pile = (titles) => titles.map((t) => {
  const s = byTitle.get(t);
  if (!s) throw new Error(`WIRING FAILURE: model-facts.json names a story "${t}" that stories.txt doesn't have`);
  return s;
});
/** learn: what it read while training. validation: for deciding when to stop. test: sealed until the end. */
export const PILES = { learn: pile(facts.split.learn), validation: pile(facts.split.validation), test: pile(facts.split.test) };
export const LEARNED_TEXT = PILES.learn.map((s) => s.text).join(" ");
const wordsOf = (t) => t.split(/[ .]+/).filter(Boolean);
export const LEARNED_WORDS = new Set(wordsOf(LEARNED_TEXT));

/** The game's stories: the six it never read, and three it studied (to feel the difference). */
export const PASSAGES = [
  ...PILES.test.map((s, i) => ({ ...s, key: `new${i + 1}`, label: String(i + 1), seen: false })),
  ...PILES.learn.slice(0, 3).map((s, i) => ({ ...s, key: `old${i + 1}`, label: "ABC"[i], seen: true })),
];

/** A symbol as the page shows it: the space as a visible mark. */
export const glyph = (c) => (c === " " ? "\u2423" : c);
/** A symbol in words, for screen readers and sentences. */
export const said = (c) => (c === " " ? "a space" : c === "." ? "a period" : `"${c}"`);

/** What a learner types, made readable to the model: lowercase, ! ? ; : as periods, anything else dropped. */
export function clean(input) {
  const lower = String(input).toLowerCase().replace(/[!?;:]/g, ".").replace(/[\t\r\n]+/g, " ");
  const text = [...lower].filter((c) => ALPHABET.includes(c)).join("").replace(/ {2,}/g, " ");
  return { text, dropped: lower.replace(/ {2,}/g, " ").length - text.length };
}

const top = (sh) => { let k = 0; for (let i = 1; i < sh.length; i++) if (sh[i] > sh[k]) k = i; return { k, c: ALPHABET[k], p: sh[k] }; };
export const favorite = top;

/**
 * Everything the bench shows about a text: for every symbol, the shares it gave before reading it, its favorite,
 * whether the favorite was right, and its surprise in bits; the memory after each symbol; and the totals.
 */
export function reading(text) {
  const { guesses, memory } = read(NET, text);
  const at = [...text].map((c, i) => {
    const sh = guesses[i], f = top(sh), p = sh[ALPHABET.indexOf(c)];
    return { c, shares: sh, fav: f, right: f.c === c, p, bits: surprise(p) };
  });
  const bits = at.reduce((s, a) => s + a.bits, 0);
  return { text, guesses, memory, at, next: top(guesses[text.length]), bits: at.length ? bits / at.length : 0, right: at.filter((a) => a.right).length };
}

/** True where a letter starts a word: the first symbol, or a letter right after a space (as the Python counts). */
export const wordStart = (text, i) => i === 0 || (text[i - 1] === " " && !" .".includes(text[i]));
/** True for a letter inside a word: after a letter, and not a space or stop itself. */
export const insideWord = (text, i) => i > 0 && !" .".includes(text[i - 1]) && !" .".includes(text[i]);

/** A pile's numbers, from the JavaScript model (they match model-facts.json's numpy numbers; a test checks). */
export function pileNumbers(stories) {
  let bits = 0, right = 0, n = 0, wsR = 0, wsN = 0, inR = 0, inN = 0, sureN = 0, sureR = 0;
  for (const s of stories) {
    const r = reading(s.text);
    r.at.forEach((a, i) => {
      bits += a.bits; n++;
      if (a.right) right++;
      if (wordStart(s.text, i)) { wsN++; if (a.right) wsR++; }
      if (insideWord(s.text, i)) { inN++; if (a.right) inR++; }
      if (a.fav.p >= 0.9) { sureN++; if (a.right) sureR++; }
    });
  }
  return { letters: n, bits: bits / n, right, wordStarts: { letters: wsN, right: wsR }, insideWords: { letters: inN, right: inR }, sure90: { letters: sureN, right: sureR } };
}

// ---------- writing, and the copy meter ----------
export const WRITE_LENGTH = 150;
export const START = "siggy";
/** Temperature stops (Toy 12.3's dial, from cold to hot). */
export const TEMPS = [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3];
export const writeFrom = ({ start = START, temperature = 1, seed = 1, length = WRITE_LENGTH } = {}) =>
  write(NET, start, { temperature, seed, length });

/**
 * The longest stretch of `text` found, letter for letter, somewhere in `corpus` (the stories it learned from).
 * For each place it could start, it only tries stretches longer than the best so far, so it's quick.
 */
export function longestCopied(text, corpus = LEARNED_TEXT) {
  let best = { length: 0, at: 0, piece: "" };
  for (let i = 0; i + best.length < text.length; i++) {
    let len = best.length + 1;
    if (!corpus.includes(text.slice(i, i + len))) continue;
    while (i + len < text.length && corpus.includes(text.slice(i, i + len + 1))) len++;
    best = { length: len, at: i, piece: text.slice(i, i + len) };
  }
  return best;
}

/**
 * The whole words in a writing that it never read (in none of the stories it learned from). A word cut off at the
 * end of the writing doesn't count, and nor does a first piece that carries on from the start text.
 */
export function newWords(text, { min = 1, afterStart = true } = {}) {
  const parts = text.split(/([ .]+)/);
  const out = [];
  for (let i = 0; i < parts.length; i += 2) {
    const w = parts[i];
    if (!w) continue;
    const first = i === 0 && afterStart && !/^[ .]/.test(text);
    const cut = i === parts.length - 1; // nothing after it: the writing stopped mid-word
    if (first || cut) continue;
    if (w.length >= min && !LEARNED_WORDS.has(w)) out.push(w);
  }
  return out;
}
/** How many whole words a writing has (counted the same way as newWords). */
export const wholeWords = (text) => {
  const parts = text.split(/([ .]+)/);
  let n = 0;
  for (let i = 0; i < parts.length; i += 2) {
    if (!parts[i] || (i === 0 && !/^[ .]/.test(text)) || i === parts.length - 1) continue;
    n++;
  }
  return n;
};

/** Writing at one temperature, over many dice seeds: the copy meter's numbers (the page quotes these). */
export function writingNumbers(temperature, seeds = 200, start = START) {
  const longest = [];
  let words = 0, fresh = 0, loops = 0, inventing = 0;
  for (let seed = 1; seed <= seeds; seed++) {
    const t = writeFrom({ start, temperature, seed });
    longest.push(longestCopied(t).length);
    words += wholeWords(t);
    fresh += newWords(t).length;
    if (longestRepeat(t).length >= LOOP) loops++;
    if (newWords(t, { min: NEW_WORD_MIN }).length) inventing++;
  }
  const sorted = [...longest].sort((a, b) => a - b);
  return { temperature, seeds, meanLongest: longest.reduce((a, b) => a + b, 0) / seeds, medianLongest: sorted[Math.floor(seeds / 2)],
    maxLongest: sorted.at(-1), minLongest: sorted[0], words, newWords: fresh, newShare: fresh / words, loops: loops / seeds, inventing: inventing / seeds };
}

/** Started on the first five words of studied stories, cold: does it recite the rest? The longest copy it makes. */
export function reciteNumbers(stories = PILES.learn.slice(0, 12), temps = [0.2, 0.3, 0.5], seeds = 20) {
  let max = 0, n = 0;
  for (const s of stories) {
    const start = s.text.split(" ").slice(0, 5).join(" ");
    for (const temperature of temps) for (let seed = 1; seed <= seeds; seed++) {
      max = Math.max(max, longestCopied(writeFrom({ start, temperature, seed })).length);
      n++;
    }
  }
  return { writings: n, stories: stories.length, maxLongest: max };
}

/** The same meter on the stories it never read (validation and sealed), written for the toy in the same voice, over
 *  their first WRITE_LENGTH symbols: the yardstick for the model's writing (McCoy et al. compare against human text too). */
export function handNumbers() {
  const hand = [...PILES.validation, ...PILES.test];
  const longest = hand.map((s) => longestCopied(s.text.slice(0, WRITE_LENGTH)).length);
  const loops = hand.filter((s) => longestRepeat(s.text.slice(0, WRITE_LENGTH)).length >= LOOP).length;
  let words = 0, fresh = 0;
  for (const s of hand) {
    const piece = s.text.slice(0, WRITE_LENGTH);
    const parts = wordsOf(piece).slice(0, -1); // drop a word the cut may have split
    words += parts.length;
    fresh += parts.filter((w) => !LEARNED_WORDS.has(w)).length;
  }
  return { stories: hand.length, longest, meanLongest: longest.reduce((a, b) => a + b, 0) / hand.length, words, newWords: fresh, newShare: fresh / words, loops: loops / hand.length };
}

/**
 * The longest stretch a writing says twice, the second time after the first has finished (a loop: "and the wall and
 * the wall"). Like the copy meter, it only tries stretches longer than the best so far.
 */
export function longestRepeat(text) {
  let best = "";
  for (let i = 0; i < text.length; i++) {
    for (let len = best.length + 1; i + 2 * len <= text.length; len++) {
      const piece = text.slice(i, i + len);
      if (text.indexOf(piece, i + len) < 0) break;
      best = piece;
    }
  }
  return best;
}

/**
 * The same last `k` symbols, two different bets: in the sealed stories, the pair of places whose last k symbols match
 * but whose favorites differ, with the surest pair first (both bets as big as possible). A counter that looks only at
 * the last k - 1 letters has to bet the same way at both, so this is the memory reaching further back.
 */
export function contextPair(k = 4, stories = PILES.test) {
  let best = null;
  for (const s of stories) {
    const r = reading(s.text), seen = new Map();
    for (let i = k; i <= s.text.length; i++) {
      const ctx = s.text.slice(i - k, i), f = top(r.guesses[i]);
      for (const e of seen.get(ctx) || []) {
        const m = Math.min(e.f.p, f.p);
        if (e.f.c !== f.c && (!best || m > best.m)) best = { m, title: s.title, ctx, a: { at: e.i, ...e.f, right: e.f.c === s.text[e.i], before: s.text.slice(Math.max(0, e.i - 20), e.i) }, b: { at: i, ...f, right: f.c === s.text[i], before: s.text.slice(Math.max(0, i - 20), i) } };
      }
      seen.set(ctx, [...(seen.get(ctx) || []), { i, f }]);
    }
  }
  return best;
}

/** Same letter, different guesses: places in a text where one letter appears twice and its favorites differ. */
export function sameLetterTwoGuesses(text) {
  const r = reading(text);
  const out = [];
  for (let i = 0; i < text.length; i++) for (let j = i + 1; j < text.length; j++) {
    if (text[i] === text[j] && !" .".includes(text[i]) && r.guesses[i + 1] && r.guesses[j + 1]) {
      const a = top(r.guesses[i + 1]), b = top(r.guesses[j + 1]);
      if (a.c !== b.c) out.push({ letter: text[i], first: i, second: j, a, b });
    }
  }
  return out;
}

// ---------- Shannon's reduced text, and the identical twin (the history drawer) ----------
/** Shannon's second line: null (his dash) where the model's favorite was right, the real symbol where it missed. */
export const reduced = (text) => reading(text).at.map((a) => (a.right ? null : a.c));
/**
 * And back again: a second copy of the model, guessing the same way, reads the dashes back into the text. Where the
 * line has a dash it writes its own favorite; where it has a letter, that letter. Shannon: "we need an identical twin".
 */
export function expand(line) {
  let h = blank(NET), text = "";
  for (const x of line) {
    const c = x ?? top(guess(NET, h)).c;
    text += c;
    h = step(NET, h, c);
  }
  return text;
}

// ---------- the challenge: four things to find ----------
export const GAME_MIN = 30;    // letters guessed in a story it never read
// sure: its favorite gets 0.95 or more; torn: its favorite gets less than 0.30 (shares print cut, not rounded, so
// what the learner reads always agrees with the rule)
export const SURE = 0.95, TORN = 0.30;
export const LOOP = 12;        // letters said twice in one writing
export const NEW_WORD_MIN = 5; // letters in a word it never read
export const CHALLENGES = ["beat", "sure", "loop", "invent"];
export const newProgress = () => ({ beat: false, sure: false, torn: false, loop: false, invent: false });
export const done = (p) => ({ beat: p.beat, sure: p.sure && p.torn, loop: p.loop, invent: p.invent });
export const solvedCount = (p) => Object.values(done(p)).filter(Boolean).length;

/** A guessing game's score: letters guessed, right for you, right for the model (its favorite at each letter). */
export function gameScore(passage, guesses) {
  const r = reading(passage.text);
  let you = 0, model = 0;
  guesses.forEach((g, i) => { if (g === passage.text[i]) you++; if (r.at[i].right) model++; });
  return { guessed: guesses.length, you, model };
}

/**
 * Credit, only for what the learner did: their own guesses on a story it never read, text they typed themselves,
 * and writing at settings they chose (by "hand"; a tour preset is never theirs). Returns the new progress.
 */
export function judge(p, ev) {
  const q = { ...p };
  if (ev.kind === "game" && !ev.passage.seen) {
    const s = gameScore(ev.passage, ev.guesses);
    if (s.guessed >= GAME_MIN && s.you >= s.model) q.beat = true;
  }
  if (ev.kind === "read" && ev.by === "hand" && ev.text.length) {
    const r = reading(ev.text);
    // after each letter they typed (not the blank memory's guess before any letter)
    for (let i = 1; i <= ev.text.length; i++) {
      const f = top(r.guesses[i]);
      if (f.p >= SURE) q.sure = true;
      if (f.p < TORN) q.torn = true;
    }
  }
  if (ev.kind === "write" && ev.by === "hand") {
    if (longestRepeat(ev.text).length >= LOOP) q.loop = true;
    if (newWords(ev.text, { min: NEW_WORD_MIN }).length) q.invent = true;
  }
  return q;
}

// ---------- the numbers the page states, all computed here (at build time: thousands of writings) ----------
let memo = null;
/** Every number the tour and the page quote. Memoized: the page, its guide and the tests share one computation. */
export function pageNumbers() {
  if (memo) return memo;
  const demo = reading("siggy found a red ball.");
  const fav = (i) => { const f = top(demo.guesses[i]); return { c: f.c, p: f.p }; };
  const learn = pileNumbers(PILES.learn), validation = pileNumbers(PILES.validation), test = pileNumbers(PILES.test);
  let big = 0, bigStart = 0;
  for (const s of PILES.test) reading(s.text).at.forEach((a, i) => { if (a.bits > 4) { big++; if (wordStart(s.text, i)) bigStart++; } });
  const games = PASSAGES.map((ps) => { const r = reading(ps.text); return { key: ps.key, first30: r.at.slice(0, GAME_MIN).filter((a) => a.right).length, right: r.right, letters: r.at.length, bits: r.bits }; });
  memo = {
    units: UNITS, parameters: FACTS.model.parameters, symbols: FACTS.symbols, piles: { learn: PILES.learn.length, validation: PILES.validation.length, test: PILES.test.length },
    blank: fav(0), afterSig: fav(3), afterSigg: fav(4), afterSiggySpace: fav(6),
    learn, validation, test, big: { letters: big, wordStarts: bigStart },
    games,
    writing: { t02: writingNumbers(0.2), t05: writingNumbers(0.5), t1: writingNumbers(1), t15: writingNumbers(1.5) },
    hand: handNumbers(), recite: reciteNumbers(), pair: contextPair(),
    pairStory: PASSAGES.find((p) => p.title === contextPair().title)?.label,
    spaceShare: [...LEARNED_TEXT].filter((c) => c === " ").length / LEARNED_TEXT.length,
  };
  return memo;
}

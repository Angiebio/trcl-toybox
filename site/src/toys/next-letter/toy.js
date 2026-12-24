// toy.js · the bench for Toy 8.2, "Guess the Next Letter": a guessing game, a look inside, and a writing desk.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3: the plain verdict. Every guess, typing and writing gets a sentence in #challenge-status (mirrored in the
//   stage): the score against the 30-letter rule, the surest and most torn shares, the longest repeat; a find names
//   the spot or word that counted. Angie's 14-year-old "can't tell when I've won"; the chips alone didn't say.
//   v0.2 (GPT's and Gemini's reviews, reviews/next-letter-v1/): your guess sits under its guess, for the same letter;
//   in Write every share on screen is at the writing temperature; the figure's caption follows the mode; a writing that
//   came with the tour's settings says it doesn't count; shares near 1 print as ">0.99" or "more than 0.999".
//
// Practical: one state object, one render(). Three modes share the letter tape (lettertape.js):
//   guess  Shannon's game on one of the stories: the learner guesses each next letter before the model's guess is
//          shown; both are scored. Progress is kept per story while the page is open.
//   read   any words (typed, or a whole story) read from a blank memory: memory and favorite under every symbol,
//          the shares for the next symbol, surprise in bits.
//   write  the model writes 150 symbols after a start, at a temperature, with seeded dice; the copy meter looks up
//          its longest copied stretch and the words it never read, and the loop finder its longest repeat.
// The heavy numbers the tour quotes come from the page (computed at build time) as JSON in #nl-numbers.
// Challenge credit counts only what the learner did: their own guesses on a story it never read, words they typed,
// and writing at settings they changed (state.wby === "hand"). Ticks are saved with the tour.
//
// Philosophical: a learner who has just lost the guessing game to a 64-number model wants to know how it did it. The
// answer is on the same tape, one row down: it kept a memory, and it bet. Nothing else.

import { createLetterTape, shareNum, bitsNum, barNum } from "../../widgets/tape/lettertape.js";
import { guess as guessShares } from "../../widgets/tape/charrnn.js";
import {
  NET, ALPHABET, PASSAGES, START, TEMPS, WRITE_LENGTH, glyph, said, clean, reading, favorite, writeFrom,
  longestCopied, newWords, longestRepeat, newProgress, done, solvedCount, judge, gameScore, LOOP, NEW_WORD_MIN, GAME_MIN,
  SURE, TORN, CHALLENGES,
} from "./world.js";
import { makeSteps, SHOW_ALL, DEMO } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`next-letter/toy.js: the page is missing ${sel}`);
  return el;
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const N = JSON.parse(need("#nl-numbers").textContent);
const STEPS = makeSteps(N);
const byKey = new Map(PASSAGES.map((p) => [p.key, p]));
const pct = (a, b) => (b ? `${Math.round((100 * a) / b)}%` : "0%");

const state = {
  mode: "guess", passage: "new1", games: {}, last: null,
  text: DEMO, by: "tour", dropped: 0,
  look: 0, follow: null,
  start: START, temperature: 0.5, seed: 1, wby: "tour",
  progress: newProgress(), solved: false,
  news: "",   // what the last guess, typing or writing just found, in words (cleared by the next one)
};
const bench = need("[data-bench]");
const tape = createLetterTape(need("#nl-tape"), {
  label: "The tape: the letters in order, the model's memory after each one, and its guess for the next",
  onPick: (i) => { state.look = i; tour.draw(); },
});

// ---------- the three modes, as columns for the tape ----------
const readMemo = new Map();
const readingOf = (text) => {
  if (!readMemo.has(text)) { if (readMemo.size > 40) readMemo.clear(); readMemo.set(text, reading(text)); }
  return readMemo.get(text);
};
let writeMemo = { key: "", text: "" };
function written() {
  const key = `${state.start}|${state.temperature}|${state.seed}`;
  if (writeMemo.key !== key) writeMemo = { key, text: writeFrom({ start: clean(state.start).text, temperature: state.temperature, seed: state.seed, length: WRITE_LENGTH }) };
  return writeMemo.text;
}
const blankMemory = () => NET.bh.map(() => 0);

/** The tape's columns for the current mode: { text, cols, memory, guess, surprise, shares(c), real(c), r? } */
function view(show) {
  if (state.mode === "guess") {
    const P = byKey.get(state.passage), g = state.games[P.key] || [], r = g.length, R = readingOf(P.text);
    const end = r >= P.text.length;
    const cols = [{ glyph: "start" }];
    for (let i = 0; i < r; i++) cols.push({ glyph: glyph(P.text[i]) });
    if (!end) cols.push({ glyph: "?", hidden: true });
    const memory = [blankMemory(), ...R.memory.slice(0, r)];
    const guess = [];
    for (let c = 0; c <= Math.min(r, P.text.length - 1); c++) {
      const f = favorite(R.guesses[c]);
      // its bet and yours on the same letter, in the same column (the letter itself is the next column's)
      guess.push(c < r ? { glyph: glyph(f.c), share: f.p, mark: f.c === P.text[c] ? "right" : "wrong", you: { glyph: glyph(g[c]), mark: g[c] === P.text[c] ? "right" : "wrong" } }
        : { glyph: "?", share: 0, mark: null, hidden: true });
    }
    if (end) guess.push(null);
    return { text: P.text.slice(0, r), cols, memory, guess, surprise: null, R, r, end, P, hiddenAt: end ? -1 : r,
      sharesAt: (c) => R.guesses[c], realAt: (c) => (c < r ? P.text[c] : null) };
  }
  const isWrite = state.mode === "write";
  const start = isWrite ? clean(state.start).text : "";
  const text = isWrite ? start + written() : state.text;
  const R = readingOf(text), n = text.length;
  const cols = [{ glyph: "start" }, ...[...text].map((c) => ({ glyph: glyph(c) }))];
  // in Write, every share on screen is the one the dice rolled from: at the writing temperature
  const memAt = (c) => (c === 0 ? blankMemory() : R.memory[c - 1]);
  const shAt = (c) => (isWrite ? guessShares(NET, memAt(c), state.temperature) : R.guesses[c]);
  const guess = R.guesses.map((_, c) => {
    const f = favorite(shAt(c));
    return { glyph: glyph(f.c), share: f.p, mark: !isWrite && c < n ? (f.c === text[c] ? "right" : "wrong") : null };
  });
  const surprise = !isWrite && show.includes("surprise") ? [...R.at.map((a) => a.bits), null] : null;
  return { text, cols, memory: [blankMemory(), ...R.memory], guess, surprise, R, start, hiddenAt: -1, sharesAt: shAt,
    realAt: (c) => (c < n ? text[c] : null), guessSym: isWrite ? `at temp ${state.temperature}` : null };
}

// ---------- the shares panel ----------
// cut values can't promise to add up on screen, so the panel's footnote says they're cut
const printShares = (values) => values.map(barNum);
const tail = (text, c) => {
  const t = text.slice(Math.max(0, c - 14), c);
  return (c > 14 ? "\u2026" : "") + t.replace(/ /g, "\u2423");
};

function sharesPanel(V, c) {
  const head = need("#nl-sh-head"), bars = need("#nl-bars"), foot = need("#nl-sh-foot"), box = need("#nl-shares");
  if (c === V.hiddenAt) {
    head.innerHTML = c === 0 ? "Before any letter: its shares for the first symbol are hidden." : `After reading <b>${esc(tail(V.text, c))}</b>, its shares are hidden.`;
    bars.replaceChildren();
    foot.textContent = "Make your guess first: its guess and its shares appear once you've guessed.";
    box.setAttribute("aria-label", "Its shares are hidden until you guess.");
    return;
  }
  const sh = V.sharesAt(c);
  const order = sh.map((_, k) => k).sort((a, b) => sh[b] - sh[a] || a - b);
  const topK = order.slice(0, 5), real = V.realAt(c), rk = real === null ? -1 : ALPHABET.indexOf(real);
  const others = 1 - topK.reduce((s, k) => s + sh[k], 0);
  const printed = printShares([...topK.map((k) => sh[k]), Math.max(0, others)]);
  const temp = state.mode === "write" && state.temperature !== 1 ? ` (at temperature ${state.temperature}, what the dice rolled from)` : "";
  head.innerHTML = (c === 0 ? "Before any letter, its shares for the first symbol" : `After reading <b>${esc(tail(V.text, c))}</b>, its shares for the next symbol`) + `${temp}:`;
  const big = Math.max(...topK.map((k) => sh[k]), others);
  bars.innerHTML = [...topK.map((k, i) => ({ c: glyph(ALPHABET[k]), v: sh[k], p: printed[i], real: k === rk })),
    { c: "others", v: others, p: printed[5], others: true }]
    .map((b) => `<span class="nl-bar${b.real ? " real" : ""}${b.others ? " others" : ""}"><span class="v">${b.p}</span><span class="col" style="height:${Math.max(1, Math.round((b.v / big) * 100))}%"></span><span class="c">${esc(b.c)}</span></span>`).join("");
  let f = `Its top five, and the other ${ALPHABET.length - 5} symbols together. All 28 shares add up to 1 (printed cut to three decimals).`;
  if (real !== null) {
    const p = sh[rk];
    if (state.mode === "write") f = `The dice picked ${esc(said(real))}: it had a share of <b>${smallNum(p)}</b>.`;
    else f = `The real next symbol was ${esc(said(real))}: it gave it <b>${smallNum(p)}</b>, a surprise of <b>${bitsNum(-Math.log2(p))}</b> bits.${topK.includes(rk) ? "" : " (Not in its top five.)"}`;
  }
  foot.innerHTML = f;
  box.setAttribute("aria-label", `${c === 0 ? "Before any letter" : `After reading ${tail(V.text, c)}`}, its top shares: ${topK.map((k, i) => `${said(ALPHABET[k])} ${printed[i]}`).join(", ")}, all others ${printed[5]}.`);
}
/** A share in a sentence, matching the bars: three decimals, cut; "more than 0.999" near 1; a small one with enough
 *  digits that it can't read as 0 (its surprise in bits depends on exactly how small). */
const smallNum = (p) => (p > 0.999 ? "more than 0.999" : p >= 0.001 ? barNum(p) : p.toPrecision(2));

// ---------- the written text, with the copy meter's marks ----------
function writtenHtml(start, text) {
  const cp = longestCopied(text), fresh = new Set(newWords(text));
  const marks = new Array(text.length).fill("");
  for (let i = cp.at; i < cp.at + cp.length; i++) marks[i] = "copied";
  // dotted underline under each new word (whole words only, as the meter counts them)
  const re = /[a-z]+/g;
  let m;
  while ((m = re.exec(text))) {
    if (!fresh.has(m[0])) continue;
    const before = m.index === 0 ? "" : text[m.index - 1], after = text[m.index + m[0].length];
    if (m.index === 0 || after === undefined) continue;
    if (before !== " " && before !== ".") continue;
    for (let i = m.index; i < m.index + m[0].length; i++) marks[i] = marks[i] ? `${marks[i]} fresh` : "fresh";
  }
  let out = `<span class="start">${esc(start)}</span>`, run = "", cls = null;
  const flush = () => { if (run) out += cls ? `<span class="${cls}">${esc(run)}</span>` : esc(run); run = ""; };
  for (let i = 0; i < text.length; i++) { if (marks[i] !== cls) { flush(); cls = marks[i]; } run += text[i]; }
  flush();
  return { html: out, cp, fresh: [...fresh] };
}

// ---------- render ----------
// the figure's caption, by mode (Gemini: Write has no ticks, Read has surprise bars)
const CAPTION = {
  guess: "In Guess, each column's box is its bet on the next column's letter, and the box under it is yours, for the same letter: green with \u2713 right, orange with \u2717 wrong. The \u201c?\u201d is the letter you're about to guess.",
  read: "In Read, each column's box is its bet on the next column's letter: green with \u2713 when the bet was right, orange with \u2717 when it wasn't. With surprise shown, the green bar under it is how surprised it was by that next letter, in bits.",
  write: "In Write, each column's box is its favorite next symbol, with its share at the writing temperature; the dice can pick another one, and their pick is the next column's letter.",
};

let cardNow = {};
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const modeOk = { keys: "guess", type: "read", stories: "read", write: "write", written: "write" };
  $$("[data-group]").forEach((g) => {
    const k = g.dataset.group;
    g.hidden = !show.includes(k) || (modeOk[k] && modeOk[k] !== state.mode);
  });
  $$('input[name="nl-mode"]').forEach((r) => { r.checked = r.value === state.mode; });
  const V = view(show);
  const n = V.cols.length;
  need(".nl-stage").dataset.mode = state.mode;
  if (state.mode === "guess") state.look = Math.max(0, Math.min(state.look, V.r));
  state.look = Math.max(0, Math.min(n - 1, state.look));

  tape.draw({
    cols: V.cols, memory: V.memory, guess: V.guess, surprise: V.surprise,
    picked: show.includes("look") || state.mode === "guess" ? state.look : null, follow: state.follow,
    aria: ariaFor(V), guessSym: V.guessSym,
  });
  need("#nl-key-mode").textContent = CAPTION[state.mode];
  state.follow = null;
  if (show.includes("shares") || state.mode === "guess") sharesPanel(V, state.look);
  need("#nl-shares").hidden = !(show.includes("shares") || (state.mode === "guess" && V.r > 0));

  // what just happened, beside Siggy's face
  const face = need("#nl-face"), say = need("#nl-say");
  if (state.mode === "guess") {
    const s = gameScore(V.P, state.games[V.P.key] || []);
    const L = state.last && state.last.key === V.P.key ? state.last : null;
    if (!V.r) { face.src = "/art/siggy-face-happy.webp"; say.innerHTML = `<b>Your turn.</b> What's the first letter of ${V.P.seen ? "this story it studied" : "this story it never read"}? Its guess stays hidden until you've made yours.`; }
    else if (V.end) { face.src = `/art/siggy-face-${s.you >= s.model ? "blep" : "amazed"}.webp`; say.innerHTML = `<b>The end of the story.</b> You got ${s.you} of ${s.guessed}; it got ${s.model}. <span class="num">you ${pct(s.you, s.guessed)} · it ${pct(s.model, s.guessed)}</span>`; }
    else if (L) {
      face.src = `/art/siggy-face-${L.you === L.real ? "blep" : L.model === L.real ? "puzzled" : "happy"}.webp`;
      say.innerHTML = `You guessed ${esc(said(L.you))}, it guessed ${esc(said(L.model))}. It was <b>${esc(said(L.real))}</b>. ` +
        `You ${L.you === L.real ? "\u2713" : "\u2717"}, it ${L.model === L.real ? "\u2713" : "\u2717"}. <span class="num">you ${s.you} · it ${s.model} of ${s.guessed}</span>`;
    } else { face.src = "/art/siggy-face-happy.webp"; say.innerHTML = `Back to this story: <span class="num">you ${s.you} · it ${s.model} of ${s.guessed}</span>. Your guess for the next letter?`; }
  } else if (state.mode === "read") {
    const R = V.R;
    face.src = "/art/siggy-face-happy.webp";
    say.innerHTML = !V.text.length ? "Type something for it to read." :
      `It read ${R.at.length} symbol${R.at.length === 1 ? "" : "s"}. Its favorite was right for <b>${R.right}</b> (${pct(R.right, R.at.length)}). Average surprise: <b>${bitsNum(R.bits)}</b> bits per letter.` +
      (state.dropped ? ` (It skipped ${state.dropped} symbol${state.dropped === 1 ? "" : "s"} it can't read.)` : "");
  } else {
    const W = writtenHtml(V.start, written());
    const rep = longestRepeat(written());
    face.src = `/art/siggy-face-${rep.length >= LOOP ? "puzzled" : W.fresh.length ? "amazed" : "happy"}.webp`;
    say.innerHTML = `Longest stretch copied from its stories: <b>${W.cp.length}</b> letters. Words it never read: <b>${W.fresh.length}</b>. Longest stretch it said twice: <b>${rep.length}</b> letters.` +
      (state.wby === "tour" ? " <i>(The tour's own settings: change the temperature, the start or the dice to make a writing that counts.)</i>" : "");
    need("#nl-written-text").innerHTML = W.html;
  }

  // the controls
  if (state.mode === "guess") {
    const s = gameScore(V.P, state.games[V.P.key] || []);
    need("#nl-score").innerHTML = `<span class="you">You ${s.you}</span><span>It ${s.model}</span><small>of ${s.guessed} letter${s.guessed === 1 ? "" : "s"} guessed in ${V.P.seen ? `studied story ${V.P.label}` : `new story ${V.P.label}`}, “${esc(V.P.title)}” (${V.P.text.length} in all)</small>`;
    $$("[data-passage]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.passage === state.passage)));
    $$(".nl-key").forEach((b) => { b.disabled = V.end; });
  }
  if (state.mode === "read") {
    const box = need("#nl-text");
    if (document.activeElement !== box && box.value !== state.text) box.value = state.text;
    const sel = need("#nl-story");
    const match = PASSAGES.find((p) => p.text === state.text);
    sel.value = match ? match.key : "";
  }
  if (show.includes("look")) {
    const lk = need("#nl-look");
    lk.max = String(n - 1);
    lk.value = String(state.look);
    need("#nl-look-out").textContent = state.look === 0 ? "start" : `${state.look} of ${n - 1}`;
    need("#nl-look-say").innerHTML = lookSay(V, state.look);
  }
  if (state.mode === "write") {
    const ti = TEMPS.indexOf(state.temperature);
    need("#nl-temp").value = String(ti);
    need("#nl-temp-out").textContent = String(state.temperature);
    need("#nl-seed").textContent = String(state.seed);
    const st = need("#nl-start");
    if (document.activeElement !== st && st.value !== state.start) st.value = state.start;
    const W = writtenHtml("", written());
    const rep = longestRepeat(written());
    need("#nl-write-out").innerHTML =
      `Copied: its longest stretch found letter for letter in its stories is <b class="g">${W.cp.length}</b> letters${W.cp.length ? `, “${esc(W.cp.piece)}”` : ""}.<br>` +
      `New to it: ${W.fresh.length ? W.fresh.map((w) => `<b>${esc(w)}</b>`).join(", ") : "no words it never read"}.<br>` +
      `Said twice: ${rep.length >= 4 ? `“${esc(rep)}” (${rep.length} letters)` : "nothing longer than a few letters"}.`;
  }

  // the challenge
  const D = done(state.progress);
  for (const k of Object.keys(D)) {
    $$(`[data-tick="${k}"]`).forEach((t) => { t.dataset.done = String(D[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) { row.dataset.right = String(D[k]); $("[data-check]", row).textContent = D[k] ? "\u2713" : "\u00b7"; $("[data-check]", row).setAttribute("aria-label", D[k] ? "found" : "not yet"); }
  }
  const sp = $('[data-row="sure"] [data-part]');
  if (sp) sp.textContent = state.progress.sure && !state.progress.torn ? "Sure: found. Torn: not yet." : !state.progress.sure && state.progress.torn ? "Torn: found. Sure: not yet." : "";
  const count = solvedCount(state.progress);
  need("#tracker-count").textContent = `${count} of 4`;
  if (count === 4) state.solved = true;
  bench.dataset.solved = String(state.solved);
  need("#challenge-status").textContent = state.solved ? "All four found. You've played Shannon's game, opened the model, and caught it repeating itself and inventing." : state.news || verdict(V, count);
  const saved = tour.load();
  if (JSON.stringify(saved.progress || {}) !== JSON.stringify(state.progress) || (state.solved && !saved.solved)) tour.save({ progress: state.progress, solved: state.solved || saved.solved || false });
  cardNow = { solved: state.solved, count };
}

// ---------- the plain verdict (24 Dec) ----------
// Practical: one sentence for the mode you're in, from the same numbers judge() uses (world.js): the score against
// the 30-letter rule in Guess, the surest and most torn shares in Read, the longest repeat in Write. A find names
// itself (state.news). Philosophical: Angie's 14-year-old "can't tell when I've won"; a tracker chip that quietly
// fills is a record, not an answer. Each try should get an answer, and the answer should point at the next try.
const NEXT = { beat: "beat it in Guess, on a numbered story", sure: "a sure and a torn spot, in Read", loop: `a ${LOOP}-letter repeat, in Write`, invent: `a new word of ${NEW_WORD_MIN}+ letters, in Write` };
const nextUp = (count) => { const k = CHALLENGES.find((x) => !done(state.progress)[x]); return `${count} of 4 found.${k ? ` Next: ${NEXT[k]}.` : ""}`; };
function verdict(V, count) {
  const p = state.progress, D = done(p);
  if (state.mode === "guess") {
    if (D.beat) return nextUp(count);
    if (V.P.seen) return `Story ${V.P.label} is one it studied, so it can't count: pick a numbered story to beat it.`;
    const s = gameScore(V.P, state.games[V.P.key] || []);
    if (V.end) return `The story ended with it ahead, ${s.model} to ${s.you}. Start it again, or pick another.`;
    if (s.guessed < GAME_MIN) return `Beat it: you ${s.you}, it ${s.model} after ${s.guessed} letters. Keep going to ${GAME_MIN} and stay level or ahead.`;
    return `Not yet: it leads ${s.model} to ${s.you} after ${s.guessed} letters. Catch up to count.`;
  }
  if (state.mode === "read") {
    if (D.sure) return nextUp(count);
    if (state.by !== "hand") return "Type your own words in the box: the tour's and the stories' words don't count here.";
    if (!state.text.length) return `Type a few words in the box. ${count} of 4 found.`;
    const r = readingOf(state.text);
    const tops = r.guesses.slice(1, state.text.length + 1).map((g) => favorite(g).p);
    const parts = [!p.sure ? `its surest is ${barNum(Math.max(...tops))} (sure needs ${SURE.toFixed(2)}+)` : "", !p.torn ? `its most torn is ${barNum(Math.min(...tops))} (torn needs under ${TORN.toFixed(2)})` : ""].filter(Boolean);
    return `Not yet: ${parts.join("; ")}.${p.sure !== p.torn ? ` ${p.sure ? "Sure" : "Torn"}: found.` : ""} ${count} of 4 found.`;
  }
  if (D.loop && D.invent) return nextUp(count);
  if (state.wby !== "hand") return "The tour's own writing doesn't count: change the temperature, the start or the dice.";
  const parts = [!D.loop ? `longest repeat ${longestRepeat(written()).length} letters (needs ${LOOP})` : "", !D.invent ? `no new word of ${NEW_WORD_MIN}+ letters` : ""].filter(Boolean);
  return `Not yet: ${parts.join("; ")}. ${count} of 4 found.`;
}
// A find, named: which spot was sure or torn, which word was new (the audit: "sigg" ticked two things, silently).
function newsFor(got, ev) {
  const bits = [];
  const at = (want) => {
    const r = readingOf(ev.text);
    for (let i = 1; i <= ev.text.length; i++) { const f = favorite(r.guesses[i]); if (want(f.p)) return { f, ctx: ev.text.slice(Math.max(0, i - 8), i) }; }
    return null;
  };
  if (got.includes("beat")) bits.push("You beat it");
  if (got.includes("sure")) { const a = at((q) => q >= SURE); bits.push(a ? `a sure spot: ${said(a.f.c)} after "${a.ctx}" (${barNum(a.f.p)})` : "a sure spot"); }
  if (got.includes("torn")) { const a = at((q) => q < TORN); bits.push(a ? `a torn one after "${a.ctx}" (${barNum(a.f.p)})` : "a torn spot"); }
  if (got.includes("loop")) bits.push(`a repeat, ${longestRepeat(ev.text).length} letters`);
  if (got.includes("invent")) bits.push(`a new word, "${newWords(ev.text, { min: NEW_WORD_MIN })[0]}"`);
  const p = state.progress, half = p.sure !== p.torn ? ` Now a ${p.sure ? "torn" : "sure"} one.` : "";
  const text = bits.join(", and ").replace(/^./, (c) => c.toUpperCase());
  return `\u2713 ${text}!${half} ${half ? `${solvedCount(p)} of 4 found.` : nextUp(solvedCount(p))}`;
}

function lookSay(V, c) {
  if (c === V.hiddenAt) return `<b>${c === 0 ? "The start" : `Symbol ${c}`}</b>: its guess for the next letter stays hidden until you guess.`;
  const sh = V.sharesAt(c), f = favorite(sh), real = V.realAt(c);
  const what = c === 0 ? "Before any letter, with a blank memory" : `After reading symbol ${c}, ${said(V.text[c - 1])}`;
  return `<b>${what}</b>, its favorite for the next symbol is ${said(f.c)}, with a share of <b>${smallNum(f.p)}</b>${state.mode === "write" ? ` at temperature ${state.temperature}` : ""}` +
    (real === null ? "." : state.mode === "write" ? `; the dice picked ${said(real)}.` : `; the real one was ${said(real)}${real === f.c ? " (right)" : ""}.`);
}

function ariaFor(V) {
  if (state.mode === "guess") return `Guessing game, ${V.P.seen ? "a story it studied" : "a story it never read"}: ${V.r} letters revealed so far, "${V.text}". ` +
    (V.end ? "The story is finished." : "The next letter is hidden.");
  const pairs = [...V.text].slice(0, 60).map((ch, i) => `${glyph(ch)} then ${glyph(favorite(V.R.guesses[i + 1]).c)}`).join("; ");
  return `${state.mode === "write" ? "Its writing" : "It read"} "${V.text.slice(0, 200)}". After each symbol, its favorite for the next: ${pairs}${V.text.length > 60 ? "; and so on" : ""}.`;
}

function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const face = cardNow.solved ? "blep" : "happy";
  if (mode !== "free") return { face };
  return {
    face,
    say: cardNow.solved
      ? "All four. Next door, in The Forgetting Problem, we find out why a memory like this one is hard to train across long gaps."
      : "Everything's on the bench: the guessing game, the reader and the writing desk. Switch between them above the controls. Can you find all four?",
  };
}

function apply(step) {
  const set = step.set || {};
  if (set.mode) state.mode = set.mode;
  if (set.passage) state.passage = set.passage;
  if ("text" in set) { state.text = set.text; state.by = PASSAGES.some((p) => p.text === set.text) ? "story" : "tour"; state.dropped = 0; }
  for (const k of ["start", "temperature", "seed"]) if (k in set) state[k] = set[k];
  if ("look" in set) state.look = set.look;
  else if (state.mode === "guess") state.look = (state.games[state.passage] || []).length;
  else if (state.mode === "write") state.look = clean(state.start).text.length;
  state.wby = "tour";
  state.last = null;
  state.follow = 0;
  state.news = "";
}

// ---------- input ----------
function credit(ev) {
  const before = { ...state.progress };
  state.progress = judge(state.progress, ev);
  const got = Object.keys(state.progress).filter((k) => state.progress[k] && !before[k]);
  state.news = got.length ? newsFor(got, ev) : "";
  return got.length > 0;
}
function guessLetter(ch) {
  if (state.mode !== "guess") return;
  const P = byKey.get(state.passage), g = state.games[P.key] || (state.games[P.key] = []);
  if (g.length >= P.text.length) return;
  const R = readingOf(P.text), i = g.length;
  state.last = { key: P.key, you: ch, model: R.at[i].fav.c, real: P.text[i] };
  g.push(ch);
  state.look = i; // the column whose guess was just judged
  state.follow = i + 1;
  credit({ kind: "game", passage: P, guesses: g });
  tour.draw();
}
$$(".nl-key").forEach((b) => b.addEventListener("click", () => guessLetter(b.dataset.key)));
document.addEventListener("keydown", (e) => {
  if (state.mode !== "guess" || need("[data-group='keys']").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if (t.matches("input, textarea, select")) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : "";
  if (!ALPHABET.includes(k)) return;
  // a space on a focused button would press it; on the keyboard's own keys it means "a space", everywhere else
  // (Back, Next, a story button) it keeps its usual job
  if (k === " " && t.matches("button") && !t.classList.contains("nl-key")) return;
  e.preventDefault();
  guessLetter(k);
  // typing has started: bring keyboard focus into the game, so the next space is a guess, not a press of whatever
  // button was clicked last (Next, a story button). Tabbing back to a button and pressing space still presses it.
  if (t.matches("button") && !t.closest(".nl-keys")) need(".nl-keys").focus({ preventScroll: true });
});
$$("[data-passage]").forEach((b) => b.addEventListener("click", () => {
  state.passage = b.dataset.passage; state.last = null; state.news = "";
  state.look = (state.games[state.passage] || []).length; state.follow = state.look;
  tour.draw();
}));
need("#nl-again").addEventListener("click", () => { state.games[state.passage] = []; state.last = null; state.news = ""; state.look = 0; state.follow = 0; tour.draw(); });
$$('input[name="nl-mode"]').forEach((r) => r.addEventListener("change", () => {
  state.mode = r.value; state.last = null; state.news = "";
  state.look = state.mode === "guess" ? (state.games[state.passage] || []).length : state.mode === "write" ? clean(state.start).text.length : 0;
  state.follow = state.look;
  tour.draw();
}));
need("#nl-text").addEventListener("input", (e) => {
  const c = clean(e.target.value);
  state.text = c.text; state.dropped = c.dropped; state.by = "hand";
  state.look = c.text.length; state.follow = state.look;
  credit({ kind: "read", text: state.text, by: "hand" });
  tour.draw();
});
need("#nl-story").addEventListener("change", (e) => {
  const P = byKey.get(e.target.value);
  if (!P) return;
  state.text = P.text; state.by = "story"; state.dropped = 0; state.look = 1; state.follow = 0; state.news = "";
  tour.draw();
});
need("#nl-look").addEventListener("input", (e) => { state.look = +e.target.value; state.follow = state.look; tour.draw(); });
function rewrite() {
  state.wby = "hand";
  state.look = clean(state.start).text.length; state.follow = 0;
  credit({ kind: "write", text: written(), by: "hand" });
  tour.draw();
}
need("#nl-temp").addEventListener("input", (e) => { state.temperature = TEMPS[+e.target.value]; rewrite(); });
need("#nl-dice").addEventListener("click", () => { state.seed += 1; rewrite(); });
need("#nl-start").addEventListener("input", (e) => { state.start = e.target.value; rewrite(); });
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.findIndex((s) => s.id === "challenge"), { user: true });
  bench.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:next-letter", apply, render, card });
const saved = tour.load();
state.progress = { ...newProgress(), ...(saved.progress || {}) };
state.solved = Boolean(saved.solved);
tour.start();

// toy.js · the bench for Toy 2.7, "Don't Start as Twins": pick a start, train, watch the helpers.
// v0.4 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.4 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): Siggy's good per-try words
//   sat in the card, under the pinned stage while the player was at Train. Now #challenge-status,
//   which tour.js mirrors into the stage, answers every try ("Not yet: still twins, 3 of 4. Press
//   Back to twins, change one number, then Train."), including a copy that can't count yet; the
//   stage's count says whose it is ("Siggy: 3 of 4 right", not a challenge score).
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/init-gemini/): a "Back to twins" button for a fresh twin start (the Twins choice
//   can't be pressed again while it's already chosen, and the old "Reset to this start", now
//   "Rewind to step 0", keeps an edit); tiny blames read "just under 0" or "just over 0", not
//   "−under 0.0001".
//   v0.2 (reviews/init-v1/): Siggy's map (her score over every mix of the two clues), each helper's
//   job in words, scores to three decimals, tiny blames as "under 0.0001" (never "0.0000"), the
//   helpers' jobs named when the challenge is solved.
//
// Practical: one state object, one render(). The net widget draws the 2-2-1 network for the thing
// that's selected; "Train" runs init.js's trainStep (the code the page shows) 500 times, a few at
// a time so the drawing moves; the fingerprints, the twin gap, the flat-end count and the blame
// table are all read from the network as it is. Changing a number (tap a line or a helper) makes
// the current network a new start: the run restarts from there, so "one number changed" always
// means one number changed from the twin start, before training.
// The challenge counts only what the learner did, in the challenge step or free play:
//   one      a start one helper number away from twins, trained until all four are right
//   whisper  the same, with a nudge of 0.05 or less
//   again    after a solve, helper A copied into helper B and 500 more steps: still twins, ≤ 3 right
//
// Philosophical: the twin gap is the number this toy is about, so it's always on screen, printed
// with enough digits that 0.000 can't hide a small difference. When it reads 0, it is 0.

import { trainStep } from "./init.js";
import { THINGS, NAMES, RATE, BATCH, TOUR, PULL, MOOD, GLOROT, twins, random, twinGap, judge, rightCount, flatAnswers, changes, clone } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";
import { createNet, createEditor, fmt, fmtScore, fmtSigned, key } from "../../widgets/net/view.js";
import { forward } from "../../widgets/net/forward.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`init/toy.js: the page is missing ${sel}`);
  return el;
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const HELPER = ["A", "B"];

const state = {
  mode: "twins", value: TOUR.twins, spread: 1, seed: 1,
  origin: twins(TOUR.twins), net: twins(TOUR.twins),
  steps: 0, history: [], thing: "feather", picked: null,
  done: new Set(), copied: null, running: false, event: null,
  copiedEarly: false, // "Copy A into B" pressed before all four were right (it can't count)
};

// ---------- the start ----------
function startNet() {
  if (state.mode === "twins") return twins(state.value);
  if (state.mode === "glorot") return random(GLOROT, state.seed);
  return random(state.spread, state.seed);
}
function restart(from = startNet()) {
  state.origin = clone(from);
  state.net = clone(from);
  state.steps = 0;
  state.history = [trainStep(state.net, THINGS, RATE).ouch];
  state.copied = null;
  state.copiedEarly = false;
}
// The reference for "one number changed": the twin start with the current shared value.
const twinRef = () => twins(state.value);

// ---------- training ----------
function stepOnce() {
  const r = trainStep(state.net, THINGS, RATE);
  state.net = r.net;
  state.steps++;
  state.history.push(trainStep(state.net, THINGS, RATE).ouch);
}
function train(n, done) {
  if (state.running) return;
  state.running = true;
  state.event = null;
  const chunk = reduced() ? n : 20;
  let left = n;
  const tick = () => {
    const k = Math.min(chunk, left);
    for (let i = 0; i < k; i++) stepOnce();
    left -= k;
    tour.draw();
    if (left > 0) requestAnimationFrame(tick);
    else { state.running = false; tour.draw(); done?.(); }
  };
  tick();
}

// ---------- the widget ----------
const bench = need("[data-bench]");
const view = createNet(need("#net"), {
  sizes: [2, 2, 1], names: NAMES,
  w: 480, h: 304, pad: { l: 96, r: 56, t: 52, b: 60 }, maxGap: 136,
  weightT: [0.3, 0.5], tagOffset: [0, 22],
  narrow: { w: 344, h: 320, pad: { l: 40, r: 44, t: 62, b: 64 }, maxGap: 136, weightT: [0.3, 0.55], tagOffset: [0, 24] },
  valueDigits: 2, weightDigits: 2, showMood: true,
  face: "/art/siggy-face-happy.webp",
  onPick: (pick, how) => {
    state.picked = key(state.picked) === key(pick) ? null : pick;
    openEditor(how === "key");
    tour.draw();
    if (state.picked && showNow().includes("edit") && matchMedia("(max-width: 960px)").matches) {
      need("#edit-box").scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" });
    }
  },
});
const editor = createEditor(need("#editor"));

// What a pick means: a pull (a line), a helper's mood, or Siggy's mood. A clue is the thing's.
function specFor(p) {
  if (!p || (p.kind === "node" && p.l === 0)) return null;
  if (p.kind === "edge") {
    return { kind: "pull", label: "pull", ...PULL, fmt: (v) => fmt(v, 2),
      get: () => state.net[p.l].pull[p.j][p.i], set: (v, n) => { n[p.l].pull[p.j][p.i] = v; } };
  }
  return { kind: "mood", label: "mood", ...MOOD, fmt: (v) => fmt(v, 2),
    get: () => state.net[p.l - 1].mood[p.j], set: (v, n) => { n[p.l - 1].mood[p.j] = v; } };
}
const who = (l, j) => (l === 0 ? NAMES[0][j] : l === 1 ? `helper ${HELPER[j]}` : "Siggy");
function pickName(p) {
  if (p.kind === "edge") return `the pull from ${who(p.l, p.i)} to ${who(p.l + 1, p.j)}`;
  return `${who(p.l, p.j)}'s mood`;
}
// An edit makes the current network, with that one number changed, the new start.
function edit(s, v) {
  const n = clone(state.net);
  s.set(Math.round(v * 100) / 100, n);
  state.event = null;
  restart(n);
  tour.draw();
}
function openEditor(focus = false) {
  const s = specFor(state.picked);
  if (!s || !showNow().includes("edit")) { editor.close(); return; }
  editor.open({ ...s, value: s.get(), onInput: (v) => edit(s, v) }, { focus });
}

// ---------- drawing helpers ----------
const f2 = (v) => fmt(v, 2), f3 = (v) => fmt(v, 3);
// A blame that's tiny but not zero says so, rather than printing as 0.0000 (or as "−under 0.0001",
// which reads as if every negative number weren't under 0.0001).
const fmtBlame = (g) => (g === 0 ? "0" : Math.abs(g) < 0.00005 ? (g < 0 ? "just under 0" : "just over 0") : fmtSigned(g, 4));
// Siggy's map: her score over every mix of wiggle and noise, on a 16 × 16 grid.
const MAP_N = 16;
function drawMap(net) {
  const svg = need("#map"), cell = 160 / MAP_N;
  let rects = "";
  for (let i = 0; i < MAP_N; i++) for (let k = 0; k < MAP_N; k++) {
    const x1 = (i + 0.5) / MAP_N, x2 = (k + 0.5) / MAP_N;
    const s = forward(net, [x1, x2]).out[0];
    const fun = s > 0.5, depth = Math.min(1, Math.abs(s - 0.5) * 2.4);
    rects += `<rect x="${(20 + i * cell).toFixed(1)}" y="${(20 + (MAP_N - 1 - k) * cell).toFixed(1)}" width="${(cell + 0.3).toFixed(1)}" height="${(cell + 0.3).toFixed(1)}" class="${fun ? "fun" : "dull"}" style="--d:${depth.toFixed(2)}"/>`;
  }
  const pic = (t) => { const x = 20 + t.clues[0] * 160, y = 180 - t.clues[1] * 160; return `<image href="/art/thing-${t.key}.webp" x="${x - 15}" y="${y - 15}" width="30" height="30"/>`; };
  svg.innerHTML = `${rects}<rect class="frame" x="20" y="20" width="160" height="160"/>${THINGS.map(pic).join("")}` +
    `<text x="100" y="197" text-anchor="middle">wiggle →</text><text x="8" y="100" text-anchor="middle" transform="rotate(-90 8 100)">noise →</text>`;
}
// What each helper is high for (its answer above 0.5): its job, in words.
function jobs(rows) {
  return [0, 1].map((j) => {
    const hi = rows.filter((r) => r.helpers[j] > 0.5).map((r) => r.key);
    return `helper ${HELPER[j]}: ${hi.length === 0 ? "high for nothing" : hi.length === 4 ? "high for everything" : `high for the ${hi.join(", ")}`}`;
  });
}
// The twin gap: three decimals, unless that would print a non-zero gap as 0.000.
function fmtGap(g) {
  if (g === 0) return "0 (twins)";
  if (g < 0.0005) return g.toExponential(1).replace("e-", " × 10^−");
  return f3(g);
}
function drawHistory() {
  const svg = need("#hist"), hs = state.history;
  const W = 320, H = 110, P = 22;
  const n = Math.max(BATCH, hs.length - 1), top = Math.max(0.6, ...hs);
  const X = (k) => P + (k / n) * (W - P - 8), Y = (v) => H - 18 - (v / top) * (H - 30);
  const every = Math.max(1, Math.ceil(hs.length / 320));
  const pts = hs.filter((_, k) => k % every === 0 || k === hs.length - 1).map((v, idx, arr) => {
    const k = idx === arr.length - 1 ? hs.length - 1 : idx * every;
    return `${X(k).toFixed(1)},${Y(v).toFixed(1)}`;
  }).join(" ");
  svg.innerHTML = `<line class="axis" x1="${P}" y1="${H - 18}" x2="${W - 8}" y2="${H - 18}"/><line class="axis" x1="${P}" y1="8" x2="${P}" y2="${H - 18}"/>` +
    `<text x="${W - 8}" y="${H - 5}" text-anchor="end">steps →</text><text x="${P + 4}" y="16">ouch</text>` +
    `<polyline class="line" points="${pts}"/><circle class="dot" cx="${X(hs.length - 1).toFixed(1)}" cy="${Y(hs.at(-1)).toFixed(1)}" r="4.5"/>`;
  need("#hist-text").textContent = state.steps === 0 ? `${f3(hs[0])} at the start, no steps yet` : `${f3(hs[0])} at the start, ${f3(hs.at(-1))} after ${state.steps.toLocaleString("en-US")} step${state.steps === 1 ? "" : "s"}`;
}

const showNow = () => (tour.mode === "free" ? SHOW_ALL : tour.step.show);
const crediting = () => tour.mode === "free" || tour.step.id === "challenge";

// ---------- render ----------
let cardNow = {};
function render() {
  const show = showNow();
  $$("[data-group]").forEach((g) => {
    const want = g.dataset.group.split(" ");
    g.hidden = !want.some((w) => show.includes(w) || (w === "start" && ["value", "random", "glorot"].some((s) => show.includes(s))));
  });

  const rows = judge(state.net);
  const th = THINGS.find((t) => t.key === state.thing);
  const run = rows.find((r) => r.key === state.thing).run;
  view.draw({ layers: state.net, run, picked: state.picked, show: { weights: true, grads: false } });

  // under the network: Siggy's four answers
  for (const r of rows) {
    const b = need(`[data-thing="${r.key}"]`);
    b.setAttribute("aria-pressed", String(r.key === state.thing));
    $("[data-score]", b).textContent = fmtScore(r.score, 3);
    b.dataset.right = String(r.right);
    b.setAttribute("aria-label", `${r.name}: Siggy's score ${fmtScore(r.score, 2)}, ${r.score > 0.5 ? "fun" : "not fun"}, ${r.right ? "right" : "wrong"}. Put it through the network.`);
  }
  const nRight = rows.filter((r) => r.right).length;
  // whose score this is, in so many words: a bare "3 of 4 right" read as the challenge (24 Dec audit)
  need("#right-count").textContent = `Siggy: ${nRight} of 4 right`;
  need("#step-count").textContent = state.steps.toLocaleString("en-US");
  need("#thing-now").textContent = th.name;

  // fingerprints, the twin gap, the flat ends
  rows.forEach((r) => r.helpers.forEach((a, j) => {
    const c = need(`[data-print="${j}:${r.key}"]`);
    c.textContent = fmtScore(a, 2);
    c.style.setProperty("--k", a.toFixed(3));
  }));
  const gap = twinGap(state.net);
  need("#twin-gap").textContent = fmtGap(gap);
  need("#twin-gap").dataset.twins = String(gap === 0);
  need("#flat-count").textContent = String(flatAnswers(state.net));

  // the blame on each helper's numbers, added over the four things, right now
  const bl = trainStep(state.net, THINGS, RATE).blame;
  [0, 1].forEach((j) => {
    const vals = [bl.blamePull[0][j][0], bl.blamePull[0][j][1], bl.blameMood[0][j], bl.blamePull[1][0][j]];
    vals.forEach((v, i) => { need(`[data-blame="${j}:${i}"]`).textContent = fmtBlame(v); });
  });
  need("#blame-siggy").textContent = fmtBlame(bl.blameMood[1][0]);
  const jb = jobs(rows);
  need("#jobs-line").textContent = `Jobs right now · ${jb[0]} · ${jb[1]}`;
  drawMap(state.net);
  need("#map-words").textContent = nRight === 4 ? "Right now she has all four corners right." : `Right now she has ${nRight} of the four corners right.`;

  // the start controls mirror state
  $$('input[name="start"]').forEach((i) => { i.checked = i.value === state.mode; });
  need("#value").value = state.value; need("#value-out").textContent = state.value.toFixed(1);
  need("#spread").value = state.spread; need("#spread-out").textContent = state.spread.toFixed(1);
  need("#dice-no").textContent = state.mode === "twins" ? "" : `dice roll #${state.seed}`;
  need("#value-row").hidden = state.mode !== "twins" || !show.includes("value");
  need("#spread-row").hidden = state.mode !== "random" || !show.includes("random");
  need("#roll-row").hidden = state.mode === "twins" || !(show.includes("random") || show.includes("glorot"));
  need("#glorot-line").hidden = state.mode !== "glorot";
  ["#train", "#one-step", "#copy-ab", "#roll", "#to-twins"].forEach((s) => { need(s).disabled = state.running; });

  // the edit box: what's picked, and how the start differs from twins
  const s = specFor(state.picked);
  need("#edit-what").innerHTML = !state.picked ? "Tap a line (a pull) or a helper or Siggy (a mood) on the network."
    : !s ? "That's a clue: 0 or 1, from the thing in the grass. Tap a thing under the network to put it through."
      : `<b>${pickName(state.picked)}</b>: ${f2(s.get())}`;
  need("#nudges").hidden = !s;
  if (s) editor.sync(s.get()); else editor.close();
  const diff = state.mode === "twins" ? changes(twinRef(), state.origin) : null;
  need("#changed-line").textContent = !diff ? "The start isn't twins (it's random), so there's nothing to compare it with."
    : diff.length === 0 ? `This start is the twin start: every pull ${state.value.toFixed(1)}, every mood 0.`
      : diff.length === 1 ? `This start is one number away from twins: ${diff[0].name}, ${fmtSigned(diff[0].by, 2)}.`
        : `This start differs from twins in ${diff.length} numbers. For the challenge, press “Back to twins” and change just one.`;

  // the challenge
  if (crediting() && state.steps > 0) {
    if (nRight === 4 && diff && diff.length === 1 && diff[0].i !== 8) {
      if (!state.done.has("one")) { state.done.add("one"); state.event = "one"; }
      if (Math.abs(diff[0].by) <= 0.05 + 1e-9 && !state.done.has("whisper")) { state.done.add("whisper"); state.event = "whisper"; }
    }
    if (state.copied && state.steps - state.copied >= BATCH && gap === 0 && nRight <= 3 && !state.done.has("again")) {
      state.done.add("again"); state.event = "again";
    }
  }
  const parts = ["one", "whisper", "again"];
  parts.forEach((k) => {
    const t = need(`[data-part="${k}"]`);
    t.dataset.right = String(state.done.has(k));
    t.setAttribute("aria-label", `${t.dataset.name}: ${state.done.has(k) ? "done" : "not yet"}`);
  });
  const n = parts.filter((k) => state.done.has(k)).length;
  need("#tracker-count").textContent = `${n} of 3`;
  const solved = n === 3;
  bench.dataset.solved = String(solved);
  need("#challenge-status").textContent = solved
    ? "All three: one nudge broke the tie, even a whisper of one did, and copying A into B made twins again. The start matters."
    : verdict({ n, nRight, gap, diff });
  const saved = tour.load();
  if ((saved.done || []).length !== state.done.size || (solved && !saved.solved)) tour.save({ done: [...state.done], ...(solved ? { solved: true } : {}) });
  cardNow = { solved, nRight, gap, diff };
  drawHistory();
}

// Right or not, in words (24 Dec): the sentence the stage shows after every try. A part just done and
// what's next, or what this try lacked: still twins, more than one number changed, Siggy's own mood
// (which belongs to neither helper), not yet four right, a nudge too big for a whisper, a copy made
// too early. Short: on a phone it's two lines in the pinned stage. Every number is the toy's own.
const NEXT = { one: "change one helper number, then Train", whisper: "a nudge of 0.05 or less", again: "copy A into B, then Train" };
function verdict({ n, nRight, gap, diff }) {
  const of = `${n} of 3 done.`;
  const next = NEXT[["one", "whisper", "again"].find((k) => !state.done.has(k))];
  const said = {
    one: "\u2713 One number, and the helpers came apart.",
    whisper: "\u2713 A whisper, 0.05 or less, did it too.",
    again: `\u2713 Copied and trained: twins again, ${nRight} of 4.`,
  };
  if (state.event && said[state.event]) return `${said[state.event]} ${of} Next: ${next}.`;
  if (!crediting()) return `The tour is practice: parts count from its last step. ${of}`;
  if (state.running) return `Training\u2026 ${state.steps.toLocaleString("en-US")} steps. ${of}`;
  if (state.copied !== null && !state.done.has("again")) return `Copied: ${Math.min(BATCH, state.steps - state.copied)} of ${BATCH} steps. Press Train; watch the gap. ${of}`;
  if (state.copiedEarly) return `That copy can't count: copy once all four are right. ${of}`;
  if (!diff) return `Parts count from a twin start: press Back to twins. ${of}`;
  if (diff.length > 1) return `${diff.length} numbers differ from twins: Back to twins, change one. ${of}`;
  if (diff.length === 0) {
    return state.steps === 0 ? `Twins: tap a line or a helper, change one number, Train. ${of}`
      : `Not yet: still twins, ${nRight} of 4. Back to twins, change one number. ${of}`;
  }
  if (diff[0].i === 8) return `Siggy's mood is neither helper's: change a helper's number. ${of}`;
  if (state.steps === 0) return `One number changed (${fmtSigned(diff[0].by, 2)}). Now press Train. ${of}`;
  if (nRight < 4) return `Not yet: ${nRight} of 4 after ${state.steps.toLocaleString("en-US")} steps. Train more, or nudge more. ${of}`;
  if (!state.done.has("whisper") && Math.abs(diff[0].by) > 0.05 + 1e-9) return `All four, but that nudge was ${Math.abs(diff[0].by).toFixed(2)}: a whisper is 0.05 or less. ${of}`;
  return `Next: ${next}. ${of}`;
}

// What Siggy says in the challenge and free play depends on what just happened.
function card({ mode, step }) {
  if (mode !== "free" && step.id !== "challenge") return {};
  const { solved, nRight, gap, diff } = cardNow;
  const lines = {
    one: { face: "amazed", say: `One number, and my helpers came apart and learned two different jobs (${jobs(judge(state.net)).join("; ")}). All four right! Can you do it with a smaller nudge?` },
    whisper: { face: "blep", say: "A nudge of 0.05 or less, and it still worked. Once twins stop being exactly equal, training pulls them further apart. Now try copying helper A into helper B." },
    again: { face: "puzzled", say: "Copied, trained, and twins again: the twin gap stayed at 0 and I'm back to three of four or fewer. Two copies of one helper are one helper." },
  };
  if (state.event && lines[state.event]) return lines[state.event];
  if (state.steps >= BATCH && diff && diff.length === 1 && diff[0].i === 8 && gap === 0) {
    return { face: "puzzled", say: "Still twins! You changed my own mood, and it belongs to neither helper, so they still get the same blame. Change one of THEIR numbers." };
  }
  if (state.steps >= BATCH && diff && diff.length === 0 && gap === 0) {
    return { face: "puzzled", say: `Twins again, ${nRight} of 4. Press “Back to twins”, then tap a line or a helper and change one of its numbers before you train.` };
  }
  if (state.steps >= 4 * BATCH && diff && diff.length === 1 && nRight < 4) {
    return { face: "puzzled", say: `${state.steps.toLocaleString("en-US")} steps and not there yet. Tiny nudges can take a very long time to grow. Press “Back to twins” and try a bigger one, or a different number.` };
  }
  if (solved) return { face: "blep", say: "All three parts done. In free play, try a tiny nudge of 0.01 and see how long it takes, or a giant one." };
  if (mode === "free") return { face: "happy", say: "Everything's on the bench: every kind of start, training, the fingerprints and the blame. Tap any line or helper to change it." };
  return {};
}

function apply(st) {
  const set = st.set || {};
  if (set.start) state.mode = set.start;
  if (set.value !== undefined) state.value = set.value;
  if (set.spread !== undefined) state.spread = set.spread;
  if (set.seed !== undefined) state.seed = set.seed;
  state.picked = null;
  state.event = null;
  restart();
  for (let i = 0; i < (set.trained || 0); i++) stepOnce();
  editor.close();
  queueMicrotask(() => view.settle());
}

// ---------- wiring ----------
need("#train").addEventListener("click", () => train(BATCH));
need("#one-step").addEventListener("click", () => { if (!state.running) { state.event = null; stepOnce(); tour.draw(); } });
need("#restart").addEventListener("click", () => { state.event = null; restart(state.origin); tour.draw(); });
// Back to twins: the challenge's fresh start, whatever was edited or trained before.
need("#to-twins").addEventListener("click", () => {
  if (state.running) return;
  state.mode = "twins"; state.event = null;
  restart();
  need("#announce").textContent = `Back to twins: every pull ${state.value.toFixed(1)}, every mood 0, no steps yet.`;
  tour.draw();
});
need("#copy-ab").addEventListener("click", () => {
  if (state.running) return;
  const n = clone(state.net), [h, o] = n;
  h.pull[1] = [...h.pull[0]]; h.mood[1] = h.mood[0]; o.pull[0][1] = o.pull[0][0];
  const wasSolved = rightCount(state.net) === 4;
  state.net = n;
  state.copied = wasSolved && crediting() ? state.steps : null;
  state.copiedEarly = !wasSolved;
  state.history.push(trainStep(n, THINGS, RATE).ouch);
  state.event = null;
  need("#announce").textContent = `Helper B is now a copy of helper A. Twin gap ${fmtGap(twinGap(n))}.`;
  tour.draw();
});
$$('input[name="start"]').forEach((i) => i.addEventListener("change", () => { state.mode = i.value; state.picked = null; restart(); tour.draw(); }));
need("#value").addEventListener("input", (e) => { state.value = +e.target.value; restart(); tour.draw(); });
need("#spread").addEventListener("input", (e) => { state.spread = +e.target.value; restart(); tour.draw(); });
need("#roll").addEventListener("click", () => { state.seed = (state.seed % 9999) + 1; restart(); tour.draw(); need("#announce").textContent = `New random start, dice roll ${state.seed}.`; });
$$("[data-thing]").forEach((b) => b.addEventListener("click", () => { state.thing = b.dataset.thing; tour.draw(); view.pulse(); }));
$$("[data-nudge]").forEach((b) => b.addEventListener("click", () => {
  const s = specFor(state.picked);
  if (s) edit(s, s.get() + Number(b.dataset.nudge));
}));
$("[data-goto-challenge]")?.addEventListener("click", () => {
  tour.goto(STEPS.length - 1, { user: true });
  bench.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: "trcl-toys:init", apply, render, card });
for (const k of tour.load().done || []) state.done.add(k);
tour.start();


// toy.js · the bench for "Sharing Out the Certainty": scores in, shares out, a kitten's moods.
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): the challenge line is now
//   #challenge-status (it was #mood-status, which tour.js doesn't know), so it shows in the pinned
//   stage and the win banner quotes it; after every move it names a mood just found, or the nearest
//   miss with its number ("Not yet: Dithery needs every toy at 0.30 or less; the laser dot has
//   0.33."). The sliders sit below the card on a phone, so the card's "Decisive!" was out of view.
// v0.2 · 23DEC2026 · Flame Johnson
//   v0.2 (outside reviews): shares print with largest-remainder rounding, so the ones on screen add
//   up to 1.00; a printed 0.00 that isn't really zero says so; temperature ends read "sharper"
//   and "more even".
// v0.1: first build.
//
// Practical: one state object, one render(). The score and share rows are the bars widget
// (widgets/bars/bars.js), which runs softmax.js, the code the page shows. render() lights the
// stage from the same numbers: each toy glows with its share, the split bar shares out one whole,
// and the mood tracker ticks what the learner has found. A mood counts only when the learner's own
// move made it (a score, the temperature, a +1/-1), in the challenge or free play.
//
// Philosophical: the glow under each toy is its share and nothing else, and the number is printed
// beside it. If the laser glows brighter than the mouse, a score made it so, and the learner can
// find which one.

import { softmax, favorites } from "../../widgets/bars/softmax.js";
import { createBars } from "../../widgets/bars/bars.js";
import { ALL, BOX, FEATHER, MOODS, RANGES, START, THINGS, moodsOf, shown } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:softmax";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const f2 = (v) => v.toFixed(2);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  scores: [...START.scores],
  temperature: START.temperature,
  box: false,       // has the cardboard box landed?
  found: new Set(), // moods found by the learner
  event: null,      // the mood just found, for Siggy's face
};
const four = () => state.scores.slice(0, THINGS.length);

// ---------- the bars ----------
const bars = createBars(need("#bars"), {
  items: ALL.map((t) => ({ key: t.key, label: t.label, img: `/art/thing-${t.key}.webp` })),
  scores: state.scores, range: RANGES.score,
  temperature: state.temperature, tempRange: { ...RANGES.temp, label: "Temperature", low: "cooler: sharper", high: "warmer: more even" },
  format: (vals) => shown(vals).map((v) => v.toFixed(2)),
  left: { label: "Score · how much she wants it (\u22128 to 8)", digits: 2 },
  right: { label: "Share · of her attention", digits: 2, min: 0, max: 1 },
  hidden: [BOX.key], pickLabel: "her pick", tieLabel: "tied", idPrefix: "score",
  onScore: (i, v) => { state.scores[i] = v; learnerMoved(); },
  onTemp: (t) => { state.temperature = t; learnerMoved(); },
});

// ---------- the moods ----------
const hunting = () => tour.mode === "free" || tour.step.id === "moods";
function learnerMoved() {
  // Siggy's "found it" line stays while that mood is still showing.
  const now = state.box ? [] : moodsOf(four(), state.temperature);
  if (!now.includes(state.event)) state.event = null;
  if (hunting() && !state.box) {
    for (const m of now) {
      if (state.found.has(m)) continue;
      state.found.add(m);
      state.event = m;
      need("#announce").textContent = `Found a mood: ${MOODS.find((x) => x.key === m).name}. ${state.found.size} of ${MOODS.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw();
}
function shift(by) {
  const live = state.box ? ALL.length : THINGS.length;
  const next = state.scores.map((s, i) => (i < live ? s + by : s));
  if (next.slice(0, live).some((s) => s > RANGES.score.max || s < RANGES.score.min)) return;
  state.scores = next;
  learnerMoved();
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  const sharing = show.includes("shares");
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });

  bars.set({ scores: state.scores, temperature: state.temperature, hidden: state.box ? [] : [BOX.key], showRight: sharing, showTemp: show.includes("temp") });
  const inPlay = state.box ? ALL : THINGS;
  const scores = state.scores.slice(0, inPlay.length);
  const shares = softmax(scores, state.temperature);
  const printed = shown(shares); // two decimals, adding up to exactly 1.00
  const favs = favorites(scores);

  // the stage: each toy glows with its share, and the share is printed beside it
  need("[data-bench]").dataset.sharing = String(sharing);
  ALL.forEach((t, i) => {
    const li = need(`[data-toy-key="${t.key}"]`);
    li.hidden = i >= inPlay.length;
    const sh = i < inPlay.length ? shares[i] : 0;
    li.style.setProperty("--share", String(sharing ? sh : 0));
    $("[data-share]", li).textContent = sharing && i < inPlay.length ? f2(printed[i]) : "";
    $("[data-score]", li).textContent = `score ${state.scores[i].toFixed(2)}`;
    const fav = favs.includes(i);
    li.dataset.pick = String(fav);
    $(".sm-pick", li).hidden = !fav;
    $(".sm-pick", li).textContent = favs.length > 1 ? "tied" : "her pick";
  });
  // the split: one whole bar, shared out
  ALL.forEach((t, i) => {
    const seg = need(`[data-seg="${t.key}"]`);
    seg.hidden = i >= inPlay.length;
    seg.style.width = `${(i < inPlay.length ? shares[i] : 0) * 100}%`;
    seg.dataset.wide = String(i < inPlay.length && shares[i] >= 0.12); // room for the toy's picture
  });
  need("#split").setAttribute("aria-label", `Her attention, shared out: ${inPlay.map((t, i) => `${t.label} ${f2(printed[i])}`).join(", ")}.`);
  need("#pick-name").textContent = favs.length > 1 ? `a tie: ${favs.map((i) => inPlay[i].label).join(" and ")}` : inPlay[favs[0]].name;
  need("#t-out").textContent = state.temperature.toFixed(1);
  need("#sum-out").textContent = f2(printed.reduce((a, b) => a + b, 0));
  // A share printed as 0.00 is still a sliver above zero; say so where it happens.
  need("#sum-note").textContent = printed.some((p, i) => p === 0 && shares[i] > 0) ? "(rounded: a 0.00 is a sliver, never zero)" : "(rounded)";

  // the shift buttons can't push a score off the end of its bar
  const live = inPlay.length;
  need("#plus1").disabled = state.scores.slice(0, live).some((s) => s + 1 > RANGES.score.max);
  need("#minus1").disabled = state.scores.slice(0, live).some((s) => s - 1 < RANGES.score.min);

  // the moods: tracker under the stage, rows below
  const now = state.box ? [] : moodsOf(four(), state.temperature);
  for (const m of MOODS) {
    const got = state.found.has(m.key);
    const b = need(`[data-mood-key="${m.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now.includes(m.key));
    b.setAttribute("aria-label", `${m.name}: ${got ? "found" : "not yet"}`);
    const row = $(`[data-mood-row="${m.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "found" : "not yet");
      $("[data-now]", row).textContent = now.includes(m.key) ? "she's like this right now" : "";
    }
  }
  const solved = state.found.size === MOODS.length;
  need("#mood-count").textContent = `${state.found.size} of ${MOODS.length}`;
  need("#challenge-status").textContent = solved
    ? "All four moods. Same formula, two knobs: you just played a softmax like an instrument."
    : verdict(scores, favs);
  need("[data-bench]").dataset.solved = String(solved);
  $$("[data-after-solve]").forEach((el) => { el.hidden = !solved && !tour.load().solved; });
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });

  // the box: the ratio between two old toys, with and without it
  const lm = (sc) => { const s = softmax(sc, state.temperature); return s[2] / s[0]; }; // laser ÷ mouse
  need("#ratio-without").textContent = f2(lm(four()));
  need("#ratio-with").textContent = f2(lm(state.scores.slice(0, ALL.length)));
  need("#put-box").textContent = state.box ? "Take the box away" : "Put the box down";
}

// Right or not, in words (24 Dec): after every move, the mood just found, or the nearest mood not yet
// found and what it still needs, on the shares as the page prints them (the same numbers the moods
// are judged on, world.js). Short: on a phone it's two lines in the pinned stage.
const name = (i) => THINGS[i].name;
function verdict(scores, favs) {
  const of = `${state.found.size} of ${MOODS.length} found.`;
  const left = MOODS.filter((m) => !state.found.has(m.key));
  if (state.box) return `With the box down, moods don't count: take it away. ${of}`;
  if (!hunting()) return `The tour is practice: moods count from its last step. ${of}`;
  const sc = four(), p = shown(softmax(sc, state.temperature));
  const top = p.indexOf(Math.max(...p));
  if (state.event) {
    const m = MOODS.find((x) => x.key === state.event);
    const why = {
      decisive: `${name(top)} has ${f2(p[top])}`,
      dithery: `none above ${f2(p[top])}`,
      feather: `the feather wand has ${f2(p[FEATHER])}`,
      torn: `two tie at ${f2(p[favs[0]])}`,
    }[m.key];
    return `\u2713 ${m.name}: ${why}. ${of}${left.length ? ` Next: ${left[0].name}.` : ""}`;
  }
  // the nearest miss: how far each mood not yet found is from its rule, in shares
  const fav = favorites(sc);
  const miss = left.map((m) => {
    if (m.key === "decisive") return { gap: 0.9 - p[top], say: `Decisive needs one \u2265 0.90; ${name(top)} has ${f2(p[top])}` };
    if (m.key === "dithery") return { gap: p[top] - 0.3, say: `Dithery needs all \u2264 0.30; ${name(top)} has ${f2(p[top])}` };
    if (m.key === "feather") {
      return fav.length === 1 && fav[0] === FEATHER
        ? { gap: 0.7 - p[FEATHER], say: `Feather fan needs \u2265 0.70; the feather wand has ${f2(p[FEATHER])}` }
        : { gap: 0.75 - p[FEATHER], say: `Feather fan needs the feather wand on top` };
    }
    if (fav.length === 2) {
      const v = p[fav[0]];
      return { gap: v < 0.45 ? 0.45 - v : v - 0.5, say: `Torn needs 0.45 to 0.50 each; the tied two have ${f2(v)}` };
    }
    const sorted = [...p].sort((a, b) => b - a);
    return { gap: 0.1 + sorted[0] - sorted[1], say: "Torn needs two toys tied for favorite" };
  }).sort((a, b) => a.gap - b.gap);
  return miss.length ? `Not yet: ${miss[0].say}. ${of}` : of;
}

// What Siggy says beyond the step's words.
function card({ mode, step }) {
  if (mode !== "free" && step.id === "chances") {
    const sc = four(), favs = favorites(sc);
    if (favs.length !== 1) return { note: "Make one toy the favorite to compare its share with doubled scores." };
    const i = favs[0], a = softmax(sc, state.temperature)[i], b = softmax(sc.map((s) => 2 * s), state.temperature)[i];
    return { note: `Right now my favorite, ${THINGS[i].name}, gets ${f2(a)}. Double every score and it would get ${f2(b)}, exactly what halving the temperature does. Same toys, same order, same favorite.` };
  }
  if (mode !== "free" && step.id !== "moods") return {};
  const done = state.found.size === MOODS.length;
  const said = {
    decisive: "Decisive! One toy has nearly all of me. Nothing else stands a chance.",
    dithery: "Dithery. I can't decide, they're all about the same to me.",
    feather: "Feather fan! The feather wand is the one, and by a lot.",
    torn: "Torn! Two favorites, perfectly tied. I'm going to sit here and stare at both.",
  };
  if (state.event && said[state.event]) return { face: "amazed", say: `${said[state.event]} ${done ? "That's all four!" : `${state.found.size} of ${MOODS.length}.`}` };
  if (mode === "free") {
    if (state.box) return { face: "blep", say: "A box! Watch: it takes a share from every toy, but the laser still gets the same multiple of the mouse's share as before." };
    return { face: done ? "blep" : "happy", say: done ? "Every mood found. Something new has landed below the bench." : "Everything's on the bench. Find my four moods." };
  }
  return {};
}

function apply(step) {
  if (step.set?.reset) {
    state.scores = [...START.scores];
    state.temperature = START.temperature;
    state.box = false;
  }
  state.event = null;
}

// ---------- wiring ----------
need("#plus1").addEventListener("click", () => shift(1));
need("#minus1").addEventListener("click", () => shift(-1));
need("#put-box").addEventListener("click", () => {
  state.box = !state.box;
  state.event = null;
  if (tour.mode === "tour") tour.leave();
  tour.draw();
  if (state.box) need("[data-bench]").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
});

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (MOODS.some((m) => m.key === k)) state.found.add(k);
tour.start();

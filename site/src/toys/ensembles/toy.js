// toy.js · the bench for Toy 5.6, "Ask the Whole Litter": one kitten, a litter of kittens, a vote.
// v0.3 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.3 (Angie's 14-year-old on Toy 1.1: "I can't tell when I've won"): every tap and every New
//   world gets a plain answer in #challenge-status, mirrored into the pinned stage by tour.js: "Not
//   yet: 25 of 25 say toy here. A split is 12 or 13: tap nearer the litter's border." A miss used to
//   show only a crosshair, with the tap's answer in a fieldset below the card. A new tap also ends
//   the last find's words (Siggy's card kept "A split decision!" through the next miss).
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
//   v0.2 (GPT's and Gemini's reviews, reviews/ensembles-v1/): a tap near a new thing reads that very
//   thing (the probe snaps to it), so the read-out and the tick always agree; "loses" needs a new
//   world (not a new litter) and all 25 voting; the straight-kitten step speaks before and after the
//   switch, against the always-"not a toy" yardstick; both kittens' handling of the wrong notes said.
// v0.1: first build.
//
// Practical: the plane widget draws the map (src/widgets/plane/); litterModel (ensemble-model.js)
// draws a lone kitten and a litter that this file teaches with ensemble.js, the code the page shows.
// Kittens learn in the background, a few per animation frame, so the litter fills in one wobbly
// border at a time ("kitten 7 of 25"); finished litters are kept, so a tour step or a world you've
// visited comes back at once. Everything is seeded: world W's notes and new things, litter L's
// handfuls and starting weights.
// The challenge counts only the learner's own moves in the tour's last step or free play, with the
// bendy litter of 25 fully taught:
//   split  a probe where the litter votes 12 to 13 or 13 to 12
//   wiser  a probe on a new thing the lone kitten gets wrong and the litter gets right
//   loses  a world, reached with "New world", where the litter gets more new things wrong
//
// Philosophical: the toy never hides the worlds where the litter loses. A method you can only
// trust when it's shown at its best isn't one you understand.

import { createPlane } from "../../widgets/plane/plane.js";
import { litterModel, study } from "../../widgets/plane/ensemble-model.js";
import { makeWorld, loneKitten, plan, teach, alwaysNot, wrongNotes, SIZES, MAX_LITTER, NAMES, CENTER, RADIUS, N_PRACTICE, N_NEW, TOUR_WORLD } from "./world.js";
import { litterSays } from "../../widgets/plane/ensemble.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";

const KEY = "trcl-toys:ensembles";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const NEAR = 0.035;      // how close a tap must be to a new thing to count as tapping it (map units)
const BUDGET = 120;      // milliseconds of teaching between redraws (a redraw costs as much as a kitten)
const NAMES_DONE = { split: "a split decision", wiser: "where the litter is wiser", loses: "a world where the litter loses" };

const state = {
  worldSeed: TOUR_WORLD, litterSeed: TOUR_WORLD, kind: "bendy",
  sizeIdx: SIZES.length - 1,
  view: "lone", handful: -1,
  fresh: false, members: true, lone: true, truth: false,
  shown: 0,              // how many of the litter are on the map (they arrive one by one)
  wantLitter: false,     // the litter has been asked for in this step
  probe: null,           // { at, votes, of, lone, near }
  moved: false,          // the learner pressed "New world" since the last preset (a new litter doesn't count)
  done: { split: false, wiser: false, loses: false },
  event: null,
};
const model = litterModel({ center: CENTER, radius: RADIUS });
const hunting = () => tour.mode === "free" || tour.step.id === "challenge";

// ---------- the worlds and their litters, kept once taught ----------
const kept = new Map();  // `${world}|${litter}|${kind}` -> { world, lone, copies, kittens: [] }
const keyNow = () => `${state.worldSeed}|${state.litterSeed}|${state.kind}`;
function entry() {
  const k = keyNow();
  if (!kept.has(k)) {
    const world = makeWorld(state.worldSeed);
    const sets = { practice: world.practice, fresh: world.fresh };
    kept.set(k, { world, sets, lone: study(loneKitten(world, state.kind), sets), copies: plan(world, state.litterSeed), kittens: [] });
  }
  return kept.get(k);
}
const full = () => entry().kittens.length >= MAX_LITTER;
const fullShown = () => state.shown >= MAX_LITTER && full();

// Teach the litter in the background: a few kittens at a time, each studied as it arrives, with a
// redraw in between so the page stays responsive (a timer, not an animation frame: a frame can be
// held back, and the teaching would crawl).
let teaching = 0;
const stopTeaching = () => { if (teaching) { clearTimeout(teaching); teaching = 0; } };
function teachSome() {
  teaching = 0;
  if (!state.wantLitter) return;
  const e = entry(), t0 = performance.now();
  while (e.kittens.length < MAX_LITTER && performance.now() - t0 < BUDGET) {
    const k = e.kittens.length;
    e.kittens.push(study(teach(e.world, state.kind, state.litterSeed, k, e.copies[k]), e.sets));
  }
  state.shown = Math.max(state.shown, Math.min(e.kittens.length, state.shown + 3)); // a few more borders each time
  if (state.shown < MAX_LITTER) teaching = setTimeout(teachSome, 16);
  else litterReady();
  tour.draw();
}
function askLitter({ instant = false } = {}) {
  state.wantLitter = true;
  if (instant && full()) state.shown = MAX_LITTER;
  if (!teaching && state.shown < MAX_LITTER) teaching = setTimeout(teachSome, 0);
}
function litterReady() {
  // a world where all 25 bendy kittens, voting, get more new things wrong than the lone kitten
  if (hunting() && state.kind === "bendy" && state.moved && SIZES[state.sizeIdx] === MAX_LITTER && !state.done.loses) {
    const t = tally(MAX_LITTER);
    if (t.litter.fresh > t.lone.fresh) finish("loses");
  }
  state.event = state.event?.kind === "done" ? state.event : { kind: "ready" };
}

// ---------- counting mistakes ----------
/** Mistakes on the notes and on the new things, for the lone kitten and for the litter at size n. */
function tally(n = Math.min(SIZES[state.sizeIdx], state.shown)) {
  const e = entry(), w = e.world;
  const lone = {
    practice: w.practice.filter((p, j) => e.lone.onPractice[j] !== p.c).length,
    fresh: w.fresh.filter((p, j) => e.lone.onFresh[j] !== p.c).length,
  };
  const vote = (arr, j) => { let y = 0; for (let k = 0; k < n; k++) y += e.kittens[k][arr][j]; return 2 * y > n ? 1 : 0; };
  const litter = n > 0 ? {
    practice: w.practice.filter((p, j) => vote("onPractice", j) !== p.c).length,
    fresh: w.fresh.filter((p, j) => vote("onFresh", j) !== p.c).length,
  } : null;
  return { lone, litter, n };
}

// ---------- the plane ----------
const plane = createPlane({ root: need("[data-plane]"), points: entry().world.practice, model, names: NAMES, marker: false, onUpdate });
plane.editable = false;
plane.brush = "probe";
function onUpdate(evt) {
  if (evt.kind === "probe" && evt.at) probeAt(evt.at, Boolean(evt.done));
  tour?.draw();
}
function probeAt(tap, done) {
  const e = entry(), n = model.voting;
  // a new tap is a new attempt: the last find's words end here (a find below sets them again)
  if (state.event?.kind === "done") state.event = null;
  // a tap near a new thing reads that very thing, so what's said and what's scored always agree
  let near = null, best = NEAR;
  if (state.fresh) e.world.fresh.forEach((p, j) => { const d = Math.hypot(p.x[0] - tap[0], p.x[1] - tap[1]); if (d < best) { best = d; near = j; } });
  const at = near !== null ? e.world.fresh[near].x : tap;
  if (near !== null) plane.probe = at;
  const votes = n ? model.votesAt(at) : 0;
  state.probe = { at, votes, of: n, lone: e.lone.says(at), near };
  if (!done || !hunting() || state.kind !== "bendy" || !fullShown() || SIZES[state.sizeIdx] !== MAX_LITTER) return;
  if (!state.done.split && (votes === 12 || votes === 13)) finish("split");
  if (!state.done.wiser && near !== null) {
    const p = e.world.fresh[near];
    const loneRight = e.lone.onFresh[near] === p.c;
    const litterRight = (2 * e.kittens.slice(0, MAX_LITTER).reduce((s, k) => s + k.onFresh[near], 0) > MAX_LITTER ? 1 : 0) === p.c;
    if (!loneRight && litterRight) finish("wiser");
  }
}
function finish(k) {
  state.done[k] = true;
  state.event = { kind: "done", k };
  const n = Object.values(state.done).filter(Boolean).length;
  need("#announce").textContent = `Found: ${NAMES_DONE[k]}. ${n} of 3.`;
  tour.save({ done: { ...state.done }, ...(n === 3 ? { solved: true } : {}) });
}

// ---------- render ----------
function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  need('[data-group="challenge"]').hidden = !hunting();
  const e = entry();

  // the model: who's on the map, and what's drawn over it
  model.lone = e.lone;
  model.kittens = e.kittens.slice(0, state.shown);
  model.fresh = e.world.fresh;
  model.size = SIZES[state.sizeIdx];
  model.view = state.view === "litter" && model.kittens.length ? "litter" : "lone";
  model.showFresh = state.fresh;
  model.showMembers = state.members;
  model.showLone = state.lone;
  model.showTruth = state.truth && show.includes("truth");
  // a kitten's handful: faded notes were left out, "×2" beside a note drawn twice
  const copies = state.handful >= 0 ? e.copies[state.handful] : null;
  const pts = e.world.practice.map((p, j) => ({ ...p, cls: [copies && copies[j] === 0 ? "out" : "", model.showTruth && p.flipped ? "flipped" : ""].filter(Boolean).join(" ") || undefined }));
  if (plane.points.length !== pts.length || plane.points.some((p, j) => p.x[0] !== pts[j].x[0] || p.cls !== pts[j].cls)) plane.setPoints(pts);
  model.labels = copies ? e.world.practice.flatMap((p, j) => (copies[j] >= 2 ? [{ at: [p.x[0] + 0.035, p.x[1] + 0.035], text: `\u00d7${copies[j]}` }] : [])) : [];
  plane.showModel = true;
  plane.draw();

  // the tally
  const t = tally();
  need("#t-lone-notes").textContent = String(t.lone.practice);
  need("#t-lone-new").textContent = state.fresh ? String(t.lone.fresh) : "?";
  need("#t-litter-notes").textContent = t.litter ? String(t.litter.practice) : "\u2013";
  need("#t-litter-new").textContent = t.litter && state.fresh ? String(t.litter.fresh) : t.litter ? "?" : "\u2013";
  need("#t-litter-name").textContent = t.litter ? `The litter of ${t.n}` : "The litter";
  const better = t.litter && state.fresh ? Math.sign(t.lone.fresh - t.litter.fresh) : 0;
  need("[data-row-who='litter']").dataset.better = String(better > 0);
  need("[data-row-who='lone']").dataset.better = String(better < 0);
  const flipped = e.world.practice.filter((p) => p.flipped).length;
  const notesLine = `Notes: ${N_PRACTICE}, each with about a one-in-eight chance of a wrong label (${flipped} wrong in this world).`;
  need("#t-note").textContent = state.fresh ? `${notesLine} New things: ${N_NEW}, labeled by the real border.` : `${notesLine} Show the new things to test on them.`;

  // the status line under the map
  const st = need("#st-line");
  const learning = state.wantLitter && state.shown < MAX_LITTER;
  st.textContent = learning ? `Kitten ${Math.max(1, state.shown)} of ${MAX_LITTER} is learning from its handful\u2026`
    : model.view === "litter" ? `The map shows the litter of ${model.voting}'s vote${state.fresh && t.litter ? `: ${t.litter.fresh} of ${N_NEW} new things wrong` : ""}.`
    : `The map shows my lone kitten${state.fresh ? `: ${t.lone.fresh} of ${N_NEW} new things wrong` : ""}.`;
  need("[data-bench]").dataset.busy = String(learning);

  // the handful read-out
  if (copies) {
    const left = copies.filter((c) => c === 0).length, twice = copies.filter((c) => c >= 2).length;
    need("#handful-line").textContent = `Kitten ${state.handful + 1}'s handful: ${left} of ${N_PRACTICE} notes left out, ${twice} drawn twice or more.`;
  } else need("#handful-line").textContent = "";
  // the probe read-out
  const pr = state.probe;
  const nearOne = pr && pr.near !== null && pr.near !== undefined;
  need("#probe-line").textContent = !pr ? "Tap anywhere on the map to ask about that spot (a tap near a new thing asks about that thing)."
    : `${nearOne ? `At that new thing (really ${e.world.fresh[pr.near].c ? "a toy" : "not a toy"})` : "At that spot"}: ${pr.of ? `${pr.votes} of ${pr.of} kittens say toy, so the litter says ${2 * pr.votes > pr.of ? "toy" : "not a toy"}` : "no litter yet"}; my lone kitten says ${pr.lone ? "toy" : "not a toy"}.`;

  // the controls
  need("#fresh").checked = state.fresh;
  need("#members").checked = state.members;
  need("#lone-line").checked = state.lone;
  need("#truth").checked = state.truth;
  need("#size").value = String(state.sizeIdx);
  need("#size-out").textContent = `${SIZES[state.sizeIdx]} ${SIZES[state.sizeIdx] === 1 ? "kitten" : "kittens"}`;
  $$('input[name="kind"]').forEach((r) => { r.checked = r.value === state.kind; });
  $$('input[name="view"]').forEach((r) => { r.checked = r.value === state.view; });
  need("#world-n").textContent = String(state.worldSeed);
  need("#litter-n").textContent = String(state.litterSeed);
  need("#ask").textContent = state.wantLitter ? (learning ? "The litter is learning\u2026" : "Asked!") : "Ask the litter";
  need("#ask").disabled = state.wantLitter;

  // the challenge
  const d = state.done, n = Object.values(d).filter(Boolean).length;
  for (const k of Object.keys(d)) {
    $$(`[data-tick="${k}"]`).forEach((el) => { el.dataset.done = String(d[k]); });
    const row = $(`[data-row="${k}"]`);
    if (row) {
      row.dataset.right = String(d[k]);
      $("[data-check]", row).textContent = d[k] ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", d[k] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of 3`;
  need("#challenge-status").textContent = n === 3 ? "All three. You've seen where a litter is sure, where it's wiser, and where it isn't: that's an honest ensemble." : verdict({ d, n, t, learning });
  need("[data-bench]").dataset.solved = String(n === 3);
  cardNow = { t, learning };
}

// ---------- right or not, in words (24 Dec) ----------
// The sentence the stage shows after every tap and every New world: a find and what's next; why a
// tap doesn't count yet (the wrong kittens, a smaller litter, still learning); or what the tap
// found against what the find needs. Every number is the toy's own: the same votes the ticks use.
const NEXT = { split: "a 12-to-13 split", wiser: "where the litter is wiser", loses: "a world where it loses" };
function verdict({ d, n, t, learning }) {
  const of = `${n} of 3 found.`;
  const next = NEXT[["split", "wiser", "loses"].find((k) => !d[k])];
  const e = state.event;
  if (e?.kind === "done") {
    const said = {
      split: `\u2713 A split decision: ${state.probe?.votes} of ${MAX_LITTER} say toy.`,
      wiser: "\u2713 Wiser: my kitten wrong, the litter right.",
      loses: `\u2713 World ${state.worldSeed}: the litter loses, ${t.litter?.fresh} wrong to ${t.lone.fresh}.`,
    }[e.k];
    return `${said} ${of} Next: ${next}.`;
  }
  if (!hunting()) return `The tour is practice: finds count from its last step. ${of}`;
  if (state.kind !== "bendy") return `Finds count with bendy kittens: switch back. ${of}`;
  if (SIZES[state.sizeIdx] !== MAX_LITTER) return `Finds count with all ${MAX_LITTER} voting: slide the size back up. ${of}`;
  if (!state.wantLitter) return `Press Ask the litter first. ${of}`;
  if (learning || !fullShown()) return `Kitten ${Math.max(1, state.shown)} of ${MAX_LITTER} is still learning: wait for it. ${of}`;
  const pr = state.probe;
  if (pr && pr.near !== null && pr.near !== undefined && !d.wiser) {
    const ent = entry(), p = ent.world.fresh[pr.near];
    const loneRight = ent.lone.onFresh[pr.near] === p.c;
    const litterRight = (2 * pr.votes > pr.of ? 1 : 0) === p.c;
    if (loneRight && litterRight) return `Both get that new thing right. Wiser needs my kitten wrong. ${of}`;
    if (!loneRight && !litterRight) return `Both get that new thing wrong. Wiser needs the litter right. ${of}`;
    return `Other way round: my kitten right, the litter wrong there. ${of}`;
  }
  if (pr && !d.split) return `Not yet: ${pr.votes} of ${pr.of} say toy here (a split is 12 or 13). ${of}`;
  if (pr && !d.wiser) return state.fresh ? `That's not a new thing: for wiser, tap a small dot. ${of}` : `Show the new things, then tap one. ${of}`;
  if (state.moved && !d.loses && t.litter) {
    const diff = t.lone.fresh - t.litter.fresh;
    if (diff < 0) return `World ${state.worldSeed}: the litter loses by ${-diff}. ${of}`;
    return `World ${state.worldSeed}: ${diff > 0 ? `the litter wins by ${diff}` : "a tie"}. Not a loss: New world again. ${of}`;
  }
  return `Next: ${next}. ${of}`;
}

// ---------- Siggy's card, where it depends on what just happened ----------
let cardNow = {};
function card({ mode, step }) {
  const e = state.event, { t, learning } = cardNow;
  const id = mode === "free" ? "free" : step.id;
  if (e?.kind === "done" && (id === "challenge" || id === "free")) {
    const n = Object.values(state.done).filter(Boolean).length;
    const said = {
      split: "A split decision! My kittens are divided almost exactly in half there, right on the litter's border.",
      wiser: "There! My lone kitten got that one wrong and the litter got it right: the vote smoothed over a wobble.",
      loses: `World ${state.worldSeed}: the litter loses, ${t.litter?.fresh} new things wrong to my lone kitten's ${t.lone.fresh}. It happens. That's why we try many worlds.`,
    };
    return { face: "amazed", say: `${said[e.k]} ${n === 3 ? "That's all three!" : `${n} of 3.`}` };
  }
  if (learning) return { face: "happy", say: `Kitten ${Math.max(1, state.shown)} of ${MAX_LITTER} is learning from its own handful. Watch its border join the others.` };
  if (id === "lone" && state.fresh) {
    const wn = wrongNotes(entry().world, entry().lone.says);
    const word = (n) => ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"][n] ?? String(n);
    return { face: "puzzled", say: `My kitten matches ${N_PRACTICE - t.lone.practice} of my ${N_PRACTICE} notes. ${word(wn.flipped)} of them ${wn.flipped === 1 ? "is" : "are"} labeled wrong in this world, and it learned ${wn.learned === wn.flipped ? (wn.flipped === 1 ? "that one too" : "those too") : `${wn.learned} of those`}. But on ${N_NEW} new things it gets ${t.lone.fresh} wrong: fitting every note isn't the same as knowing where toys are.` };
  }
  if (id === "handful" && state.handful >= 0) {
    const c = entry().copies[state.handful];
    return { face: "amazed", say: `Kitten ${state.handful + 1}'s handful leaves out ${c.filter((x) => x === 0).length} of my ${N_PRACTICE} notes and draws ${c.filter((x) => x >= 2).length} of them twice or more. Every kitten's handful is different.` };
  }
  if (id === "kind" && t.litter && state.fresh && state.shown >= MAX_LITTER) {
    const base = alwaysNot(entry().world);
    return state.kind === "bendy"
      ? { face: "happy", say: `Bendy kittens: ${t.lone.fresh} new things wrong alone, ${t.litter.fresh} by vote. What happens if each kitten can only draw a straight line?` }
      : { face: "puzzled", say: `Straight-line kittens: ${t.lone.fresh} new things wrong alone, ${t.litter.fresh} by vote. A kitten that always said \u201cnot a toy\u201d would get ${base} wrong here. Their lines miss the round middle in much the same places, so the vote mostly repeats their mistakes.` };
  }
  if (id === "ask" && t.litter && state.fresh && state.shown >= MAX_LITTER) {
    const e = entry(), ks = e.kittens.slice(0, MAX_LITTER), wn = wrongNotes(e.world, (x) => litterSays(ks, x));
    const diff = t.lone.fresh - t.litter.fresh;
    return { face: diff > 0 ? "happy" : "puzzled", say: `My lone kitten gets ${t.lone.fresh} of ${N_NEW} new things wrong; the litter of ${MAX_LITTER}, ${t.litter.fresh}.${diff > 0 ? ` The litter wins by ${diff}.` : diff < 0 ? ` The litter loses by ${-diff}.` : " A tie."} The litter learned ${wn.learned === wn.flipped ? `my ${wn.flipped} wrong notes too` : `${wn.learned} of my ${wn.flipped} wrong notes`}: each turns up in most kittens' handfuls. Its win is in between the notes, where one kitten's border wobbles by chance.` };
  }
  if ((id === "size" || id === "worlds") && t.litter && state.fresh && state.shown >= MAX_LITTER) {
    const diff = t.lone.fresh - t.litter.fresh;
    const verdict = diff > 0 ? `The litter wins by ${diff}.` : diff < 0 ? `The litter loses by ${-diff}.` : "A tie.";
    const where = id === "worlds" ? `World ${state.worldSeed}: ` : "";
    const tail = id === "size" ? ` (That's with ${t.n} ${t.n === 1 ? "kitten" : "kittens"}.)` : "";
    return { face: diff > 0 ? "happy" : "puzzled", say: `${where}${where ? "my" : "My"} lone kitten gets ${t.lone.fresh} of ${N_NEW} new things wrong; the litter of ${t.n}, ${t.litter.fresh}. ${verdict}${tail}` };
  }
  if (id === "free") return { face: "happy", say: "Everything's on the bench. Ask the litter about any spot, try new worlds, switch kittens." };
  return {};
}

// ---------- a tour step's presets ----------
function apply(step) {
  const set = step.set || {};
  stopTeaching();
  Object.assign(state, {
    worldSeed: set.world ?? TOUR_WORLD, litterSeed: set.world ?? TOUR_WORLD, kind: set.kind ?? "bendy",
    sizeIdx: SIZES.indexOf(set.size ?? MAX_LITTER), view: set.view ?? "lone", handful: set.handful ?? -1,
    fresh: Boolean(set.fresh), members: set.members ?? true, lone: set.lone ?? true, truth: Boolean(set.truth),
    shown: 0, wantLitter: false, probe: null, moved: false, event: null,
  });
  if (set.trained) askLitter({ instant: true });
}

// ---------- wiring ----------
need("#fresh").addEventListener("change", (e) => { state.fresh = e.target.checked; state.event = null; tour.draw(); });
need("#members").addEventListener("change", (e) => { state.members = e.target.checked; tour.draw(); });
need("#lone-line").addEventListener("change", (e) => { state.lone = e.target.checked; tour.draw(); });
need("#truth").addEventListener("change", (e) => { state.truth = e.target.checked; tour.draw(); });
need("#next-handful").addEventListener("click", () => { state.handful = (state.handful + 1) % MAX_LITTER; state.event = null; tour.draw(); });
need("#ask").addEventListener("click", () => { state.view = "litter"; state.event = null; askLitter(); tour.draw(); });
need("#size").addEventListener("input", (e) => { state.sizeIdx = Number(e.target.value); state.event = null; tour.draw(); });
function newWorld(litterOnly) {
  stopTeaching();
  // "a world where the litter loses" means a new world with its own litter: a reshuffled litter doesn't count
  if (litterOnly) { state.litterSeed += 100; state.moved = false; } else { state.worldSeed += 1; state.litterSeed = state.worldSeed; state.moved = true; }
  state.probe = null; state.event = null; state.shown = 0;
  if (state.wantLitter) askLitter({ instant: true });
  if (state.wantLitter && full()) litterReady();
  tour.draw();
}
need("#new-world").addEventListener("click", () => newWorld(false));
need("#new-litter").addEventListener("click", () => newWorld(true));
$$('input[name="kind"]').forEach((r) => r.addEventListener("change", () => {
  state.kind = r.value; state.shown = 0; state.probe = null; state.event = null;
  stopTeaching();
  if (state.wantLitter) askLitter({ instant: true });
  tour.draw();
}));
$$('input[name="view"]').forEach((r) => r.addEventListener("change", () => { state.view = r.value; tour.draw(); }));

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const [k, v] of Object.entries(tour.load().done || {})) if (k in state.done) state.done[k] = Boolean(v);
tour.start();

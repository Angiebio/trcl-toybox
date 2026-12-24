// toy.js · the bench for "Words Near Words": Siggy's diary trains a map, one nudge at a time.
// v0.1 · 24DEC2026 · Flame Johnson (attention builder)
//
// Practical: one training session (widgets/words/session.js, running sgns.js, the code the page
// shows) and one render(). Play runs 200 passes, animated a pass a frame (all at once if the
// reader prefers less motion). The map (widgets/words/map.js) draws every word at its arrow's tip;
// picking a word (on the map or in the picker) lights its diary lines, its company and its nearest
// neighbours. The challenge: give the made-up word "blorp" lines, train, and land it in each of the
// three groups. A job counts only from the learner's own lines, in the challenge step or free play.
//
// Philosophical: the map moves only because of pairs in the diary. Every control here either
// changes the diary or runs the training; nothing places a word by hand. If blorp ends up among
// the meal words, a line someone wrote put it there.

import { createWordMap } from "../../widgets/words/map.js";
import { nearest, cosine } from "../../widgets/words/sgns.js";
import { company } from "../../widgets/words/corpus.js";
import { createTour } from "../../lib/tour.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import {
  DIARY, GROUPS, KINDS, VOCAB, DIARY_WORDS, SETTINGS, RADIUS, BLORP_LINES, MAX_BLORP_LINES,
  JOBS, groupOf, newSession, blorpNear, jobsNow, sameGroupCount,
} from "./world.js";

const KEY = "trcl-toys:word2vec";
const RUN = 200;      // passes per press of Play
const MAGNIFY = 40;   // a nudge's move, drawn this many times longer
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel) => {
  const el = $(sel);
  if (!el) throw new Error(`toy.js: the page is missing ${sel}`);
  return el;
};
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const f2 = (v) => v.toFixed(2), f3 = (v) => v.toFixed(3);
const sgn = (v) => (v < 0 ? "\u2212" : "") + Math.abs(v).toFixed(3);

const state = {
  s: newSession(SETTINGS.seed),
  picked: -1,
  nudge: null,          // the last single nudge, for the overlay and the table
  playing: 0,           // passes left in this run
  lines: [],            // blorp's lines (keys of BLORP_LINES)
  found: new Set(),     // jobs the learner has done
  event: null,          // the job just done, for Siggy's face
};

// ---------- the map ----------
const map = createWordMap(need("#wmap"), {
  vocab: VOCAB, groupOf, groups: GROUPS, radius: RADIUS, magnify: MAGNIFY,
  ariaLabel: "Siggy's word map",
  onPick: (i) => { state.picked = i; need("#pick").value = String(i); tour.draw(); },
});

// ---------- training ----------
function trainTo(passes) {
  while (state.s.passes < passes) state.s.pass();
}
function setLines() {
  state.s.setLines([...DIARY, ...state.lines.map((k) => BLORP_LINES.find((l) => l.key === k).text)]);
}
let frame = 0;
function play() {
  if (state.playing) { state.playing = 0; tour.draw(); return; } // pause
  state.nudge = null;
  state.playing = RUN;
  if (reducedMotion) { while (state.playing) { state.s.pass(); state.playing--; } learnerMoved(); return; }
  // A pass a frame. The quiet frames redraw only the map and the status line; the last frame
  // redraws everything, so the panels and the tracker never lag behind the Play button.
  const tick = () => {
    if (!state.playing) return; // paused
    state.s.pass();
    state.playing--;
    if (state.playing) { learnerMoved({ quiet: true }); frame = requestAnimationFrame(tick); }
    else learnerMoved();
  };
  cancelAnimationFrame(frame);
  tour.draw({ quiet: true }); // the button says Pause straight away
  frame = requestAnimationFrame(tick);
}
const hunting = () => tour.mode === "free" || tour.step.id === "blorp";
function learnerMoved({ quiet = false } = {}) {
  const now = jobsNow(state.s.m, state.lines);
  if (!now.includes(state.event)) state.event = null;
  if (hunting()) {
    for (const j of now) {
      if (state.found.has(j)) continue;
      state.found.add(j);
      state.event = j;
      need("#announce").textContent = `Job done: ${JOBS.find((x) => x.key === j).name}. ${state.found.size} of ${JOBS.length}.`;
      tour.save({ found: [...state.found] });
    }
  }
  tour.draw({ quiet });
}

// ---------- render ----------
function render({ quiet = false } = {}) {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const { m, corpus } = state.s;
  const withBlorp = show.includes("blorp");
  const visible = [...Array(withBlorp ? VOCAB.length : DIARY_WORDS).keys()];
  const near = state.picked >= 0 && (state.picked < DIARY_WORDS || withBlorp)
    ? nearest(m, state.picked, 3, (i) => i >= DIARY_WORDS && !withBlorp) : [];
  const nudge = state.nudge && show.includes("nudge") ? { ...state.nudge, magnify: MAGNIFY } : null;
  map.draw({
    m, show: visible, picked: visible.includes(state.picked) ? state.picked : -1, near, trails: state.s.trails, nudge,
  });

  // the status line under the map
  const same = sameGroupCount(m);
  need("#st-pass").textContent = String(state.s.passes);
  need("#st-same").textContent = `${same} of ${DIARY_WORDS}`;
  need("#st-seed").textContent = String(state.s.seed);
  need("#train").innerHTML = state.playing ? "Pause" : `Play<span class="wide-only"> (${RUN} passes)</span>`;
  need("#train").setAttribute("aria-pressed", String(!!state.playing));
  need("#wmap").setAttribute("aria-label", `Siggy's word map after ${state.s.passes} passes: ${same} of ${DIARY_WORDS} diary words have a nearest neighbour from their own group.`);
  if (quiet) return;

  // the diary, with the picked word's lines lit
  const pickedWord = state.picked >= 0 ? VOCAB[state.picked] : null;
  $$("[data-line]").forEach((li) => { li.dataset.lit = String(!!pickedWord && li.dataset.words.split(" ").includes(pickedWord)); });
  const mine = need("#diary-blorp");
  mine.replaceChildren(...state.lines.map((k) => {
    const li = document.createElement("li");
    li.className = "w2v-mine";
    li.dataset.lit = String(pickedWord === "blorp");
    li.textContent = BLORP_LINES.find((l) => l.key === k).text;
    return li;
  }));

  // the picked word: its company in the diary, its neighbours on the map
  const comp = company(corpus);
  if (state.picked < 0) {
    need("#word-company").textContent = "Pick a word to see its company.";
    need("#word-near").replaceChildren();
    need("#word-nearest").textContent = "";
  } else {
    const w = VOCAB[state.picked];
    const c = [...comp[state.picked].entries()].sort((a, b) => b[1] - a[1]);
    need("#word-company").textContent = c.length
      ? `In the diary, \u201c${w}\u201d keeps company with: ${c.map(([i, n]) => `${VOCAB[i]} (${n}\u00d7)`).join(", ")}.`
      : `\u201c${w}\u201d has no lines yet, so it keeps no company.`;
    // how alike the picked word is to each group (lowest to highest cosine), and its closest tip
    const me = m.word[state.picked];
    const rows = KINDS.map((g) => {
      const tr = document.createElement("tr");
      const sims = GROUPS[g].words.map((x) => VOCAB.indexOf(x)).filter((i) => i !== state.picked)
        .map((i) => cosine(me, m.word[i])).filter((c) => c !== null);
      const lo = Math.min(...sims), hi = Math.max(...sims);
      tr.innerHTML = `<td class="g-${g}">${GROUPS[g].label}</td><td>${sims.length ? (sgn(lo) === sgn(hi) ? sgn(lo) : `${sgn(lo)} to ${sgn(hi)}`) : "no direction yet"}</td>`;
      return tr;
    });
    need("#word-near").replaceChildren(...rows);
    const tips = [...Array(DIARY_WORDS).keys()].filter((i) => i !== state.picked)
      .map((i) => ({ i, d: Math.hypot(me[0] - m.word[i][0], me[1] - m.word[i][1]) })).sort((a, b) => a.d - b.d);
    need("#word-nearest").textContent = near.length
      ? `Most alike (by angle): ${near.map((n) => `${VOCAB[n.i]} (${sgn(n.sim)})`).join(", ")}, rounded. Closest tip: ${VOCAB[tips[0].i]}, ${f2(tips[0].d)} away.`
      : w === "blorp" ? "Blorp is still at the very middle: no direction, so no neighbours yet." : "No neighbours to show.";
  }

  // the last nudge
  const nb = need("#nudge-body");
  if (!state.nudge) {
    nb.innerHTML = `<tr><td colspan="3">No nudge yet. Press \u201cOne nudge\u201d.</td></tr>`;
    need("#nudge-move").textContent = "";
  } else {
    const n = state.nudge;
    const w = VOCAB[n.w];
    // Scores print to 3 decimals; a change too small to show says so rather than "0.061 -> 0.061, down".
    const went = (b, a) => (a === b ? "same" : f3(a) === f3(b) ? (a > b ? "up a hair" : "down a hair") : a > b ? "up" : "down");
    const who = (other, kind) => (kind === "pull" ? "real neighbours" : other === n.w ? "random (itself, by chance)" : "random");
    const row = (other, kind, b, a) => `<tr class="${kind}"><td><b>${w}</b> and <b>${VOCAB[other]}</b> <small>${who(other, kind)}</small></td><td>${f3(b)} \u2192 ${f3(a)}</td><td>${went(b, a)}</td></tr>`;
    nb.innerHTML = row(n.c, "pull", n.before.real, n.after.real) + n.randoms.map((r, j) => row(r, "push", n.before.randoms[j], n.after.randoms[j])).join("");
    need("#nudge-move").textContent = `\u201c${w}\u201d moved ${f3(Math.hypot(n.move[0], n.move[1]))} (the green arrow on the map is drawn ${MAGNIFY} times longer so you can see it).`;
  }

  // blorp's lines and the jobs
  need("#blorp-list").replaceChildren(...state.lines.map((k, j) => {
    const li = document.createElement("li");
    const t = document.createElement("span");
    t.textContent = BLORP_LINES.find((l) => l.key === k).text;
    const b = document.createElement("button");
    b.type = "button"; b.className = "link-btn"; b.dataset.remove = String(j); b.textContent = "remove";
    b.setAttribute("aria-label", `Remove the line \u201c${t.textContent}\u201d`);
    li.append(t, " ", b);
    return li;
  }));
  need("#blorp-empty").hidden = state.lines.length > 0;
  $$("[data-add]").forEach((b) => { b.disabled = state.lines.length >= MAX_BLORP_LINES; });
  const bn = blorpNear(m);
  need("#blorp-near").textContent = bn.length
    ? `Blorp's nearest neighbours now: ${bn.map((n) => `${VOCAB[n.i]} (${sgn(n.sim)})`).join(", ")}.`
    : "Blorp sits at the very middle: no direction yet.";
  const now = jobsNow(m, state.lines);
  for (const j of JOBS) {
    const got = state.found.has(j.key);
    const b = need(`[data-job-key="${j.key}"]`);
    b.dataset.found = String(got);
    b.dataset.now = String(now.includes(j.key));
    b.setAttribute("aria-label", `${j.name}: ${got ? "done" : "not yet"}`);
    const row = $(`[data-job-row="${j.key}"]`);
    if (row) {
      row.dataset.right = got ? "true" : "";
      $("[data-check]", row).textContent = got ? "\u2713" : "\u00b7";
      $("[data-check]", row).setAttribute("aria-label", got ? "done" : "not yet");
      $("[data-now]", row).textContent = now.includes(j.key) ? "blorp is one right now" : "";
    }
  }
  const solved = state.found.size === JOBS.length;
  need("#job-count").textContent = `${state.found.size} of ${JOBS.length}`;
  need("#job-status").textContent = solved
    ? "All three. Same word, three places on the map, and the only thing you changed was its company."
    : `${state.found.size} of ${JOBS.length} jobs done so far.`;
  need("[data-bench]").dataset.solved = String(solved);
  if (solved && !tour.load().solved) tour.save({ solved: true, found: [...state.found] });
}

// What Siggy says beyond the step's words.
function card({ mode, step }) {
  const said = {
    meal: "Blorp sits with the meal words now! Nobody told the map what blorp is. It just keeps meal company.",
    play: "Blorp sits with the play words! Same word, new company, new neighbours.",
    nap: "Blorp sits with the nap words. Cozy.",
  };
  if (state.event && said[state.event]) {
    const done = state.found.size === JOBS.length;
    return { face: "amazed", say: `${said[state.event]} ${done ? "That's all three!" : `${state.found.size} of ${JOBS.length}.`}` };
  }
  if (mode !== "free" && step.id === "nudge" && state.nudge) {
    const n = state.nudge;
    return { note: `Last nudge: \u201c${VOCAB[n.w]}\u201d with its real neighbour \u201c${VOCAB[n.c]}\u201d went from ${f3(n.before.real)} to ${f3(n.after.real)}.` };
  }
  if (mode === "free") {
    const done = state.found.size === JOBS.length;
    return { face: done ? "blep" : "happy", say: done ? "Every job done. Try giving blorp two kinds of company at once, and see where it lands." : "Everything's on the bench. Give blorp some company and train." };
  }
  return {};
}

function apply(step) {
  cancelAnimationFrame(frame);
  state.playing = 0;
  state.nudge = null;
  state.event = null;
  state.lines = [];
  state.s = newSession(SETTINGS.seed);
  trainTo(step.set?.passes || 0);
  map.reset();
  state.picked = step.set?.pick ? VOCAB.indexOf(step.set.pick) : -1;
  need("#pick").value = String(state.picked);
}

// ---------- wiring ----------
need("#train").addEventListener("click", play);
need("#one-pass").addEventListener("click", () => { state.playing = 0; state.nudge = null; state.s.pass(); learnerMoved(); });
need("#one-nudge").addEventListener("click", () => { state.playing = 0; state.nudge = state.s.nudgeOnce(); learnerMoved(); });
need("#new-start").addEventListener("click", () => {
  cancelAnimationFrame(frame);
  state.playing = 0;
  state.nudge = null;
  const lines = state.s.lines;
  state.s = newSession(state.s.seed + 1);
  state.s.setLines(lines);
  map.reset();
  learnerMoved();
});
need("#pick").addEventListener("change", (e) => { state.picked = Number(e.target.value); tour.draw(); });
$$("[data-add]").forEach((b) => b.addEventListener("click", () => {
  if (state.lines.length >= MAX_BLORP_LINES) return;
  state.lines.push(b.dataset.add);
  setLines();
  learnerMoved();
}));
need("#blorp-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-remove]");
  if (!b) return;
  state.lines.splice(Number(b.dataset.remove), 1);
  setLines();
  learnerMoved();
});
need("#blorp-clear").addEventListener("click", () => { state.lines = []; setLines(); learnerMoved(); });
addEventListener("resize", () => tour.draw());

const tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
for (const k of tour.load().found || []) if (JOBS.some((j) => j.key === k)) state.found.add(k);
tour.start();

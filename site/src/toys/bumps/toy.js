// toy.js · the bench for "Bumps That Bend Space": two linked maps. Fig. 1 is the room, where the
// learner drags bumps; Fig. 2 is bump space, where every spot is re-plotted by its closeness to the
// bumps and a straight cut (a perceptron) learns to split them. The cut, pulled back into the room,
// is the curved border there.
// v0.2 · 24DEC2026 · Flame Johnson (verdict fixer vA)
//   v0.2: a border is judged with both maps at rest (plane.dragging, plane.js v0.5), so a bump
//   dragged through a right answer and on past it doesn't tick (the 24 Dec audit's catch on the
//   other plane toys); #challenge-status, which tour.js mirrors into the stage, says which border
//   is next and what's still wrong, not only "0 of 3 done".
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
//
// Practical: two plane widgets (plane.js v0.3). The room's model is a straight line with knobs in
// step 1 ("line" mode) and rbfModel afterwards ("bumps" mode), whose handles are the bumps. Fig. 2's
// model is perceptronModel on the re-plotted spots; its training bar trains the cut. When the bumps,
// the width or the spots change, Fig. 2's spots are re-plotted (setPoints), and only then, so a cut
// that's training isn't interrupted. The room's mistakes and Fig. 2's are counted by the same
// arithmetic (rbf.js scores through perceptron.js), so the two maps never disagree.
// The challenge counts only the learner's own moves on a map since its preset (state.moved).
//
// Philosophical: two pictures of one decision. The learner moves something in one and watches the
// other answer, until "a straight line over there is a circle over here" stops being a sentence and
// becomes something their hands know.

import { createPlane } from "../../widgets/plane/plane.js";
import { perceptronModel, rbfModel } from "../../widgets/plane/models.js";
import { bestLine } from "../../widgets/plane/lines.js";
import { MAPS, MAP_KEYS, WIDTHS, START_WIDTH, LINE_START, LINE_RATE, CHALLENGE, toSpace, startBumps } from "./world.js";
import { STEPS, SHOW_ALL } from "./steps.js";
import { createTour } from "../../lib/tour.js";


const KEY = "trcl-toys:bumps";
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const need = (sel, root = document) => {
  const el = $(sel, root);
  if (!el) throw new Error(`bumps/toy.js: the page is missing ${sel}`);
  return el;
};
const near = (a, b, d = 0.05) => a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < d;

const state = {
  map: "circle", mode: "line", count: 1, wi: START_WIDTH,
  moved: false,      // the learner moved a bump, the width, a line or trained since this map's preset
  edited: false,     // the learner changed the spots (the challenge needs the map's own spots)
  news: null,        // the border that just ticked, said until the learner's next move
  done: { circle: false, two: false, fun: false },
};
// the plane widget reads its names array as it draws; mutating it relabels the kinds (fun map)
const roomNames = [...MAPS.circle.names];
const spaceNames = [...MAPS.circle.names];

const lineModel = perceptronModel({ start: { w: [1, 0], b: -0.5 }, bias: true, rate: LINE_RATE });
const spaceModel = perceptronModel({ start: { w: [...LINE_START.w], b: LINE_START.b }, bias: true, rate: LINE_RATE });
const rbf = rbfModel({ bumps: startBumps("circle", 1), width: WIDTHS[START_WIDTH], cut: () => spaceModel.line() });

let tour = null;
const room = createPlane({ root: need("#room [data-plane]"), points: MAPS.circle.points, model: lineModel, names: roomNames, hand: true, onUpdate: onRoom });
const space = createPlane({ root: need("#space [data-plane]"), points: toSpace(MAPS.circle.points, rbf.bumps, rbf.width), model: spaceModel, names: spaceNames, hand: true, marker: true, onUpdate: onSpace });

// ---------- keeping Fig. 2 in step with the room ----------
let sig = "";
function remap(force = false) {
  const s = JSON.stringify([rbf.bumps, rbf.width, room.points.map((p) => [p.x, p.c])]);
  if (!force && s === sig) return;
  sig = s;
  space.setPoints(toSpace(room.points, rbf.bumps, rbf.width));
}
// a new move by the learner ends the "✓ just ticked" line
const freshMove = (evt) => (evt.kind === "handle" && evt.grab) || evt.kind === "grab" || evt.kind === "play" || evt.kind === "reset"
  || (evt.kind === "line" && !evt.done) || (evt.kind === "beat" && evt.by === "step") || (evt.kind === "points" && (evt.change === "add" || evt.change === "remove"));
function onRoom(evt) {
  if (freshMove(evt)) state.news = null;
  // a drag that moved a bump counts; a tap on one without moving it doesn't
  if (evt.kind === "handle" && !evt.grab && evt.moved !== false) state.moved = true;
  if (evt.kind === "line" && state.mode === "line") state.moved = true;
  if (evt.kind === "beat" && state.mode === "line") state.moved = true;
  if (evt.kind === "points" && evt.change !== "drop") state.edited = true;
  remap();
  tour?.draw();
}
function onSpace(evt) {
  if (freshMove(evt)) state.news = null;
  if (evt.kind === "beat" || evt.kind === "line" || evt.kind === "settled") state.moved = true;
  tour?.draw();
}

// ---------- switching maps and modes ----------
function relabel(map) {
  const m = MAPS[map];
  roomNames.splice(0, 2, ...m.names);
  spaceNames.splice(0, 2, ...m.names);
  const fig = need("#room");
  for (const [k, v] of Object.entries({ "x-low": m.axes.x.low, "x-high": m.axes.x.high, "x-title": `${m.axes.x.label} →`, "y-low": m.axes.y.low, "y-high": m.axes.y.high, "y-title": `↑ ${m.axes.y.label}` })) {
    const t = $(`[data-axis="${k}"]`, fig);
    if (t) t.textContent = v;
  }
  need("#kind-note").textContent = map === "fun"
    ? "The fun map (Toy 1.8's things): fun means it wiggles or makes noise, but not both (XOR). Orange circles are fun, lilac squares are not."
    : "The lab floor: orange circles are cozy spots, lilac squares are chilly.";
  // both maps' keys name this map's kinds (the plane widget wrote them for the first map)
  for (const sel of ["#room .pl-legend", "#space .pl-legend"]) {
    const key = $(sel);
    if (key) key.innerHTML = `<span class="sw pos" aria-hidden="true"></span>${m.names[1]} <span class="sw neg" aria-hidden="true"></span>${m.names[0]} <span class="sw wrong" aria-hidden="true"></span>a mistake (wrong side, or right on the border)`;
  }
}
function setMap(map, count = MAPS[map].bumps) {
  state.map = map;
  state.news = null;
  state.count = count;
  room.setPoints(MAPS[map].points);
  rbf.bumps.splice(0, 2, ...startBumps(map, count));
  rbf.marks = MAPS[map].marks;
  spaceModel.reset();
  lineModel.reset();
  space.clearMarks(); room.clearMarks();
  relabel(map);
  state.moved = false; state.edited = false;
  remap(true);
}
function setMode(mode) {
  state.mode = mode;
  room.setModel(mode === "line" ? lineModel : rbf);
  room.clearMarks();
}
function setCount(count) {
  state.count = count;
  const start = startBumps(state.map, 2);
  if (count === 1) rbf.bumps[1] = null;
  else if (!rbf.bumps[1]) rbf.bumps[1] = start[1] || [0.5, 0.5];
  remap();
}

// ---------- render ----------
let memo = { sig: "", best: 0 };
const bestOf = (pts) => {
  const s = JSON.stringify(pts.map((p) => [p.x, p.c]));
  if (s !== memo.sig) memo = { sig: s, best: bestLine(pts).mistakes };
  return memo.best;
};

function render() {
  const show = tour.mode === "free" ? SHOW_ALL : tour.step.show;
  $$("[data-group]").forEach((g) => { g.hidden = !show.includes(g.dataset.group); });
  const bumpsMode = state.mode === "bumps";
  room.hand = state.mode === "line" && (show.includes("hand") || show.includes("line"));
  room.editable = show.includes("points");
  space.editable = false;
  const handBar = $('#room [data-group="hand"]');
  if (handBar) handBar.hidden = !room.hand;
  // Fig. 2's own training bar and knob hint belong to Fig. 2: they show whenever it does
  for (const g of $$('#space [data-group="train"], #space [data-group="hand"]')) g.hidden = !show.includes("bspace");
  remap();
  room.draw();
  if (bumpsMode) space.draw();

  const pts = room.points;
  const wrong = room.model.mistakes(pts);
  const st = need("#st-mistakes");
  st.textContent = wrong === 0 ? "Every spot on its own side" : `${wrong} on the wrong side (${pts.length - wrong} of ${pts.length} right)`;
  st.dataset.good = String(wrong === 0);
  const mapped = space.points;
  const ceiling = bumpsMode ? bestOf(mapped) : 0;
  need("#st-more").textContent = !bumpsMode
    ? `The best any straight line can do here: ${pts.length - bestOf(pts)} of ${pts.length} right.`
    : `${state.count} ${state.count === 1 ? "bump" : "bumps"}, width ${WIDTHS[state.wi]}. With these bumps, the best any straight cut in Fig. 2 could get: ${mapped.length - ceiling} of ${mapped.length} right.`;
  // GPT's review: say plainly when no cut can do it, so Play isn't pressed at an impossible placement
  need("#space-status").textContent = !bumpsMode ? ""
    : spaceModel.mistakes(mapped) === 0 ? "The cut splits them: every spot on its own side."
    : ceiling > 0 ? `With these bumps no straight cut can get every spot (the best gets ${mapped.length - ceiling} of ${mapped.length}): spots of both kinds land too close together, sometimes on top of each other. Move the bumps; Play only moves the cut.`
    : `${spaceModel.mistakes(mapped)} on the wrong side of the cut, and a cut that gets every spot exists. Press Play, or drag the cut's knobs.`;

  // controls
  $$('input[name="map"]').forEach((r) => { r.checked = r.value === state.map; });
  $$('input[name="count"]').forEach((r) => { r.checked = Number(r.value) === state.count; });
  const ws = need("#width");
  ws.value = String(state.wi);
  need("#width-out").textContent = String(WIDTHS[state.wi]);
  ws.setAttribute("aria-valuetext", `width ${WIDTHS[state.wi]}`);
  need("#bump-where").textContent = rbf.bumps.map((c, k) => (c ? `bump ${"AB"[k]} at ${c[0].toFixed(2)} across, ${c[1].toFixed(2)} up` : "")).filter(Boolean).join("; ") + ".";

  // the challenge: the learner's own moves, on the map's own spots, with the right number of bumps,
  // judged with both maps at rest (a bump or a cut mid-drag is only passing through)
  const rest = !room.dragging && !space.dragging;
  for (const c of CHALLENGE) {
    if (rest && bumpsMode && state.moved && !state.edited && state.map === c.map && state.count === c.bumps && wrong === 0 && !state.done[c.key]) {
      state.done[c.key] = true;
      state.news = c.key;
    }
  }
  const d = state.done;
  const n = Object.values(d).filter(Boolean).length;
  for (const c of CHALLENGE) {
    $$(`[data-tick="${c.key}"]`).forEach((t) => { t.dataset.done = String(d[c.key]); });
    const row = $(`[data-row="${c.key}"]`);
    if (row) {
      row.dataset.right = String(d[c.key]);
      need("[data-check]", row).textContent = d[c.key] ? "\u2713" : "\u00b7";
      need("[data-check]", row).setAttribute("aria-label", d[c.key] ? "done" : "not yet");
    }
  }
  need("#tracker-count").textContent = `${n} of ${CHALLENGE.length}`;
  need("#challenge-status").textContent = n === CHALLENGE.length
    ? "All three. One bump made a circle, two bumps made a curve, and the same straight cut in bump space did all of it."
    : verdict({ d, n, wrong, bumpsMode, rest });
  const saved = tour.load();
  if (JSON.stringify(saved.done || {}) !== JSON.stringify(d) || (n === CHALLENGE.length && !saved.solved)) tour.save({ done: { ...d }, ...(n === CHALLENGE.length ? { solved: true } : {}) });
  cardNow = { wrong, best: bestOf(pts), total: pts.length, moved: state.moved, mode: state.mode, map: state.map };
}

// Right or not, in words (24 Dec): the border that just ticked and the next one, or what the border
// on the bench still needs. Short: on a phone it's two lines under the maps.
const SAY = { circle: "the cozy circle, one bump", two: "two cozy spots, two bumps", fun: "the fun map, two bumps" };
function verdict({ d, n, wrong, bumpsMode, rest }) {
  const of = `${n} of ${CHALLENGE.length} done.`;
  const next = CHALLENGE.find((c) => !d[c.key]);
  if (state.news) return `\u2713 ${CHALLENGE.find((x) => x.key === state.news).name}! ${of} Next: ${SAY[next.key]}.`;
  const here = CHALLENGE.find((c) => c.map === state.map);
  if (!bumpsMode) return `One straight line can't. Next: ${SAY[next.key]}. ${of}`;
  if (d[here.key]) return `Done here. Next: ${SAY[next.key]}. ${of}`;
  if (state.edited) return `Borders count on the map's own spots: put them back. ${of}`;
  if (state.count !== here.bumps) return `This map needs ${here.bumps} ${here.bumps === 1 ? "bump" : "bumps"}: pick ${here.bumps} below. ${of}`;
  if (wrong > 0) return `Not yet: ${wrong} on the wrong side. Move a bump or train the cut. ${of}`;
  if (!rest) return `All on their own side: let go to keep it. ${of}`;
  return `All on their own side from the step's setup: move a bump yourself. ${of}`;
}

let cardNow = {};
function card({ mode, step }) {
  const c = cardNow;
  const all = CHALLENGE.every((x) => state.done[x.key]);
  if (mode === "free") {
    return {
      face: all ? "blep" : "happy",
      say: all ? "All three! Bend the space with bumps, and a straight cut is enough." : "Everything's on the bench: the maps, the bumps, the width and the cut. Try the three borders under “Try this”.",
    };
  }
  if (step.id === "circle" && c.mode === "line" && c.moved && c.wrong === c.best) {
    return { face: "puzzled", say: `${c.total - c.best} of ${c.total}: that's the best any straight line can do here, and it's what you get by calling every spot chilly. The cozy spots are surrounded on every side.` };
  }
  if (step.id === "bump" && near(rbf.bumps[0], MAPS.circle.marks[0].at, 0.06)) {
    return { face: "blep", say: "There! In Fig. 2 every cozy spot slid to the right, close to bump A, and every chilly one to the left. Next, a straight cut between them." };
  }
  if (step.id === "cut" && c.map === "circle" && !near(rbf.bumps[0], MAPS.circle.marks[0].at, 0.08)) {
    return { face: "puzzled", say: "Wait: bump A isn't on the radiator yet. Drag it onto the radiator first (the faint picture in the middle of the cozy spots). Then, in Fig. 2, the cozy spots slide to the right and a straight cut can split them." };
  }
  if ((step.id === "cut" || step.id === "width") && c.mode === "bumps" && c.moved && c.wrong === 0 && c.map === "circle") {
    return { face: "blep", say: "Every spot on its own side. Look at the room: my straight cut in bump space is a circle around the bump there." };
  }
  if (step.id === "two" && c.moved && c.wrong === 0 && c.map === "two") {
    return { face: "blep", say: "Two bumps, one straight cut in bump space, and in the room a border that loops around each warm spot and leaves the chilly one between them out." };
  }
  if (step.id === "network" && c.moved && c.wrong === 0 && c.map === "fun") {
    return { face: "amazed", say: "XOR, solved with two bumps and one straight cut. Toy 1.8's helpers bent straight lines; mine are round hills. Same idea: change the space, then cut straight." };
  }
  if (step.id === "challenge" && all) return { face: "blep" };
  return {};
}

function apply(step) {
  const set = step.set;
  room.pause(); space.pause();
  if (!set) return; // keep going from the last step
  if (set.wi !== undefined) { state.wi = set.wi; rbf.width = WIDTHS[set.wi]; }
  setMap(set.map ?? state.map, set.bumps ?? MAPS[set.map ?? state.map].bumps);
  setMode(set.mode ?? state.mode);
}

// ---------- wiring ----------
$$('input[name="map"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { room.pause(); space.pause(); setMap(r.value); setMode("bumps"); tour.draw(); } }));
$$('input[name="count"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) { setCount(Number(r.value)); state.moved = true; tour.draw(); } }));
need("#width").addEventListener("input", (e) => { state.wi = +e.target.value; rbf.width = WIDTHS[state.wi]; state.moved = true; remap(); tour.draw(); });
$$('input[name="brush"]').forEach((r) => r.addEventListener("change", () => { if (r.checked) room.brush = r.value; }));
need("#restore-points").addEventListener("click", () => { room.setPoints(MAPS[state.map].points); state.edited = false; remap(true); tour.draw(); });

tour = createTour({ steps: STEPS, storageKey: KEY, apply, render, card });
const saved = tour.load();
if (saved.done) Object.assign(state.done, saved.done);
tour.start();

// tools/survey-gan.mjs · write Toy 12.5's survey to site/src/toys/gan/survey.json.
// v0.2 · 24DEC2026 · Flame Johnson (gan builder) (v0.2: fresh runs 21 to 220 for the grid's winners)
// Run from the repo root: node tools/survey-gan.mjs   (about seven minutes; deterministic)
// Practical: 200 runs at each of the page's contrasts, and the twenty forgers (runs 1 to 20) at
// every one of the 168 settings on the sliders, each trained exactly as the bench trains it
// (survey.js, world.js runOnce). tests/gan.test.js retrains samples and checks them against this
// file, so the numbers can't drift silently.
// Philosophical: the toy says "often" and "usually"; this is where those words get counted.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { CONTRASTS, RUNS, GRID, HELDOUT, HELD_FROM, surveyRun, batchAt } from "../site/src/toys/gan/survey.js";
import { ROUNDS, EVERY, M, BATCH } from "../site/src/toys/gan/world.js";
import { ENOUGH } from "../site/src/widgets/gan/judge.js";

const t0 = Date.now();
const contrasts = CONTRASTS.map((c) => {
  const runs = [];
  for (let run = 1; run <= RUNS; run++) runs.push(surveyRun(c.s, run, c.rule));
  console.log(`${c.key}: ${runs.filter((x) => x[3] === "b").length} of ${RUNS} both (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  return { key: c.key, settings: c.s, rule: c.rule || "trick", runs };
});
const grid = GRID.map((s, i) => {
  const b = batchAt(s);
  if ((i + 1) % 21 === 0) console.log(`grid ${i + 1} of ${GRID.length} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  return b;
});
const heldout = HELDOUT.map((h) => {
  const runs = [];
  for (let run = HELD_FROM; run < HELD_FROM + RUNS; run++) runs.push(surveyRun(h.s, run));
  console.log(`heldout ${h.key}: ${runs.filter((x) => x[3] === "b").length} of ${RUNS} both (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  return { key: h.key, settings: h.s, from: HELD_FROM, runs };
});
const out = fileURLToPath(new URL("../site/src/toys/gan/survey.json", import.meta.url));
const body = {
  made: "tools/survey-gan.mjs",
  fields: "each run: [run, share of fakes in the catnap zone, share in the long-nap zone, verdict letter (b both, c catnap only, l long only, n neither), hops, first round covering both or null]",
  rounds: ROUNDS, every: EVERY, m: M, enough: ENOUGH, batch: BATCH,
  contrasts, grid, heldout,
};
writeFileSync(out, JSON.stringify(body) + "\n");
console.log("wrote survey.json in", ((Date.now() - t0) / 1000).toFixed(0), "s");

// scripts/ensemble-runs.mjs · Toy 5.6's "many worlds": every number the page states about how often
// the litter beats the lone kitten comes from here.
// v0.1 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// Run from site/: node scripts/ensemble-runs.mjs  (about a minute; writes src/toys/ensembles/runs.json)
// tests/ensembles.test.js re-runs a few worlds and checks they match this file to the last mistake.
//
// Philosophical: one lucky world proves nothing. Sixty worlds, each with its own notes and its own
// litter, is a claim a learner can check by pressing "new world" as often as they like.
import { writeFileSync } from "node:fs";
import { runSizes, SIZES, N_NEW, N_PRACTICE, FLIP, BENDY } from "../src/toys/ensembles/world.js";

const WORLDS = 60;
const out = { worlds: WORLDS, sizes: SIZES, nNew: N_NEW, nPractice: N_PRACTICE, flip: FLIP, bendy: BENDY, runs: { bendy: [], straight: [] } };
const t0 = Date.now();
for (let seed = 1; seed <= WORLDS; seed++) {
  for (const kind of ["bendy", "straight"]) out.runs[kind].push(runSizes(seed, kind));
  if (seed % 10 === 0) console.log(`world ${seed} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
}
writeFileSync(new URL("../src/toys/ensembles/runs.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
for (const kind of ["bendy", "straight"]) {
  const r = out.runs[kind];
  const top = SIZES.at(-1);
  const w = r.filter((x) => x.litter[top] < x.lone).length, t = r.filter((x) => x.litter[top] === x.lone).length;
  const avg = (f) => (r.reduce((s, x) => s + f(x), 0) / r.length).toFixed(1);
  console.log(`${kind}: lone ${avg((x) => x.lone)} · litter of ${top} ${avg((x) => x.litter[top])} (of ${N_NEW}) · litter wins ${w}, ties ${t}, loses ${r.length - w - t}`);
  console.log("  by size:", SIZES.map((s) => `${s}:${avg((x) => x.litter[s])}`).join(" "));
}

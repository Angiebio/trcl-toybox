// tools/survey-augment.mjs · Toy 9.4's survey: every recipe the page talks about, taught 20 times.
// v0.2 · 24DEC2026 · Flame Johnson (cnn2 builder, batch 4) (v0.2: up-and-down and upside-down-with-nudges recipes)
// Run from the repo root: node tools/survey-augment.mjs [digits.json] [out.json]
//   (about three minutes; deterministic). With no arguments it reads site/src/toys/augment/digits.json
//   (the strangers' test) and writes site/src/toys/augment/survey.json beside it.
// Practical: each recipe is taught exactly as the bench teaches it (changes.js teach, runs 1-20),
// tested on the same 500 digits (test), and summed up by score.js. The page's averages, the
// tour's run-1 numbers and the "every run can be solved" claims come from this file, and
// tests/augment.test.js re-teaches sample runs and checks them against it, so the numbers can't
// drift silently.
// Philosophical: one run is an anecdote. Twenty runs, written down, are a small honest study.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { teach, test, done } from "../site/src/toys/augment/changes.js";
import { frame, summarize, recipeOf, PARTS, swaps69 } from "../site/src/toys/augment/score.js";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const src = process.argv[2] || here("../site/src/toys/augment/digits.json");
const out = process.argv[3] || here("../site/src/toys/augment/survey.json");
const data = JSON.parse(readFileSync(src, "utf8"));
const lessons = data.lessons.map(([digit, s], i) => ({ i, digit, img: frame(s) }));
const digits = data.test.map(([digit, s], i) => ({ i, digit, img: frame(s) }));

// The recipes the page names (keys in changes.js order).
export const SURVEYED = ["none", "sideways", "updown", "sideways+updown", "turns+sideways+updown", "turns", "mirror", "upside", "upside+sideways+updown", "turns+mirror+upside+sideways+updown"];
const RUNS = 20;

const recipes = {};
let first = null;
for (const key of SURVEYED) {
  const rows = [];
  const t0 = Date.now();
  for (let run = 1; run <= RUNS; run++) {
    const net = done(teach(lessons, recipeOf(key), run));
    const result = done(test(net, digits));
    const y = summarize(result);
    if (key === "none" && run === 1) first = { right: result.right, mixups: result.mixups };
    rows.push({ run, y });
  }
  const plainOf = (run) => recipes.none.rows[run - 1].y;
  recipes[key] = { rows };
  // compact, for the page and the tests: counts per run, and which parts each run would earn
  recipes[key].runs = rows.map(({ run, y }) => ({
    run, center: y.center, ring1: y.ring1, ring2: y.ring2, side2: y.side2, updown2: y.updown2, worst: y.worst.right, swaps: swaps69(y),
    perDigit: y.perDigit, top: y.mixups.slice(0, 3).map((m) => [m.drawn, m.read, m.count]),
    parts: PARTS.filter((p) => p.test(y, key === "none" ? y : plainOf(run))).map((p) => p.key),
  }));
  console.log(`${key}: ${RUNS} runs in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
}

const y0 = recipes.none.rows[0].y;
const file = {
  made: "tools/survey-augment.mjs",
  version: "0.2 · 24DEC2026",
  digits: { test: data.source.test, testWriters: data.source.testWriters, lessons: data.lessons.length, tested: digits.length },
  runs: RUNS,
  first: { recipe: "none", run: 1, ...first },
  recipes: Object.fromEntries(Object.entries(recipes).map(([k, v]) => [k, v.runs])),
  n: y0.n, each: y0.each,
};
writeFileSync(out, JSON.stringify(file) + "\n");
console.log("wrote", out);

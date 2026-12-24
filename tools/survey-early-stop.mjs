// tools/survey-early-stop.mjs · write Toy 5.7's 200-world survey to site/src/toys/early-stop/survey.json.
// v0.1 · 24DEC2026 · Flame Johnson (bumps builder)
// Run from the repo root: node tools/survey-early-stop.mjs   (a few minutes; deterministic)
// Practical: every world is trained exactly as the bench trains it (survey.js); the test file
// retrains sample worlds and checks them against this file, so the numbers can't drift silently.
// Philosophical: slow arithmetic, done once, written down, and checked.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { surveyWorld, fixedStep, FIXED } from "../site/src/toys/early-stop/survey.js";

const N = 200;
const worlds = [], fixed = [];
for (let k = 1; k <= N; k++) {
  worlds.push(surveyWorld(k));
  fixed.push(fixedStep(k));
  if (k % 20 === 0) console.log(`${k} of ${N} worlds`);
}
const out = fileURLToPath(new URL("../site/src/toys/early-stop/survey.json", import.meta.url));
writeFileSync(out, JSON.stringify({ made: "tools/survey-early-stop.mjs", fixedStep: FIXED, worlds, fixed }) + "\n");
console.log("wrote", out);

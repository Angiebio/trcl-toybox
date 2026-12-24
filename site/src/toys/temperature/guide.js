// guide.js · Toy 12.3's briefing for a learner's AI helper, served as /temperature/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder; v0.2: the reviews' corrections, reviews/temperature-v1/)
// Practical: everything here is read from the toy's own files or computed from sampler.js and
// world.js, and checked by tests/temperature.test.js. GOAL is the page's goal line too.

import { TOYS } from "../registry.js";
import { STEPS, START_SEED } from "./steps.js";
import { WORDS, FIRST, CONTEXTS, scoresAfter, MAX_WORDS, LONG_SHOT, TEMPS, RANGES, HOT, TIDY_WORDS, sentenceText, greedySentence, rates } from "./world.js";

export const GOAL = "help Siggy write a sentence one word at a time that's lively but still makes sense, by choosing how she picks each next word. Press Start, then \u201cNext word\u201d.";

export function temperatureGuide(code) {
  const entry = TOYS.find((t) => t.slug === "temperature");
  if (!entry) throw new Error("WIRING FAILURE: no temperature entry in registry.js");
  const toy = { minutes: 10, ...entry }; // the registry's minutes win once it has them
  const R = rates();
  const pct = (v) => `${Math.round(v * 100)}%`;
  const table = CONTEXTS.map((c) => `| ${c} | ${scoresAfter(c).map((v) => String(v)).join(" | ")} |`).join("\n");
  return {
    toy,
    code,
    goal: `A cartoon kitten, Siggy, writes a sentence one word at a time from a tiny made-up word table (eleven words; plainly not a real model). Their goal: ${GOAL} They meet greedy decoding (always the top word, which falls into a loop here), sampling (a seeded dice roll weighted by softmax's shares, replayable), the temperature dial, and top-k and nucleus (top-p) cuts.`,
    tutoring: [
      "Ask before telling: \"which word do you think the dart will land on most often, and why?\"",
      "Don't hand over a challenge solution unless they ask outright. Hints: out of the loop comes from rolling the dice (temperature around 1 works within a few tries; then read it aloud, since likely words don't guarantee sense); a hot temperature with nothing cut makes a runaway much more likely; for hot but tidy, a cut (keeping the top 2, or a nucleus of about 0.5) at temperature 2.5 or more improves the chances a lot, and it still takes a few tries.",
      "Sentences count only in the tour's last step or free play, and each tick stays once earned.",
      "Keep the language careful: temperature doesn't make the model know more or be smarter; it reshapes the same shares before the roll. The shares are what tends to come next, not chances of being true (a score, not a promise).",
      "Real models pick tokens (pieces of words), score with a large network reading the whole text so far, and run on hardware where even temperature 0 can vary between runs (rounding changes with how requests are grouped). This table looks only at the last word, which is why always-the-top loops forever here; big models don't always loop.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS,
    world: `Every sentence starts "${FIRST}"; she adds up to ${MAX_WORDS} more words, and only "." counts as finishing. The word table (scores; rows are the last word, columns are ${WORDS.map((w) => w.key).join(", ")}):

| after | ${WORDS.map((w) => w.key).join(" | ")} |
|---|${WORDS.map(() => "---").join("|")}|
${table}

Always the top writes "${sentenceText(greedySentence().picks)}" (a loop; it never reaches the end). A long shot is a word whose share at temperature 1, before any cut, is under ${LONG_SHOT}. Temperature stops at ${TEMPS.join(", ")}; k runs ${RANGES.k.min} to ${RANGES.k.max}; p runs ${RANGES.p.min} to ${RANGES.p.max}. The temperature is applied first, then the cut. The dice start at seed ${START_SEED}; "Start over" keeps the seed, "New dice" moves to the next one. Over 1,000 seeds: ${pct(R.warm1.wild)} of sentences at temperature 1 (nothing cut) have two or more long shots, ${pct(R.hotNone.wild)} at ${HOT}; at ${HOT}, ${pct(R.hotNone.tidy)} come out finished, ${TIDY_WORDS}+ words and long-shot-free with nothing cut, against ${pct(R.hotK2.tidy)} keeping the top 2.`,
    glow: "The stage shows the sentence (long shots underlined with dots) and the ruler the last word was rolled on: each word's stretch is its share, the dart is the roll. Under Siggy's card, the bars show every word's score after the last word, and its share of the next ruler (\"cut\" for words the cut removed).",
    science: [
      "P_i = softmax(z / T)_i (shares; p is kept for the nucleus threshold). Greedy: argmax. As T approaches 0, sampling approaches greedy unless top scores tie exactly; at T = 0.2 the table's small gaps (0.3 after \"and\") still leave room. Sampling: inverse-CDF draw with u ~ Uniform(0, 1). Top-k: keep k largest and renormalize. Nucleus: keep the smallest top set with total share >= p and renormalize (Holtzman et al. 2020).",
      "Holtzman et al. 2020: maximization-based decoding gives text that is \"bland, incoherent, or gets stuck in repetitive loops\"; pure sampling suffers from the \"unreliable tail\". Fan et al. 2018 sampled from the top k = 10.",
      "Temperature first, then the cut (as in Hugging Face transformers), so heat widens the nucleus. Temperature 0 is a convention for greedy.",
      "Peeperkorn et al. 2024: temperature \"weakly correlated with novelty\" and \"moderately correlated with incoherence\".",
      "Thinking Machines Lab 2025: 1,000 requests at temperature 0 gave 80 different completions; the cause was that the order of the arithmetic, and so the rounding, changed with how many requests the server grouped together. OpenAI: \"Determinism is not guaranteed.\"",
      "Shannon 1948 built word-by-word English by sampling from a book.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2.6 Transformer-Based Pre-trained Language Models, p. 451; §8.2.1 language modeling with an RNN; §1.3.2 softmax).",
      "Holtzman, Buys, Du, Forbes & Choi 2020, ICLR, arXiv:1904.09751; Fan, Lewis & Dauphin 2018, ACL, doi:10.18653/v1/P18-1082.",
      "Peeperkorn, Kouwenhoven, Brown & Jordanous 2024, arXiv:2405.00492.",
      "He & Thinking Machines Lab 2025, https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/",
      "Shannon 1948, doi:10.1002/j.1538-7305.1948.tb01338.x; Sennrich, Haddow & Birch 2016, arXiv:1508.07909.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md",
    ],
  };
}

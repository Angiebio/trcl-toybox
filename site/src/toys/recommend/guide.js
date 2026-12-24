// guide.js · Toy 3.4's briefing for a learner's AI helper, served as /recommend/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson (somrec builder)
//   v0.2 (reviews/recommend-v1/): Nova's guesses are her random numbers times the toys' learned
//   ones; guesses can leave the 1-to-5 scale; the first envelope look is the honest one.
// Practical: the goal and the tour come from the page's own files; every number about many runs
// comes from claims.js, worked out with the toy's code on starts 1 to 200, as the page does.

import { TOYS as REGISTRY } from "../registry.js";
import { STEPS } from "./steps.js";
import { CATS, TOYS, TOY_WORDS, GRID, SEALED, NEVER, KNOWN, yardstickMiss, DEFAULT_ROUNDS, ROUND_CHOICES, TURN_MIN, NOVA_MIN, NOVA_LOVE } from "./world.js";
import { K, STEP, LEASH } from "./mf.js";
import { atDefaults, fewRounds, turnCheck, coldCheck, STARTS } from "./claims.js";

// Until registry.js lists this toy's minutes, the guide says them itself (the registry wins once it does).
const MINUTES = 12;

export function recommendGuide(code) {
  const entry = REGISTRY.find((t) => t.slug === "recommend");
  const toy = { ...entry, minutes: entry.minutes ?? MINUTES };
  const d = atDefaults(), few = fewRounds(), tc = turnCheck(), cold = coldCheck();
  const y = yardstickMiss().toFixed(2);
  const cell = (x) => `${CATS[x.c]}'s ${TOYS[x.t]}`;
  return {
    toy,
    code,
    goal: `Press Train to guess which toys each cat will like from the ratings it already gave, then check the guesses against ratings we hid. Six cats rated six toys from 1 to 5 paws (synthetic ratings, made up by the lab from two hidden tastes plus a little randomness); a matrix factorization with ${K} hidden numbers per cat and per toy fills in the blanks. The challenge asks for three finds: beat the yardstick (a model the learner trained must miss the ${SEALED.length} sealed ratings by less than each toy's average does, ${y} paws), turn the tastes at least ${TURN_MIN} degrees on a trained model and see no guess change, and warm up Nova (at least ${NOVA_MIN} ratings from the learner, trained, and a toy she hasn't rated guessed ${NOVA_LOVE} paws or more).`,
    tutoring: [
      "Ask before telling. \"What do you think Mochi will give the feather, and why?\" works better than an explanation.",
      "The first look in the envelope is the honest test. If the learner tunes the rounds by what the envelope shows and looks again, help them see they're now experimenting on the same six ratings.",
      "The finds check themselves. \"Beat the yardstick\" needs the learner to press Train themselves before opening the envelope; a model the tour trained doesn't count.",
      `If the yardstick isn't beaten, look at the rounds: with ${DEFAULT_ROUNDS} rounds, ${d.beat} of ${STARTS} starts beat it; with 10 rounds, only ${few.beat}. New start tries another random start.`,
      "For Nova, giving two toys 5 paws produces a 4-paw guess somewhere else (from start 1, any pair of toys does). The grid prints a guess just under 4 with two decimals (3.96), so it can't pass for 4.0. Let the learner decide what kind of kitten Nova is. With no overall average in this model, a kitten who loves two different kinds of toy gets high guesses nearly everywhere; that's worth noticing.",
      "Don't let the learner name the hidden numbers as \"chasing\" and \"hiding\" as if the model knew: turning both sets together changes every number and no guess. People can name directions after looking; the model never does.",
      "Use their words: hidden numbers, guess, nudge, round, practice miss, envelope, yardstick. The textbook words are latent factors, predicted rating (a dot product), stochastic gradient descent step, epoch, training RMSE, held-out test set, baseline.",
    ],
    steps: STEPS,
    world: `Cats (rows): ${CATS.join(", ")}, and Nova, a new kitten with no ratings. Toys (columns): ${TOYS.map((t) => `${t} (${TOY_WORDS[t]})`).join(", ")}.

The grid as the page shows it, paws 1 to 5 ("sealed" ratings are in the envelope, shown when the learner opens it; "never tried" squares have no rating at all, only a guess):
${CATS.map((c, i) => `- ${c}: ${TOYS.map((t, j) => `${t} ${SEALED.some((x) => x.c === i && x.t === j) ? `sealed (${GRID[i][j]})` : NEVER.some((x) => x.c === i && x.t === j) ? "never tried" : GRID[i][j]}`).join(", ")}`).join("\n")}

Training uses ${KNOWN.length} ratings (4 per cat, 4 per toy). Sealed in the envelope: ${SEALED.map(cell).join(", ")}. Never tried: ${NEVER.map(cell).join(", ")}.

Controls: Train (all rounds, animated; Pause, Keep going), Step (one rating's nudge), Open the envelope, New start (new random starting numbers), Rounds (${ROUND_CHOICES.join(", ")}; default ${DEFAULT_ROUNDS}), Turn the tastes (−180° to 180°), menus in Nova's row (none or 1 to 5 paws) and Clear Nova's ratings. Tapping a square shows its guess as a sum.`,
    glow: "Bold numbers in the grid are real ratings; lighter italic numbers are guesses; \"?\" is a sealed rating (opening the envelope shows it beside the guess). Shading is darker for higher numbers. Fig. 2 places each cat (dots) and toy (squares) by its two hidden numbers; the picked square's cat and toy are arrows. Fig. 3 is the practice miss per round, with the yardstick and the envelope's miss once opened. Siggy bleps at a new find and looks puzzled when the yardstick wins.",
    science: [
      `Guess: r̂ = p_c · q_t (K = ${K}). Training minimizes Σ_known (r − p·q)² + λ(‖p‖² + ‖q‖²) by SGD: e = r − p·q; p ← p + γ(e q − λ p), q ← q + γ(e p − λ q), both from the old values; γ = ${STEP}, λ = ${LEASH}; starts uniform in [0.1, 1]. A round (epoch) is every known rating once, shuffled. This is Koren, Bell & Volinsky's (2009) basic model without biases.`,
      `Held-out check: each toy's average training rating misses the sealed six by ${y} (RMSE). With ${DEFAULT_ROUNDS} rounds, ${d.beat}/${STARTS} starts beat it (median ${d.envMedian.toFixed(2)}); with 10 rounds, ${few.beat}/${STARTS}. Six ratings is a small test.`,
      `Rotation: turning every p and q by the same angle (or any orthogonal map) leaves every dot product and the L2 penalty unchanged (Udell et al. 2016). Across ${tc.starts} starts × ${tc.tried / tc.starts} dial settings the biggest change in any guess was ${tc.biggest.toExponential(1)}.`,
      `Cold start: Nova's numbers are never nudged without ratings, so they stay at their random start; her guesses multiply them with the toys' learned numbers and say nothing about her; across ${cold.n} starts they ranged from ${cold.lowest.toFixed(2)} to ${cold.highest.toFixed(2)} paws. KBV 2009 name the cold start problem for "new products and users". Guesses can fall below 1 or above 5: nothing in a dot product knows the scale.`,
      "History: Netflix Prize launched 2 Oct 2006 ($1M for 10% better RMSE than Cinematch); awarded 21 Sep 2009 to BellKor's Pragmatic Chaos, tied with The Ensemble at 0.8567 on the test set and first by about 20 minutes. Netflix deployed matrix factorization and RBMs from the 2007 Progress Prize, not the final blend. Simon Funk's Dec 2006 post popularized SGD for this (KBV's word). Don't say the winning algorithm went into production, or that the data was safely anonymized (Narayanan & Shmatikov 2008).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§3.5 Recommender Systems; see §3.6.3, §7.5.2).",
      "Koren, Bell & Volinsky 2009, IEEE Computer 42(8):30–37, doi:10.1109/MC.2009.263.",
      "Bennett & Lanning 2007, The Netflix Prize, KDD Cup and Workshop 2007.",
      "Funk 2006, Netflix Update: Try This at Home, https://sifter.org/~simon/journal/20061211.html",
      "Udell, Horn, Zadeh & Boyd 2016, Foundations and Trends in ML 9(1):1–118, doi:10.1561/2200000055.",
      "Narayanan & Shmatikov 2008, IEEE S&P, doi:10.1109/SP.2008.33.",
      "Goldberg et al. 1992, CACM 35(12):61–70, doi:10.1145/138859.138867.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.6-3.4-facts.md",
    ],
  };
}

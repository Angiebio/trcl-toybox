// gradient.js: Siggy keeps odds instead of guesses. The real code
// the toy runs (a policy gradient: the gradient bandit).
// v0.1 · 24DEC2026 · Flame Johnson. No libraries.
import { cost, makeJars } from "./bandit.js";
import { stream } from "./rng.js";

// Her odds of picking each jar come from how much she leans toward
// it, by softmax (Toy 1.5): lean harder, better odds. The odds always
// add up to 1, and leaning more toward every jar changes nothing.
export function odds(lean) {
  const top = Math.max(...lean); // taking it off keeps exp() safe
  const e = lean.map((h) => Math.exp(h - top));
  const total = e.reduce((s, v) => s + v, 0);
  return e.map((v) => v / total);
}

// She rolls her odds to choose: a jar at 70% gets about 7 dips in 10.
export function roll(p, rand) {
  let r = rand();
  for (let j = 0; j < p.length - 1; j++) {
    r -= p[j];
    if (r < 0) return j;
  }
  return p.length - 1;
}

// The nudge (Sutton and Barto's gradient bandit, 2018, §2.8).
// Surprise is her pay minus what she compares it with. The jar she
// picked moves by step × surprise × (1 − its odds); every other jar
// moves the other way, by step × surprise × its own odds.
export function nudge(lean, p, j, surprise, step) {
  return lean.map((h, a) =>
    h + step * surprise * ((a === j ? 1 : 0) - p[a]));
}

// One kitten: Toy 11.1's jars with the same luck (bandit.js), her
// own dice, no leaning yet (so even odds), and her usual: the
// average pay of her dips so far.
export function kitten(rates, seed) {
  return {
    rates, jars: makeJars(rates, seed), dice: stream(seed, 99),
    lean: rates.map(() => 0), usual: 0, dips: 0,
    tries: rates.map(() => 0), treats: 0, missed: 0,
  };
}

// One dip. A treat pays 1 point and an empty dip 0, plus `bonus`
// points just for dipping. With compare off she measures her pay
// against 0 instead of against her usual.
export function dip(kit, { step, compare = true, bonus = 0 }) {
  const p = odds(kit.lean);
  const j = roll(p, kit.dice);
  const treat = kit.jars.open(j);
  const pay = treat + bonus;
  // her first dip has nothing before it, so it is its own usual
  // (Sutton and Barto start the same way): no surprise, no nudge
  const usual = kit.dips ? kit.usual : pay;
  const against = compare ? usual : 0;
  const surprise = pay - against;
  kit.lean = nudge(kit.lean, p, j, surprise, step);
  kit.dips += 1;
  kit.usual += (pay - kit.usual) / kit.dips;
  kit.tries[j] += 1;
  kit.treats += treat;
  kit.missed += cost(kit.rates, j); // Toy 11.1's missed treats
  return { j, treat, pay, usual, against, surprise, before: p };
}

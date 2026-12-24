// world.js: the 1,000 synthetic cats of "Judging a Model".
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: scores worked out exactly)
// Synthetic data: a made-up illness, made-up cats, exact numbers.
// No real patients and no medical advice.

// Whisker wilt is invented. The vet's quick test gives each cat a
// score, and cats come in 13 levels, from the lowest score up.
// Each pair says how the sick cats and the healthy cats spread
// over the levels, in fiftieths of each group (2% steps):
//   [sick, healthy]: the sick cats crowd the high scores and the
//   healthy cats the low ones, with some overlap in between.
export const SPREAD = [
  [1, 9], [1, 8], [1, 7], [1, 6], [1, 5], [1, 4], [2, 3],
  [3, 2], [4, 2], [6, 1], [8, 1], [10, 1], [11, 1],
];

export const CATS = 1000;
// How common whisker wilt is, in percent of the 1,000 cats. It
// moves in steps of 5, so every count below is a whole cat.
export const COMMON = { min: 5, max: 95, step: 5 };
export const CLINIC = 50; // Siggy's clinic: droopy whiskers
export const SHOW = 5;    // the cat show: perky whiskers

// The test was tuned at Siggy's clinic, where half the cats have
// whisker wilt. There, a level's score is exactly the share of
// its cats who have it: sick / (sick + healthy). A network would
// get there with a raw score, log(sick / healthy), then the
// sigmoid squash, 1 / (1 + e^-raw): the same number.
// The "overconfident update" doubles every raw score first, which
// works out to sick² / (sick² + healthy²).
export function scoreOf([sick, healthy], update = false) {
  const k = update ? 2 : 1;
  return sick ** k / (sick ** k + healthy ** k);
}

// One clinic: 1,000 cats, `common` percent of them sick, each
// level's count of sick and healthy cats, and the test's score.
export function clinic(common, update = false) {
  const ok = common >= COMMON.min && common <= COMMON.max;
  if (!ok || common % COMMON.step !== 0) {
    throw new Error(`world.js: no clinic at ${common}% sick`);
  }
  const sick = (CATS * common) / 100;
  const healthy = CATS - sick;
  return SPREAD.map((pair) => ({
    sick: (pair[0] * sick) / 50,
    healthy: (pair[1] * healthy) / 50,
    score: scoreOf(pair, update),
  }));
}

// judge.js: judging a yes-or-no test on a crowd of cats.
// This is the real code the toy runs, shown as it is. No libraries.
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: wins and ties counted apart)

// Every cat has a truth (it has the illness or it doesn't) and a
// score from the test. Cats who share a score share a "level", so
// we count them level by level, from the lowest score up:
//   levels = [{ sick: 10, healthy: 90, score: 0.1 }, ...]
// The test says "has it" for every level from `cut` up. A cut of 0
// flags every cat; a cut of levels.length flags none.

// The four boxes every cat lands in.
export function confusion(levels, cut) {
  const box = { caught: 0, falseAlarm: 0, missed: 0, cleared: 0 };
  levels.forEach((lv, i) => {
    if (i >= cut) {
      box.caught += lv.sick;      // has it, and the test says so
      box.falseAlarm += lv.healthy; // healthy, but flagged
    } else {
      box.missed += lv.sick;      // has it, but the test says fine
      box.cleared += lv.healthy;  // healthy, and the test says so
    }
  });
  return box;
}

// Each measure is a count out of a total. We keep both numbers, so
// the page can say "39 of 153" and never round it into a myth.
export function measures(box) {
  const { caught, falseAlarm, missed, cleared } = box;
  const of = (n, d) => ({ n, d });
  return {
    // of the cats who have it, how many the test catches
    sensitivity: of(caught, caught + missed),
    // of the healthy cats, how many the test clears
    specificity: of(cleared, cleared + falseAlarm),
    // of the cats the test flags, how many really have it
    ppv: of(caught, caught + falseAlarm),
    // of the cats the test clears, how many really are healthy
    npv: of(cleared, cleared + missed),
    // of all the cats, how many the test gets right
    accuracy: of(caught + cleared,
      caught + falseAlarm + missed + cleared),
  };
}

// The ROC curve: one point for every cutoff, from "flag every cat"
// to "flag none". Across: the share of healthy cats flagged.
// Up: the share of sick cats caught.
export function roc(levels) {
  const points = [];
  for (let cut = 0; cut <= levels.length; cut++) {
    const m = measures(confusion(levels, cut));
    points.push({
      cut,
      x: 1 - m.specificity.n / m.specificity.d,
      y: m.sensitivity.n / m.sensitivity.d,
    });
  }
  return points;
}

// Pair every sick cat with every healthy cat. In what share of the
// pairs does the sick one score higher? In what share do they tie?
export function pairs(levels) {
  let higher = 0, tied = 0, healthyBelow = 0;
  let sick = 0, healthy = 0;
  for (const lv of levels) {
    higher += lv.sick * healthyBelow; // healthy cats scored lower
    tied += lv.sick * lv.healthy;     // healthy cats, same score
    healthyBelow += lv.healthy;
    sick += lv.sick;
    healthy += lv.healthy;
  }
  const all = sick * healthy;
  return { higher: higher / all, tied: tied / all };
}

// The area under the ROC curve is that ranking score: a win counts
// 1 and a tie counts a half (Hanley & McNeil, 1982).
export function auc(levels) {
  const { higher, tied } = pairs(levels);
  return higher + tied / 2;
}

// Calibration: sort the cats into bins by score (0 to 0.1, 0.1 to
// 0.2, ...) and set each bin's average score beside the share of
// its cats who really have the illness. Honest scores match.
export function calibration(levels, bins = 10) {
  const out = Array.from({ length: bins },
    () => ({ cats: 0, sick: 0, scoreSum: 0 }));
  for (const lv of levels) {
    const i = Math.min(bins - 1, Math.floor(lv.score * bins + 1e-9));
    const cats = lv.sick + lv.healthy;
    out[i].cats += cats;
    out[i].sick += lv.sick;
    out[i].scoreSum += cats * lv.score;
  }
  return out.map((b, i) => ({
    from: i / bins, to: (i + 1) / bins, cats: b.cats, sick: b.sick,
    said: b.cats ? b.scoreSum / b.cats : null, // average score
    really: b.cats ? b.sick / b.cats : null,   // share who have it
  }));
}

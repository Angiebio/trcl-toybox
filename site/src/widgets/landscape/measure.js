// measure.js: how "Squash the Valley" measures age.
// This is the real code the toy runs, shown as it is. No libraries.
// The kittens never change. Only the ruler we measure age with does.

const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;

// The spread: how far ages typically sit from the average age.
// (In the textbooks: the standard deviation.)
const spread = (xs) => {
  const m = mean(xs);
  return Math.sqrt(mean(xs.map((x) => (x - m) ** 2)));
};

// center: count age from the average age, not from birth.
// scale: count it in spreads, not in weeks.
// Both together: standardizing (each age becomes a z-score).
export function ruler(ages, { center = false, scale = false } = {}) {
  const from = center ? mean(ages) : 0;
  const unit = scale ? spread(ages) : 1;
  return {
    from,
    unit,
    measure: (age) => (age - from) / unit,
  };
}

// The same line, written for a different ruler. With age measured
// as (age - from) / unit, the line base + gain × age becomes
//   (base + gain × from) + (gain × unit) × measured age
// so every guess about every kitten stays exactly the same.
export function rewrite([base, gain], r) {
  return [base + gain * r.from, gain * r.unit];
}

// And back again, to birth and weeks.
export function unwrite([base, gain], r) {
  return [base - (gain / r.unit) * r.from, gain / r.unit];
}

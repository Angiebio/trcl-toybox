// cases.js · toy 5.3's bench settings: where the tour starts, the places' names, and the three
// cases of the challenge, each a rule the page checks for itself.
// v0.3 · 24DEC2026 · Flame Johnson (v0.3, verdict fixer vC: nearMiss() says what the settings on the
//   bench miss, by name and number, so every attempt gets a "Not yet: ..." in words; NEXT says how to
//   find each case in a few words)
// v0.2 · 23DEC2026 · Flame Johnson (v0.2: cutoffText; case 1 asks for a share; case 3 is the mirror)
//
// Practical: the bench, the page, the guide and the tests read this. A case is judged on the
// learner's current settings (how common whisker wilt is, the cutoff, the update), from exact
// counts; the tour's presets solve none of them (tests/judging.test.js checks every step), and
// a case counts only when the learner's own move makes it, in the challenge or free play.
// Philosophical: each case is a mistake real people make with real tests, shrunk to a kitten's
// clinic: catching enough without drowning in false alarms, trusting a positive in the wrong
// place, and being fooled by a high accuracy.

import { confusion, measures } from "../../widgets/judge/judge.js";
import { between, pct } from "../../widgets/judge/display.js";
import { CATS, CLINIC, SHOW, SPREAD, clinic } from "./world.js";

export const LEVELS = SPREAD.length;
// Where every tour step starts unless it says otherwise: Siggy's clinic, cutoff at level 8
// (scores of 0.67 and up), the scores as tuned.
export const START = { common: CLINIC, cut: 8, update: false };

/** A place's name for the readouts. */
export function placeName(common) {
  if (common === CLINIC) return "Siggy's clinic";
  if (common === SHOW) return "the cat show";
  return "a clinic";
}

/** The cutoff in words: a number strictly between the two score groups it separates. */
export function cutoffText(levels, cut) {
  if (cut === 0) return "flags every cat";
  if (cut === levels.length) return "flags no cat";
  return `flags scores above ${between(levels[cut - 1].score, levels[cut].score)}`;
}

/** Everything the bench shows, from the settings alone. */
export function judge({ common, cut, update }) {
  const levels = clinic(common, update);
  const box = confusion(levels, cut);
  return { levels, box, m: measures(box) };
}

const share = ({ n, d }) => (d ? n / d : null);

export const CASES = [
  {
    key: "catch", name: "Catch 9 in 10", short: "\u2265 90% caught, fewest healthy flagged",
    want: "catch at least 9 in 10 sick cats while flagging the smallest share of healthy cats you can",
    test: ({ common, cut, update }) => {
      const here = share(judge({ common, cut, update }).m.sensitivity);
      if (here < 0.9) return false;
      if (cut === LEVELS) return true;
      // one level higher would flag fewer healthy cats, but miss too many sick ones
      return share(judge({ common, cut: cut + 1, update }).m.sensitivity) < 0.9;
    },
  },
  {
    key: "coin", name: "A coin-flip positive", short: "45\u201355% of flagged cats sick",
    want: "find a place and a cutoff where a positive test is a coin flip: between 45% and 55% of the flagged cats really have whisker wilt",
    test: (s) => {
      const p = share(judge(s).m.ppv);
      return p !== null && p >= 0.45 && p <= 0.55;
    },
  },
  {
    // The tour's "lazy test" calls every cat healthy; this is its mirror, so the case asks for
    // the idea again, not the same move (Gemini's review: step 3 had walked through the old case).
    key: "panicky", name: "The panicky test", short: "flag every cat, 95% right",
    want: "make a \u201ctest\u201d that flags every single cat as sick, yet scores 95% or more on accuracy",
    test: (s) => {
      const { box, m } = judge(s);
      return box.missed + box.cleared === 0 && share(m.accuracy) >= 0.95;
    },
  },
];

/** Which cases the settings solve, right now. */
export const casesOf = (s) => CASES.filter((c) => c.test(s)).map((c) => c.key);

export { CATS };

/** Each case in a few words, for "Next: ..." once another is cracked. */
export const NEXT = {
  catch: "catch 9 in 10, fewest healthy cats flagged",
  coin: "a positive that's a coin flip (45% to 55%)",
  panicky: "flag every cat and still score 95%",
};

/**
 * What the settings on the bench miss, for the uncracked case nearest what the learner just moved
 * (last: "cut", "common" or "update"). Returns { key, text } (text has no full stop), or null when
 * every case is found. Every number is counted from the same cats as the tables beside the dots, and
 * the case named is never one these settings already solve (tests/judging.test.js checks every
 * setting). Philosophical: "94% caught" looks like it meets "9 in 10"; the near miss is where a
 * learner most needs to hear why not.
 */
export function nearMiss(s, found, last = "cut") {
  const { box, m } = judge(s);
  const open = (k) => !found.has(k) && !CASES.find((c) => c.key === k).test(s);
  const sens = share(m.sensitivity), ppv = share(m.ppv);
  const allFlagged = box.missed + box.cleared === 0;
  const words = {
    panicky: () => (allFlagged
      ? `every cat flagged, ${pct(m.accuracy.n, m.accuracy.d)} right; case 3 needs 95%: more cats with wilt`
      : "case 3 flags every single cat: slide the cutoff all the way left"),
    coin: () => (ppv === null
      ? "no cat is flagged, so there's no positive to judge"
      : `${pct(m.ppv.n, m.ppv.d)} of flagged cats are sick; a coin flip is 45% to 55%`),
    catch: () => (sens < 0.9
      ? `${pct(m.sensitivity.n, m.sensitivity.d)} of sick cats caught; case 1 needs 9 in 10`
      : `${pct(m.sensitivity.n, m.sensitivity.d)} caught, but one notch higher catches 9 in 10 and flags fewer`),
  };
  const order = allFlagged ? ["panicky", "catch", "coin"]
    : last === "common" ? ["coin", "catch", "panicky"]
    : ["catch", "coin", "panicky"];
  const key = order.find(open);
  if (!key) return null;
  return { key, text: words[key]() };
}

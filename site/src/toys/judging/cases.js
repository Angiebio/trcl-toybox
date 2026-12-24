// cases.js · toy 5.3's bench settings: where the tour starts, the places' names, and the three
// cases of the challenge, each a rule the page checks for itself.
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
import { between } from "../../widgets/judge/display.js";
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

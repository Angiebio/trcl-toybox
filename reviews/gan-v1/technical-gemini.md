# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to watch adversarial training between a generator and discriminator cause mode collapse and oscillation, then tune learning rates and detective turns so at least 15 of 20 generators cover both modes of Siggy's bimodal nap data. Newcomers see the headline outcome immediately, yet controls sit below the fold, settings enter at Step 6, the 15-of-20 target and default-run exclusion wait until Step 7, and `"THE GOAL"` depicts failure.

1. **P1 (must fix) — `"Synthetic"` misapplied to real data**
   - **Quote:** `"Fig. 1. Siggy's naps (made up: synthetic). real naps from her diary · the forger's fakes"`
   - **Why it's a problem:** In Aggarwal §12.5 (*"distinguish between real and synthetic samples"*), *synthetic* means generator fakes, not training data; labeling the diary `synthetic` right before `real naps` inverts textbook terminology.
   - **Suggested rewrite:** `"Fig. 1. Siggy's fictional diary. real naps from her diary · the forger's fakes (synthetic)"`

2. **P1 (must fix) — Score-only claim and broken `"pass or fail"` analogy**
   - **Quote:** `"The forger never sees a real nap; it learns only from the detective's score."` / `"a counterfeiter who only hears 'pass' or 'fail' from an inspector, never sees real money, and learns to print the one note the inspector waves through."`
   - **Why it's a problem:** A scalar score—and worse, binary `'pass' or 'fail'`—cannot indicate whether shorter or longer naps score higher; a pass/fail step has zero gradient everywhere. In `gan.js` (`backward(D, f, blame, null)`), the forger backpropagates *through* `D` for the **slope** (contradicting Step 2's `"All the forger gets is the detective's score"`).
   - **Suggested rewrite:** `"it learns only from how the detective's score slopes at each fake."` / `"an inspector who never shows real bills, but reveals which adjustment ('slightly wider') makes each fake more convincing."`

3. **P1 (must fix) — `"THE GOAL"` card depicts mode collapse**
   - **Quote:** `"THE GOAL / Fake naps (orange) on both humps of real naps (purple), not just one. / Here they're all catnaps."`
   - **Why it's a problem:** On [first-screen.png](packet/first-screen.png), `"THE GOAL"` plots orange bars only on catnaps with an unlabelled green dashed box over long naps—pairing `"THE GOAL"` with failure and colliding with the green dashed `score = ½` line below.
   - **Suggested rewrite:** Plot orange bars on *both* humps: `"THE GOAL: Fake naps (orange) on both humps of real naps (purple), not just one."`

4. **P1 (must fix) — Undefined `"ouch"` and missing factor of 2**
   - **Quote:** `"Fig. 2. Each one's ouch, averaged over 30 rounds: detective, forger."` / `"the detective's ouch is its log loss averaged over 16 real naps and 16 fakes."`
   - **Why it's a problem:** `"Ouch"` goes undefined across the intro, Fig. 2, and tour. Non-CS adults assume `"ouch"` should reach `0`, yet mode collapse drops detective ouch to `~0.49`, weak detectives let forger ouch near `0` on junk, and equilibrium sits at `0.69`. Also, $D = \frac{1}{2}$ in the negated game sum gives $\ln 4 \approx 1.39$, twice `0.69` (`detectiveStep` divides by $2m = 32$).
   - **Suggested rewrite:** Fig. 2: `"Penalty ('ouch' = log loss). Zero isn't the goal: when fakes match both humps and scores are ½, both settle near 0.69."` In `"The game, exactly"`, add `"(negated and divided by 32 naps: −log(½) ≈ 0.69)."`

5. **P1 (must fix) — Two probability misconceptions in `D(x)`**
   - **Quote:** `"D(x), the discriminator's output (a score; a probability only for a perfect detective)"`
   - **Why it's a problem:** Sigmoid cross-entropy models *always* output estimated probabilities; imperfect ones are *uncalibrated*, not non-probabilities. Moreover, optimal $D^*(x) = p_{\text{real}}(x)/(p_{\text{real}}(x) + p_{\text{fake}}(x))$ is **not** diary frequency, but $P(\text{diary vs. current forger} \mid x)$ in a 50–50 mix—explaining why empty 50-minute naps score `½` at equilibrium and rare 110-minute naps score `0.98` while catnaps score `0.34` during collapse.
   - **Suggested rewrite:** `"D(x), the estimated probability a nap of length x came from the diary versus the current forger (50–50 mix); ½ means 'equally likely diary or fake,' not 'common in the diary.'"`

6. **P1 (must fix) — Off-screen `"Press Play"` and hidden mobile chart**
   - **Quote:** `"Press Play and watch two tiny networks learn against each other"` / `"Press Play and watch the orange fakes."`
   - **Why it's a problem:** Above the fold and on [phone.png](packet/phone.png), only `Start` is visible (`Play` sits below the tour). On phones, DOM order (`Fig. 1 → Fig. 2 → Stats → Field notes → Tour → Play`) puts `Play` and `+10 rounds` ~1,100 px below Fig. 1, off-screen during play.
   - **Suggested rewrite:** Match hero copy to `Start`, and dock `Play` / `+10 rounds` onto Fig. 1 on mobile.

7. **P2 (should fix) — Unqualified 1-D hyperparameter cure for mode collapse**
   - **Quote:** `"So what if my detective learned faster, or took more turns each round?"` / `"a detective that keeps up helped, up to a point."`
   - **Why it's a problem:** $k > 1$ or higher `rateD` fixes mode collapse here, but Goodfellow's 2016 tutorial (in the AI guide, omitted on-page) notes $k > 1$ *"does not usually result in a clear improvement"* in real GANs, where overpowering discriminators starve generators of gradients.
   - **Suggested rewrite:** Add in `"What just happened"`: `"Here a stronger detective boosts two-hump coverage—though in real GANs, tuning turns and learning rates rarely cures mode collapse, and an overpowering detective can stall learning."`

8. **P2 (should fix) — Independent-sliding framing clashes with Round 0 and Step 4**
   - **Quote:** `"it slides every fake a little toward a higher score, uphill on the green line."` / `"slowly raises it in the gap between the humps"`
   - **Why it's a problem:** At Round 0 ([sigmoid-step.png](packet/sigmoid-step.png)), the green curve at 45 minutes climbs **left** (`0.55` vs. `0.37` at 80 minutes), yet `+10 rounds` sends fakes **right**—because `D` updates *first* and shared weights pull fakes together. In Step 4, `"raises it in the gap"` implies rewarding empty 45-minute naps rather than tilting smoothly toward unguarded catnaps.
   - **Suggested rewrite:** `"Shared weights pull fakes together, and each round the detective reshapes the green line first."` / `"Lowering long-nap scores while boosting unguarded catnaps tilts the curve across the gap."`

9. **P2 (should fix) — Ambiguous `"slope"`, unexplained noise `z`, and duplicate Step 6 note**
   - **Quote:** `"The two learning rates are how strongly each network follows its slope (Toy 2.3)."` / `"RUNS · each number starts from its own random numbers"`
   - **Why it's a problem:** Without Toy 2.3, `"slope"` meant Fig. 1's green line, baffling learners when applied to `D`; duplicating this note pushes `Train 20 forgers` off-screen. Also, the page never explains *why* `G` needs random $z$ (to output varied lengths, not one value) and reuses `"random numbers"` for seeds.
   - **Suggested rewrite:** Delete the duplicate `SETTINGS` note, label sliders `slower / faster`, define learning rate as `"weight-step size"`, add `"Random z lets one network output varied lengths"`, and change `RUNS` to `"each run ID starts with fresh random weights"`.

10. **P2 (should fix) — Field-note rules and radio-button styling frustrate tour learners**
    - **Quote:** `"Only runs and settings you chose count. The tour's own run doesn't."` / `"In a run you chose, train to round 3,000"`
    - **Why it's a problem:** Circular pills look like clickable radio buttons; Step 4 hops don't credit `Caught hopping`; and changing settings in Step 6 resets *still on Run 27*, making `"In a run you chose"` ([challenge.png](packet/challenge.png)) contradict `"runs and settings you chose"`.
    - **Suggested rewrite:** Use `☐` auto-badges, and credit any run where the learner changed settings or run ID.

11. **P3 (nice to have) — Pre-Start jargon, unclear Fig. 1 scale, and minor AI-guide / `gan.js` bugs**
    - **Quote:** `"whose settings get more of the twenty forgers onto both humps?"` / `"both get better."` / `"b = mood"` / `"ouch -= Math.log(t) / m;"`
    - **Why it's a problem:** Before `Start`, newcomers haven't met "humps", "settings", or "twenty forgers"; Fig. 1's `92%` aligns with `score = 1` on the only y-axis (~30% frame height); `"both get better"` contradicts the AI guide's non-convergence warning; `b = mood` misframes a static bias; and `ouchG` logs `-log(t)` even under `rule === "paper"`.
    - **Suggested rewrite:** Move the 20-forger race to Step 6, note `"bar height: share per 4-min bin"` in Fig. 1, write `"each adapts to the other"`, rename `"b = shift (bias), c = baseline"`, and branch `ouch` on `gan.rule`.

# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to choose a polynomial curve's flexibility ("wiggle") via hold-out or 5-fold cross-validation on 40 training checks, open a sealed 20-check test envelope once for an honest grade, and see how selecting on that test set ("peeking") flatters the winner—a goal immediately visible above the fold on desktop and phone, though standalone newcomers lack context on "Siggy" and "40 checks" (Finding 10).

1. **P1 must fix — Step 6 preset resets Wiggle to 4, breaking continuity and inverting Fig. 3's lesson**
- **Quote:** `"Wiggle 4, on all 40 checks: the envelope says 1.55. Its real miss on new checks, which only the toy knows: 1.53."`
- **Why it's a problem:** Step 5 directs learners to set the `Take turns` pick—wiggle 6 (envelope `1.12`, real miss `1.12`)—yet Step 6 presets underfit wiggle 4 (`1.55` / `1.53`). Starting from `1.53`, 20 peeks lower both envelope score (`1.55 → 1.02`) and real miss (`1.53 → 1.18`), making peeking look genuinely helpful. Starting from wiggle 6 makes gold fall (`1.12 → 1.02`) while green *rises* (`1.12 → 1.18`), cleanly showing selection bias pick a worse curve while flattering its score.
- **Suggested rewrite:** Preset Step 6 to wiggle `6` (opened): `"Wiggle 6, on all 40 checks: the envelope says 1.12. Its real miss on new checks, which only the toy knows: 1.12."`

2. **P1 must fix — AI guide mislabels an i.i.d. test split as TRIPOD "external validation"**
- **Quote:** `"For health students: this is internal versus external validation of a prediction model (the TRIPOD statement)."`
- **Why it's a problem:** Under TRIPOD (Collins et al., 2015), holding out 20 checks sampled *the same way* from the same cat and rhythm as the 40 training checks is split-sample **internal** validation. **External** validation requires distinct centers, times, or populations to test transportability under distribution shift. Calling an i.i.d. split external validation teaches nursing, pharmacy, and medical students a major clinical-research misconception.
- **Suggested rewrite:** `"For health students: in TRIPOD, practice miss is apparent performance, while a quiz, cross-validation, and a random envelope from the same rhythm are all internal validation. External validation tests the locked curve on another cat, season, or household."`

3. **P2 should fix — `biasVariance` claims exactness for any fitter while assuming linearity in `y`**
- **Quote:** `"Bias and variance of a fitter, exactly, for checks at fixed hours with fresh wobble each day."`
- **Why it's a problem:** `measure.js` supports `leash = "l1"` (LASSO) in `fitter` and arbitrary models under `FITTER`. Computing mean fit via `fit(rule)` and variance via unit impulses (`y: k === i ? 1 : 0`) holds *only* for homogeneous linear smoothers in `y` (OLS, L2 ridge). Under L1 soft-thresholding, unit impulses (`1/40`) shrink to zero, silently returning wrong bias and near-zero variance.
- **Suggested rewrite:** Reject nonlinear fitters in `biasVariance` and update the docstring: `"Bias and variance of a linear smoother (OLS or L2 ridge), exactly, for checks at fixed hours..."`

4. **P2 should fix — Unexplained 30-dot subsampling in peeking confounds sample size with selection bias**
- **Quote:** `"What if I tried lots of curves, different wiggles practiced on different handfuls of my notebook, and kept whichever one the envelope likes best?"`
- **Why it's a problem:** Step 4 taught that final curves use all 40 checks. Unexplained 30-check subsampling risks learners confusing "peeking" with training-set subsampling (like bagging) and raises real miss (`1.18` vs. `1.12`) partly via 25% less training data rather than selection bias alone.
- **Suggested rewrite:** Vary wiggle plus `LEASH` across all 40 checks, or explain the proxy: `"What if I tried dozens of curves—different wiggles and subsets (standing in for model tweaks)—and kept whichever the envelope likes best?"`

5. **P2 should fix — Hidden tour controls conflict with Field Notes, and Fig. 3 precedes Fig. 2**
- **Quote:** `"Your own moves count, even during the tour; the tour's own settings don't."`
- **Why it's a problem:** On Step 6, `Field notes` and `Try this` invite using `One quiz` and `Reshuffle`, yet both controls are hidden. Rendering `Fig. 3` above `Fig. 2` also breaks figure numbering and pushes `Fig. 2`—needed whenever moving `Wiggle`—far off-screen (even `Fig. 3` clips on desktop).
- **Suggested rewrite:** Keep `Fig. 2` below `WIGGLE` and `Fig. 3` below `PEEK`, and note: `"Your own moves count during the tour (Skip to free play reveals all controls)."`

6. **P2 should fix — Broken `"Find ..."` grammar and missing reseal step in Field Notes**
- **Quote:** `"Find the envelope opened only after you set the wiggle the turns pick."`
- **Why it's a problem:** Forcing `"Find ..."` onto every note creates broken grammar (`"set the wiggle the turns pick"`), awkward phrasing (`"Find 20 or more peeks"`), ambiguity in `Luck of the draw` (moving `Wiggle` vs. only reshuffling), and no hint to reseal an already-open envelope.
- **Suggested rewrite:** *Luck of the draw:* `"In One quiz, press Reshuffle until a different wiggle wins."` *Honest score:* `"With a sealed envelope (reseal if open), set Wiggle to the turns' pick, then open it."` *Caught flattering:* `"Peek 20+ times until your favorite's envelope score beats its real miss."`

7. **P2 should fix — `What just happened` overstates CV stability and says peeked checks were `"used twice"`**
- **Quote:** `"Taking turns let every check be quizzed once and averaged out that luck."` / `"Nothing about the checks changed; what changed is that they were used twice."`
- **Why it's a problem:** Five-fold CV steadies split luck without eliminating it, and because `Take turns` *picks* the winner, its winning score remains slightly optimistic—explaining why the envelope is still required. Also, after 20 peeks, `"used twice"` sounds miscounted; the flaw is giving the envelope *two conflicting jobs*.
- **Suggested rewrite:** `"Taking turns quizzed every check once and steadied split-luck—though because the turns picked the winner, she still needed the untouched envelope."` / `"...what changed is that they were given two jobs: picking the winner and grading it."`

8. **P2 should fix — Negative observed liveliness dot contradicts the 0–10 axis scale**
- **Quote:** `"↑ liveliness (0 very quiet, 10 very lively)"`
- **Why it's a problem:** In Fig. 1, an observed purple triangle near 2 a.m. falls below `0` ($y \approx -0.7$), looking like a plotting bug on a `0–10` behavioral scale. Since degrees $0\text{–}8$ include an intercept, adding `+1` to the baseline rhythm keeps all dots inside `[0, 10]` without changing any miss metric.
- **Suggested rewrite:** Add `+1` to the baseline rhythm, or relabel: `"↑ liveliness meter (0 quiet to 10 lively; noisy readings may dip below 0)"`.

9. **P3 nice to have — `"Turns' average"` is pooled out-of-fold RMSE, not the mean of the five turns**
- **Quote:** `"Turns' average"` (`average: ok ? Math.sqrt(total / dots.length) : NaN`)
- **Why it's a problem:** Pooling all 40 squared errors before taking the square root exceeds the mean of the five `perFold` values whenever one turn overshoots, placing Fig. 2's orange curve visibly above the five faint lines' average.
- **Suggested rewrite:** Rename to `"All-turns miss"` (or note in Step 4: `"pools all 40 quiz misses, weighting a wild turn extra"`).

10. **P3 nice to have — Missing first-screen context and unmapped `"typical miss"` (RMSE)**
- **Quote:** `"Your goal: choose how wiggly Siggy's curve should be using only her notebook..."` / `"from the same made-up rhythm as last time."`
- **Why it's a problem:** Newcomers aren't told above the fold that Siggy is a kitten or that `"40 checks"` are hourly liveliness observations (not checkmarks), and `"typical miss"` isn't mapped to **RMSE** (or marked `"lower is better"` outside Step 1).
- **Suggested rewrite:** Add `"Siggy the kitten logged 40 hourly liveliness spot-checks"` above the fold, and add `typical miss | root-mean-squared error (RMSE; lower is better)` to the textbook table.

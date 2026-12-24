# technical · gemini-4-carbon-high via agy

**The learner's goal:** Walk a single prediction error backward layer-by-layer through a 2-2-1 sigmoid network to find each parameter's loss gradient ("blame"), verify a gradient by centered finite difference ("a nudge"), and apply gradient-descent updates—culminating in computing four gradients by hand and halving the loss on a new example.

**Is it visible early enough?** A newcomer sees the bold `"Your goal:"` line immediately above the fold on desktop and mobile, but it hides the actual capstone task (computing four blames by hand and halving the loss, buried at Step 8 / below the fold), leaves `"Siggy"` unexplained until Step 1, and is immediately contradicted beneath `"Start"` by a `"Playing together?"` prompt referencing a slider that isn't there.

---

### Findings

1. **Severity:** P1 (must fix)
   - **Quoted text:** `"Tap any line or circle, then press “Check with a nudge”. How many digits match?"` and `"This is the exact code the toy runs ... and nudgeCheck is the honest test."` (`export function nudgeCheck(layers, inputs, want, l, j, i, h = 1e-5)`)
   - **Why it's a problem:** On the canvas, lines are pulls (weights), while the five circles are two input clues (`wiggle`, `huge`—non-trainable inputs with no displayed blame to compare against) and three neurons (`helper A`, `helper B`, `Siggy`). Yet `nudgeCheck` in `backprop.js` only perturbs `layer.pull[j][i]`; it cannot nudge a neuron's `mood` (bias), `total`, or input clue. Either tapping circles fails to provide a working nudge check (breaking Step 6 on all five circles), or the UI runs hidden code not in `backprop.js` (falsifying `"This is the exact code the toy runs"` and still failing on input circles).
   - **Suggested rewrite:** Either narrow Step 6 (`"Tap any pull line, then press “Check with a nudge”. How many digits match?"`) or extend `nudgeCheck` in `backprop.js` to accept a `'pull' | 'mood'` target so helper/Siggy circles explicitly nudge their mood, and specify `"Tap any pull line (or a helper or Siggy circle to test her mood)"`.

2. **Severity:** P1 (must fix)
   - **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` and `"Playing together? One of you does a blank by hand while the other checks it with a nudge."`
   - **Why it's a problem:** Both pair prompts break in practice. On the first screen (desktop and phone), there is no slider anywhere—pull editing is collapsed inside `"Change this number"` after tapping an item, and the learning-rate slider appears at Step 7. In the four-blank challenge, blame is hidden until all four blanks are solved, and Blanks 1 and 3 are neuron-total deltas ($\delta_{\text{out}}, \delta_A$), not pull gradients. If nudge-checking is disabled during Step 8, the partner cannot act; if enabled, it leaks answers for Blanks 2 and 4 while failing on Blanks 1 and 3.
   - **Suggested rewrite:** Opening screen: `"Playing together? One of you guesses which pull affects Siggy's ouch most; the other walks the blame back to check."` Under `More to try`: `"Playing together? In free play, pick a pull and hide the inspector: one works out its blame by hand while the other checks it with a nudge."`

3. **Severity:** P1 (must fix)
   - **Quoted text:** `"WALK IT BACK"` / `"her miss → her pulls → her helpers → their pulls → one step"`
   - **Why it's a problem:** This top-of-page schematic teaches a false chain-rule dependency. First, it skips passing `her miss` ($0.684$) through Siggy's sigmoid slope to get `her total`'s blame ($\delta_{\text{out}} = 0.148$); multiplying `her miss` directly by helper A's answer gives $0.393$ instead of $0.085$. Second, `her pulls → her helpers` implies helper blame is derived from pull blame ($0.085$). Both actually branch from $\delta_{\text{out}}$ (pull blame multiplies $\delta_{\text{out}}$ by activation $h_j$; helper blame multiplies $\delta_{\text{out}}$ by weight $v_j$, then $h_j(1-h_j)$).
   - **Suggested rewrite:** `"her miss → her total → her pulls & her helpers → their pulls → one step"`

4. **Severity:** P1 (must fix)
   - **Quoted text:** `"Chapter 2: How a network finds who to blame"`, `"How much is helper A to blame?"`, and `"Before you walk the blame back, guess which pull will get the most blame. Then check."`
   - **Why it's a problem:** Steps 1–5 never define `"blame"` as local sensitivity (slope: $\Delta\text{ouch}/\Delta\text{number}$). In everyday English, "blame" means *who caused the mistake*, and shares sum to the whole. On the bench, `huge → helper A` has weight `−1.00`—actively *opposing* Siggy's false pounce on the vacuum—yet receives `+0.065` blame, 50% more than `wiggle → helper A` (`+2.00`, blame `+0.043`), which pushed her *toward* pouncing. Without upfront framing as leverage to an upward nudge, non-CS learners confuse gradients ($\partial L/\partial w$) with causal attribution ($w \cdot x$) and stumble when `should be = 1` produces "negative blame."
   - **Suggested rewrite:** Add to Step 2: `"Here, 'blame' means leverage (a slope): if you nudged a number up slightly right now, how fast would my ouch rise? (Negative blame means nudging it up lowers my ouch.)"`

5. **Severity:** P1 (must fix)
   - **Quoted text:** `"On the way you'll do backpropagation by hand: the method nearly every neural network uses to learn, with every number on screen and nothing harder than one multiplication at a time."`
   - **Why it's a problem:** Three of the nine trainable numbers—helper A's mood (`0`), helper B's mood (`−1`), and Siggy's mood (`−1`)—are absent from the diagram. Checking the forward sum into helper B from screen numbers fails ($0.6\times 1 + 0.9\times 1 = 1.5$, $\sigma(1.5)=0.818 \neq 0.622$), and over half of Siggy's drop after `"Take a step"` comes from invisible mood updates. Visually, `blame +0.072` under `helper A` (`0.574`) looks attached to the activation `0.574`, contradicting the glossary row `"blame to a helper | Σ (δ · pull)"` ($0.296$, pre-sigmoid). Also, $a(1-a)$ uses subtraction and Challenge Blank 3 chains three multiplications.
   - **Suggested rewrite:** Display a `mood` tag on `helper A`, `helper B`, and `Siggy`, label neuron deltas `total/mood blame +0.072`, and rewrite the promise: `"with every pull, mood, and answer on screen and nothing harder than simple arithmetic."`

6. **Severity:** P2 (should fix)
   - **Quoted text:** `"2.1 / Pass the Blame / coming"` alongside `"(Toy 2.1's first mission is the same idea.)"`, `"(Toy 2.1 left the half out, so its first slope was twice the miss)."`, `"That sum is Toy 2.1's “roads add”."`, and `"(Toy 2.1's drawer)"`
   - **Why it's a problem:** Toy 2.1 is listed as unpublished (`"coming"`), so every visitor enters Chapter 2 at Toy 2.2. Four past-tense callbacks to an unavailable lesson make learners feel lost and leave multi-path gradient summation ($\sum_k \delta_k v_{kj}$) ungrounded, since every helper in this 2-2-1 network feeds only one output.
   - **Suggested rewrite:** Remove Toy 2.1 callbacks until Toy 2.1 is live, explaining multi-output summation and the $\frac{1}{2}$ factor directly in place.

7. **Severity:** P2 (should fix)
   - **Quoted text:** `"My ouch is half my miss, squared: ½ × 0.68² = 0.23."` followed in Step 2 by `"At the very end, the blame on my answer is just my miss: 0.684. To get back to my total, it goes through my S, so it's multiplied by my slope there, answer × (1 − answer) = 0.216."`
   - **Why it's a problem:** Non-CS newcomers hit four abrupt jumps: `0.68` shifts to `0.684` (while Siggy's circle on the first screen shows only a stray dot `.` underneath); Step 1 computes `ouch = 0.23`, then Step 2 ignores `0.23` and starts from `0.684` without explaining why (the derivative of $\frac{1}{2}\text{miss}^2$ is buried in the optional appendix); `"my total"` and `"my S"` appear undefined with no S-curve shown; and `answer × (1 − answer)` lands as an unmotivated formula.
   - **Suggested rewrite:** Show `0.684` under Siggy initially, use 3 decimals consistently, and bridge Step 2: `"Because ouch is ½ × miss², its slope on my answer is simply my miss: 0.684. Each neuron adds up a total, then squashes it into 0–1 along an S-curve (steepest near 0.5, flat near 0 or 1), whose slope is answer × (1 − answer) = 0.216."`

8. **Severity:** P2 (should fix)
   - **Quoted text:** `"The robot vacuum is in the grass, and my answer came out 0.68: pounce-ish. I should have said 0, stay put."` and `"Repeat that over many examples, many times, and a network learns. That's nearly all of training."`
   - **Why it's a problem:** For clinical, legal, and policy students, calling `0.68` `"pounce-ish"` and saying a sigmoid `"should have said 0"` (impossible for $\sigma(z)$) conflates a continuous score/probability with a thresholded action. Furthermore, if a learner in free play makes Siggy *more* wrong (`answer = 0.99`, `should be = 0`), `ouch` doubles while squared-error blame nearly vanishes ($0.99 \times 0.01 \approx 0.01$). Calling squared error + sigmoid `"nearly all of training"` omits why real binary classifiers use cross-entropy loss to prevent this stall.
   - **Suggested rewrite:** Step 1: `"my pounce score came out 0.684 (above a 0.5 pounce cutoff), when the target is 0 (stay put)—so I want my score near 0."` In `What backprop doesn't promise`, add one sentence noting that modern yes/no classifiers replace squared error with cross-entropy so flat sigmoid tails don't shrink blame when a prediction is confidently wrong.

9. **Severity:** P2 (should fix)
   - **Quoted text:** `"Its blame: blame at helper B's total × huge = 0.035 × 0.900 = 0.031."`
   - **Why it's a problem:** Step 5 explicitly tells learners to multiply `huge → helper B` by hand and tap to check. By hand or calculator, $0.035 \times 0.900 = 0.0315$ (rounding to $0.032$). Printing `= 0.031` (from unrounded $0.034745 \times 0.900 = 0.03127$) makes learners think they miscalculated.
   - **Suggested rewrite:** `"Its blame: blame at helper B's total × huge ≈ 0.031 (0.0347 × 0.900, rounded)."`

10. **Severity:** P3 (nice to have)
    - **Quoted text:** `"The last step of the tour puts the big dog in the grass, with different pulls and the blame hidden. Work out four blames by hand from the numbers on the network (a calculator is fine), then take steps until Siggy's ouch is half what it started at."`
    - **Why it's a problem:** Learners scrolling to `Try this` from Steps 1–7 or Free Play see `0 of 5 parts done so far` with no blanks and no button to launch Step 8. Also, clicking `"Take a step"` mid-worksheet mutates the weights and invalidates already-computed blanks.
    - **Suggested rewrite:** Add a `"Start the challenge"` button in `Try this` that jumps to Step 8, and lock `"Take a step"` during Step 8 until all four blanks pass.

11. **Severity:** P3 (nice to have)
    - **Quoted text:** `"written their way as ∂E/∂y = y − d, then ∂E/∂x = ∂E/∂y · y(1 − y), then ∂E/∂w = ∂E/∂x · y for the unit below."` (plus `"Chapter 2: How a network finds who to blame"` vs. `"Chapter 2 · The Backpropagation Algorithm"`)
    - **Why it's a problem:** Stripping Rumelhart, Hinton & Williams's subscripts forces `y` to mean output unit $y_j$ in two equations and lower-layer unit $y_i$ in the third. Meanwhile, Chapter 2 carries two different titles between header and footer.
    - **Suggested rewrite:** Restore subscripts (`∂E/∂yⱼ = yⱼ − dⱼ`, `∂E/∂xⱼ = ∂E/∂yⱼ · yⱼ(1 − yⱼ)`, `∂E/∂wⱼᵢ = ∂E/∂xⱼ · yᵢ`) and unify the Chapter 2 title across breadcrumb and footer.

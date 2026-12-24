# technical · gemini-4-carbon-high via agy

**Goal**

The learner is meant to hand-tune the weights and biases of a 3–2–1 feed-forward network so two hidden units spot "toys" and "danger" from raw clues and the output unit ("Siggy") decides from their answers, seeing how layers build features and why nonlinear activations keep layers from collapsing into one neuron. A newcomer sees this goal immediately in the opening headline on both desktop and phone, though pairing it from Step 1 with an unlabeled target card and live failure (`✗`) marks—before Step 7 wipes the network—obscures *when* to solve it.

**Findings**

1. **P1 (must fix) — Biases ("moods") and the lighting threshold are invisible on the diagram and unpracticed before Step 7 requires them.**
   - **Quoted text:** `"Tap helper A to read its sum. Then tap the line from “squeak” to helper A and drag its pull down to zero."` / `"Here's a blank network: every pull and mood at zero."`
   - **Why it's a problem:** In [first-screen.png](packet/first-screen.png) and [sigmoid-step.png](packet/sigmoid-step.png), pulls show badges (`4.0`, `3.0`, `−3.0`), but moods (`−2.0`, `−2.0`, `−1.0`) are hidden—so in Step 6 (`None`), `0.90 × 4.0` displays `1.60` and `0.05 × 4.0` displays `−1.80`, contradicting visible arithmetic. Toy 1.3 (*Why Bias?*) is unpublished and Steps 1–6 never practice editing moods, yet Step 7 zeroes all moods, making helper A algebraically unsolvable (`sock ≤ 0`, `feather > 0`, and `dog ≤ 0` force `mouse < 0`). Also, at all-zeros every neuron displays `0.50`, while the threshold rule (`total > 0`, `answer > 0.50`) appears only in collapsed code (`export const lit = (z) => z > 0`).
   - **Suggested rewrite:** Render a `mood` badge on each neuron. Add to Step 2: `"Helper A starts at mood −2.0; it lights only when its total passes 0 (answer > 0.50). Tap A to try changing its mood."` Add to Step 7: `"All zeros give total 0 (S-answer 0.50, dark). Give helpers negative moods so weak clues stay dark."`

2. **P1 (must fix) — Binary "lights / dark" framing hides that "dark" helpers still pass positive numbers to Siggy, trapping learners on the sock.**
   - **Quoted text:** `"My squeak spotter stays dark, so I stay put."` / `"Three parts, checked for every thing in the grass: helper A lights for the toys only, helper B lights for danger only, and Siggy pounces on the toys only."`
   - **Why it's a problem:** Non-CS learners infer `"dark"` means `0` (a binary switch), whereas `forward.js` sends continuous sigmoid values in `(0, 1)`. On the sock, two `"dark"` helpers (`✓`) can still emit `0.23` and `0.12`; using Step 4's pulls (`+3`, `−3`) with Step 7's default `mood = 0` gives `3(0.23) − 3(0.12) = +0.33 > 0`, so Siggy pounces even though both spotters work. The AI guide notes this (`"because her helpers are never fully dark"`), but the page never tells learners.
   - **Suggested rewrite:** Add in Step 4 (and remind in Step 7): `"'Dark' isn't zero—an S-answer below 0.50 (like 0.23) still whispers to me. Give me a slightly negative mood so faint signals from dark helpers don't trigger a pounce."`

3. **P1 (must fix) — Step 3 claims `"Nobody measured 'big'"` and calls helper B `"A clue made of clues"` when `huge` is already a single input.**
   - **Quoted text:** `"A clue made of clues. Here's the trick of layers. Helper B adds up the clues its own way: it only cares how huge a thing is. Nobody measured “big” for me, but helper B's answer works like a brand-new clue."`
   - **Why it's a problem:** Input #3 on the diagram is literally `huge`, and helper B reads *only* `huge` (`0, 0, 4.0`). Claiming `"Nobody measured 'big' for me"` contradicts the diagram and misses the core purpose of hidden features: combining *multiple* inputs into a concept no single clue measured.
   - **Suggested rewrite:** `"Building features. Right now helper B watches one clue ('huge'). A helper's real power is blending *several* clues—like 'wiggles AND isn't huge'—into a brand-new feature ('safe toy') no single clue measured."`

4. **P1 (must fix) — Step 6 tells learners to compare Siggy's `"answer"` (`1.00`) against a box reporting only `"totals"` (`9.20`).**
   - **Quoted text:** `"Switch the helpers' bend to “none” and compare my answer with the one-neuron answer."` / `"One neuron with pulls 0.0, 12.0, −12.0 and mood −1.0 gets a total of 9.20 for what's in the grass. Siggy's total, through her helpers, is 9.20."`
   - **Why it's a problem:** In [sigmoid-step.png](packet/sigmoid-step.png), Siggy shows `answer 1.00` and hides her `9.20` total, while the box shows `9.20` and omits `answer`. Learners compare `1.00` to `9.20`, thinking they disagree or conflating pre-activation total (`z`) with output (`ŷ`). Also, `"Layers of straight lines fold into one straight line"` overlooks Siggy's remaining output S-bend.
   - **Suggested rewrite:** Prompt: `"Compare my total and answer with the one-neuron box below."` Box: `"...gets a total of 9.20 (S-answer >0.99), matching Siggy's total of 9.20 (answer >0.99)."` Note: `"Straight-line helpers fold into one neuron before my final bend."`

5. **P2 (should fix) — Universal Approximation claim says `"smooth"` instead of `"continuous"` and omits that the output layer cannot use the S-bend shown above.**
   - **Quoted text:** `"with enough hidden units, even a single hidden layer with an S-shaped bend can get as close as you like to any smooth pattern, over a bounded range of inputs."`
   - **Why it's a problem:** Right above, output is `ŷ = σ(v₁h₁ + v₂h₂ + c) ∈ (0, 1)`. Cybenko (1989) and Hornik et al. (1989) require a *linear* (unbent) output layer; a sigmoid output cannot approximate targets outside `[0, 1]`. Also, `"smooth"` means differentiable, whereas the theorem covers *any continuous* function, corners included.
   - **Suggested rewrite:** `"...even a single hidden layer with an S-shaped bend—summed at the output without a final S—can get as close as you like to any continuous (unbroken) pattern over a bounded range of inputs."`

6. **P2 (should fix) — `"More to try"` #3 implies a solved network stays correct when switching helpers to `"none"`, though canonical solutions break.**
   - **Quoted text:** `"Once it's solved, switch the helpers' bend to “none”. Does Siggy still get all five right? Why might she, this time? (Toy 1.1 could do these five with one neuron.)"`
   - **Why it's a problem:** With canonical solutions (`w_A = [4, 0, −4], b_A = −2`; `w_B = [0, 0, 4], b_B = −2`; `v = [3, −3], c = −1`), switching to `"none"` makes Siggy pounce on the sock: helper B's `−2.0` total is no longer squashed near `0`, so `(−3.0)(−2.0) = +6.0` yields `total = +1.40`. This confuses linear separability under re-tuned weights with removing nonlinearities from fixed weights.
   - **Suggested rewrite:** `"Once solved, switch the helpers' bend to 'none'. Does Siggy pounce on the sock (because negative danger times a negative pull turns positive)? If so, can you re-tune the pulls with 'none' to get all five right?"`

7. **P2 (should fix) — Unlabeled target card, live `✗` marks during the tour, and Step 6/7 resets overwrite early learner work.**
   - **Quoted text:** `"HELPER A LIGHTS FOR / mouse / feather"` / `"Change helper A's pulls so it lights up for the feather as well as the mouse."` / `"The last step of the tour hands you a blank network to start from."`
   - **Why it's a problem:** On [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png), the top card lacks a `"Target"` heading, reading like a description of the live demo while helper A ignores `feather` in Steps 1–4. Showing `✗` badges (`1 of 3`) invites early solving, only for Step 6 to reset Step 5's edits and Step 7 to wipe everything to zero.
   - **Suggested rewrite:** Head the card `"TARGET FOR STEP 7"`, replace `✗` badges before Step 7 with `"Challenge starts in Step 7"`, and confirm before wiping custom edits.

8. **P2 (should fix) — First screen references a nonexistent `"slider"`, clips Step 1's controls below the desktop fold, and uses `"the S"` undefined.**
   - **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."` / `"Put something in the grass with the pictures under the diagram..."` / `"each clue times its pull, plus a mood, through the S."`
   - **Why it's a problem:** No slider appears on [first-screen.png](packet/first-screen.png) or [phone.png](packet/phone.png) until a popover opens; on [first-screen.png](packet/first-screen.png), the grass buttons Step 1 directs you to click and Siggy's decision are clipped below the fold; and newcomers without Toy 1.1 (Toys 1.2–1.6 are `"coming"`) aren't told what `"the S"` does.
   - **Suggested rewrite:** Change `"moves the slider"` to `"taps a line or circle to adjust it"`, tighten hero spacing so grass controls fit above the desktop fold, and add `"(an S-curve squashing any total between 0 and 1)"` in Step 2.

9. **P2 (should fix) — Glossary overloads `hⱼ` and `"activation"`, calls hand-wired outputs `"learned"`, and equates activation functions strictly with nonlinearities.**
   - **Quoted text:** `"THE HELPERS' BEND · what each helper does to its total (activation)"` / `"a helper | hⱼ | a hidden unit..."` / `"a helper's answer | hⱼ = σ(Σᵢ wⱼᵢxᵢ + bⱼ) | a hidden activation, a learned feature"` / `"the bend | σ | the activation function (the nonlinearity)"`
   - **Why it's a problem:** `hⱼ` denotes both unit and scalar output; `"activation"` means the *function* on the toggle and the *output* in the table; `"(the nonlinearity)"` contradicts `"linear activation function"` below; and features here were hand-set, not learned.
   - **Suggested rewrite:** Use `"unit j"` for `"a helper"`, label the toggle `"activation function"`, write `"a hidden feature (learned during training in Ch. 2)"`, and change `"(the nonlinearity)"` to `"(usually nonlinear)"`.

10. **P3 (nice to have) — Diagram puts orange dashes on inhibitory pull `−3.0`, rounds sigmoid saturation to `1.00`, and leaves a stray dot under Siggy.**
    - **Quoted text:** `"3.0"`, `"−3.0"`, `"answer 1.00"` ([first-screen.png](packet/first-screen.png), [sigmoid-step.png](packet/sigmoid-step.png))
    - **Why it's a problem:** Without a legend, dashed Layer-2 lines resemble dashed zero-weight lines, and orange dashes on `−3.0` make an inhibitory pull look positive (even when `0.14 × −3.0 = −0.42` holds Siggy back). Rounding $\sigma(9.20)$ to `1.00` suggests sigmoids reach `1`, and a stray `.` renders below Siggy.
    - **Suggested rewrite:** Keep non-zero pulls solid (orange positive, lilac negative) with a one-line legend, display `>0.99` / `<0.01` at extremes, and remove the stray dot.

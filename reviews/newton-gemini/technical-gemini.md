# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to race Newton's method against gradient descent across three 2D hills and scale a parameter-count dial to see where local curvature reaches the minimum in one leap and why plain Newton fails on deep networks (overshooting flat tails, stopping on saddle points, and outgrowing memory)—a goal visible immediately at the top of the page, though undercut by contradictory hero wording and a map pushed completely below the fold in [first-screen.png](packet/first-screen.png) and [phone.png](packet/phone.png).

1. **P1 (must fix)**
- **Quoted text:** `"Your goal: race two Siggies down a hill, one who feels only the slope and one who also feels how the ground curves"` and `"Before each walk, one of you guesses where Siggy will end up and the other guesses GD."`
- **Why it's a problem:** There are not two Siggies: Siggy (the kitten) is Newton's method, while the second walker is a disc stamped `GD` (`"two walkers"` in the adjacent goal card). `"GD"` appears before gradient descent is defined; at `Steps 0` in [sigmoid-step.png](packet/sigmoid-step.png) the `GD` disc covers Siggy's face; and repeating the goal twice pushes the playable map off-screen.
- **Suggested rewrite:** Offset Siggy and `GD` at shared starts, drop the duplicate hero goal box so the map rises into view, and write: `"Your goal: race Siggy against plain gradient descent (GD) down three hills. GD feels only the slope; Siggy also reads the curve. Find where her shortcut lands home in one leap, the two places it goes wrong, and why the curve grows too big to store."`

2. **P1 (must fix)**
- **Quoted text:** `"Near any spot w, the ouch looks like a bowl: L(w + d) ≈ L(w) + ∇L·d + ½ dᵀ H d"` and `"Setting this guess's slope to zero gives the step d = −H⁻¹∇L."`
- **Why it's a problem:** The second-order Taylor approximation is only a bowl when $H$ is positive definite; near a saddle it is a pass, near a peak a dome, and when $\det H = 0$ (`flat` in `newton.js`) $H^{-1}$ does not exist. Telling learners Newton always sketches "a bowl" (also in Step 1) contradicts `"so her sketch was a pass"` and obscures why solving $\nabla L + H d = 0$ jumps uphill to a saddle.
- **Suggested rewrite:** `"Near any spot w, Newton approximates L with a quadratic surface—a bowl where H bends up everywhere, a dome where it bends down, or a pass where it bends both ways: L(w + d) ≈ L(w) + ∇L·d + ½ dᵀ H d. Wherever H is invertible, jumping to its flat spot gives d = −H⁻¹∇L."`

3. **P1 (must fix)**
- **Quoted text:** `"Their fix rescales each direction by the curve's size and keeps the slope's sign, “thereby turning saddle points into repellers, not attractors.”"` and `"Exactly on the pass there's no slope at all, so it can't start."`
- **Why it's a problem:** First, $-|H|^{-1}\nabla L$ *divides* (not multiplies) each principal direction's slope by $|\lambda_i|$—explaining why tiny curvature near the band's edge causes huge leaps—and moves *opposite* the slope's sign. Second, on $x^2 + (y^2 - 1)^2$ it fails anywhere along `setting 2 = 0` ($y = 0, x \neq 0$), where $\nabla L = (2x, 0)$ and $|H| = \text{diag}(2, 4)$ make `flipDown` jump straight onto the saddle $(0, 0)$ in one step (missed because your 40-start check excluded $y = 0$). `More to try` ([challenge.png](packet/challenge.png)) sends learners to `setting 2 = 0` right before `saddle-free`.
- **Suggested rewrite:** `"Their fix divides each main direction's slope by its curvature size (|λ|) while stepping downhill—making downward-curving directions repel. Near the band's edges tiny curvature makes division overshoot, and along setting 2 = 0 zero sideways slope still lands it on the pass."`

4. **P1 (must fix)**
- **Quoted text:** `"Walks count from starts you tap yourself."` and `"Start the tour again"`
- **Why it's a problem:** On Step 6, the dial replaces the right-column controls while the map still shows `Ready` and invites tapped starts—leaving no `Step`, `Walk`, or hill buttons on screen. Meanwhile, `"Start the tour again"` appears mid-tour below `"Skip to free play"`.
- **Suggested rewrite:** Dock `Step`, `Walk`, and hill buttons permanently with the map, and hide `"Start the tour again"` until the tour ends or is skipped.

5. **P2 (should fix)**
- **Quoted text:** `"No learning rate for me at all: the curve tells me how far to go."`
- **Why it's a problem:** Learners must unlearn this when meeting practical second-order optimizers (Aggarwal §4.6.2, damped Newton, L-BFGS), which add step-size damping or line search—allowing Newton to converge easily on the convex `log cosh` soft valley instead of diverging.
- **Suggested rewrite:** `"No learning rate for plain Newton: on a true bowl, the curve sets the exact distance."` In `What just happened`, add: `"In practice, optimizers damp (shrink) Newton's leap to tame flat-valley overshoots—unlike the storage wall ahead."`

6. **P2 (should fix)**
- **Quoted text:** `"Then look at Fig. 2: along my first leap, the bowl I sketched is upside down, and I jumped to its top."`
- **Why it's a problem:** Calling a 1D slice an `"upside down"` bowl implies a 2D dome rather than a saddle. Worse, from band starts like $(0.4, 0.1)$, Newton still lands on the pass yet $\Delta w^T H \Delta w \approx +0.28 > 0$, making Fig. 2's dashed curve right-side up.
- **Suggested rewrite:** `"Look at Fig. 2, slicing my saddle-shaped sketch along my first leap: from the paw print that slice arches downward, and my rule jumps to its flat crest."`

7. **P2 (should fix)**
- **Quoted text:** `"w ← w − H⁻¹∇L"` and `"the saddle-free switch	|H|	saddle-free Newton"`
- **Why it's a problem:** This main-page table precedes the optional math section yet leaves `w` and `L` undefined. To non-CS STEM readers, `|H|` denotes $\det H$ or entrywise absolute values (which fail on saddles with positive entries like `[[1, 2], [2, 1]]`), and `|H|` is a matrix, not a step.
- **Suggested rewrite:** Add `"w: settings · L: loss"` below the table, and change the final row to `"the saddle-free step | w ← w − |H|⁻¹∇L | saddle-free Newton (|H| flips negative eigenvalues of H to positive)"`.

8. **P2 (should fix)**
- **Quoted text:** `"the height is the ouch"`, `"Home means inside the orange ring. the cushion (an orange ring)"`, `"curves down from bottom to top"`, and `"On this map the slope is 2 numbers and the curve is 4: one for each pair of settings."`
- **Why it's a problem:** `"Up/down/bottom/top"` mixes 2D map axes with 3D elevation; `"ouch"` is undefined here and `Fig. 1` splices `"orange ring. the cushion (an orange ring)"`; and in plain English two settings form *one* pair, not four (plus symmetric `[[a, b], [b, c]]` has 3 unique entries—2 TB if deduplicated at $10^6$ settings).
- **Suggested rewrite:** Gloss `"the 'ouch' (prediction error, or loss)"`, fix the `Fig. 1` splice, use `"north–south / east–west"` for map axes, and write `"a 2 × 2 table (each setting paired with itself and the other; even storing only the symmetric half needs 2 TB at a million settings)"`.

9. **P2 (should fix)**
- **Quoted text:** `"Wrong way"` / `"Overshoot"` and `"Pick a hill with the buttons beside Siggy"`
- **Why it's a problem:** The tour teaches Soft valley (`Overshoot`) before Double dip (`Wrong way`), whereas the thumbnails and field-note checklists swap them. Leaving `saddle-free` on after Step 5 also makes band taps reach a dip, silently blocking `Wrong way`; and `"beside Siggy"` is vague once Siggy is the map walker.
- **Suggested rewrite:** Order checklists `One leap` → `Overshoot` → `Wrong way` → `Too big`, auto-reset `saddle-free` off at Step 7 (noting `"(with saddle-free off)"` on `Wrong way`), and say `"the hill buttons beside the map"`.

10. **P3 (nice to have)**
- **Quoted text:** `"The kittens' hill curves exactly the same everywhere"`, `"One leap (a walk A walk on the kittens' bowl, from a start you tapped, where Newton reaches the cushion in one step.)"`, and `const big = Math.abs(mid + half), small = Math.abs(mid - half);`
- **Why it's a problem:** Non-CS learners aren't told *why* deep networks lose constant curvature; the AI guide prepends `"a walk "` to every field note (even the dial); and when `mid < 0` in `flipDown`, `small` exceeds `big`.
- **Suggested rewrite:** Add `"A straight-line fit makes a true bowl, whereas stacked layers and curved activations bend a network's hill into flat tails and passes"`; strip `"a walk "` in the guide; and rename `big, small` to `eig1, eig2`.

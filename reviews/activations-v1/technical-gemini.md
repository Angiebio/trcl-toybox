# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to drag a neuron's input total across seven activation curves to compare their output ranges and slopes, find where each goes flat (slope under 0.01, stalling gradient-based learning), and identify Leaky ReLU as the one that never goes flat. A newcomer sees this goal immediately in bold above the fold on desktop and mobile—though on phones the graph itself sits completely off-screen below the fold, and an always-visible readout spoils the puzzle answers before the hunt begins.

1. **Severity:** P1 (must fix)
   **Quoted text:** `"SPECIMEN · LEAKY RELU ... Flat (slope under 0.01) never, anywhere"` (visible on Step 6, immediately before Step 7's `"One of them never goes flat, anywhere. When you think you've caught it, press “This one never goes flat”."`)
   **Why it's a problem:** Step 6 instructs learners to select Leaky ReLU while the `SPECIMEN` card right below prints `Flat (slope under 0.01) never, anywhere` (and prints exact flat-spot ranges for the other six shapes). Even when Step 7 hides graph shading so learners must hunt, the `SPECIMEN` card hands over every answer on-screen.
   **Suggested rewrite:** Mask the `Flat (slope under 0.01)` row on each shape's `SPECIMEN` card as `"unexplored — drag to test"` until the learner actually finds a flat spot on that shape (or catches Leaky ReLU), then reveal the range.

2. **Severity:** P1 (must fix)
   **Quoted text:** `"Every artificial neuron ends the same way: it adds up its clues into a total..."`, `"her total | z | the pre-activation (weighted sum)"`, and `"the slope | f′(z) | the derivative, or gradient"`
   **Why it's a problem:** First, `f′(z)` is the scalar derivative of the activation with respect to `z`, not `"the gradient"`. In ML, the gradient (`∇L`) is the vector of partial derivatives of the loss with respect to weights and bias, where `f′(z)` is just one chain-rule factor; equating them causes painful unlearning in Chapter 2 when `f′(z) = 1` (e.g., ReLU) yet the loss gradient is zero. Second, calling `z` `"adds up its clues"` in prose omits weights (leaving non-CS learners wondering how added clues ever yield negative totals like `−4`), and `(weighted sum)` in the table omits bias (`w·x + b`), undercutting Toy 1.3 (*Why Bias?*).
   **Suggested rewrite:**
   - Prose: `"Every artificial neuron weighs its clues (positively or negatively), adds them up with a bias into a total, then puts that total through a shape to get its answer."`
   - Table Row 1: `"her total | z | the pre-activation (weighted sum plus bias)"`
   - Table Row 4: `"the slope | f′(z) | the derivative of f (one factor in the learning gradient)"`

3. **Severity:** P1 (must fix)
   **Quoted text:** `"Those shapes are called activations: the last step of an artificial neuron, where its total becomes an answer."` and `"so wherever a shape is flat, the nudges stop teaching anything... Leaky ReLU keeps a little slope everywhere, which is the whole reason it exists."`
   **Why it's a problem:** In Chapter 1, Siggy represents a single neuron outputting a final answer. Treating flat spots purely as defects and Leaky ReLU as the winner teaches beginners a classic misconception: that ReLU or Leaky ReLU should replace Sigmoid everywhere, including on a network's final output layer. For a 0-to-1 probability (like clinical risk in medicine or pouncing in Toy 1.1), Sigmoid is *wanted* on the output neuron (and standard cross-entropy loss cancels Sigmoid's flat-tail derivative anyway), whereas ReLU/Leaky ReLU are chosen primarily for *hidden* layers inside deep networks.
   **Suggested rewrite:** Add to `"What just happened"`: `"Why not use Leaky ReLU everywhere? Because a neuron's job depends on where it sits: on a final output neuron, you pick the shape whose range matches the answer you need (like Sigmoid for a 0-to-1 probability), whereas inside multi-layer networks, ramps like ReLU or Leaky ReLU keep slopes alive across layers."`

4. **Severity:** P1 (must fix)
   **Quoted text:** `"park the marker somewhere it's flat: where the slope is under 0.01, so a nudge to her total barely moves her answer."` alongside `"The 2013 paper that named leaky ReLU used 0.01."` and `"PyTorch's default is 0.01"`
   **Why it's a problem:** Thoughtful students will immediately spot the collision: if `0.01` defines `"flat"` where `"learning stalls"`, why do Maas et al. (2013) and PyTorch use `0.01` as Leaky ReLU's slope specifically to *prevent* stalling? Calling everything under `0.01` `"flat"` conflates **exact zero slope** (`slope = 0` on switches, Hard tanh past `±1`, and ReLU below `0`, where gradient signal is truly dead) with **nearly flat tails** (`0 < slope < 0.01` on Sigmoid and tanh, where single neurons still update slowly and gradients vanish mainly when multiplied across many layers).
   **Suggested rewrite:** In `"What just happened"` and `"Flat spots in real networks"`, distinguish dead zones from slow zones: `"Some shapes hit slope 0 (switches, Hard tanh beyond ±1, ReLU below 0), passing back no signal at all. Smooth S-shapes never quite hit 0, but once the slope drops under 0.01—what this bench calls a flat spot—learning crawls, especially across deep layers. Even PyTorch's tiny 0.01 Leaky ReLU slope is enough to rescue a negative unit because 0.01 isn't zero."`

5. **Severity:** P1 (must fix)
   **Quoted text:** `"Sign answers −1 or +1, a perceptron's no or yes."` vs. `"That's why the perceptron, which uses a step, has its own learning rule"`; `"sign(z) = −1, 0 or +1"`; and `"Stepeverywhere except at 0; Signeverywhere except at 0; Sigmoidbeyond about ±4.6; tanhbeyond about ±3; Hard tanhbeyond ±1; ReLUbelow 0; Leaky ReLUnever, anywhere."`
   **Why it's a problem:** Three direct errors: (a) Tour Step 2 and `activations.js` say the perceptron uses `sign` (`−1/+1`, matching Aggarwal §1.2.1), while the science section says it uses `step` (`0/1`), and Step 2 omits that `sign(0) = 0` on the slider. (b) `"sign(z) = −1, 0 or +1"` omits the conditions on `z`. (c) Missing spaces in the HTML glue every shape name to the following word (`Stepeverywhere`, `Sigmoidbeyond`, etc.) in rendered/screen-reader text.
   **Suggested rewrite:**
   - Step 2: `"Sign answers −1 or +1 (and 0 right at zero)—a classic threshold neuron's no or yes."` Science: `"That's why the perceptron, which uses a switch (sign or step), has its own learning rule..."`
   - Formula: `"sign(z) = −1 if z < 0, 0 if z = 0, +1 if z > 0"`
   - Insert spaces/colons: `"Step: everywhere except at 0; Sign: everywhere except at 0; Sigmoid: beyond about ±4.6..."`

6. **Severity:** P2 (should fix)
   **Quoted text:** `"Fig. 1. The shape on the bench. Across: Siggy's total, from −6 to 6. Up: her answer... A little arrow at an edge means the shape keeps going."` and `"Park the marker at 5 and switch through all seven."`
   **Why it's a problem:** Three visual-vs-math traps: (a) On square grid paper, 1 horizontal unit spans 1 grid square while 1 vertical unit spans *2* grid squares, making a slope of `1` look like slope `2` (~63° instead of 45°). (b) Only the top border (`y = 2`) has an arrow, making curves without arrows at `z = ±6` (like Leaky ReLU stopping at `y = −0.6`) look bounded horizontally or floored. (c) At `z = 5`, ReLU and Leaky ReLU (`answer = 5`) sit three units above the `y = 2` chart ceiling.
   **Suggested rewrite:** Use 1:1 grid scaling (or non-square grid cells), add subtle continuation cues at `z = ±6`, and clarify `Fig. 1`: `"Every shape continues left and right past −6 and 6; an upward arrow at the top edge means the answer keeps climbing past 2 with no ceiling."`

7. **Severity:** P2 (should fix)
   **Quoted text:** `"All seven shapes, in 55 lines."` alongside `"// no activation at all: the answer is just the total"` / `"line: (z) => z,"`
   **Why it's a problem:** After hearing that flat spots stall learning, a sharp adult immediately wonders: *"Why use a bent shape at all instead of `a = z`, which has slope 1 everywhere?"* Keeping that explanation locked behind winning the hunt leaves readers of `"What just happened"`—and anyone spotting the unexplained eighth function `line` in `activations.js`—with a major conceptual gap.
   **Suggested rewrite:** Add one sentence to `"What just happened"` (and change the code subhead to `"Seven shapes (plus a straight-line bonus), in 55 lines"`): `"Why not skip the shape and keep a plain straight line, a = z? Because stacked straight lines collapse into one straight line, so a multi-layer network could never learn curved patterns (Toy 1.8)."`

8. **Severity:** P2 (should fix)
   **Quoted text:** `"Hard tanh and tanh agree exactly at one total. Where? (Look closely near zero.)"`
   **Why it's a problem:** Over exact real numbers they agree only at `z = 0`, but the bench rounds `answer` to 3 decimals in `0.05` steps: both read identically at `z = ±0.05` (`±0.050`), `z = ±0.10` (`±0.100`), and all `|z| ≥ 4.15` (`±1.000`, plus identical `0.0000` slopes for `|z| ≥ 5.65`).
   **Suggested rewrite:** `"In exact math, Hard tanh and tanh agree at only one total: where? (At ±0.05 and past ±4.15 our 3-decimal answer rounds them to the same number—check the 4-decimal slope at 0.05 to spot the difference!)"`

9. **Severity:** P2 (should fix)
   **Quoted text:** `"Playing together? One of you predicts what Siggy will do; the other moves the slider."`, `"Where is the slope biggest?"`, `"like Siggy's toe beans in Toy 1.1"`, and `"steepest slope 0"`
   **Why it's a problem:** With Toys 1.2–1.3 still `"coming"`, standalone visitors aren't told who Siggy is or what `"her total"` models, and `"toe beans in Toy 1.1"` or `"perceptron"` are opaque inside references. `"Predicts what Siggy will do"` promises a cat animation rather than sliding along an already-drawn curve; Step 1 asks about `"slope"` before introducing the green dash (buried in `Fig. 1`); `"steepest slope 0"` next to a vertical jump looks paradoxical; and on phones (`phone.png`), a redundant static `SEVEN SHAPES` card and `Start` button push the already-open bench completely below the fold.
   **Suggested rewrite:** Introduce Siggy in one phrase (`"our lab cat, modeled as one neuron weighing clues"`), define the green tilt inside Step 1, change Step/Sign row labels to `"slope 0 (except the jump)"`, change the pair prompt to `"Pick a new shape: one predicts where its slope goes flat; the other drags to check"`, replace `"toe beans"` with `"a 0-to-1 pounce score"`, and collapse `SEVEN SHAPES` on mobile while renaming `Start` to `"Jump to the bench ↓"`.

10. **Severity:** P3 (nice to have)
    **Quoted text:** `"press “This one never goes flat”."` vs. `"catch it with the “never goes flat” button."`, and `"// null means there is no single slope at that spot: // a jump (step, sign) or a sharp corner (ReLU, hard tanh)."`
    **Why it's a problem:** Quoted UI button labels differ between Step 7 and `Try this`. Also, grouping ReLU's corner (`z = 0`, plus Leaky ReLU's unmentioned corner) with step jumps as `null` makes curious learners wonder why ReLU doesn't crash gradient training at `0`.
    **Suggested rewrite:** Match the exact button label in both places, add Leaky ReLU to the corner comment, and note under `"The seven formulas"`: `"At a sharp corner like ReLU's z = 0, libraries simply pick one side's slope by convention (usually 0) and keep training."`

# technical · gemini-4-carbon-high via agy

**Goal:** The learner is meant to build two 3×3 integer filters—one detecting vertical lines while outputting 0 on flat ink and horizontal lines, and another doing the reverse for horizontal whiskers—and while newcomers see this goal immediately above the fold on desktop and phone, its diagram and immediate edit prompt clash with the map colors and preset-loading tour.

1. **P1**
   - **Quote:** `"Make an up-and-down finder that turns the left side of Siggy's head orange and the right side lilac. Now swap the colors, changing as few numbers as you can."`
   - **Problem:** Mathematically impossible on Siggy's portrait. Her head is a hollow 1-pixel outline (`0` inside and out), so columns 5 and 12 share the profile `0, 1, 0`. Every valid vertical finder has zero row sums, so its column sums add to 0 with positive and negative values—giving both sides of her head the identical orange-and-lilac stripe pair in the same left-to-right order. The prompt assumes a filled silhouette (`0 → 1` vs. `1 → 0`) or confuses a single stroke's two sides with Siggy's head.
   - **Rewrite:** `"Make an up-and-down finder that puts an orange stripe left of each upright head line and lilac right of it. Now swap colors, changing as few numbers as you can."`

2. **P1**
   - **Quote:** `"Light up the orange up-and-down lines. Leave the lilac side-to-side ones, like her whiskers, dark. Her slanted ears can do what they like."`
   - **Problem:** Three contradictions hit screen one (`first-screen.png`): (a) *Color collision:* the goal graphic marks ignored horizontal lines in lilac, whereas map lilac means `< 0` and fails on whiskers. (b) *Misleading output:* since column sums add to 0, valid vertical finders produce paired orange-and-lilac stripes on vertical lines (never pure orange), and all 312 valid vertical finders light up Siggy's chin and head-top ends—colored lilac under `"Leave … dark"` in the goal graphic (explained only in collapsed science notes). (c) *"Dark" reverses the palette:* ink (`1`) is dark plum while `0` (`"0: dark"` in test squares) is light cream paper.
   - **Rewrite:** Color ignored lines gray in the goal graphic (outer whiskers only), replace `"0: dark"` with `"0: plain paper"`, and write: `"Light up her upright head lines (making orange and lilac stripes). Leave her whiskers plain paper (0). Ears and line ends can do what they like."`

3. **P1**
   - **Quote:** `"the map | 14 × 14 | a feature map, or activation map"`
   - **Problem:** In CNNs (Aggarwal §9.2), `x ⋆ W` is only the linear pre-activation; each unit adds a **bias** and applies a nonlinearity like **ReLU**, clipping negative (lilac) totals to `0`. Calling raw `x ⋆ W` an `"activation map"` and counting negative peaks as `"lights up"` (`agents.md`: `"when that number isn't 0"`, so a `[1, −2, 1]`-row filter passes with `−6`) plants two misconceptions: that convolution lacks bias and nonlinearity, and that negative totals mean a ReLU detector fired.
   - **Rewrite:** Use `"a feature map (pre-activation; networks add a bias and an activation like ReLU)"` in the table, and note in *What just happened* that CNN layers add a bias and typically clip negative (lilac) totals to 0 with ReLU.

4. **P1**
   - **Quote:** `"For a hand-made filter like yours, flipping it only reverses which side of a line is orange."` (and `agents.md`: `"with hand-set ones, flipping only reverses the map's sign."`)
   - **Problem:** Both claims fail for 2D convolution's 180° flip. Flipping any 180°-symmetric filter—`All edges`, `Blur`, or a `[−1, 2, −1]`-row vertical finder—leaves filter and map unchanged (neither sign nor side reverses). Flipping a top-row-only finder (`[−1, 0, 1]` above zeros) moves weights to the bottom row, shifting responses vertically by two map rows besides swapping signs.
   - **Rewrite:** Page: `"Flipping rotates the filter 180°: symmetric filters stay unchanged, while centered left-minus-right filters swap orange and lilac sides."` `agents.md`: `"A 180° flip leaves symmetric filters unchanged and reverses or shifts asymmetric ones."`

5. **P2**
   - **Quote:** `"Slide a small filter across a picture and find edges, the way the cat's own visual cortex does."` (`agents.md`)
   - **Problem:** Unlike the page's cautious biology note, the AI guide tells external tutors that a cat's visual cortex slides a filter. Biological V1 neither slides one filter nor shares weights; separate neurons with distinct physical synapses tile the visual field. Tutors will repeat weight sharing as neuroscience to health-sciences learners.
   - **Rewrite:** `"Slide a small filter across a picture to find lines anywhere—a computer weight-sharing shortcut inspired by the local, orientation-tuned cells tiling a cat's visual cortex."`

6. **P2**
   - **Quote:** `"Make the side-to-side test square light up while the other two say 0. Watch my whiskers on the map."` and `"Change the filter's numbers next to the picture until it passes one of these."`
   - **Problem:** In Steps 4–6 (`sigmoid-step.png`), `THREE TEST SQUARES` sits off-screen below `ONE SPOT, UP CLOSE` on desktop (and lower on phones), forcing constant scrolling between filter, tests, and map. Below, `Try this` (`challenge.png`) duplicates the `0 of 2` tracker far from controls and says `"next to the picture"` when `THE FILTER` sits under the tour card.
   - **Rewrite:** Move `THREE TEST SQUARES` directly under `THE FILTER` (above `ONE SPOT, UP CLOSE`), fold the duplicate `Try this` tracker into the bench, and drop `"next to the picture"`.

7. **P2**
   - **Quote:** `"Playing together? One of you changes a filter number; the other predicts which parts of Siggy will light up on the map. Then swap."`
   - **Problem:** Pairs who edit numbers right after pressing `Start` have their filter overwritten by presets (`Copy`, `Blur`, `All edges`) across Steps 2–4, before Step 5 re-announces `"Here's the goal."`
   - **Rewrite:** `"Playing together? From Step 3 on (or Skip to free play), one changes a filter number while the other predicts what lights up."` Change Step 5's `"Here's the goal."` to `"Now try the main goal."`

8. **P2**
   - **Quote:** `"Clear the picture and draw a 7. Which of your finders lights up its slanted stroke: one, both, or neither?"`
   - **Problem:** In Steps 1–6 (`first-screen.png`, `sigmoid-step.png`), no `Clear`, `Erase`, or `Put Siggy back` controls appear, leaving `More to try` readers searching for a hidden button while keyboard-drawing instructions appear before drawing is introduced.
   - **Rewrite:** Show the `Draw / Erase / Clear / Put Siggy back` toolbar throughout, or write: `"In Step 7 (or free play), press Clear and draw a 7..."`

9. **P3**
   - **Quote:** `"Sharing one small filter across every spot is what makes these networks practical for pictures, and it's why a filter finds a pattern wherever the pattern is."`
   - **Problem:** Jumping from `50,176` to `9` merges local windows (`50,176 → 1,764`) with weight sharing (`1,764 → 9`) (Aggarwal §9.2); earlier, `"the same nudging you've met in earlier toys"` leaves learning opaque to drop-in visitors.
   - **Rewrite:** `"A 3-by-3 window cuts 50,176 weights to 1,764; sharing 9 weights everywhere cuts 1,764 to 9."` Briefly define `"nudging"` on examples in *What just happened*.

10. **P3**
    - **Quote:** `"THREE TEST SQUARES · what the filter says on each"`
    - **Problem:** Each 6×6 test square yields 16 spots, so reporting one peak value hides why other spots differ; also, `ONE SPOT, UP CLOSE` references rows and columns without grid axis labels and shifts silently to 0-based indices in `filter.js`.
    - **Rewrite:** Use `"THREE TEST SQUARES · strongest spot on each"`, add `1…16` and `1…14` grid labels, and note that code indices start at `0`.

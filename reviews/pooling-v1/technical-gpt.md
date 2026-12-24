# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The rule for a lone dot fails for whole pictures.**  
   “A whole picture is less forgiving, because every inked square has to stay in its window at once.”

   This directly contradicts the three-square challenge. Slide `11 | 10` right to `01 | 11`, with blank squares underneath. Ink crosses the window boundary, yet both maxima remain 1. The averages change.

   **Rewrite:** “For a whole picture, ink can cross between windows without changing the small map. With black-and-white pictures, max pooling notices only when a window gains its first ink or loses its last.”

2. **P1 — Depth doesn't guarantee increasing tolerance.**  
   “Networks stack filters and pooling again and again, so later layers forgive bigger moves. They still never forgive every one.”

   Seeing a larger region doesn't guarantee greater stability under translation. Downsampling can introduce considerable sensitivity to shifts, as [Zhang demonstrates](https://proceedings.mlr.press/v97/zhang19a.html). The final absolute also fails for operations such as global max pooling on an intact moving dot.

   **Rewrite:** “Later layers can see larger parts of the picture. They may learn to recognize something in different places, but even a tiny slide can sometimes change a network's answer.”

3. **P1 — The experiment conflates three meanings of stability.**  
   “a slide it forgives” → “local translation invariance (approximate)”

   The challenge demands exact equality. A dot crossing a boundary changes just two of 64 outputs, so most remain unchanged even though the tracker says “noticed.” A whole-window slide demonstrates translation *equivariance*. Neither result establishes what a classifier would decide.

   **Rewrite:** “Here, forgiven means every number stayed the same. Sometimes most numbers stay the same instead. And sometimes the small map moves along with the picture. These are three different things.”

4. **P2 — The fractions need a reproducible experiment.**  
   “288 of 576 one-square slides for 2-by-2 windows (exactly half) and 192 of 256 for 4-by-4 (exactly three quarters).”

   The fractions are correct, but the denominators silently exclude outer windows. More importantly, the supplied dot at row 7, column 7 stays inside its 4-by-4 window in **all four directions**. Learners following step 7 cannot reproduce three quarters from that starting position.

   **Rewrite:** “Try every starting square in one window, with four directions each. That's 8 unchanged moves out of 16 for a 2-by-2 window, and 48 out of 64 for a 4-by-4. Can you find a starting spot where all four work?”

5. **P2 — The comparison baseline is easy to misunderstand.**  
   “Dashed orange on the small map: changed since the slide.”

   The guide says comparisons use the original picture, while this suggests the preceding button press. Pressing right and then left returns home rather than testing two independent directions.

   **Rewrite:** “Dashed orange means different from the starting map. Press Back to start before testing another direction. For a whole-window move, press the same arrow twice.”

6. **P2 — The last challenge has a missing condition.**  
   “Slide Siggy two squares right. Why doesn't the small map just move over this time?”

   With 2-by-2 pooling, the supplied code and pictured portrait produce exactly a one-square rightward shift of the pooled map, including cropping and zero-fill. With 4-by-4 pooling, two squares are only half a window. The question depends on settings left over from previous exercises.

   **Rewrite:** “Choose Siggy, Max and 4-by-4. Slide right twice. Why hasn't the small map moved neatly one square? Repeat with 2-by-2.”

7. **P2 — The two-square impossibility needs a boundary condition.**  
   “With a line two squares long it can't be done. Why not?”

   A horizontal pair occupying the two rightmost squares can slide right, lose one square off the paper, preserve its maximum and halve its average. The intended argument requires both squares to remain visible.

   **Rewrite:** “Now try two adjacent ink squares spanning two windows. Keep both on the paper. Why can't you get the same result?”

8. **P2 — Feature strength becomes a yes-or-no claim.**  
   “Max pooling keeps whether there's an edge somewhere in each window” and “Siggy's edges” → “ReLU(x ⋆ W)”

   The edge map contains graded responses. A maximum of 0.75 carries different information from 0.25. Neither proves an edge exists. The displayed formula also omits the division by four used to construct this map.

   **Rewrite:** “Each square shows how strongly my edge filter responded. Max keeps the strongest response in each window.” Label the displayed map `ReLU(x ⋆ W) / 4`.

9. **P2 — Establish the visual language before asking for arithmetic.**  
   “Tap a square of the small map to see the four squares it came from. Is it the biggest of the four?”

   Both grids occupy the same physical area. Beginners may wonder what shrank, what the numbers represent, and whether “biggest” refers to the visibly larger square. The solid orange selection also needs an explanation before the dashed outlines appear.

   **Rewrite:** “Blank means 0 and purple ink means 1. Tap a small-map square. The orange box shows its four original squares. Which number wins? We've gone from 256 numbers to 64.”

10. **P2 — Step 3 breaks the promise of optional mathematics.**  
    “The size rule from Toy 9.2 works for pooling too, with no padding and steps as wide as the window: (16 − 4) ÷ 4 + 1 = 4.”

    This introduces padding, stride arithmetic and a prerequisite marked “coming” before the learner needs them.

    **Rewrite:** “Four groups of four fit across my picture, and four fit down. That leaves just 16 squares. Can you still recognize me?” Move the formula into the science drawer.

11. **P2 — Explain what changed in the research finding.**  
    “a one-pixel shift can change the output on up to 30% of images”

    [Azulay and Weiss, Table 1](https://www.jmlr.org/papers/volume20/19-519/19-519.pdf#page=6) measured changes in the top predicted class under particular test conditions. Readers could interpret this as an error rate or any numerical score change.

    **Rewrite:** “In one experiment, moving a picture one pixel changed a network's first-choice label almost 30% of the time. The result depended on the network and how the pictures were presented.”

12. **P3 — Make the complete goal visible immediately.**  
    “Your goal: shrink Siggy's picture by pooling, then find out which small slides the smaller picture doesn't notice, and which it does.”

    **Goal assessment:** Learners should discover how pooling reduces a picture and distinguish unchanged, changed and predictably shifted maps, but newcomers see only the first two outcomes before Start on both desktop and phone.

    **Rewrite:** “Shrink Siggy's picture, then find three moves with a dot. One leaves the small map alone, one changes it, and one moves it exactly one square.”
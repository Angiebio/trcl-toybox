# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The goal and the color code disagree.**  
   > “Light up the orange up-and-down lines. Leave the lilac side-to-side ones, like her whiskers, dark.”

   The learner’s goal is to tune nine numbers to detect upright lines while ignoring flat ink and horizontal lines, then reverse the task. Newcomers see the goal early enough on both desktop and phone. But the illustration uses lilac for unwanted lines, while the actual map counts lilac as a response. Every winning filter produces both colors across its target line.

   **Rewrite:** “Make the up-and-down test show some color, orange or lilac. Keep the other two tests completely blank (0).” Show ignored lines in gray in the goal illustration.

2. **P1 — One bonus challenge is impossible as written.**  
   > “Make an up-and-down finder that turns the left side of Siggy's head orange and the right side lilac.”

   Both cheeks are identical thin upright strokes. At map positions (5,4) and (5,11), the filter sees exactly the same nine squares. Shared weights necessarily give identical answers. This challenge contradicts the lesson about weight sharing.

   **Rewrite:** “Draw a solid ink rectangle. Make its left edge orange and its right edge lilac. Now swap the colors, changing as few numbers as you can.”

3. **P1 — Both explanations of kernel flipping are mathematically wrong.**  
   > “For a hand-made filter like yours, flipping it only reverses which side of a line is orange.”  
   > “with hand-set ones, flipping only reverses the map's sign.”

   Flipping rotates the kernel 180°. Copy, Blur and All edges remain unchanged. Some directional filters reverse sign. Arbitrary filters can produce quite different maps. [Goodfellow et al., §9.1](https://www.deeplearningbook.org/contents/convnets.html)

   **Rewrite:** “Mathematical convolution turns the filter halfway around first. Depending on your numbers, that can leave the map unchanged, reverse its colors or change the pattern altogether. A network can learn the appropriate arrangement either way.”

4. **P2 — Explain how sixteen answers become one test result.**  
   > “The filter slides over each, giving a 4-by-4 map, and the toy reports its strongest number.”

   The page never explains this reduction. Running the supplied JavaScript confirms that 68 of the 312 winning small upright filters actually give zero when centered on the upright line. Learners could reasonably think those filters failed.

   **Rewrite:** “Each test tries 16 window positions. We show the answer farthest from zero, keeping its sign. The test stays blank only if all 16 answers are zero.” Verify that the scoring code implements this rule.

5. **P2 — Put the feedback beside the controls.**  
   > “Make the side-to-side test square light up while the other two say 0.”

   In the mid-tour screenshot, none of those three results is visible alongside the editable filter. The learner must scroll past nine products and their sum to check each experiment. The tracker records achievements but doesn't explain a near miss.

   **Rewrite:** Place a live strip immediately above the nine controls showing “Flat ink 0 · Up-and-down 2 · Side-to-side 2.” Keep it visible while editing, including on phones.

6. **P2 — A response is being presented as a decision.**  
   > “Then you chose those numbers so the map answers one question: is there an up-and-down line here?”  
   > “a feature map, or activation map”

   A passing filter can respond to a single dot, corner or diagonal. Its signed sum is neither a yes/no decision nor a probability. The code also applies no bias or nonlinear activation.

   **Rewrite:** “Each square gives a score for the little patch underneath. Your filter responds to upright lines in our tests, though other shapes can score too. Real networks often add a bias and then apply an activation function.”

7. **P2 — Introduce the pixel values before asking learners to multiply.**  
   > “Each square under the window is multiplied by the filter number lying on top of it”

   The tour hasn't explicitly established that paper means 0 and ink means 1. That missing fact makes the arithmetic look considerably harder than it is.

   **Rewrite:** “Paper is 0. Ink is 1. So an ink square contributes its filter number, and a paper square contributes nothing. Add the contributions.”

8. **P2 — The edge preset has a more specific behavior than advertised.**  
   > “It lights up wherever ink meets paper, every which way.”

   The four corner weights are zero. A patch containing ink only in a corner gives zero despite containing an ink–paper boundary.

   **Rewrite:** “This filter compares the middle square with its four nearest neighbors, above, below, left and right. Where they disagree, you get color. The four corners don't count.”

9. **P2 — Color intensity cannot be compared across filters.**  
   > “Full color means the most the filter could possibly say on 0-to-1 squares, so a weak filter looks weak.”

   Under the stated normalization, multiplying every weight by four multiplies the scores by four while leaving the colors unchanged. The helper guide teaches the opposite inference.

   **Rewrite:** “Each filter gets its own color scale. Compare shades within one map. To compare different filters, check their numbers.”

10. **P2 — The helper guide overstates the biological analogy.**  
    > “Slide a small filter across a picture and find edges, the way the cat's own visual cortex does.”

    This suggests a single biological detector physically scanning the scene and performing the toy’s arithmetic. The historical analogy concerns populations of cells with localized, orientation-sensitive responses. [Hubel’s Nobel lecture](https://www.nobelprize.org/uploads/2018/06/hubel-lecture.pdf)

    **Rewrite:** “Explore a computer trick inspired partly by how some cells in a cat’s visual cortex respond to lines at particular angles in small parts of the scene.”

11. **P3 — Separate two reasons the network needs fewer weights.**  
    > “Sharing one small filter across every spot is what makes these networks practical for pictures”

    The comparison from 50,176 weights to nine bundles together local connections and weight sharing.

    **Rewrite:** “Connecting each map square to just nine nearby pixels brings 50,176 weights down to 1,764. Reusing the same nine weights everywhere brings that down to nine.”

12. **P3 — Describe the historical recognition task precisely.**  
    > “to read handwritten zip codes.”

    The [1989 paper](https://doi.org/10.1162/neco.1989.1.4.541) trained the network on individual digits already separated from ZIP-code images. Reading an entire handwritten string requires additional work.

    **Rewrite:** “to recognize individual handwritten digits taken from ZIP codes.”
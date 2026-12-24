# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Make the goal measurable.** “Give blorp three meanings.”

   The learner must train the map and change blorp’s diary lines until its three closest matches belong to each of the three groups in turn. Newcomers see the general goal early enough on both desktop and phone, but the success criterion comes much later. Three earned ticks could suggest three simultaneously learned meanings.

   **Rewrite:** “Train Siggy’s word map. Can you change blorp’s lines so its three closest matches are all meal words, then all play words, then all nap words?”

2. **P1 — The map omits half the model.** “This toy trains just 2 numbers per word, so nothing is squashed: the map is the whole model.”

   Each word has four learned numbers across two vectors. The ordinary map displays only the input vectors. This also matters when explaining why rotating the model preserves scores.

   **Rewrite:** “Each word learns two arrows, with two numbers apiece. The map shows its word arrow directly. During training you can also see its company arrow. Spin both sets together and the scores stay the same.”

3. **P1 — Separate training scores from similarity and probability.** “word2vec goes by the second: the cosine of the angle between the arrows.”

   Training uses a word–context dot product, which depends on length and direction. The challenge uses word–word cosine. The sigmoid score estimates whether a pair came from the diary versus the sampling process. It cannot tell you the probability of the next word.

   **Rewrite:** “Training asks whether a pair looks more like a diary pair or a random draw. Both arrow lengths and directions matter. To find similar words afterward, we compare the directions of two solid arrows.”

4. **P1 — The model cannot learn word order here.** “It knows tuna turns up after "ate" and "licked", like salmon and chicken do.”

   `pairs()` generates both directions. “I ate the tuna” and “The tuna ate” produce exactly the same training pairs. The window also operates after removing little words.

   **Rewrite:** “It learned that tuna occurs near ate and licked, just as salmon and chicken do. We remove the grey words first and count neighbours in either direction.”

5. **P1 — The claimed exact gradient differs from the code.** “The step this toy takes is the gradient of that, times a step size of 0.05: the code below, line for line.”

   When a negative word repeats, `pull()` reads a context vector already changed by the preceding draw. Consequently, the update differs from a single gradient evaluated at the original parameters. Repeated negatives occur in approximately 39% of nudges under this diary’s sampling distribution.

   **Rewrite:** “We update company arrows as we go, then apply the accumulated move to the word arrow.” Alternatively, accumulate every update before changing any vector.

6. **P2 — Reveal how carefully the diary was constructed.** “Colors and shapes are ours; the map is never told them.”

   All 84 positive ordered training pairs stay within their assigned groups. Learners could interpret 21/21 as evidence of general semantic understanding or accuracy on unfamiliar text.

   **Rewrite:** “I wrote these lines so meals, play and naps never mix. I kept the labels secret. Can the map recover those groups from the words alone?”

7. **P2 — Explain what random examples actually are.** “5 random words per real pair”

   The code makes five attempts and skips draws matching the current positive context without redrawing. Another genuine neighbour can be sampled as noise. Beginners may assume random means demonstrably wrong.

   **Rewrite:** “We try five random draws, skipping the neighbour we’re practising. Even another word that really appears nearby can turn up in the random pile.”

8. **P2 — Identify blorp’s special initialization.** “Nobody's used it yet, so it sits at the very middle of the map with no direction at all.”

   Ordinary word2vec has no learned entry for a word outside its vocabulary. The supplied `start()` randomizes every word position. Parking blorp at zero is a deliberate teaching convention.

   **Rewrite:** “I’ve saved blorp a spot in the middle until you train it. Its arrow has zero length, so we can’t compare directions yet.”

9. **P2 — Avoid promising particular numerical outcomes.** “a cosine that prints as 1.000” and “Its arrow is much shorter than "ate".”

   Reconstructing the omitted random generator and shuffle reproduced the reported pass-58 and 19/20 results. At pass 200, start 1 gave sofa–sunbeam a cosine of 0.993. On start 4, napped was longer than ate.

   **Rewrite:** “Within a group, cosines often approach 1. Which arrow is shorter this time? Imagine doubling its length without turning it. Would its cosine change?”

10. **P2 — Put the challenge instructions beside its controls.** “Add lines with the buttons below, press Play, and watch the tracker under the map.”

    Step 6 separates these actions across two columns and several intervening panels. Learners may accumulate contradictory examples and reach the six-line limit without discovering how to switch jobs.

    **Rewrite:** “Add a line, predict the group, then press Play. Check blorp’s three closest matches. Once you earn a tick, you can clear its lines and try another group. Your ticks stay.”

11. **P2 — Disclose the exaggerated movement.** “the green arrow is the move, drawn 40 times longer.”

    This crucial explanation appears in the helper guide but is missing from the supplied tour narration. Green and orange also acquire new meanings during this step.

    **Rewrite:** “Green rings mark diary neighbours. Orange rings mark random draws. We magnify the movement arrow 40 times so you can see the tiny change.”

12. **P2 — Qualify the matrix-factorization result.** “shifted by log k.”

    [Levy and Goldberg’s derivation](https://papers.nips.cc/paper_files/paper/2014/file/b78666971ceae55a8e87efb7cbfd9ad4-Paper.pdf) assumes unigram context sampling and sufficient dimensionality for exact reconstruction. This toy uses smoothed sampling, skipped collisions and two dimensions.

    **Rewrite:** “Under simplifying assumptions, the ideal dot products equal PMI minus log k. Our tiny model and different sampling rule change that relationship.”

13. **P3 — Give both players an intellectual role.** “One of you writes blorp's lines and guesses where it'll land; the other presses Play.”

    One partner gets nearly all the reasoning. Guessing three exact neighbours is also frustrating when their similarities nearly tie.

    **Rewrite:** “One player chooses a diary line. The other predicts blorp’s group and explains why. Press Play together, then swap jobs.”

14. **P3 — Distinguish the two historical papers in the headline.** “Turned away, then honored ten years on.”

    The headline implies that the rejected manuscript received the award. The [ICLR workshop paper](https://iclr.cc/archive/2013/workshop-proceedings.html) and the [NeurIPS award winner](https://blog.neurips.cc/2023/12/11/announcing-the-neurips-2023-paper-awards/) were different publications.

    **Rewrite:** “The first paper missed the main conference. Its follow-up won a Test of Time Award.”
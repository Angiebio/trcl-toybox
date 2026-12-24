# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The explanation of the learning rule is mathematically wrong.** “A square σ away moves exp(−½) ≈ 0.61 as far as the best match” and “later it is gentle and reaches only next door.” The multiplier applies to each square’s own distance from the crayon. Replaying map 2’s first step, the winner moves 21.6 RGB units while one square on the circle moves 56.1. The Gaussian also extends beyond the circle.  
   **Rewrite:** “The winner closes half its gap to the crayon. A square on the dashed circle closes about 30% of its own gap. Beyond the circle, the pull keeps getting weaker.”

2. **P1 — The twist score is being taught as proof of successful sorting.** “A twisted-crayon count says whether neighbors on the map are neighbors among the crayons” and “On the net, a twist looks like a fold.” The [topographic-error test](https://github.com/ilarinieminen/SOM-Toolbox/blob/master/som/som_quality.m) checks whether each input’s two closest prototypes occupy neighboring grid positions. It never tests every neighboring pair. Map 2, reach 5, ordering 50 produces zero twists despite crossing net edges. Even 100 identical gray squares score zero under this code’s tie-breaking rule.  
   **Rewrite:** “Zero means every crayon’s two closest squares touch. That’s one useful check. Look at the net and the colors too.”

3. **P1 — Following the tour can derail the central challenge.** “Untwist it: the same map number with no twisted crayons, by dials you choose.” Step 6 uses map 4, which produces 31 twists at ordering 20. Pressing Next silently switches to map 7 and resets the dials. The shelf offers no way to reopen map 4.  
   **Fix:** Preserve the learner’s map across this transition. **Rewrite:** “Keep this map number. Change the dials and train it again. Can you get from 10 or more twists to zero?”

4. **P1 — The corner game can contradict the learner’s own observation.** “When the map is trained, its four corners are read here.” The code infers orientation from trends across all 100 squares. On map 1, reach 5, ordering 100, it reports orange bottom left and pink top left. Tapping those squares says olive and salmon. This run scores zero twists.  
   **Fix:** Report actual corner colors separately. **Rewrite:** “We estimate the map’s orientation from where red and blue increase overall. Individual corner squares can have different colors.”

5. **P2 — Matching dimensions doesn’t explain the eight arrangements.** “The crayons differ in two ways (more or less red, more or less blue) and the map has two directions, so it lays one along each.” SOMs need not assign one feature to each axis. Eight comes from square symmetry. [Kohonen’s 1982 observation](https://www.cnbc.cmu.edu/~tai/nc19journalclubs/Kohonen1982_Article_Self-organizedFormationOfTopol.pdf#page=4) concerned particular simulations.  
   **Rewrite:** “A square has eight ways to turn or flip. Our usual settings produced all eight orientations. Even maps with the same orientation differ in detail.”

6. **P2 — Explain what moves and which distances matter.** “That square moves part of the way toward the crayon’s color” and “the same map as a net.” Beginners could reasonably think squares change places or that the nearest visible knot wins. The net omits green, which varies among the starting squares.  
   **Rewrite:** “Squares stay put. Their colors change. All three color numbers decide the winner. Distance across the grid decides how strongly other squares learn. The net shows just red and blue.”

7. **P2 — The hurried experiment overstates its conclusion.** “It freezes with patches facing different ways.” Ordering time changes both reach and pull, plus total training length. On map 4, ordering 20, the twist count falls from 77 after ordering to 31 after fine-tuning.  
   **Rewrite:** “Both reach and pull fade quickly. The map keeps learning for 2,000 more steps, but some patches may never line up.”

8. **P2 — New map changes two sources of randomness.** “Same crayons, same rules, just a different random start.” The seed also changes draw order.  
   **Rewrite:** “New map changes the starting colors and the order we draw crayons. Changing a dial replays the same sequence from the beginning. Longer runs draw more crayons.”

9. **P2 — The goal is only partly visible early enough.** “Your goal: press Train and watch a jumble of colors sort itself into a map where colors that look alike sit side by side.” Newcomers see the sorting goal immediately, but the full objective of inducing a twist, repairing the same map and finding another successful arrangement emerges late. Both opening screenshots show Start, with Train below the fold.  
   **Rewrite:** “Press Start, then Train. Can you make similar colors gather together, tangle the map, fix it and find another arrangement that works?”

10. **P2 — The suggested observation is practically impossible.** “Press Pause at step 50, 200 and 1,000 of a normal run.” Default animation advances seven steps per frame during ordering, skipping those exact values. Reduced-motion mode finishes immediately.  
    **Fix:** Add automatic checkpoints. **Rewrite:** “Stop at 50, 200 and 1,000 steps. At which stop can you first see a pattern?”

11. **P2 — Counting lines gives the wrong answer.** “Each dark line joins a twisted crayon’s two best squares.” Several crayons can share a pair, and the renderer draws that pair once. Map 4 at ordering 20 produces 31 twisted crayons but only 20 distinct lines.  
    **Rewrite:** “A line can represent several crayons. Read the counter for the total.”

12. **P2 — The step display mixes two moments.** “The line under the map says how far they moved.” At ordering 20, the first update uses reach 5 and pull 0.50, while the accompanying readout already shows 4.8 and 0.48.  
    **Fix:** Synchronize the readouts or label them “Last step” and “Next step.”

13. **P3 — The color-demo history misses a direct precedent.** “We didn't find it in Kohonen's own papers.” Kohonen devoted [chapter 13 of his 2014 MATLAB book](https://docs.unigrafia.fi/publications/kohonen_teuvo/MATLAB_implementations_and_applications_of_the_self_organizing_map.pdf#page=66) to organizing random RGB colors.  
    **Rewrite:** “Kohonen himself demonstrated color sorting in 2014, using all three color channels. We haven’t established who first used the example.”

14. **P3 — Tighten the neuroscience analogy.** “Neighboring pitches, are mostly handled by neighboring patches of cortex.” [Auditory research distinguishes frequency maps from perceived pitch](https://pmc.ncbi.nlm.nih.gov/articles/PMC8802918/).  
    **Rewrite:** “Some neighboring patches of auditory cortex respond most strongly to nearby sound frequencies.”
# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal:** Learners should adjust training until one forger produces both short and long naps in the same run, and that goal is visible early enough on desktop and phone, although the measurable winning condition comes much later.

1. **P1 — The forger’s learning mechanism is misrepresented.**  
   “All the forger gets is the detective's score at each of its fakes, and it slides every fake a little toward a higher score” and “a counterfeiter who only hears 'pass' or 'fail'”.  
   A score alone gives no direction. The code backpropagates through the detective, then updates shared generator weights. Individual fakes can move downhill. The helper analogy teaches the wrong mechanism.  
   **Rewrite:** “The detective’s score has a slope. At each fake, the forger can tell whether making the nap slightly longer or shorter would help. It combines those clues to adjust its shared recipe. Some fakes may score worse afterward.”

2. **P1 — The one-hump calculation needs another assumption.**  
   “If the forger covers one of two equal humps, the perfect detective scores the covered hump ½ ÷ (½ + 1) = ⅓”.  
   [Proposition 1](https://papers.nips.cc/paper_files/paper/2014/file/f033ed80deb0234979a61f95710dbe25-Paper.pdf) concerns densities at each length. Covering a hump doesn't establish the required density ratio. The quoted losses of 0.48 and 1.10 inherit this assumption.  
   **Rewrite:** “Imagine a detective that knows only ‘short’ or ‘long’. Among 100 diary naps and 100 fakes, suppose 50 diary naps and all 100 fakes are short. Then 50 of 150 short naps are real, giving ⅓. Our detective can also use the exact length.”

3. **P1 — The coverage thresholds are reversed.**  
   “judging stricter (a tenth) or looser (three tenths)”.  
   `verdict()` requires a share greater than or equal to the threshold. Raising it makes coverage harder. The guide repeats the reversal.  
   **Rewrite:** “Lowering the coverage requirement to 10% changes 2 verdicts. Raising it to 30% changes 8.” Verify the count-to-threshold pairing.

4. **P2 — Explain what probability the detective estimates.**  
   “a score; a probability only for a perfect detective”.  
   The sigmoid produces a probability estimate throughout training. Its accuracy is uncertain. Crucially, the estimate depends on the current forger and the equal sampling of real and fake naps. [Goodfellow’s tutorial](https://arxiv.org/html/1701.00160v4) makes this distinction explicit.  
   **Rewrite:** “Given an equal mix of diary naps and current fakes, how likely does the detective think this length came from the diary? Its estimate can be wrong.”

5. **P2 — Coverage can conceal substantial failure.**  
   “catnaps only, long naps only, both, between”.  
   A 20%/19% split earns “catnaps only.” A 20%/20% split passes despite 60% outside both zones. “Between” also includes outputs beyond either end. These labels overstate what the judge measures.  
   **Rewrite:** “Catnap zone qualifies / Long-nap zone qualifies / Both qualify / Neither qualifies. Passing checks variety. Matching the diary’s whole shape is a harder goal.”

6. **P2 — Correct the training batch size.**  
   “Each step uses 16 naps.”  
   The detective processes 32 examples per update. The forger uses 16 freshly generated examples. The science section repeats the discrepancy.  
   **Rewrite:** “Each detective turn uses 16 diary naps and 16 fakes. Each forger turn uses 16 new fakes.”

7. **P2 — Separate the histogram and score scales.**  
   “92%” and “the detective's ‘looks real’ score (0 to 1, right edge)”.  
   Figure 1 puts percentages, clipped bars and a score curve on the same plot without a visible bar scale. A newcomer could read 92% as the detective’s confidence.  
   **Rewrite:** “Bars show the share of naps in each four-minute group. The tall orange bar contains 92% of the test fakes. Read only the green line against the right-hand scale.” Add a left-hand percentage axis and enlarge the legend.

8. **P2 — Make the first action match the invitation.**  
   “Press Play and watch” versus “Start”.  
   Neither opening screenshot shows Play. On the phone, the entire first screen passes without a working graph or an explanation of how success is counted.  
   **Rewrite:** “Tap Start, then Play. Can you finish with at least 20% of the orange naps in each shaded zone?” Move the introductory terminology below Start.

9. **P2 — Define loss before asking learners to interpret it.**  
   “Each one's ouch” and “0.69: every score ½”.  
   “Ouch” has no accessible definition beside the graph. The dashed label also invites the false converse that observing 0.69 establishes uniformly uncertain predictions.  
   **Rewrite:** “Loss (‘ouch’) measures how badly each network missed its own goal. Lower is better for that network. If every score were ½, both losses would be about 0.69. Other patterns can give that number too.”

10. **P2 — Avoid promising mutual improvement or lasting success.**  
    “one learns to fake, one learns to catch, both get better” and “once they did, they nearly always stayed.”  
    Improvement isn't guaranteed. The supplied survey establishes final coverage, without establishing uninterrupted coverage.  
    **Rewrite:** “Each tries to improve while the other keeps changing. Of 53 runs that covered both humps at some point, 50 covered both at the finish.”

11. **P2 — Distinguish a challenge score from estimated odds.**  
    “The best settings gave 20 of 20”.  
    Selecting winners across 168 settings using the same twenty starts creates selection bias. Families could reasonably interpret this as guaranteed success.  
    **Rewrite:** “These settings passed all twenty familiar runs. Try some new run numbers to see whether that success holds up.”

12. **P2 — Give learners a reproducible observation task.**  
    “Press +10 rounds just before a hop.”  
    This requires predicting the event being investigated. The strip also updates only every 30 rounds.  
    **Rewrite:** “Replay run 27 at the starting settings. Pause near round 540, then tap +10 until round 600. Where does the green line rise? Watch for the strip’s next 30-round check.”

13. **P3 — Explain the alternate loss recorded by the code.**  
    `ouch -= Math.log(t) / m;`  
    The `paper` branch changes the training gradient while continuing to record the non-saturating loss. Someone experimenting with that branch could mistake the diagnostic for its optimized objective.  
    **Rewrite:** Add the comment “Both rules report −log(score) for comparison. The paper rule trains on log(1 − score).”
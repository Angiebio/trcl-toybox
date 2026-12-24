# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The conclusion overstates what the experiment proves.**  
   “A pretty picture from inside a network isn't proof that it learned anything; checking it against a network that didn't is.”  
   Different-looking maps establish sensitivity to the parameters. They cannot establish successful learning or validate an explanation. [Adebayo et al.](https://proceedings.neurips.cc/paper/2018/hash/294a8ed24b1ad22ec2e7efea049b8737-Abstract.html) make a narrower claim.  
   **Rewrite:** “Even an untrained network can make convincing maps. To see whether training helped it read digits, compare how often the two networks get new handwriting right.”

2. **P1 — The explanation of unfamiliar inputs is misleading.**  
   “A covered digit is a picture it never saw in its lessons”  
   The strangers' original pictures are also unseen. Novelty alone isn't the problem. A replacement can introduce an unnatural edge or new evidence, and covering blank paper with paper changes nothing.  
   **Rewrite:** “The network practiced on ordinary handwriting. A square of solid ink or a sudden gap can create patterns unlike those it practiced on. Either can change its answer.”

3. **P1 — The sweep needs a more precise interpretation.**  
   “The darkest spots are where a cover hurt most.” “Where does the sweep say the trouble is?”  
   The sweep has 289 overlapping cover positions, not 400 individual pixel measurements. Cool colors can indicate substantial improvements. A share can fall without changing the winning digit. The target for a learner's own drawing also needs identifying.  
   **Rewrite:** “Each spot represents one position of the whole cover. Warm colors mean the original digit’s share fell, cool colors mean it rose. Did the winning guess change too?” Label the tracked digit explicitly.

4. **P1 — Both reported accuracies are incorrectly rounded.**  
   “1,739 right, 96.7%.” “230 of the 1,797 strangers' digits right (12.7%; guessing would average 10%).”  
   The fractions give 96.7724% and 12.7991%. Correct every occurrence, including the tour and helper guide.  
   **Rewrite:** “Of 1,797 digits from new writers, it read 230 correctly before training (12.8%) and 1,739 afterward (96.8%).”

5. **P2 — A changed picture may need a changed label.**  
   “an 8 with its top rubbed out is a 6.” “Fix a misread”  
   The result depends on the handwriting and what gets erased. The challenge checks agreement with the original label, which may cease to describe the altered picture.  
   **Rewrite:** “An 8 with part of its top erased might look like a 6. Can you make the network choose the original label again? Would you still call the covered picture that digit?”

6. **P2 — Separate scores, shares and correctness.**  
   “class scores (not calibrated probabilities)”  
   The code computes raw scores, then softmax probabilities. Calibration is a [separate empirical question](https://proceedings.mlr.press/v70/guo17a.html). The displayed 98% invites a personal reliability interpretation, and rounded bars can visibly exceed 100% together.  
   **Rewrite:** “The highest score wins. Softmax turns the ten scores into shares totaling 100% before rounding. A 98% share can still be wrong. We'd have to check many such guesses to measure how reliable it is.”

7. **P2 — Brightness can be mistaken for influence.**  
   “The page's six maps share one scale, so a dim map is a weak one.”  
   The scale resets per picture. Pooling and the subsequent signed weights determine how activations affect scores. A small response can outweigh a large one.  
   **Rewrite:** “Deeper purple means a larger response among these six maps for this picture. The network later combines those responses using different weights. Which ones matter most to its guess is another question.”

8. **P2 — Explain the arithmetic before interpreting filter 5.**  
   “So it's bright where there's ink above and paper below”  
   Beginners haven't learned why a negative weight favors blank paper. They may infer that paper earns positive points or that an untrained filter's weights sum to zero.  
   **Rewrite:** “Ink on a plus adds points. Ink on a minus takes points away. Paper contributes zero. Add the filter’s starting amount, called its bias, then replace negative totals with zero. Before training, that starting amount is zero.”

9. **P2 — The challenge overgeneralizes its count.**  
   “Some digits won't change their answer for any single cover (8 of the 30 strangers' digits on the bench)”  
   The science notes establish this for paper. The guide describes another six initially misread examples.  
   **Rewrite:** “Of the 30 examples it reads correctly, eight keep their answer wherever you place a paper cover. Try ink or another digit. Choose ‘One it gets wrong’ for the six misread examples.”

10. **P2 — The visual key contradicts the displayed state.**  
    “Orange box: the cover.” “No cover yet.”  
    The mid-tour screenshot already has an orange box around map 5. Purple also means negative weights in one view and positive activation strength in another.  
    **Rewrite:** “Outlined map = selected filter. Orange square on the digit = cover.” Give the selected map a distinct border and keep a local key beside each visualization.

11. **P2 — Goal and first action.**  
    “Your goal: look inside a little network that reads digits”  
    A newcomer sees the goal early enough on desktop and phone, which is to inspect six maps, test whether covering a region changes the prediction, and explain why that test can mislead. The phone's opening explanation consumes nearly the entire screen before any experiment appears.  
    **Rewrite:** “Where do the filters light up? Predict whether covering one of those places will change the guess. Then try it with paper and ink.” Move Start immediately below this.

12. **P3 — The favorite examples need clearer counting.**  
    “Where, in all 3,823 lessons, did filter 5 light up most? At the bottom of a a 6”  
    This conflates training pictures with training steps, contains a typo and obscures the eight-example/six-label distinction.  
    **Rewrite:** “Among 3,823 training pictures, eight of filter 5’s strongest examples came from six different digits. Several pictures tied.”

13. **P3 — Correct the code annotations.**  
    “3,000-odd numbers are in net-weights.json.” “then moves every number a little the other way, downhill.”  
    This network has 4,930 parameters. Adam uses running gradient estimates, so an individual update needn't descend the current batch's loss.  
    **Rewrite:** “The saved network contains 4,930 learned numbers.” “Adam combines recent gradients to choose an update intended to reduce the loss.”
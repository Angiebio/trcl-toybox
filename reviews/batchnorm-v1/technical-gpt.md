# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The score teaches a false property of the sigmoid.**  
   **Quote:** “The next neuron tells apart 6 of 6” and “it gave them the same answer and couldn't tell her things apart.”  
   A sigmoid is strictly increasing. At training move three, the six answers range from 0.00549 to 0.01274. All round to 0.01. The apparent loss of distinctions comes from the toy's rounding rule. The real training concern is that small slopes weaken the learning signal.  
   **Rewrite:** “Different readings at two decimal places — 1 of 6. Near the flat ends, even fairly different inputs give nearly identical readings. That can make learning harder.”

2. **P1 — The undo lesson promises impossible information recovery.**  
   **Quote:** “steadying never takes anything away that training can't put back.”  
   Two batches differing by a common shift produce identical normalized values. One learned pair of γ and β cannot reconstruct both originals. The challenge works because learners can inspect the current batch's statistics and retune the dials. The [original paper](https://proceedings.mlr.press/v37/ioffe15.pdf) discusses recovering activations with fixed statistics.  
   **Rewrite:** “You can undo steadying for this batch with its own average and spread. A real network learns one pair of dials to use across batches, so it can't generally undo every batch exactly.”

3. **P1 — The simulation makes batch normalization look like a universal stabilizer.**  
   **Quote:** “That's why the numbers she passed on stood still while the layers before her learned.”  
   The button cycles through handpicked common shifts and positive stretches, precisely the changes normalization nearly cancels. Real learning can change relative positions, ordering and distribution shape. No learning algorithm runs here.  
   **Rewrite:** “Our button imitates one kind of change during training. It moves and stretches all six totals together. Batch normalization handles that especially well. Real training can also move individual totals differently.”

4. **P2 — The formula contradicts the promised exact results.**  
   **Quote:** “an average of 0 and a spread of 1” and “leaves x̂ exactly where it was.”  
   With ε included, normalized variance is \(v/(v+\varepsilon)\). Positive scaling invariance is approximate. Identical totals produce zero spread. After the dials, the mean is β and spread is approximately |γ| for sufficiently varied batches. Correct the guide too.  
   **Rewrite:** “Before my dials, the average becomes zero and the spread usually comes close to one. If all totals are identical, they all become zero.”

5. **P2 — The goal appears early, but the first instruction points to a missing control.**  
   **Quote:** “Start by pressing ‘The layers before her learn’.”  
   The learner's goal is to keep six rounded sigmoid readings distinct through three simulated training moves, and newcomers see the broad aim immediately on both screens but must wait until step six for the actual win condition. Both opening screenshots offer only “Start.”  
   **Rewrite:** “Can you keep six different readings through three training moves? Press Start to meet Siggy and try your first move.”

6. **P2 — The experiment can accidentally demonstrate the wrong cause.**  
   **Quote:** “Press ‘The layers before her learn’ a few times” followed by “Tick ‘Keep it steady’, then press ‘The layers before her learn’ again.”  
   After three presses the score is one. The fourth press restores six even without normalization. Learners can credit the checkbox for an improvement that would have happened anyway.  
   **Rewrite:** “Press three times. Now tick ‘Keep it steady’ without advancing training. What changed? Untick it to compare the very same totals.”

7. **P2 — The neuron diagram leaves out an important modeling assumption.**  
   **Quote:** “The next neuron reads my totals through its S-curve.”  
   The code applies sigmoid directly to the normalized value. A newcomer could infer that every next neuron simply applies a curve to one incoming number. The readings could also be mistaken for probabilities.  
   **Rewrite:** “We're following one number from each example through a simplified network. The next neuron takes one input with weight 1 and bias 0, then applies its S-curve. Its answer here is an activation, not a probability.”

8. **P2 — Training and inference are conflated with batch size.**  
   **Quote:** “TRAINING OR IN USE · a batch of six, or one thing at a time”  
   Inference can process many examples together. Fixed statistics keep each prediction independent of its companions. The singleton calculation is a useful thought experiment, although [PyTorch rejects training with one value per channel](https://github.com/pytorch/pytorch/blob/main/torch/nn/functional.py).  
   **Rewrite:** “Training uses this batch's statistics. In use, we normally use saved statistics, whether one example arrives or a hundred. Let's see what would go wrong if the bee supplied its own statistics.”

9. **P2 — ‘Spread’ changes mathematical meaning.**  
   **Quote:** “The spread here is the variance” and “I kept running averages of every batch's average and spread.”  
   The displayed spread is standard deviation. The code maintains a running variance using the corrected estimate, then takes its square root. The code comment also appears to divide by the batch size twice. [PyTorch's documentation](https://docs.pytorch.org/docs/stable/generated/torch.nn.BatchNorm1d.html?highlight=batchnorm1d) distinguishes these estimates.  
   **Rewrite:** “Spread means standard deviation. Variance is the average squared distance from the mean. We keep running estimates of the mean and variance, then take a square root to get the spread.”

10. **P2 — The central visual conceals the evidence learners need.**  
    **Quote:** “Each picture sits at the number Siggy passes on for that thing (across) and the next neuron's answer (up).”  
    Even with six distinct readings, several pictures overlap in the screenshot. The table shows the inputs to the S-curve but omits its individual outputs. Learners cannot independently check the score.  
    **Rewrite:** Add a column headed “S-curve reading (rounded)” and highlight the corresponding picture when a row is selected. Group coincident readings with a visible count.

11. **P2 — The challenges can become ambiguous or impossible.**  
    **Quote:** “the next neuron must tell all six things apart” and “Two things with exactly the same total can never be told apart, so they count as one.”  
    The success criterion changes when totals tie. Also, three totals at −10 and three at +10 require a stretch near 10 to undo normalization, beyond the maximum of 8.  
    **Rewrite:** “For these challenges, start with the original six totals.” Provide a reset button beside the tracker and display the current streak and largest undo error.

12. **P3 — The historical explanation overstates causal evidence.**  
    **Quote:** “found that this small randomness helped the network do well on new examples”  
    The [2015 paper's conclusion](https://proceedings.mlr.press/v37/ioffe15.pdf) explicitly calls for further study of the regularization mechanism.  
    **Rewrite:** “The authors found they could reduce or remove dropout in some experiments. They suspected that variation between batches helped prevent overfitting, but the mechanism needed more study.”
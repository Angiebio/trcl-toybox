# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Remembering does not make learning impossible.** “A memory that holds on tight is one learning can't reach.” “She remembers the squeak; she just can't learn from it.” The toy measures one sensitivity. The gradient of a shared weight includes contributions from every step. With a full squeak, \(w=1.5\), 30 steps and target 1, the supplied code gives sensitivity \(2.93\times10^{-12}\) but a weight gradient of −0.0527. The [1994 paper](https://www.comp.hkbu.edu.hk/~markus/teaching/comp7650/tnn-94-gradient.pdf) establishes a difficulty under specific conditions.  
   **Rewrite:** “She still remembers the squeak. But if we trained her using feedback from the end, very little of that feedback would reach her first memory.”

2. **P1 — Define what “matters” measures.** “Step 1 still matters at the end: 0.0999 after 10 steps.” This invites interpretations such as 10% remembered or a 10% chance of remembering. It also measures sensitivity to the first *memory*, whereas the slider changes the first *sound*. At the default settings, sensitivity to the sound is approximately 0.0419.  
   **Rewrite:** “A tiny change of 0.001 in her first memory would change her final memory by about 0.0001. The green number tells you how much that change shrinks or grows.”

3. **P1 — Correct the helper guide's initial condition.** “With a memory pull of 1.5 and no input, the memory settles where tanh(1.5h) = h, about 0.859.” Starting from zero with no input, memory stays exactly zero. There are three fixed points, and the tour depends on distinguishing them.  
   **Rewrite:** “After a squeak followed by silence, memory approaches +0.859. After a woof, it approaches −0.859. With silence throughout, it stays exactly zero.”

4. **P2 — Make the goal operational.** “Stretch a tape of sounds and see how much the first step still matters at the end.” The goal is to lengthen the silence and find settings that preserve the effect of a tiny change in the first memory, and newcomers see it early enough on both screens, though the measurement remains ambiguous.  
   **Rewrite:** “Can you make a tiny change in Siggy's first memory have about the same effect 30 steps later? Stretch the tape and experiment with her memory pull.”

5. **P2 — Explain what actually explodes.** “It blew up! But there's nothing in my memory to learn from.” At zero input, sensitivity reaches 86.5 after 12 steps, while every memory remains zero and the recurrent weight gradient is zero. A learner could easily confuse these quantities.  
   **Rewrite:** “My memory stayed at zero. But a tiny change in my first memory would grow about 86 times! It's the sensitivity that exploded. My memory always stays between −1 and 1.”

6. **P2 — Correct the constant-factor explanation.** “My memory settles at 0.86 and stays there for all 20 steps.” “Each step back multiplies by 1.5 × 0.263 = 0.394.” Memory starts at 0.762, then reaches 0.815 and 0.840. The first two backward factors associated with those later steps are 0.503 and 0.440. The reported final sensitivity uses the varying factors correctly.  
   **Rewrite:** “My memory approaches 0.86. As it settles, each multiplier approaches 0.394. The pull stays the same, but the slope changes.”

7. **P2 — Teach the activation before its derivative.** “Each step multiplies by two numbers: my memory pull, and tanh's slope where that step's total sits.” Tour step 2 assumes familiarity with tanh, slope and backward calculation simultaneously.  
   **Rewrite:** “First I multiply my old memory by the pull and add the sound. Then a curve called tanh squeezes that total between −1 and 1. Where the curve is steep, small changes get through more easily.” Show the curve with the selected step marked.

8. **P2 — Give the exact growth rule.** “Over 1, it can grow, but only while the memory sits near 0.” Growth depends on the product. With \(w=3\) and first sound 0.35, step 2's memory is already 0.765 and its multiplier is still 1.24.  
   **Rewrite:** “A step amplifies the change whenever memory pull × slope exceeds 1. That's easiest near zero, where the slope is greatest.”

9. **P2 — Identify the decision rule.** “Her memory at the end: 0.19 (not sure of anything).” The ±0.5 threshold appears only in the helper guide. “Sure” implies measured confidence, and mission 4 conceals its success criterion.  
   **Rewrite:** “Memory 0.19 — undecided. For this game, above +0.5 counts as a squeak and below −0.5 counts as a woof. These are our chosen cutoffs.”

10. **P2 — Make the green graph readable.** “Each gridline is a thousand times smaller.” In the desktop screenshot, a tenfold change looks nearly horizontal. Learners may also mistake the rising green line for memory recovering over time.  
    **Rewrite:** “Read the green dots from right to left. Each asks how much a change there would affect the same ending. One line down means divide by 1,000.” Enlarge the labels and mark both endpoint values.

11. **P2 — Repair mission 1's hint.** “With a pull of 0.5, twenty steps keep at most 0.5 × 0.5 × ..., nineteen times. Is that under a millionth?” The answer is no. Even a full squeak gives about 1.585 millionths, leaving a novice following the hint stuck.  
    **Rewrite:** “Nineteen halvings leave almost two millionths. What happens if you add one more step?”

12. **P2 — Qualify the historical generalization.** “The problem was worked out for recurrent networks first, because they make the longest chains of all.” “Hidden states of recurrent networks are inherently short-term.” The causal claim is unsupported, and the second statement contradicts the sustained-memory experiment. [Goodfellow et al., §10.7](https://www.deeplearningbook.org/contents/rnn.html) distinguish storage from training difficulty.  
    **Rewrite:** “Early researchers studying recurrent networks showed why learning across long gaps can be difficult, even when a network can retain information.”

13. **P3 — Simplify the challenge screen.** “Take me to the missions.” The missions are immediately below this button, with duplicated numbering (“1. 1”) and stray dots. The controls are elsewhere.  
    **Rewrite:** “Try these missions at the controls.” Display each number once, remove the stray punctuation and keep the selected mission's target beside the sliders.
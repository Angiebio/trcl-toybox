# technical · GPT via codex exec (model from ~/.codex/config.toml)

**Goal.** Newcomers see early enough on both desktop and phone that they’ll trace a mistake backward and reduce it, but only later learn that they’ll check a gradient, calculate four gradients themselves and halve a new example’s loss.

1. **P1 — The hand calculation contradicts the calculator.**  
   **Quote:** “0.035 × 0.900 = 0.031.”  
   The displayed multiplication gives 0.0315, conventionally rounded to 0.032. The code uses 0.034745… internally, producing 0.031271…. This undermines the very exercise meant to build confidence in arithmetic.  
   **Rewrite:** “0.03475 × 0.900 ≈ 0.0313. We keep extra digits while calculating and round for display.” Use ≈ throughout rounded calculations and accept answers derived from displayed values.

2. **P1 — The central metaphor suggests responsibility rather than sensitivity.**  
   **Quote:** “How much is helper A to blame?”  
   Learners could interpret gradients as shares of the mistake or measures of importance. Gradients can be negative, needn’t sum to the loss and can be tiny even for influential connections. The operational definition arrives too late.  
   **Rewrite:** Introduce in Step 2. “Blame means how sensitive my ouch is to a tiny change right now. A blame of +0.085 means increasing that pull by 0.01 would raise my ouch by about 0.00085, keeping the other settings fixed.”

3. **P1 — The diagram conflates two different backward calculations.**  
   **Quote:** “at each pull it split off (times what came in along that pull)”  
   The green 0.085 on A’s outgoing line is the weight gradient. The quantity passed backward to A’s answer is 0.296. The diagram leaves that crucial intermediate number invisible, encouraging learners to propagate the wrong quantity.  
   **Rewrite:** “Two questions, two multiplications. Change the pull? Multiply 0.148 by A’s answer, giving 0.085. Change A’s answer? Multiply 0.148 by the pull, giving 0.296.” Animate and label both separately.

4. **P1 — The nudge instructions exceed the supplied implementation.**  
   **Quote:** “Tap any line or circle, then press ‘Check with a nudge’.”  
   `nudgeCheck` perturbs only a weight. It cannot directly check inputs, neuron answers or totals. The partner exercise also implies that all four blanks can be checked this way. Only two concern weights.  
   **Rewrite:** “Tap a line to check its pull. We compare two nearby ouches and divide their difference by the distance between the nudges.” If circles are supported separately, identify precisely which quantity changes. Describe agreement as approximate.

5. **P1 — Gradient descent gets an unjustified guarantee.**  
   **Quote:** “Each step goes downhill from where you are”  
   The negative gradient supplies a local descent direction. A sufficiently large step can increase loss in general. Both supplied examples reward larger rates, reinforcing the misconception that bigger is always better. [Stanford’s worked example](https://cs231n.github.io/optimization-1/) illustrates overshooting.  
   **Rewrite:** “The slope tells us which way is downhill nearby. The learning rate decides how far we go. These examples improve even with big steps, but on other problems a big step can overshoot.”

6. **P2 — The first backward step assumes too much prior knowledge.**  
   **Quote:** “To get back to my total, it goes through my S”  
   Neither the S nor the distinction between total and answer has been established in the tour. Biases are absent from the main diagram despite “every number on screen.”  
   **Rewrite:** Before Step 2, demonstrate “Helper B adds 0.6 × 1 + 0.9 × 1 − 1 = 0.5. That last −1 is its adjustable starting offset, called a bias or mood. The S-shaped sigmoid turns 0.5 into an answer of 0.622.” Show each mood beside its neuron.

7. **P2 — Separate scores, actions and targets.**  
   **Quote:** “my answer came out 0.68: pounce-ish.”  
   A newcomer could hear a 68% chance of pouncing or an actual decision. Neither calibration nor a decision threshold is demonstrated.  
   **Rewrite:** “My pounce score is 0.68 on a scale from 0 to 1. We chose 0 for stay put and 1 for pounce. The score alone doesn’t tell us what action I’ll take.”

8. **P2 — Define the signed miss and square it unambiguously.**  
   **Quote:** “My ouch is half my miss, squared”  
   This can mean squaring half the miss. Both guided examples have target zero, concealing why subtraction and negative gradients matter.  
   **Rewrite:** “My miss is my answer minus the target. Square that difference, then halve it. With this loss, the first blame equals the miss. If my target were 1 instead, my miss would be 0.684 − 1 = −0.316.”

9. **P2 — Make the learning update itself a hand calculation.**  
   **Quote:** “How far depends on the learning rate.”  
   The learner does several gradient calculations but can finish without calculating a single updated weight. Backpropagation and updating risk becoming one indistinguishable operation.  
   **Rewrite:** “Backprop found the slopes. Now gradient descent changes the settings. At rate 2, A’s pull becomes approximately 2.00 − 2 × 0.085 = 1.83. Predict the new pull from B before pressing ‘Take a step’.”

10. **P2 — Give the challenge a reachable, stable finish line.**  
    **Quote:** “Be the backprop: four blanks and a step.”  
    At the default rate, the dog’s loss goes 0.197 → 0.112 → 0.065. It takes two steps and never lands exactly on half. Editing settings also silently changes the expected answers according to the guide.  
    **Rewrite:** “Calculate four slopes, then get the ouch down to half its starting value or less.” Display the target and warn before edits invalidate completed calculations.

11. **P2 — Make the first shared activity immediately playable.**  
    **Quote:** “One of you predicts what Siggy will do; the other moves the slider.”  
    Neither screenshot of the opening screen shows that slider. The phone screen ends before the network appears.  
    **Rewrite:** “One person guesses which clue pushes helper A’s total down. The other taps A to check. Swap roles for helper B.” Have Start bring the diagram and current instruction into view together.

12. **P3 — Correct the historical equation reference.**  
    **Quote:** “eqs. 3–6 and 8”  
    Equation 7 is precisely the backward sum over outgoing connections, central to the helper explanation. The guide omits it. [Original 1986 paper, pp. 534–535](https://sabiod.lis-lab.fr/pub/Hinton_etal_inNature1986_backprop.pdf).  
    **Rewrite:** “Equations 3–7 give the loss and backward calculations. Equation 8 gives the gradient-descent update.”
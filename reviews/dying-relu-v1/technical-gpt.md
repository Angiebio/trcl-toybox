# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The challenge can produce numerical overflow.** “Then wake it: a lap in the orange band, or a leak.” The instructions omit lowering the learning rate. Running the supplied code from the challenge start at 6.5, then switching to Leaky 0.1 at that rate, produces infinities on the eighth recovery step.  
   **Rewrite:** “Use the giant rate for ONE step. Then set it back to 0.5 before trying either rescue.” Automatically restore 0.5 and guard against runaway values.

2. **P1 — The helper’s answer and the network’s prediction are different.** “That's how this helper says ‘no purr’ for the cold laps.” When the helper answers zero, the network predicts \(c\). Immediately after the giant step that's −0.84, eventually 0.36. Neither means silence. Negative predictions are possible because the output is unrestricted.  
   **Rewrite:** “The helper contributes nothing for those laps. My final guess still includes my own mood, which training brings close to zero for the cold laps.”

3. **P1 — The AI guide teaches an incorrect gradient rule.** “Each share is multiplied by the helper's slope at that lap's total” (lowercase “each” in the guide). This applies to \(w,b\). The gradient for \(v\) uses the helper’s *answer*. The distinction matters when learners encounter other activations.  
   **Rewrite:** “On the flat side, the zero slope blocks learning for the helper’s pull and mood. Its zero answer also makes the gradient for Siggy’s pull zero.”

4. **P1 — The guide contradicts the central lesson.** “A neuron stuck on zero stops learning for good.” This invites AI assistants to repeat precisely the misconception the recovery exercises address.  
   **Rewrite:** “A ReLU that answers zero for every training example stays stuck under ordinary gradient descent while its inputs stay fixed. Change those inputs or the activation, and learning can resume.”

5. **P2 — The ramp counter becomes misleading with a leak.** “Then every lap on the flat side still sends back a trickle of blame.” The negative side now slopes. A nonzero slope permits a gradient but doesn't guarantee one. In the displayed Step 6 state, switching to Leaky 0.1 immediately gives \(w\) a gradient of approximately −0.00848 while the counter remains 0 of 5.  
   **Rewrite:** “All five totals are still below zero, but now learning can get through. Watch the numbers change before the first dot crosses zero.” Update the caption and shading explanation with the selected shape.

6. **P2 — The goal needs an observable finish line.** “Your goal: keep Siggy's purr helper learning, and when one giant step knocks it quiet, find two ways to wake it up.” The goal appears early enough on desktop and phone, but “wake” could mean obtaining a gradient, activating an added lap, or recovering an original lap.  
   **Rewrite:** “Knock all five practice dots off the ramp in one step, discover why training alone can't bring them back, then get an original dot back on the ramp in two different ways.”

7. **P2 — Gradient descent doesn't guarantee improvement.** “Step moves every number downhill” (lowercase “step” on the page). The tour’s giant step increases loss from 0.0210 to 0.7952. “Gentle learning rates avoid the problem in the first place” also overpromises. Smaller rates reduce risk, and cannot revive an already dead helper here.  
   **Rewrite:** “Each step heads in a direction that looks downhill from here. A giant step can overshoot and make things worse. Smaller steps reduce that risk.”

8. **P2 — The average-purr claim needs a learning-rate condition.** “The line slides to my average purr, 0.36, and stops.” With the five original examples and a dead helper, the update is \(c_{\text{next}}=c+\eta(0.36-c)\). At rate 2 it oscillates and at 3 it diverges. Both rates are explicitly suggested for exploration.  
   **Rewrite:** “At our usual rate of 0.5, each step closes half the remaining gap to 0.36.”

9. **P2 — Introduce the model before piling on metaphors.** “It's a ReLU: it multiplies the warmth by its pull and adds its mood.” This merges the weighted calculation with the activation. “Blame” and “ouch” also appear before learners receive usable definitions.  
   **Rewrite:** “First my helper multiplies warmth by a weight (‘pull’) and adds a bias (‘mood’). Then a rule called ReLU keeps positive totals and turns everything else into zero. Ouch measures how wrong our guesses are. Blame tells us how each number affects that error.”

10. **P2 — The challenge hints obscure the actual boundaries.** “From this start one step at a learning rate of 6.5 or more” (lowercase “from” in the guide) is sufficient but misses the smallest working rate. The knockout threshold is approximately 5.972. The orange band disappears at approximately 9.251.  
    **Rewrite the guide:** “At tenths precision, 6.0 is the smallest knockout rate. At 9.3 or above, restart with a smaller giant step if you want to try the added-lap rescue.”

11. **P2 — The tour gives away its experiments.** “Every dot slides off the ramp.” “From here, a leak of 0.1 got a lap back on the ramp in 51 steps, and 0.01 took 492.” Both answers precede discovery. The 100-step button also hides the precise crossing time.  
    **Rewrite:** “Make your prediction together. Then take the step and count the orange dots.” Reveal the comparison afterward and display the first crossing step automatically.

12. **P2 — The whole-layer claim needs boundaries.** “When a whole layer is dead, nothing can come back.” This assumes a sequential network without bypasses and fixed training inputs. [Lu et al.](https://arxiv.org/pdf/1903.06733) establish their initialization result under particular architectural and distributional assumptions.  
    **Rewrite:** “In a simple chain of layers like this one, a completely silent layer blocks learning below it. Other network designs can provide additional paths.”

13. **P2 — Two authors are misidentified.** “Oskar Arnekvist, Fernando Carvalho” conflicts with the [original preprint](https://arxiv.org/abs/2005.06195).  
    **Rewrite:** “Isac Arnekvist, J. Frederico Carvalho, Danica Kragic and Johannes A. Stork.”

14. **P3 — Make the fictional setup explicit.** “I don't purr on a cold lap, and on a warm one, the warmer the louder.” Only the guide identifies the data as synthetic. “Practice laps” can also initially sound like running laps.  
    **Rewrite:** “In this game, five people let me sit on their laps. We've made up a simple rule for how loudly I purr depending on how warm each lap is.”
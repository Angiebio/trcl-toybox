# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Reveal the goal immediately.** “A neuron is a decision.” This conflates computation with classification. The learner’s goal is to tune one set of weights and a bias so Siggy correctly sorts five objects, but newcomers discover that goal only at Step 8.

   **Rewrite:** “Can you teach Siggy to pounce on the mouse and feather, but leave three other things alone? You'll build one artificial neuron to do it.”

2. **P1 — Separate activation, decision and probability.** “DECIDE · the activation, a = f(z)” and “What if I could be a little bit sure?” The code decides from `total > 0` regardless of activation. Switching to sigmoid changes the displayed output while leaving every decision unchanged. Nothing establishes that 0.91 means a 91% chance of pouncing or being correct.

   **Rewrite:** “My total still decides whether I pounce. The sigmoid gives me a smooth score between 0 and 1. Above 0.5, I pounce. At 0.5 or below, I stay. This score isn't a measured probability.”

3. **P1 — Make the challenge require learning.** “All five right. Siggy is delighted, and you've just done a neuron's training by hand.” The pictured settings already solve every example. A learner can receive credit without adjusting anything. Start the challenge with weights `(2, 1, 1)` and bias `0`, which makes Siggy pounce on everything.

   **Rewrite:** “Oops! I'm pouncing on everything. Can you fix all five with one set of settings?” After success, add “You tuned the neuron to fit these five examples. How might it do on something new?”

4. **P1 — Fix the zero-boundary numerical bug.** “If my total is above zero, I pounce. If it isn't, I stay put.” With the displayed weights and zero bias, clues `(0.40, 0.40, 0.30)` give exactly zero mathematically. JavaScript produces `2.22e−16`, so Siggy pounces despite displaying `0.00`.

   **Fix and rewrite:** Calculate using integer slider increments at a common precision, then convert back consistently for all outputs. “Exactly zero counts as staying put.”

5. **P1 — Correct the whisker explanation and weight metaphor.** “Each row of my whiskers lights up for one clue, brighter when that clue is strong.” The whiskers encode weighted contributions, not raw inputs. “I trust ‘huge’ backwards” also suggests that negative weights indicate unreliable evidence.

   **Rewrite:** “Each clue gets a weight. A positive weight pushes me toward pouncing, a negative one holds me back, and zero means I ignore it. My whiskers show how much each clue contributes after multiplication.”

6. **P1 — Qualify the learning claim.** “A saturated neuron gets almost no signal about how to change, so it learns very slowly.” Activation slope alone doesn't determine learning. With sigmoid output and binary cross-entropy, the loss derivative with respect to \(z\) is \(a-y\), potentially large even in saturation. Perceptrons can also learn with a step function. [Deep Learning, §6.2.2.2](https://www.deeplearningbook.org/contents/mlp.html)

   **Rewrite:** “Near either end, changing the total barely changes the output. In hidden layers, this can weaken the learning signal. How much it matters depends on how the network learns.”

7. **P2 — Distinguish undefined slopes from zero slopes.** `step: () => 0,` and `relu: (z) => (z > 0 ? 1 : 0),` both report zero at \(z=0\). Neither function has an ordinary derivative there.

   **Rewrite:** “At zero, Step jumps and ReLU has a corner. Neither has a single slope there.” Display “undefined” and omit the tangent at that point.

8. **P2 — Give experiments reliable starting conditions.** “Slide the trust for ‘It's huge’ below zero.” The pictured weight is already −4, and the clue is only 0.05, making the effect difficult to see. Earlier exploration can also undermine subsequent demonstrations.

   **Rewrite:** “Set ‘It's huge’ to 0.80. Move its weight from +2 through zero to −2. What happens to the whiskers and total?” Provide a reset for each experiment.

9. **P2 — Make bias a shared parameter.** “Some days I'm sleepy. Some days I have the zoomies.” This suggests a changing observation about Siggy. Learners need to distinguish the three object-specific clues from the settings shared across objects.

   **Rewrite:** “My bias gives every object the same starting score. Change it once and all five totals move together.”

10. **P2 — Explain what the tail can represent.** “In free play, switch to tanh, then ReLU. What happens to her tail when the total goes below zero?” A finite fill cannot directly represent negative tanh outputs or unbounded ReLU outputs. The supplied mapping leaves their visual scales unspecified.

   **Rewrite:** “The tail is a meter for the output. Check the number beside it, too.” Specify the color, scale and clipping rule for each activation. Distinguish the S-shaped decoration from the actual graph.

11. **P2 — Teach slope before asking learners to observe it.** “Push the total past 4 and watch the slope shrink toward zero.” The term arrives without an intuitive definition, and the graph sits below the visible controls.

   **Rewrite:** “Slope tells us how much the answer changes when we nudge the total. Compare moving from 0 to 1 with moving from 4 to 5. Which changes the answer more?” Show both changes beside the sliders.

12. **P2 — Get phone users playing sooner.** “YOU'LL MEET” consumes substantial space listing unfamiliar vocabulary. The phone screenshot ends before the first instruction or slider appears.

   **Rewrite:** Replace the introductory glossary with “Try it together. One person predicts what Siggy will do. The other moves a slider.” Put the first control directly beside or beneath the cat.

13. **P2 — Separate biological measurements from simulations.** “Single neurons' dendrites could sort inputs in a way no single straight line can” presents a modeled computation as directly observed in tissue. [Gidon et al.](https://doi.org/10.1126/science.aax6239)

   **Rewrite:** “Researchers recorded unusual electrical responses in human dendrites. A computer model using those responses could solve a problem that defeats a single straight-line classifier.”

14. **P2 — Soften biological absolutes.** “Every spike looks alike” and “Exciting or inhibiting depends mostly on who's sending.” Spike shapes can vary, and the receiving cell's receptors and electrical conditions matter. [Geiger and Jonas](https://pubmed.ncbi.nlm.nih.gov/11163277/), [Kehoe](https://pubmed.ncbi.nlm.nih.gov/4679731/)

   **Rewrite:** “Many neurons send similar-looking spikes whose timing and frequency carry information. Whether a signal encourages or discourages firing depends on both sides of the connection.”

15. **P3 — Distinguish the perceptron's proposal from its demonstration.** “Frank Rosenblatt's perceptron, arrived in 1958” overlooks his [1957 report](https://bpb-us-e2.wpmucdn.com/websites.umass.edu/dist/a/27637/files/2016/03/rosenblatt-1957.pdf).

   **Rewrite:** “Rosenblatt described the perceptron in 1957. In 1958, his team demonstrated a simulation on an IBM 704.”

16. **P3 — Narrow the whisker finding.** “They mattered for finding the way through a maze only in the dark.” The [study](https://pubmed.ncbi.nlm.nih.gov/3803507/) measured running time and found this effect specifically in sighted controls.

   **Rewrite:** “In one maze study, sighted cats ran more slowly without their whiskers in darkness. Cats blinded early in life showed no such effect.”
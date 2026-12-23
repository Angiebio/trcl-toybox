# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The challenge is already solved.**  
   “All five right. Siggy is delighted, and you've just done a neuron's training by hand.”  
   The displayed weights (2, 1, −4) and bias 0 already classify all five correctly. A learner can receive credit without changing anything. Start the challenge with weights (2, 1, 0) and bias 0, which gives three correct answers.  
   **Rewrite:** “Three out of five! Can you change how much size matters to get all five?”

2. **P1 — A neuron and a decision are different things.**  
   “A neuron is a decision.”  
   “DECIDE · the activation, a = f(z)”  
   Most artificial neurons produce intermediate values. Here, the code makes a separate decision using `total > 0`, regardless of activation. Switching activations never changes which objects Siggy pounces on.  
   **Rewrite:** “An artificial neuron combines clues into a number. Here we use that number to make a decision.” Rename the panel “OUTPUT · the activation” and display the decision rule separately.

3. **P1 — Sigmoid invites a false probability interpretation.**  
   “What if I could be a little bit sure?”  
   “answer 0.91”  
   A sigmoid produces a bounded score. Nothing establishes that 0.91 means a 91% chance of pouncing or being right. Siggy's behavior is deterministic.  
   **Rewrite:** “The sigmoid gives me a score between 0 and 1. Above 0.5, I pounce. At 0.5 or below, I stay put. This score tells you how strongly the clues favor pouncing.”

4. **P1 — The first experiment misdescribes the whiskers.**  
   “Each row of my whiskers lights up for one clue, brighter when that clue is strong.”  
   Whiskers encode \(w_ix_i\). A maximum-strength clue with zero weight produces no contribution. This undermines the first lesson about inputs.  
   **Rewrite:** “Each row shows how much one clue adds or takes away.” Alternatively, temporarily display raw inputs in Step 1 and explicitly change the mapping in Step 2.

5. **P1 — Floating-point arithmetic can reverse a decision at zero.**  
   `pounce: total > 0`  
   With the mouse, weights (1, −1, 2) and mood 0, the mathematical total is 0. JavaScript computes approximately \(2.78\times10^{-17}\). Siggy pounces despite a displayed 0.00, contradicting Step 5.  
   **Fix:** Calculate using scaled integers matching the slider precision, or normalize numerical roundoff before computing the activation, slope and decision. Test exact ties.

6. **P1 — Saturation does not universally prevent learning.**  
   “A saturated neuron gets almost no signal about how to change, so it learns very slowly.”  
   This confuses activation slope with the gradient of the training loss. For a sigmoid output with binary cross-entropy, the gradient with respect to \(z\) is \(a-y\), potentially large for a confidently wrong prediction. [Deep Learning, §6.2.2.2](https://www.deeplearningbook.org/contents/mlp.html)  
   **Rewrite:** “A saturated sigmoid barely changes its output. Inside a deep network, that can make learning signals shrink as they travel backward.”

7. **P2 — The learner's goal arrives too late.**  
   “Help Siggy decide whether to pounce on the thing in the grass”  
   **Goal:** The learner should adjust one set of weights and a bias to classify five objects correctly and explain how the clues combine, but a newcomer only discovers that concrete objective in Step 8. On the phone, even the first experiment is below the fold.  
   **Rewrite:** “Can you teach Siggy to pounce on the mouse and feather but leave three other things alone?” Put this and a start button above the illustration.

8. **P2 — Trust suggests reliability rather than signed influence.**  
   “I trust ‘huge’ backwards.”  
   “Slide the trust for ‘It's huge’ below zero.”  
   A negative weight can represent reliable evidence against pouncing. The pictured weight is already −4, making the instruction potentially redundant.  
   **Rewrite:** “A weight tells me how strongly a clue pushes me toward or away from pouncing. Try size at +2, then 0, then −2. What changes?” Label the sliders “Influence (weights).”

9. **P2 — Mood needs a boundary around the metaphor.**  
   “Some days I'm sleepy. Some days I have the zoomies.”  
   This suggests bias changes with circumstances like an input. In this model it is one shared parameter across all five examples.  
   **Rewrite:** “Mood is my starting score. I add the same amount for every object. Set all three clues to zero and see what remains.”

10. **P2 — The slope display is mathematically wrong at the boundary.**  
    `step: () => 0`  
    `relu: (z) => (z > 0 ? 1 : 0)`  
    Neither function has an ordinary derivative at zero. ReLU's zero is a computational convention. The step has a discontinuity.  
    **Rewrite:** Display “Slope undefined here” at zero and omit the tangent. Introduce slope earlier as “how quickly the answer changes when the total moves a little.”

11. **P2 — The glow needs a scale for each activation.**  
    “My toe beans show the answer.”  
    A filling tail naturally represents 0–1. Tanh can be negative and ReLU can exceed 1. The supplied mapping leaves their visual treatment unspecified. A full tail could falsely suggest ReLU saturation.  
    **Rewrite:** “The number shows the exact output. The glow shows its size on the scale below.” Provide signed colors, explicit scale limits and an overflow indicator.

12. **P2 — Training is presented as guaranteed perfection.**  
    “adjusting weights and a bias until the answers come out right.”  
    Training generally minimizes a measure of error. Perfect classification may be impossible, and fitting five examples establishes nothing about unfamiliar ones.  
    **Rewrite:** “You adjusted the weights and bias to reduce mistakes on five examples. Training algorithms automate that search. Would your settings work on something new?” Add a sixth unseen object.

13. **P2 — The history compresses away important distinctions.**  
    “Every exciting input counted the same”  
    “Frank Rosenblatt's perceptron, arrived in 1958”  
    McCulloch and Pitts allowed multiple synapses from one source, effectively permitting different contributions. Rosenblatt reports IBM 704 simulations beginning in 1957. [1943 paper](https://www.cs.cmu.edu/~cdm/resources/McCullochPitts1943.pdf) · [Rosenblatt's account](https://www.informationphilosopher.com/solutions/scientists/rosenblatt/Rosenblatt_Research_Trends.pdf)  
    **Rewrite:** “Their basic model counted active excitatory synapses and used fixed wiring. Rosenblatt began simulating his learning perceptron in 1957 and published his landmark paper in 1958.”

14. **P2 — The neuroscience overstates the evidence.**  
    “Every spike looks alike”  
    “Exciting or inhibiting depends mostly on who's sending.”  
    “single neurons' dendrites could sort inputs”  
    Spike shapes vary, receiving receptors matter, and the cited XOR demonstration used a computational model informed by human recordings. [Gerstner](https://neuronaldynamics.epfl.ch/online/Ch5.html) · [Gutierrez et al.](https://doi.org/10.1152/jn.00196.2026) · [Gidon et al.](https://doi.org/10.1126/science.aax6239)  
    **Rewrite:** “Many neurons send similar-looking spikes. A connection's effect depends on the chemical released and the receiving cell. Measurements from human dendrites inspired a model that could solve a problem Siggy's single neuron cannot.”
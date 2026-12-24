# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The challenge assumes every solution behaves identically.**  
   “With every tape right, look at the bottom row on tape 3 (a squeak, then a woof at step 20). Why does step 1 matter exactly 0 at the end?”  
   Only 42 of the 188 winning settings produce exactly zero. The other 146 retain some influence from the squeak. For example, keep at 0.25 on animal sounds, with the other gates set as in the tour’s solution, gives a correct woof of −0.62 and retains 0.25.  
   **Rewrite:** “How much of step 1 survives the woof? Try setting keep on animal sounds to 0. Can you still win with it slightly open?”

2. **P1 — The scoring rule is effectively hidden.**  
   “Not sure enough.” “And ‘sure past ±0.5’ is our rule.”  
   Learners must optimize a score without knowing the winning thresholds. “Sure” also invites interpreting the hidden state as a probability or confidence estimate. The guide specifies inclusive thresholds, whereas “past” implies strict inequalities.  
   **Rewrite beside the answer:** “Siggy’s score runs from −1 to +1. At +0.50 or higher she says squeak. At −0.50 or lower she says woof. In between she says ‘I can’t remember.’ These are our game rules. The score isn’t a probability.”

3. **P1 — Real sigmoid gates cannot exactly reproduce the winning settings.**  
   “That's exactly what a gate neuron with one input, ‘is this a squeak or a woof?’, could produce”  
   A [logistic sigmoid](https://arxiv.org/pdf/1503.04069) with finite inputs produces values strictly between zero and one mathematically. Every winning setting requires both endpoints on the toy’s 0.05 grid. Learners could conclude that real LSTMs require perfectly open and closed gates.  
   **Rewrite:** “A learned gate could get very close to these settings. Our dials also allow exact 0 and 1 so you can see the extremes. The challenge’s strict requirements depend on our dial spacing and chosen tapes.”

4. **P1 — The gradient equation needs an explicit limitation.**  
   “∂cT/∂c1 = f2 · f3 · … · fT”  
   This is exact for the supplied code. In a standard LSTM, earlier cell states also influence later gates and candidates through the hidden state. The product describes one path through the computation. Presenting it as the complete derivative invites a lasting misconception about backpropagation. [Greff et al., §II-B](https://arxiv.org/pdf/1503.04069) show the additional terms.  
   **Rewrite:** “In this toy, the fraction of a belt nudge that survives is exactly the product of the later keep values. In a full LSTM, this product describes the direct belt path. Other paths also contribute to learning.”

5. **P2 — The goal is visible early, but the actual challenge arrives late.**  
   “Your goal: set the three gates on Siggy's memory belt so she remembers the last squeak or woof across forty steps of rustling grass.”  
   The newcomer sees the purpose immediately on both screens, but learns only at step 6 that five dials must solve five tapes simultaneously. “A SQUEAK, THEN FORTY STEPS OF RUSTLING” also describes 41 steps.  
   **Rewrite:** “Find one setting of five dials that helps Siggy remember the last squeak or woof on all five 40-step tapes, despite the rustling grass.” Change the illustration to “A squeak, then 39 rustles.”

6. **P2 — The picture leaves out two important transformations.**  
   “Write: how much of the new sound goes on. Show: how much of the belt I answer with.”  
   The multiplication chips suggest that half of +1 becomes 0.50 and half of 0.48 becomes 0.24. Learners instead see 0.48 and 0.22. Neither squashing operation is visible in the diagram.  
   **Rewrite:** “First I squeeze the sound into a number. Write lets some of that number onto the belt. Before answering, I squeeze the belt’s number too, then Show lets some through.” Label both transformations in the diagram.

7. **P2 — Remembering and being able to answer get conflated.**  
   “Does the squeak stay on the belt now?”  
   With rustle keep at 1, the original +0.48 survives intact, even though subsequent writes add roughly −5.04. The biased rustles are deliberately chosen, a detail buried in the helper guide.  
   **Rewrite:** “The squeak’s contribution is still there. But these rustles mostly push the number the other way. Can you keep them from covering up the squeak?”

8. **P2 — The tour changes two variables at once.**  
   “Open write, on a squeak or woof, and show, all the way to 1.”  
   Learners cannot tell which gate changed the memory and which changed the answer. The instructions also give away most of the eventual solution.  
   **Rewrite:** “Open Show first. Did the belt change? Did the score cross +0.50? Now try changing Write. What changed this time?”

9. **P2 — The bottom graph needs a learner-facing explanation.**  
   “matters at the end” and “1 in 550 billion”  
   The tiny labels, unfamiliar logarithmic scale and offscreen final step make this difficult to interpret. A learner could read the number as a chance of remembering. The explanation of crosses and gridlines appears only in the helper guide.  
   **Rewrite:** “If we added a tiny bit to the belt here, how much would survive to step 40? A dot at 1 means all of it survives. Each line down means 1,000 times less. A cross means none.” Add a persistent step-40 readout and jump button.

10. **P2 — Rounding can contradict the verdict.**  
    “my answer is −0.4998. I almost said woof!”  
    The supplied inputs and code give approximately −0.49988971, which rounds to −0.4999. At the display’s usual precision, that appears as −0.50 despite failing the threshold.  
    **Rewrite:** “My score is −0.4999, just short of a woof.” Display additional digits whenever rounding would change the apparent decision.

11. **P2 — The history overstates what the original cell lacked.**  
    “It had no way to let go.” “the cells' states can grow without limit, until they saturate.”  
    Opposing writes could cancel existing contents, as the tour itself demonstrates. The original cell lacked a dedicated forgetting mechanism. The [Gers paper](https://static.aminer.org/pdf/PDF/001/022/945/learning_to_forget_continual_prediction_with_lstm.pdf) identifies saturation of the output squashing function.  
    **Rewrite:** “The original cell could add new information, even enough to cancel an old memory, but had no gate for clearing it directly. On long streams its stored number could grow so large that the output barely responded to further changes.”

12. **P3 — The comparison assumes an unavailable prerequisite.**  
    “In The Forgetting Problem, a memory held by a pull of 1.5 kept only 1 in 3.76 quadrillion over the same 40 steps.”  
    Toy 8.3 is marked “coming.” Neither “pull” nor the significance of this enormous denominator is established here.  
    **Rewrite:** “In a simpler memory network, every step can shrink the learning signal. After 39 handoffs, almost nothing may get through. Our belt gives that signal a direct route back.”
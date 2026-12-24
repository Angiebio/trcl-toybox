# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Winning can mean destroying the digit.**  
   “A small, careful change that fools a network is called an adversarial example.” “You made adversarial examples.”

   The change is the *perturbation*. The resulting input is the example. More importantly, `verdict()` awards success even if someone erases the digit or draws another one. The family question raises this distinction, but the scoring and conclusion discard it.

   **Rewrite:** “The reader changed its answer! Does the picture still look like the original digit? If so, you've made an adversarial example.” Hide the answers while a partner judges.

2. **P1 — The tap instructions contradict the code.**  
   “The first tap fills a square with ink, the second makes it blank paper, the third puts it back.” “It's already full, so it goes straight to blank.”

   `tap()` removes duplicate states. A square starting at 15 goes to 16 first. Squares starting at 0 or 16 have only two states. Learners encounter exceptions immediately.

   **Rewrite:** “Tap to cycle through full ink, blank paper and the original shade. Repeated shades are skipped. Try a 15 and a 16. Which goes blank first?”

3. **P1 — The gradient sounds infallible.**  
   “The gradient knows where to push, because it's exactly the sensitivity of the reader's mistake to each square.”

   The code differentiates cross-entropy loss, not the discrete decision or whether the answer is wrong. Its direction is a local estimate. A finite push might fail to flip the answer or even increase the loss. [Goodfellow et al., §4](https://arxiv.org/pdf/1412.6572).

   **Rewrite:** “The reader has a penalty that grows as the written digit's share falls. The gradient estimates which tiny changes would increase that penalty. Let's try those directions and see whether the answer changes.”

4. **P1 — Visibility is presented as a mathematical necessity.**  
   “My digits have only 64 squares, so the changes here have to be big enough to see.” “Here, with only 64 squares, it can't be.”

   Input count alone establishes no visibility threshold. The optional notes acknowledge this uncertainty, while the main lesson teaches certainty. Neither distance measure captures human perception perfectly. [Carlini and Wagner](https://arxiv.org/pdf/1608.04644).

   **Rewrite:** “Many tiny changes can add up. On these little digits, some changes are easy to spot. Can you spot the smallest successful push before revealing the change map?”

5. **P2 — The goal needs an achievable first target.**  
   “Your job: fewer squares, surer mistakes.”

   A newcomer sees the main goal before Start on both desktop and phone, but the example already uses one square. Fewer would mean zero. The definition of “sure” arrives late.

   **Rewrite:** “Keep the digit recognizable, fool the reader with as few changed squares as possible, then aim for a wrong answer with at least a 90% share and compare your changes with the gradient's.”

6. **P2 — Explain the bars before asking learners to interpret them.**  
   “The reader's shares” “pushed inputs are exactly where it fails.”

   A newcomer needs the decision rule immediately. Calibration concerns outcomes across many comparable predictions. Even a perfectly calibrated reader can make individual confident mistakes. [Guo et al.](https://proceedings.mlr.press/v70/guo17a.html).

   **Rewrite:** “The reader divides 100% among ten guesses. The longest bar wins. Purple marks the written digit. We call a winning share of 90% or more ‘sure.’ To see how trustworthy those shares are, we'd need to check many guesses.”

7. **P2 — The push is a maximum, not a uniform movement.**  
   “THE PUSH · the gradient changes every square a little” “every square moves ε that way.”

   Clipping can shorten or prevent movement. A zero gradient also leaves a square unchanged. The screenshot itself reports 46 of 64 squares changed.

   **Rewrite:** “The push can move each square by up to ε levels. With a push of 3, a square at 15 can gain only 1. The slider limits the biggest change anywhere.”

8. **P2 — The explanation makes a multilayer reader sound linear.**  
   “But it adds up its 64 squares with fixed pulls”

   This skips the 32 hidden ReLU units. Their learned weights stay fixed during play, but which units respond can change with the picture. Consequently, a square's influence depends on the other squares.

   **Rewrite:** “The reader combines the squares into 32 hidden signals, then combines those into ten scores. Changing one square can switch a signal on or off.”

9. **P2 — The tracker appears broken during the demonstration.**  
   “Fooled: it reads 8 (share 70%, under the 90% for sure).” “0 of 3”

   The mid-tour screenshot shows success beside an empty tracker. The explanation sits much farther down. The guide also reveals an undisclosed lockout after showing the solution.

   **Rewrite:** “The push fooled it. Your challenges count only your own taps.” After revealing a solution, show “Practice mode. Press Start over or choose another digit to earn ticks.”

10. **P2 — The visual instructions conflict with the displayed state.**  
    “An orange box marks every square you've changed.”

    The mid-tour board shows 46 changes and no orange boxes. The instruction to reveal the changes points to a control below the screenshot's viewport. Older learners also face tiny labels and an orange verdict with approximately 3.6:1 contrast, below the [WCAG normal-text minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

    **Rewrite:** “Orange outlines mark your taps. For the push, select Show the change.” Place that control beside the board and darken the verdict.

11. **P2 — The search counts need a concrete explanation.**  
    “There's exactly one single-square change, out of 84”

    Learners have just been told there are 64 squares. The unexplained extra 20 choices make the later exhaustive-search claims harder to follow.

    **Rewrite:** “This 1 has 44 squares that can change only one way and 20 that can change two ways. That's 84 possible single-square changes. Exactly one fools the reader.”

12. **P3 — The historical date is inaccurate.**  
    “Szegedy and colleagues named ‘adversarial examples’ in 2014”

    The [December 2013 preprint](https://arxiv.org/pdf/1312.6199v1) already uses and explicitly introduces the term.

    **Rewrite:** “Szegedy and colleagues introduced the term in a 2013 preprint, presented at ICLR in 2014.”

13. **P3 — The panda example omits its numerical scale.**  
    “ε = .007, the smallest step in an 8-bit image”

    On a 0–1 scale, one 8-bit increment is 1/255, approximately .0039. [The original figure](https://arxiv.org/pdf/1412.6572) specifies GoogLeNet's preprocessing.

    **Rewrite:** “They used ε = .007 on GoogLeNet's input scale, approximately one 8-bit intensity step after conversion.”
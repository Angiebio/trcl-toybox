# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The central lesson overstates both penalties.**  
   “L2 (ridge) shrinks every weight a little; L1 (the lasso) drops whole terms to exactly zero” and “none goes all the way to zero.” With correlated terms, individual ridge weights can grow or change sign as the penalty increases. Ridge can produce zeros. On day 1, L1 keeps all 11 terms at several strengths. [Tibshirani’s original paper](https://www2.stat.duke.edu/courses/Spring06/sta395/tibshirani.pdf) explicitly illustrates individual ridge weights increasing.  
   **Rewrite:** “L2 makes the weights smaller as a group, usually keeping every term. L1 can shrink some weights all the way to zero, dropping those terms.”

2. **P1 — The goal contradicts the challenge.**  
   “Keep all 11 terms of the wild curve.” The learner’s goal is to tune regularization to predict the hollow dots better while preserving Siggy’s two busy periods, and newcomers see it early enough on both screens. But this second instruction makes successful L1 experiments sound like failures.  
   **Rewrite:** “Start with 11 possible terms. Try both leashes. Can you lower the quiz miss while keeping Siggy’s two busy times?”

3. **P2 — Explain the scoreboard before asking learners to optimize it.**  
   “Practice miss” and “Quiz miss.” Neither label explains what 1.48 means, whether smaller is better, or whether the penalty is included. The definition is buried in JavaScript.  
   **Rewrite:** “Miss is the typical vertical gap between the curve and the dots, in liveliness points. Big gaps count extra. Lower is better. These scores show prediction errors alone.”

4. **P2 — The opening assumes a previous lesson and introduces unexplained algebra.**  
   “Remember this curve?” and “each bar is one term's weight, how much of u, u², u³ ... it uses.” Toy 5.1 is marked “coming.” Newcomers have no introduction to Siggy’s measurements, \(u\), or what a negative weight does.  
   **Rewrite:** “We made up 12 checks of how lively I was throughout a day. Each bar controls one shape that helps build my curve. Its height tells how much to use. A negative weight flips that shape.” Introduce \(u\) as time rescaled from −1 to 1 beside the bars.

5. **P2 — Distinguish practice, validation and final testing immediately.**  
   “perfect on the practice dots, terrible on the hidden ones.” The hollow dots are visible and repeatedly consulted. The clarification arrives only in step 3, which learners can skip. Moving practice dots while watching quiz results makes this distinction particularly important.  
   **Rewrite:** “The curve learns from the filled dots. We use the hollow dots to choose a leash. To find out how well our choice works on fresh data, we’d need another set we haven’t looked at.”

6. **P2 — The picture hides some of the most consequential mistakes.**  
   “liveliness (0 very quiet, 10 very lively).” The polynomial can predict negative liveliness or values above 10. The graph cuts off extreme excursions, but `miss()` counts them fully. The two midnights can also have different predictions.  
   **Rewrite:** “Our checks use a 0–10 scale. The curve can guess outside it! Arrows show where it leaves the paper. Those guesses still count. The curve doesn’t know that clocks repeat.”

7. **P2 — Two different sliders are being confused.**  
   “In Fig. 4 with L2, drag the strength all the way up.” Fig. 4 has its own *length* slider, which tightens in the opposite direction. Its dot represents a separately fitted two-term model, so learners cannot read off two weights from the main curve there.  
   **Rewrite:** “In Fig. 4, we fit a separate curve using just two terms. Choose L2 and shorten this picture’s leash. Does either weight reach zero before the circle closes?”

8. **P2 — The explanation of exact zeros conflates different algorithms.**  
   “each training step pushing every weight toward zero by the same amount” and “The line in the code above that returns zero is the whole trick.” An ordinary gradient update can cross zero without landing on it. The toy uses a lasso path followed by [soft-thresholding](https://web.stanford.edu/~boyd/papers/pdf/prox_algs.pdf#page=70).  
   **Rewrite:** “For each term, the toy checks how much it could explain after accounting for the others. If that pull is weak enough, zero is the best weight. The code checks the terms together until they agree.”

9. **P2 — The historical theorem promises too much.**  
   “They proved some positive amount always helps.” [Hoerl and Kennard’s Theorem 4.3](https://homepages.math.uic.edu/~lreyzin/papers/ridge.pdf) concerns expected squared coefficient error under their linear-model assumptions. It gives no guarantee for a particular quiz or slider setting.  
   **Rewrite:** “Under their assumptions, some amount of ridge reduces average error in estimating the weights across repeated samples. An individual quiz can still turn out worse.”

10. **P2 — Weight decay needs a qualification.**  
    “in neural networks an L2 penalty is called weight decay.” The equivalence holds for ordinary gradient descent with appropriate scaling and breaks down with adaptive optimizers such as Adam. [Loshchilov and Hutter](https://arxiv.org/abs/1711.05101).  
    **Rewrite:** “With ordinary gradient descent, an L2 penalty acts like weight decay. Some modern training methods handle weight decay separately.”

11. **P2 — The numerical accuracy claim exceeds the code’s guarantees.**  
    “the answer is checked by one sweep of soft-thresholding, which must leave every weight where it is.” The code allows 20,000 additional sweeps, uses tolerances and can return `ok: true` with `status: "slow"`.  
    **Rewrite:** “The toy checks the answer numerically and refines it if needed.” Surface any failed convergence check before awarding field notes or reporting definitive term counts.

12. **P2 — Put the evidence beside the action.**  
    “Drag one practice dot up or down a little and watch which bars survive.” In the mid-tour screenshot, the bars are below the viewport. Learners must remember eleven positions while scrolling. Several important captions and challenge instructions are also exceptionally small.  
    **Rewrite:** “Move a filled dot. Which terms disappeared or came back?” Show the surviving term names beside the graph, enlarge instructional text and bring the relevant figure into view at each step.

13. **P3 — Make the correlation claim precise in the helper guide.**  
    “Polynomial powers on [−1, 1] are strongly correlated.” For the supplied practice times, the correlation between \(u\) and \(u^3\) is about 0.93, but between \(u\) and \(u^2\) it is about −0.01.  
    **Rewrite:** “On Siggy’s day, the odd powers resemble one another, and the even powers resemble one another. An odd and an even power can behave quite differently.”
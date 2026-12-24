# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The central lesson about gradients is wrong.** “All six racers feel exactly the same slope at every step. What makes them different is memory.” Once racers separate, they encounter different gradients. Nesterov’s code actually ignores the supplied gradient and evaluates one ahead. Learning rates also differ. Correct this throughout the introduction, tour, recap and AI guide.  
   **Rewrite:** “Everyone starts together on the same hill. As they spread out, each feels the slope in its own spot. Nesterov checks the slope a little ahead. Each racer has its own rule for turning slopes and memories into steps.”

2. **P1 — Explain what the landscape represents.** “Purple rings join spots with the same ouch.” Neither “ouch” nor the two settings gets a meaningful introduction. A newcomer could finish the game without understanding what neural-network training involves.  
   **Rewrite before the first race:** “Imagine a network with just two adjustable numbers, called weights. Each spot on the map is one possible pair. The hill’s height is its loss, or ‘ouch’ — how badly it fits the training examples. Lower is better. Changing the weights moves you across the map.”

3. **P1 — Finishing and convergence are different concepts.** “home: on the cushion and staying there” → “converged (to within a tolerance)”; “AdaGrad at step 64 instead of never.” A racer can converge to the wrong dip and lose. Conversely, satisfying a threshold through step 300 establishes nothing about step 301. The actual scoring rule is buried in the AI guide.  
   **Rewrite:** “Home means within 0.01 of the lowest loss for the rest of this 300-step race. The first racer to manage that wins. A tie for first has no winner.” Replace “never” with “didn’t finish within 300 steps.”

4. **P1 — The momentum comparison is numerically misleading.** “with β = 0.9, ten times plain's”. The [textbook calculation](https://www.deeplearningbook.org/contents/optimization.html) assumes equal learning rates. Here momentum approaches 0.06 ÷ 0.1 = 0.6 times the gradient magnitude, versus GD’s 0.3.  
   **Rewrite:** “At equal learning rates, keeping 90% of the previous movement eventually gives ten times the plain step on a constant slope. With our racers’ different learning rates, it gives twice the plain step.”

5. **P1 — AdaGrad’s actual steps can grow.** “Totals only grow, so steps only shrink”. The multiplier decreases, but the current gradient can increase. With successive gradients of 1, 1 and 10, the supplied code produces moves of approximately 0.250, 0.177 and 0.248.  
   **Rewrite:** “AdaGrad’s multiplier for each setting can only stay the same or shrink. A steeper slope can still produce a longer move.”

6. **P2 — The plateau explanation overpromises.** “GD, Mo and Ne take steps that size”; “small slopes still make full-size steps.” Momentum depends on previous movement. Adaptive normalization does not guarantee full-size moves. On perfectly flat ground, all six would stay put from rest.  
   **Rewrite:** “There’s a tiny downhill tilt here. From this start, GD and the momentum racers barely move. The adaptive racers rescale those tiny slopes into much bigger moves. Watch what happens when RMSProp reaches the cushion.”

7. **P2 — The race outcomes are presented as properties of algorithms.** “Momentum's speed overshoots a simple bowl; a step-size racer's trick fades on a slanted valley”. Different hand-picked learning rates confound the comparison. The AI guide’s grid even shows GD winning 62 of 80 bumpy-hill starts. The qualification comes too late.  
   **Rewrite beside the board:** “We picked each racer’s learning rate beforehand and kept it fixed across hills. Today’s winner depends on the hill, the start and those choices. We’re counting steps, not computer time.”

8. **P2 — The goal is visible early, but its rules conflict.** “win four trophies by choosing the hill and the start yourself.” The learner should earn four trophies by changing hills or starting points to discover how the winner changes, and that goal appears early enough on both desktop and phone. However, “and” contradicts the actual eligibility rule, and the phone puts six unfamiliar names before play.  
   **Rewrite:** “Win four trophies! Get a win from each of three teams, then change the winner on one hill by moving the start.” Offer **Start the tour** and **Play for trophies** immediately below.

9. **P2 — The tour gives away the experiment.** “Nesterov wins at step 42.” Then “Race. Which racers stop short, and which roll on?” The screenshot shows the answer while everyone is still ready. Steps 2–6 repeatedly spoil predictions, undermining the family betting game.  
   **Rewrite before racing:** “There’s a little dip before the cushion. Who might get stuck? Pick your racer.” Reveal the explanation and finishing times afterward.

10. **P2 — The rotation experiment needs matched starts.** “Race the lined-up valley and the long valley from your own starts. Do GD, Mo and Ne ever care which way the valley points?” Arbitrary starts change the experiment. Rotation preserves those trajectories only when the starting point rotates correspondingly.  
    **Rewrite:** “Race both valleys from their paw prints. We turned the starting spot along with the hill. Which racers take exactly the same number of steps?” Ideally provide a button that rotates a custom start too.

11. **P2 — Make the supposedly exact formulas match the code.** “step by η g ÷ √total”; “step by η g ÷ √average”; “divided by RMSProp's fading average of its square”. The first two omit the safeguard against division by zero. Adam’s code comment omits the square root and bias correction from its description of the division.  
    **Rewrite:** “For AdaGrad and RMSProp, subtract ηg/(√S + 10⁻⁸), where S is the accumulated or averaged squared gradient. Adam subtracts αm̂/(√v̂ + 10⁻⁸).”

12. **P2 — Correct the momentum history.** “It reached neural networks in Rumelhart, Hinton and Williams's 1986 paper”; “Twenty-two years later, neural-network researchers picked up the same idea”. Their [September 1985 technical report, equation 16](https://www.cs.toronto.edu/~bonner/courses/2016s/csc321/readings/Learning%20representations%20by%20back-propagating%20errors.pdf) already explicitly describes a momentum term.  
    **Rewrite:** “Rumelhart, Hinton and Williams described momentum for neural networks in a 1985 technical report and published the work in 1986.”

13. **P3 — The starting display hides five racers.** “everyone starts at the paw print”. Both desktop screenshots show only the Ad token at the start. A newcomer could reasonably conclude that Adam is selected or racing alone.  
    **Rewrite and visual fix:** Show a paw marked **6 racers here** until the tokens separate. Keep the paw visible afterward so players can easily identify and revisit the starting point.
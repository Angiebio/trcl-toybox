# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Distinguish the score, the decision and the border.** “My cut weighs their answers and adds a mood: the output.” The mood sounds like the output itself. The code comment also says “the line is the output.” A learner could leave without understanding what a weight or bias does.  
   **Rewrite** “Each bump gives a closeness reading. A weight tells me how strongly that reading counts for or against cozy. I add the weighted readings and a starting amount called the bias. That gives me a score. Positive means cozy, negative means chilly. Zero is the purple border and counts as a mistake here. The score isn't a probability.”

2. **P1 — The one-bump claim fails when learners flip sides.** “With one bump, w_A·h_A + b > 0 is the same as "closer to μ than some distance", a circle.” A negative weight reverses the inequality. Some settings give the whole room the same classification. The toy explicitly offers “Flip sides”.  
   **Rewrite** “When the cutoff falls between 0 and 1, the border is a circle. A positive weight makes the inside cozy. A negative weight makes the outside cozy. Some settings leave no border in the room.”

3. **P1 — The XOR exercise changes the question without teaching its rule.** “Remember Toy 1.8's fun puzzle, XOR” and “Fig. 1. The lab floor.” Both legends still say “cozy” and “chilly” while the axes measure wiggle and noise. Only the helper guide explains what makes something fun.  
   **Rewrite** “Siggy likes things that wiggle OR make noise, but not both. That's exclusive-or, or XOR. Which two corners are fun?” Switch both legends, captions and prediction labels with the map.

4. **P1 — Play can send learners into an impossible exercise.** “Try the fun map: put a bump where you think it helps, then press Play under Fig. 2.” The screenshot reports a ceiling of 7/12. A perceptron can keep making mistakes indefinitely on inseparable data and needn't find the best available cut. Learners need to know which part they control.  
   **Rewrite** “Your cut gets 6 of 12 right. With the bumps here, even the best cut gets only 7. Move A and B until 12 is possible. Play adjusts the cut while your bumps stay put.”

5. **P2 — Make overlapping spots visible.** “Fig. 2. Bump space: every spot re-plotted by its closeness to bump A (across) and to bump B (up)” In the screenshot, both bumps lie on the vertical midline. Opposite-label spots mirrored across it have identical readings. Much of the plot looks empty, concealing the reason separation fails.  
   **Rewrite** “Some spots land on top of each other. If a circle and square share both readings, no cut can tell them apart. Move A sideways.” Add stacked-marker counts and highlight matching spots across both figures.

6. **P2 — Correct the width experiment.** “from 0.1 on, one or two.” The guide reports zero rounds at 0.50. The reset threshold of 0.95 already separates the radiator map at that width. Also, widening one correctly centred Gaussian preserves the distance ordering. Crowding and inseparability are different problems.  
   **Rewrite** “With A exactly on the radiator, every width here allows a perfect cut. In our run, widths 0.10 through 0.40 took one round each. At 0.50 the starting cut already worked.”

7. **P2 — Avoid claiming an exact width transition.** “widths up to 0.25 split them; wider, the two bumps' warmth blurs together” The next tested setting is 0.30. A strict separation at 0.25 persists for sufficiently small changes in width by continuity.  
   **Rewrite** “With these centres, every slider setting through 0.25 allows a perfect cut. At 0.30, 0.40 and 0.50, none does.”

8. **P2 — Explain why one number appears in a two-dimensional plot.** “My cut is a perceptron, just like Toy 1.2's: two pulls and a mood, nudged after every mistake.” At this step B is absent, and the code supplies zero for its coordinate. Two pulls obscure the simplest discovery.  
   **Rewrite** “With only A, every spot gets one number. Look along the bottom edge of Fig. 2. Can you put a cutoff in the gap? That cutoff and the circle in the room are the same decision.”

9. **P2 — Correct the description of tanh.** “Its helpers made straight cuts and bent them.” Applying tanh changes a score smoothly while preserving its straight equal-value contours. The wording suggests that each hidden unit curves its own boundary.  
   **Rewrite** “The earlier helpers turned a straight-line score into a smooth reading between −1 and 1. These helpers give a reading that fades in every direction from a centre.”

10. **P2 — Qualify Cover's theorem.** “The theorem is about random labels” and “the two that can't are XOR's.” [Cover's counting theorem](https://www-isl.stanford.edu/people/cover/papers/paper2.pdf) is deterministic. The probability interpretation assumes equally likely labelings. The XOR identification requires suitable geometry.  
    **Rewrite** “Cover counted the possible labelings a cut can separate. Imagine assigning each label by a fair coin toss. For four corners of a square, 14 of 16 labelings work. The exceptions are the two alternating diagonal patterns.”

11. **P2 — Preserve the important detail in the history.** “Then they tried ‘just two radial basis function centers’, on opposite corners” omits why that worked. [Broomhead and Lowe, §§5.1–5.2](https://sci2s.ugr.es/keel/pdf/algorithm/articulo/1988-Broomhead-CS.pdf#page=16), demonstrated the importance of the output bias. Their linear-equation guarantee could also be mistaken for a guarantee about Play.  
    **Rewrite** “For the four XOR corners, two Gaussian bumps gave the exact answers when they included an adjustable output bias. They solved equations to find the weights. Our toy learns by correcting mistakes.”

12. **P2 — Goal and first screen.** “Your goal: split Siggy's cozy spots from the chilly ones.” The learner should discover how measuring closeness lets a straight cut separate spots that no straight line can separate in the room, and newcomers see that goal early enough on both screens. The repeated introduction gives away the discovery and pushes the activity below the phone screen.  
    **Rewrite** “Can you separate every cozy circle from every chilly square? Try a straight line first. Then discover what a bump changes.” Put Start immediately underneath.

13. **P3 — Give the green rings numerical meaning.** “Every bump has a width: how far its warmth reaches.” This sounds like a hard stopping distance and encourages confusion between the width rings and the decision border.  
    **Rewrite** “Width controls how quickly the reading fades. It's 1 at the centre, about 0.61 at the solid ring and 0.14 at the dashed ring. It keeps fading beyond both. The purple border decides the answer.”
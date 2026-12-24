# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The stated rule contradicts the data.** “The rule in here is simple: anything that wiggles is a toy, big or small.” All six “still things” have positive wiggle values, including one at 0.44. A learner following this rule would classify every point as a toy. Moving points later also breaks the original relationship between wiggle and label.

   **Rewrite:** “In our starting room, toys wiggle more than halfway up the wiggle scale. Other things wiggle less. Size doesn’t matter.” Rename “still things” to “other things” throughout. Explain that dragged points keep their labels.

2. **P1 — The central explanation doesn’t establish impossibility.** “The honest split, ‘wiggles more than about half’, runs nowhere near the corner, so no turn of the line could find it.” Failure to reproduce that particular line doesn’t rule out another line separating these twelve points. The data actually offer a beautiful visual proof of the minimum of three.

   **Rewrite:** “Imagine sweeping a flashlight beam upward from the pin. The first nine dots you meet go toy–other–toy, three times! A pinned line can change its guess only once during that sweep. It must miss at least one dot in each trio. Can you find a line that misses exactly three?” Highlight the three groups on the map.

3. **P1 — Bias alone cannot fix the starting classifier.** “One extra number fixed it.” At the starting weights, one toy scores −0.668 while a still thing scores +0.002. Adding the same number to both cannot put them in the correct order. Training also changes the weights. Learners could easily conclude that any classification problem yields to adjusting bias.

   **Rewrite:** “The weights let us turn the line. Adding a bias lets us slide it, too. Together they can solve this room. For example, use wiggle alone and subtract 0.5. Some rooms still can’t be split by any straight line.”

4. **P2 — The score, prediction and correct answer need distinguishing before play.** “My score is pull × wiggle plus pull × size.” Neither the tour nor the visible legend adequately explains how that number becomes a decision. The two pulls are different, one starts negative, and the shaded regions represent predictions while the markers represent known labels.

   **Rewrite:** “Each clue has its own weight, or pull. A positive pull raises my score as that clue grows. A negative pull lowers it. Above zero I guess toy (orange). Below zero I guess other (purple). Exactly zero is a tie, which this game counts as a mistake. My score isn’t a probability.”

5. **P2 — The goal appears early enough, but promises an impossible first task and omits the final discovery.** “Your goal: split the toys from the still things with a line pinned to the corner, find out why it can't, then pull the pin.” Both desktop and phone show this promptly. The learner’s full goal is to find the best pinned split, achieve perfect separation with bias, then construct a room where bias is unnecessary.

   **Rewrite:** “How close can you get with the line pinned down? Free it and get all twelve right. Then build a room where the pin doesn’t matter.”

6. **P2 — Training can be mistaken for minimizing the mistake counter.** “With her mood off, turn the knob (or train her) until the pinned line makes only 3 mistakes.” Running the supplied code in the listed order at rate 0.5 gives three mistakes after the first pass and six after the second. The perceptron updates individual mistakes and can move away from its best result.

   **Rewrite:** “Watch for 3 mistakes and pause! Each nudge tries to help one point, but it can upset others. With the pin in place, Siggy keeps trying forever in this room.”

7. **P2 — The third challenge lacks an actionable bridge.** “With my mood off, drag the points (or erase some) until a pinned line can get every one right.” The useful direction-from-the-corner hint is buried in optional material and the AI guide. The tracker’s “unpinned” and “no pin” sound identical, although the third task requires the pin.

   **Rewrite:** “Turn the mood off. Draw an imaginary diagonal from the corner. Move toys below it and other things above it. Keep at least two of each.” Label the tracker “Pinned · Free · New room, pinned.”

8. **P2 — The instructions name controls that learners cannot find.** “One of you predicts what Siggy will do; the other moves the slider.” “With the hand line on” likewise references an unexplained mode. The screenshots show draggable knobs and no corresponding slider or hand-line switch.

   **Rewrite:** “One of you predicts which dots will change sides. The other drags the white knob. Then swap!” Replace the keyboard introduction with “To turn the line using the keyboard…” and specify when sliding is enabled.

9. **P2 — The phone layout delays the experiment.** “Find the mouse and the sock. Where would you draw a line to split the room?” The entire first phone screen ends partway through the decorative object key. Even on desktop, the objects named in the first instruction fall below the initial viewport. The tiny, pale map annotations also burden older readers.

   **Rewrite/layout:** Use “Start exploring” to bring the map and current instruction together. Collapse the object key on phones, enlarge the legend and counter, and keep the current task beside the controls.

10. **P2 — The code explanation conflates disabling learning with clearing bias.** “Switching the mood off sets it to 0 and leaves it there.” The displayed `score()` always adds `line.b`. Setting `line.bias` to false only prevents subsequent bias updates. The interface may clear it separately, but that operation is absent from the example.

    **Rewrite:** “The switch sets `line.b` to zero. The `if (line.bias)` check below keeps it from changing during training.” Show the switch handler alongside the learning rule.

11. **P3 — The historical account omits inhibition.** “The first artificial neurons, McCulloch and Pitts's in 1943, fired when ‘a certain fixed number of synapses’ were excited at once.” Their [original paper, p. 118](https://www.cs.cmu.edu/~cdm/resources/McCullochPitts1943.pdf#page=4) also specifies that any active inhibitory synapse prevented firing.

    **Rewrite:** “In McCulloch and Pitts’s pioneering 1943 model, a unit fired when enough excitatory inputs arrived within a short time and no inhibitory input blocked it.”

12. **P3 — The helper guide contradicts the picture.** “A line pinned to the middle can't always do the job.” The origin is the bottom-left corner. Its location is central to the entire lesson.

    **Rewrite:** “A line pinned to the zero-zero corner can’t always separate the groups.”
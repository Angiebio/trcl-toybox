# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — Matching fingerprints don’t prove the helpers are twins.** “Identical rows mean twins.” Also, “They get the same clues and give the same answers, so backpropagation hands them exactly the same blame.” Change only A’s pull into Siggy from 0.50 to 0.55. The fingerprints remain identical, but the twin gap becomes 0.05 and the incoming gradients differ. This counterexample is available inside the toy.  
   **Rewrite:** “Twins have matching pulls coming in, matching moods AND matching pulls going to me. That last match matters because blame travels back along those pulls. Matching fingerprints alone can fool you. Check the twin gap.”

2. **P1 — Explain how a score becomes a decision.** “I call the vacuum fun (0.67).” The decision rule appears in the AI guide but is missing from the learner-facing explanation. Learners could interpret 0.67 as a measured 67% probability. Worse, with spread 0.1, roll 1 after 500 steps produces four scores that round to 0.50, despite different decisions.  
   **Rewrite:** “My score runs from 0 to 1. Above 0.5 I say ‘fun.’ Otherwise I say ‘not fun.’ I decide before rounding. The score alone doesn’t tell you how trustworthy my guess is.” Show the predicted label alongside each score.

3. **P2 — Make the small-nudge experiment playable.** “From twins, try a nudge of 0.01 on a pull. How many steps does it take? Now try 0.01 on a helper’s mood.” Replaying the specified training gives 1,906 steps for +0.01 on an incoming pull and **87,091 steps** for +0.01 on a helper’s mood. That’s 175 button presses in a 12-minute activity.  
   **Rewrite:** “Start fresh each time. Try +0.01 on an incoming pull, then on a helper’s mood. Give each four presses of Train. Did the helpers separate? Did they solve it? Try +0.05 if you want a quicker win.”

4. **P2 — Give comparisons an equal training budget.** “Press Train. Then roll a few new random starts with the same spread, and train each one.” One press gives 500 steps, whereas the published results use 2,000. Replaying rolls 1–200, spread 1 beats 0.5 after 500 steps (157 versus 144 successes), but loses after 2,000 (162 versus 183).  
   **Rewrite:** “Give every roll four presses of Train. Count how many reach four right by then. Would your winner change if you allowed just one press?”

5. **P2 — Decode the network before asking learners to train it.** “This time, before training, every pull starts at the same number: 0.5.” A newcomer encounters pulls, moods, glowing circles and decimal answers without a worked example.  
   **Rewrite:** “For the feather, wiggle is 1 and noise is 0. Helper A multiplies each clue by its pull, adds them together, then adds its mood. That makes 0.50. The S-shaped rule turns that total into the 0.62 you see.” Add a persistent line-color and thickness key.

6. **P2 — Show why one helper cannot solve the puzzle.** “One helper can only split the map with one straight line, and Toy 1.8 showed one line can’t do this puzzle.” There’s no map here. The visible straight lines are network connections, inviting confusion.  
   **Rewrite:** Add a four-corner diagram with wiggle and noise as axes. “The feather and bag sit in opposite corners. Can you draw one straight cut that keeps them together and leaves both other things outside?”

7. **P2 — Separate loss from the number correct.** “PROGRESS · the ouch, step by step.” Learners reasonably expect less ouch to mean more correct answers. On the pictured roll #7, one step reduces loss from 0.744 to 0.563 while accuracy falls from two right to one.  
   **Rewrite:** “Training tries to shrink the total size of my misses. The scoreboard only checks which side of 0.5 I land on. Sometimes my ouch falls while my score gets worse. Try One step and watch both.”

8. **P2 — Narrow the saturation claim.** “Blame comes back through the S’s slope, so on a flat end almost none gets through.” This can sound as though every connection stops learning. The slope suppresses that example’s gradient into the helper. Its outgoing weight can still receive a substantial update. The displayed “−0.0000” also suggests an exact zero.  
   **Rewrite:** “For this thing, a flat S weakens the learning signal reaching the helper’s incoming pulls and mood. Its pull into me can still change.” Display tiny nonzero gradients as “<0.0001” with their sign.

9. **P2 — Qualify the historical explanation.** “They described the equal start as ‘a kind of local maximum,’ a place the system can leave and never come back to.” The [1986 wording is authentic](https://gwern.net/doc/ai/nn/1986-rumelhart-pdp-v1.pdf#page=346), but Siggy’s equal start has a nonzero loss gradient. She can immediately descend while remaining symmetric.  
   **Rewrite:** “The authors called it ‘a kind of local maximum.’ In our toy, the twins can travel downhill together. What ordinary training can’t do is pull them apart.”

10. **P2 — Make the stated goal observable.** “Your goal: choose how Siggy’s little network starts, so that training can teach her two helpers different jobs and she gets all four things right.” A newcomer sees the goal early enough on both screens, but the tour never asks them to demonstrate what those different jobs are.  
    **Rewrite:** “Get all four right by changing how the helpers start. Then see if you can explain their two jobs.” After a solve, ask partners to compare fingerprints and explain the vacuum result before copying A into B.

11. **P3 — Define spread before introducing recipes.** “Spread” and “Glorot’s spreads.” The slider’s meaning is buried in optional material, and the tour introduces square roots and ReLU before establishing what the learner controls.  
    **Rewrite:** “Spread sets the limits of the dice roll. At 0.5, every pull gets its own number between −0.5 and +0.5. Bigger spread means a wider range.” Move the derivation and ReLU history into the science drawer.

12. **P3 — Clarify the code’s timing.** “`return { net: step(net, sum, rate), ouch, blame: sum };`” The returned network is post-update, while loss and gradients describe the pre-update network. A learner reusing this code could plot loss one step late.  
    **Rewrite:** “This returns the new network alongside the old network’s loss and gradients, which produced that update.” Verify the progress plot and “right now” table use the intended state.
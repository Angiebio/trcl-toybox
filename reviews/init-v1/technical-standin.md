# technical · STAND-IN: Claude Sonnet, given packet/BRIEF.md and the four screenshots (Gemini quota exhausted; see STANDINS.md)

I checked the code and the numbers by reading and hand-computation only. The `mulberry32` dice, `glorot()` (1.2247 and 1.4142), `twinGap`, and the `trainStep` and `add` logic all look correct. The all-zeros claim holds (balanced targets, so every blame sums to 0). The step-6 screenshot is self-consistent: 5 flat answers, twin gap 15.443 = |−7.81 − 7.63|, and ouch 0.744. The findings below are about framing and teaching.

**1. P1: The stated goal and the scored challenge are different tasks.**
Quote: "Your goal: choose how Siggy's little network starts, so that training can teach her two helpers different jobs and she gets all four things right."
The challenge below the lab asks for three other things: nudge one twin number, nudge by 0.05 or less, then copy A into B and watch it fail. The goal reads as "find a good start", which Random at spread 0.5 does about 91% of the time. A newcomer will play with the Random button, see "4 of 4", and not know they are meant to be doing something else. The tracker ("0 of 3 parts") is not visible on the first screen or in the step-6 screenshot.
Rewrite: "Your goal: give Siggy's two helpers different starting numbers, then watch training split their jobs and get all four things right. Then prove the twin trap: copy one helper onto the other and watch her fall back to three of four." Name the three-part challenge on the first screen.

**2. P2: "Stuck" is a causal claim the toy doesn't measure.**
Quotes: "Start them too big, and they often get stuck." and "big ones put helpers out on the flat ends of their S… so they get stuck more often."
The data are solve rates within 2,000 steps. The page itself admits "might be solved later." Nothing shows the unsolved big starts were saturated. With a summed loss and learning rate 4, big weights can also overshoot, and XOR with two sigmoid helpers has plateaus from small random starts too. The "half within 27 steps" figure is conditional on success, so it can't be compared across rows with different solve rates.
Rewrite: "Start them too big and fewer runs finish in 2,000 steps; in the ones that don't, many helpers sit on flat ends where almost no blame gets through." Better, measure it and state it, for example "of the 122 unsolved spread-8 runs, N had four or more flat answers at step 2,000."

**3. P2: The "fun above 0.5" rule and the meaning of an answer are never on the page.**
Quote: "I call the vacuum fun (0.67)."
The 0.5 threshold appears only in the AI guide. A learner can read 0.67 as a probability or a confidence, and then ask why 0.18 on the feather is "wrong" but 0.36 on the sock is "right". "Answer" is also used for both helpers and Siggy.
Rewrite: "Siggy says 'fun' when her answer is above 0.5. The vacuum scores 0.67, so she calls it fun, and that's a miss. An answer is a score, not a chance."

**4. P2: "Siggy's own mood" in the blame table is ambiguous.**
Quote: "Siggy's own mood: −0.1369 (it belongs to neither helper)."
The network shows "mood 0.00" under Siggy, while this line sits under "BLAME" and reads as her mood's value. The −0.1369 is blame, not the mood.
Rewrite: "Blame on Siggy's own mood: −0.1369 (her mood is still 0.00; this blame belongs to neither helper)."

**5. P2: "Start" is overloaded in four ways.**
Quotes: the orange "Start" button (begins the tour), the "START · how the pulls begin" control group, "Start over from this start", and the noun "start".
A grandpa pressing "Start" expects to start training or choose the start. Rename the tour button to "Begin the tour". Keep "start" for the initialization, and use "Reset to this start" for the third.

**6. P2: The "one straight line" claim has no picture.**
Quote: "one helper can only split the map with one straight line."
"The map" is Toy 1.8's plane, which this page never shows. The step-6 screenshot has only the network, fingerprints and ouch curve. The keystone argument for why twins fail rests on a figure the learner must remember.
Rewrite: add a small wiggle-by-noise map with the four things plotted and Siggy's 0.5 boundary line. Or link it: "(the map from Toy 1.8, shown here: one line can't put the feather and bag on one side and the sock and vacuum on the other)".

**7. P2: The Twins and Glorot controls are not visible.**
Quotes: the step 7 instruction "Press 'Glorot's spreads'" and the challenge's "set Twins".
In the page text and the step-6 screenshot, the START group shows only a "Random" button, spread slider and dice. If Twins and Glorot buttons appear only on certain tour steps, "Skip to free play" users, and anyone doing "More to try" #2 ("From twins…"), can't reach them. I can't confirm this from the packet, so please check. If they are conditional, always show them.

**8. P2: "Start every number the same" is stronger than the toy and blurs two symmetries.**
Quote: "Start every number the same and the helpers stay identical twins."
The toy's twin start has pulls at 0.5 and moods at 0. What matters is A's numbers equal B's. The twin start also sets wiggle-pull equal to noise-pull inside each helper. That second symmetry is why the twins plateau at exactly vacuum = 0.67. A learner may conclude every weight must differ, including within one neuron, which is a misconception.
Rewrite: "Give both helpers exactly the same starting numbers and they stay identical twins."

**9. P3: Step 7 and the Glorot numbers hide that Glorot loses here.**
Quote: "158 of 200 Glorot starts got all four right within 2,000 steps."
Spread 0.5 got 183, and spread 1 got 162. The comparison is left to the optional science section. Add it to the step note: "Spread 0.5 did better on this one tiny network; recipes help on big ones." Also say that Glorot's derivation assumes a slope of 1 at zero, and the S has slope 1/4.

**10. P3: The tour's hard-coded numbers go stale.**
Quotes: "here they differ by 0.03 at most" (step 5) and "This start has 5 of my helpers' 8 answers on a flat end" (step 6).
Both are true only for the tour's preset start. Roll the dice and the sentence is false next to a different live counter. Bind them to the live values, or say "the start I set up here".

**11. P3: "Spread" is the half-width of a uniform draw, not a standard deviation.**
Quote: table row "the spread s … w ~ U(−s, s)".
The LeCun and He passages give standard deviations (1/√m, √(2/n)). A reader comparing them to "1.22" will be off by √3. Add one line: "spread s here means a draw from −s to +s; as a standard deviation that is s/√3".

**12. P3: History and quote polish.**
- Quote: "a place the system can leave and never come back to." This is the page's gloss, not the RHW quote. It also sits awkwardly with the guide's finding that nudging a trained twin plateau doesn't escape within thousands of steps. Drop the gloss, or say it is unstable only near the start.
- The Goodfellow "twins" quote should be checked against the source's tense ("were connected … would"). The page also omits the authors' point that even with dropout it is "best to initialize each unit to compute a different function".

**13. P3: Overload and loose ends.**
- Fig. 1's caption "0.744 at the start, 0.744 after 0 steps" is redundant.
- The tour and lab surface about a dozen coined terms at once: pull, mood, helper, answer, ouch, blame, S, fingerprints, twin gap, flat end, spread, dice roll. They also lean on Toys 1.4, 1.8 and 2.2. A newcomer who lands here directly has no glossary on screen.
- "Roll ten big starts and ten with spread 0.5" is about 80 presses of Train. Offer a "Run 10 starts" button, or cut it to five.
- "Different jobs" is never revealed. After a solve, label the jobs ("A: something happens; B: both happen") so the payoff is visible.
- "Change just one of her helpers' numbers" doesn't say whether the helper-to-Siggy pull counts. It does, per `twinGap`; say so.

**14. Phone: partial check.**
The first-screen phone shot has the goal and Start button, but the picture card of the four things (feather, bag, sock, vacuum) isn't visible there. The puzzle is then only prose until the learner scrolls. The network's number labels at 390 px weren't shown, so I can't judge them. Put the four-things card right under the goal on narrow screens.

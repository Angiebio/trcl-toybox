# technical · GPT via codex exec (model from ~/.codex/config.toml)

1. **P1 — The takeaway contradicts the central lesson.**  
   “A wrong one doesn't, whatever the nudge: its gap stays put.”  
   “An answer is right if a good check matches it at every setting you try.”  
   The pull’s incorrect formula passes at the starting setting. Even several successful checks cannot establish correctness everywhere. This is precisely the limitation [Stanford’s notes](https://cs231n.github.io/neural-networks-3/#gradcheck) emphasize.  
   **Rewrite:** “If several sensible nudges give the same measurement and it disagrees with my homework, suspect a mistake. If they agree, try another setting. Passing checks builds confidence, but a bug can still hide.”

2. **P1 — The pull bug has additional hiding places.**  
   “While the mood is exactly 0 those are the same, so the bug hides at the starting setting and shows anywhere else.”  
   The sigmoid’s derivative is symmetric, so the bug also hides when \(b=-2wx\). Try clue 0.5, pull 2, mood −2. The two sigmoid slopes are identical at +1 and −1. A zero clue also hides the bug.  
   **Rewrite:** “Zero mood hides this mistake. So can a zero clue, or two totals equally far from zero on opposite sides. Starting from the original settings, change mood to +1 to expose it.”

3. **P1 — The grey digits can give a false precision estimate.**  
   “Subtracting cancels those, so what moved is known to only about 12 digits.”  
   `sharedDigits` counts matching printed prefixes. Set pull and mood to zero, should to zero, and check mood both ways at \(10^{-12}\). The losses begin 0.250… and 0.249…, sharing just one significant digit. Yet the measured slope is approximately 0.250022 instead of 0.25. The implied 15 reliable digits are wildly optimistic. [Goldberg explains](https://docs.oracle.com/cd/E19957-01/806-3568/ncg_goldberg.html) how subtraction exposes existing rounding errors.  
   **Rewrite:** “Grey shows matching digits. When the difference is tiny, rounding in the two ouches can be large compared with what moved.” Remove the calculated count of reliable digits.

4. **P2 — Define the goal more precisely.**  
   “She worked out by hand how far her ouch moves when each number is nudged.”  
   The learner should test four predicted rates of change using small experiments and judge which calculations are trustworthy, a goal that appears early enough on both desktop and phone. But “how far” suggests an amount rather than a signed rate, and “ouch” is unexplained.  
   **Rewrite:** “Siggy made four predictions about how fast her error (‘ouch’) changes. Nudge one number at a time. Does her error go up or down, and by as much as she predicted?”

5. **P2 — The opening assumes previous knowledge and overloads “answer.”**  
   “Remember my vacuum relay from Pass the Blame?”  
   “answer 1.716”  
   A newcomer sees an answer of 0.86 inside the circle and 1.716 on the homework. Both are legitimate quantities, but their different meanings are crucial.  
   **Rewrite:** “The clue is what I sense. Pull multiplies it and mood adds a starting offset. Those two settings can be learned. The S turns the total into a pounce score between 0 and 1. My target is 0 for stay or 1 for pounce. Ouch is the squared difference. Circles show values. Green numbers show predicted rates of change.”

6. **P2 — The chart shape is presented as universal.**  
   “A right answer makes a valley; a wrong one makes a line that never comes down.”  
   “A both-ways nudge is exact on a parabola at any size.”  
   Checking the answer itself gives no necessary valley because centered differences eliminate the quadratic’s truncation error. Exactness holds in exact arithmetic. At the starting settings, a centered \(10^{-15}\) nudge gave me 1.72085 instead of 1.71630.  
   **Rewrite:** “The mood usually makes a valley. The answer is special. Both ways cancels its bend completely, although tiny nudges can still suffer rounding.”

7. **P2 — Mission 2 gives conflicting success criteria.**  
   “Make a tiny nudge do it too.”  
   This refers back to “probably wrong,” requiring over 1% error. Mission 2 actually accepts over 0.01%. The guide also reveals an otherwise invisible requirement that missions 1–3 exclude zero slopes.  
   **Rewrite:** “For mission 2, use a billionth or smaller and get a gap above 0.01%. Even ‘uncomfortable’ counts. Missions 1–3 need a correct, nonzero slope at your current setting.”

8. **P2 — Explain the percentage before asking learners to interpret it.**  
   “off by 80% · probably wrong”  
   “the bigger of the two”  
   The denominator appears much later. Negative slopes make “bigger” ambiguous, and the written formula omits the code’s both-zero exception.  
   **Rewrite:** “The slopes differ by 0.5014. Divide by the larger size, 0.6268, and you get an 80% gap. Ignore minus signs when comparing sizes. Two zeros count as a match here.”

9. **P2 — Make the chart readable without decoding the guide.**  
   “The big dot is the check you're running.”  
   The screenshot has tiny horizontal labels, no numerical vertical scale and nearly overlapping traces. Learners are subsequently asked to compare steepness without knowing either axis uses multiplicative steps.  
   **Rewrite:** “Each step right makes the nudge ten times smaller. Lower means closer agreement. Orange dashed shows one way. Purple solid shows both ways.” Label the band boundaries numerically and enlarge the labels.

10. **P3 — Give the history its collaborators and distinguish the precision choice.**  
    “The mathematician who made computers agree.”  
    “It's why the numbers in this toy keep about 16 digits.”  
    The [IEEE history](https://ethw.org/Milestones:IEEE_Standard_754_for_Binary_Floating-Point_Arithmetic,_1985) credits Kahan, Jerome Coonen and Harold Stone with the foundational proposal. IEEE 754 provides multiple formats. [JavaScript’s Number specification](https://tc39.es/ecma262/multipage/ecmascript-data-types-and-values.html#sec-ecmascript-language-types-number-type) selects binary64.  
    **Rewrite:** “How William Kahan and colleagues helped computers agree. Their standard describes several ways to store numbers. JavaScript uses one that keeps about 16 significant decimal digits.”
# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to look at a friendship map of a karate club, start with two clues about who is on which side of a split, and figure out which side the other 32 members ended up on.
2. **How sure I am (1–5):** **4**. The big orange "Your goal" sentence makes the overall game pretty clear, even though words like "graph convolution" and "degree normalization" at the bottom sound intimidating.
3. **First thing I would click or touch:** The bright orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   I'm supposed to pick two starting members (one from each side of the karate club split), adjust how much friends' opinions count, and click through rounds so the map guesses which side the other 32 members joined—and then try to beat the three little challenge "jobs" at the bottom.

5. **List every word or sentence that confused you, quoting it.**  
   - `"over-smoothing"`  
   - `"The revealed member of Mr. Hi's club starts at +1, the officer at −1, and everyone else at 0."` (Why +1 and −1 instead of just purple and orange?)  
   - `"Kipf & Welling's GCN"` and `"Average (GraphSAGE)"` (I don't know who Kipf & Welling are or what GCN/GraphSAGE stand for.)  
   - `"darker: a bigger score than the rest (not a probability)"`  
   - `"Positions come from a spring layout and mean nothing; the lines are the data."`  
   - `"A score of 0, or almost nothing next to the biggest, is no guess."`  
   - `"normalizing isn't always better"`  
   - `"With the GCN, slide its one weight from 0.5 to 2. Do any guesses change? Why not? Now try 0: why do all the guesses vanish?"`  
   - `"Each job checks itself as you play. The tour is practice; jobs count from its last step on, or in free play, and stay ticked."` (I wasn't sure when the game actually "started" counting.)  
   - Everything in the `"The science below"` section, especially formulas like `"GCN: hi ← w·(hi/(di+1) + Σj∈N(i) hj/√((di+1)(dj+1)))"` and `"eigenvalues as big as 2, and repeating it 'can therefore lead to numerical instabilities and exploding/vanishing gradients'"`.

6. **In your own words, what did you learn?**  
   If you only know two people's sides in a group, you can guess everyone else's side by letting people's guesses spread to their friends—but if you let it spread for too many rounds, everyone's scores blur together and the side with more friends (John A.) takes over. Also, if someone has a ton of friends, their opinion can drown out quieter people unless you turn their voice down.

7. **What would make you give up and close the page?**  
   Seeing the math formulas, Greek letters, and computer-science names like `"Kipf & Welling's GCN"` or `"GraphSAGE"` right on the buttons, plus the `"More to try"` questions asking me `"why?"` about things like `"normalizing"` and `"0.5 to 2"` when I already feel lost on the math.

8. **One change that would make the goal clearer.**  
   In the `"Three jobs for two clues"` box, tell me plainly *how* to do them (e.g., "Use the dropdowns and the 'How much a friend counts' buttons above to...") and put the `"Kipf & Welling's GCN"` / `"GraphSAGE"` labels in plain English first (like "Turn down popular voices") with the technical name in smaller text.

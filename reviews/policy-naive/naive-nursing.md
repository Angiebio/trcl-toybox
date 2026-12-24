# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to help a cat named Siggy learn which of the four treat jars is the best one by adjusting how big her "nudges" are and pressing **Start** (and then **Step**) so she ends up picking the best jar 90% of the time without getting stuck on a worse one.

2. **How sure I am:** **3 out of 5.** The big orange "Your goal" text and the bright **Start** button make it pretty clear where to begin, and the cat/treat jar theme feels friendly, but words like "nudges," "odds," "90% odds," and "gradient bandit algorithm" make me a little nervous that I'm about to hit some confusing math or rules I don't quite get yet.

3. **First thing I would click or touch:** The bright orange **Start** button on the left.

## After playing

4. **Now, in one sentence: what is the goal?**  
My goal is to adjust Siggy's nudge size and what she compares her treats against so I can see how she learns to pick the best treat jar (moon) 90% of the time without getting stuck on a worse jar, and then use those settings to check off the three challenges at the bottom.

5. **List every word or sentence that confused you, quoting it.**  
- `"In the textbook: policy gradients · the gradient bandit algorithm · REINFORCE · a baseline"`
- `"lean 0.00"` (I didn't immediately get how "lean" is different from the percentage bar above it.)
- `"step size, α"`
- `"the greedy rule"` / `"benefit-of-the-doubt kitten"` (It feels like I'm supposed to already know what these mean from Toy 11.1.)
- `"each nudge points toward more pay, and that is the whole idea of a policy gradient, the same idea as Ronald Williams's REINFORCE (1992)"`
- `"a stochastic gradient-ascent step"`
- `"softmax (Toy 1.5), also called a Gibbs or Boltzmann distribution"`
- `"action preference, H (a score or logit)"`
- `"regret (strictly, pseudo-regret)"`
- `"premature convergence; “committal” behavior"`
- `"oddsj = eleanj ÷ (elean1 + elean2 + elean3 + elean4)"` and `"leanJ ← leanJ + α × surprise × (1 − oddsJ)"` (Seeing `e` and arrows like `←` makes my brain freeze.)
- `"REward Increment = Nonnegative Factor × Offset Reinforcement × Characteristic Eligibility"`

6. **In your own words, what did you learn?**  
I learned that instead of keeping a score for how good each jar is, Siggy keeps track of how likely she is to pick each jar and adjusts those chances after every try based on whether the treat was better or worse than what she's used to getting. Comparing against "her usual" keeps her from overreacting to one lucky or unlucky dip—if her nudges are too big, she jumps to conclusions and gets stuck on a worse jar, and if they're too small, she takes forever to decide.

7. **What would make you give up and close the page?**  
If I scrolled down past the "Three things to find" section and hit the wall of textbook terms, formulas with `e` and Greek letters, and the JavaScript code block, I'd feel like I'm in way over my head and close the tab. Also, having to remember rules from "Toy 11.1" (`"greedy"`, `"benefit of the doubt"`) without a quick reminder makes me feel like I missed a prerequisite.

8. **One change that would make the goal clearer.**  
Put a short, plain-English "What you're trying to do" box right above the **Three things to find** checklist—or connect the **Start** button's goal directly to those three checkboxes—so I know from the beginning that the main point is testing different nudge sizes to solve those three puzzles, and that the math and code below are totally optional.

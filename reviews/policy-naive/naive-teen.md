# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / what's the goal:**
I think I'm supposed to help this cat named Siggy figure out which of the four treat jars (fish, star, moon, or heart) is the best one, by choosing how big her "nudges" are and pressing Start so she gets a 90% chance of picking the right jar without getting stuck on a bad one.

2. **How sure am I (1 to 5):**
**3** — The "Your goal" part makes sense (get Siggy to pick the best treat jar), and there's a big orange **Start** button, plus a little game for me and Grandpa to guess which jar she'll pick. But I don't really know what "nudges" or "comparing with her usual" means yet, and I don't see where the "Step" button is or what the bottom boxes do without scrolling.

3. **First thing I would click or touch:**
The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
You're supposed to mess with Siggy's "nudge size" slider and her "compare with her usual" checkbox to see how fast she learns to pick the best treat jar (the moon one) 90% of the time without getting tricked into sticking with a worse jar, and then test it on 200 kittens to beat the three little challenges.

**5. List every word or sentence that confused you, quoting it.**
- `"policy gradients · the gradient bandit algorithm · REINFORCE · a baseline"` — No idea what any of this means.
- `"lean 0.00"` — I get that it's a number under the bar, but I don't know what "lean" is supposed to be or how it's different from the percentage.
- `"Behind the lids: once her first dip sets her usual, this line works out what her next nudge would be on average, over every way that dip could go."` — I read this three times and still don't get what "every way that dip could go" means.
- `"Here “odds” means the everyday chance of picking a jar, adding up to 100%, not the statistician's odds ratio."` — I didn't even know there was a "statistician's odds ratio," so this just made me more confused.
- `"every benefit-of-the-doubt kitten ended favoring the moon jar; and over a short summer of just 100 dips, the greedy rule does better than I do."` — What is a "benefit-of-the-doubt kitten" or "the greedy rule"? I guess that's from Toy 11.1, which I didn't play.
- `"4 points just for dipping"` — Why would you get 4 points just for dipping if you didn't get a treat?
- `"the exact next nudge"` / `"regret (strictly, pseudo-regret)"` / `"a stochastic gradient-ascent step"` / `"softmax"` — All of the math/textbook stuff at the bottom feels like a college textbook.

**6. In your own words, what did you learn?**
I learned that Siggy doesn't keep track of how good each jar is—she just has a "feeling" (or lean) for each one, and every time she gets a treat, she nudges her feeling up if it was better than what she's used to. If her nudges are too big, she gets too excited about a lucky bad jar and gets stuck on it. If she compares each treat to her "usual" instead of zero, her nudges don't jump around as wildly, so she's way less likely to get stuck on the wrong jar.

**7. What would make you give up and close the page?**
The giant wall of college-level text and math formulas after the "Three things to find" section. Also, when Siggy's tour starts talking about "Toy 11.1" and "benefit-of-the-doubt" and "greedy rule" like I already played it, it feels like I'm missing half the story.

**8. One change that would make the goal clearer.**
Put the **"Three things to find"** checklist right near the top (or right next to the **Run 200 kittens** button) instead of hiding it way down the page, so you immediately know what you're actually trying to beat when you're messing with the slider.

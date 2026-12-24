# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:** I'm supposed to help a cat named Siggy get as many treats as possible by tapping four different treat jars to figure out which jar gives treats the most often.
2. **How sure I am (1 to 5):** 4 — the "Your goal" part and the "Start" button make the game pretty clear, though the paragraph underneath about "multi-armed bandit" and "reinforcement learning" sounds a bit confusing.
3. **First thing I would click or touch:** The orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
You're testing three different ways for Siggy (and 200 other kittens) to pick between four treat jars—Greedy, Curious, and Benefit of the Doubt—to see which way wastes the fewest treats over time, and then trying to beat three little challenges at the bottom.

---

**5. List every word or sentence that confused you, quoting it.**
- `"multi-armed bandit, and it's the simplest piece of reinforcement learning"`
- `"Missed treats, worked out from the hidden chances (so they show once the lids are lifted), add up what each dip into a worse jar costs on average."` (Why does it say "0.15 of a treat" when you can't get 0.15 of a treat?)
- `"the heart jar instead of the moon jar adds 0.15 of a treat."`
- `"the average plus a bonus for jars tried less (UCB1)."` (What is UCB1?)
- `"CURIOSITY · how often she picks a random jar (exploration rate, ε)"` (What is that weird `ε` symbol?)
- `"The last stretch counts missed treats over the summer's final tenth, as a rate per 1,000 dips: what each rule still pays once it has had time to learn."`
- `"Choose Curious, move the dial, pick 1,000 dips and press Run 200 kittens: can you get their average missed treats below 40?"` (Why is 1,000 dips called "A short summer"?)
- `"missed treats | regret"` (in the table)
- `"a kitten | one run (one random seed)"`
- `"averagej + √(2 ln n ÷ nj)"` (and the whole "The formulas" / "Which rule is best? It depends" section—stuff like `pseudo-regret`, `logarithm`, `suboptimal actions`, `neural network`, `Monte Carlo tree search`).

---

**6. In your own words, what did you learn?**
If you only ever stick with whatever jar worked best the very first time (Greedy), you can get tricked by bad luck and miss out on a way better jar. If you keep checking random jars forever (Curious), you waste treats checking bad jars even after you already know they're bad. The third one (Benefit of the Doubt) is smarter because it gives a little bonus to jars you haven't tried much yet, so it checks them out early on and then settles down on the best one.

---

**7. What would make you give up and close the page?**
- Having to read huge walls of text, especially when it starts talking about "0.15 of a treat" and "average missed treats" instead of just counting how many treats the cat actually got.
- When the "Siggy says" box tells me to press `"Run 200 kittens"`, but the button isn't even on the screen—I have to scroll down past the controls to find it.
- Seeing math formulas like `√(2 ln n ÷ nj)` and textbook citations—it makes me feel like I accidentally clicked on my grandpa's college homework instead of a cat game.

---

**8. One change that would make the goal clearer.**
Put the **"Three things to find"** checklist (or a super simple "Your mission: beat these 3 challenges") right near the top—or at least tell me upfront that I'm trying to compare the three strategies to waste the fewest treats, instead of making it sound like I'm just tapping jars to feed one cat.

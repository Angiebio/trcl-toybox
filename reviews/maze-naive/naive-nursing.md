# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do / the goal:** I'm supposed to help this little cat, Siggy, figure out how to find a big bowl of treats in a room by trial and error—avoiding the scary vacuum—using some dials to see how she learns.
2. **How sure I am (1 to 5):** **4**. The big orange "Your goal" sentence makes it pretty clear what the point is, even though words like "Q-learning" and "Aggarwal §11.3, 11.5" sound a little intimidating and mathy.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
The goal is to adjust Siggy's three dials—exploring, patience, and learning rate—and run her through trips in the room so she learns how to reach the big bowl of treats (or the door treat, depending on the challenge) on her own, and to complete the three "Three things to teach her" challenges.

---

**5. List every word or sentence that confused you, quoting it.**
* **Greek letters and math symbols:** `"exploration rate, ε"`, `"discount, γ"`, `"learning rate (α)"`, `"Q-value"`, `"Q(s, a) ← (1 − α) · Q(s, a) + α · [ r + γ · max Q(s′, ·) ]"`, `"10 × γ⁵"`.
* **Technical/textbook jargon:** `"off-policy learning"`, `"stochastic transitions"`, `"the greedy policy"`, `"episodic"` / `"an episode"`, `"value iteration, Richard Bellman's dynamic programming"`, `"convolutional neural network"`, `"converges to the optimum action-values with probability 1"`, `"SARSA"`.
* **Confusing sentences/instructions:**
  * `"At 1, I replace the old guess completely with the newest news, so a single surprising slide can flip a square's arrow, and on a slippery floor that keeps happening."` (It's hard to picture what "replacing a guess with news" means when I'm just looking at triangles and arrows.)
  * `"On the mopped floor with patience at 0.95, the exact answer key goes the long way, up and around the vacuum (8 moves instead of 6). Can you get her to learn that?"` (I don't know what "the exact answer key" means here.)
  * `"Old guesses only change when she tries those moves again."`
  * `"The hatched squares are cut off behind the treat and the vacuum, so she can never reach them."` (I had to look closely at the picture to realize "hatched" meant the diagonal-striped squares.)
  * `"the 20-trip count starts after 20 trips on the mopped floor"`

---

**6. In your own words, what did you learn?**
I learned that Siggy doesn't actually have a map of the room in her head—she just keeps a score for every direction (up, down, left, right) on every square based on whether it led her closer to a treat or into the scary vacuum. If she never explores randomly, she gets stuck going for the small treat near the door and never finds the big bowl. If she's impatient, she'd rather grab the quick small treat than wait for the big bowl. And if the floor is slippery (mopped), turning her learning rate down keeps her from overreacting to one unlucky slide.

---

**7. What would make you give up and close the page?**
* Seeing the big wall of math formulas, Greek letters (`ε`, `γ`, `α`), and JavaScript code if I scrolled down too far—it immediately makes me feel like I'm in the wrong class.
* Getting stuck on the "Three things to teach her" challenges (especially #3, `"fewer than 10 arrow changes in all over her last 20 trips"`) without knowing if I'm supposed to change the dials *during* the trips or *before* I click Fast-forward.
* Watching the triangles change colors and arrows flip around without really understanding *why* they're flipping.

---

**8. One change that would make the goal clearer.**
Put the **"Three things to teach her"** checklist right at the top or next to the maze (or clearly tell me at the start: *"First, follow Siggy's 7-step tour to see how the dials work. Then, use what you learned to complete the 3 challenges below"*), so I know from the beginning that the tour is practice and the 3 challenges are the actual goal.

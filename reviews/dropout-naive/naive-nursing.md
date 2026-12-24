# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to play a little game where I help a cat named Siggy practice guessing how far a toy mouse will slide, while turning some of her "whiskers" off to see if that helps her guess better on new tries.
2. **How sure I am (1–5):** **3.** The cat-and-mouse story makes sense, and the big orange **Start** button makes it obvious where to begin, but words like "helper neurons," "small network," "dropout," "keep probability," and that scatter-plot graph at the bottom make me a little nervous that this is going to turn into complicated math or coding.
3. **First thing I would click or touch:** The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   The goal is to see how turning off some of Siggy's "whiskers" at random during practice (called dropout) stops her from just memorizing the practice tries and helps her guess better on new mouse slides—and to find out when that trick helps and when it makes things worse.

5. **List every word or sentence that confused you, quoting it.**
   * `"helper neurons in a small network"`
   * `"half each squared miss, averaged"`
   * `"Using every whisker with no extra scaling is the same as averaging all 256 teams, each weighted by how likely it was."`
   * `"Here that's exact, because my guess is a plain sum of what my whiskers send and nothing bends after them. Without the 1.25, the teams' average would give my whiskers only 0.8 of their share."`
   * `"When something bends after the dropped layer (more S-shaped layers, or an S on the final answer), the full network is only an approximation to that average. It works well in practice, but there's no general proof it's close."`
   * `"In free play, switch the scaling to the 2014 paper's way and practice again."`
   * `"Careful: the more settings you try against the same 40 new slides, the more they become check slides, and the best score you find flatters a little."`
   * The whole `"ON THE BENCH / SYMBOL / IN THE TEXTBOOKS"` table (`"hⱼ"`, `"rⱼ = 1 or 0"`, `"1 − p"`, `"hⱼ · rⱼ / p"`, `"co-adaptation"`, `"model averaging (the weight scaling inference rule)"`).
   * All of `"The science below · optional"` and `"Peek at the code"` (especially `"c + Σ vⱼ · rⱼ · hⱼ / p"`, `"softmax output"`, `"Bayesian neural networks"`, `"generalization error"`).

6. **In your own words, what did you learn?**
   When Siggy practices with all her whiskers on, she tries too hard to hit every single practice dot—even the random bumps—so her guess line gets super wiggly and does worse on new slides. When you turn some whiskers off at random during practice, no single whisker can rely on another one to fix its mistakes, so the line stays smoother and usually does better on new slides. But if you turn off too many whiskers, or give her lots of practice slides, it doesn't help anymore.

7. **What would make you give up and close the page?**
   Running into Step 6 (`"256 teams in one"`), where it suddenly talks about `"1.25"`, `"0.8 of their share"`, `"dropped layer"`, and `"more S-shaped layers, or an S on the final answer"`—it feels like I missed a whole math lecture. Also, scrolling down past the game and seeing formulas like `c + Σ vⱼ · rⱼ · hⱼ / p` and a giant wall of JavaScript code makes me feel like this page wasn't actually meant for someone like me.

8. **One change that would make the goal clearer.**
   Keep Step 6 focused on the simple idea—that practicing with different random groups of whiskers is like getting a bunch of different opinions and averaging them—and move all the `"1.25"`, `"0.8"`, and `"S-shaped layers"` talk down into the optional `"The science below"` section.

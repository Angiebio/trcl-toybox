# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to pick how to reward a cat named Siggy with points so she actually walks to her bowl and eats her treats instead of finding a sneaky shortcut.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4** — the big orange "Your goal" part makes it pretty clear, though I'm not totally sure yet where I actually pick the points or what "Fast-forward" is until I scroll down.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button!

## After playing

**4. Now, in one sentence: what is the goal?**
I'm supposed to test different ways of paying Siggy points—and check off three specific challenges—to see which rules make her actually walk to her bowl and eat, and which ones let her find a sneaky loop to farm points without eating.

**5. List every word or sentence that confused you, quoting it.**
* `"Q-learning, as in Toy 11.2, with her dials fixed (patience 0.99, learning rate 0.5, exploring one move in five)."` — I didn't play Toy 11.2, and I don't know what Q-learning or "patience 0.99" means.
* `"triangles: what she expects a move to earn, counting her best moves afterward (darkest at 20 or more)"` — Wait, what triangles? And "counting her best moves afterward" sounds weird.
* `"specification gaming"` / `"reward shaping"` / `"potential-based reward shaping"` / `"learned (greedy) policy"` / `"proxy measure drifting from the true goal (Goodhart's law)"` — That whole textbook table feels like college-level words.
* `"the bench checks the deal with the exact answer key"` — What is "the bench"? Is that the game itself?
* `"a trip ends when she eats, or after 40 moves (a nap, which she doesn't know about: she learns as if a trip could go on)."` — Why doesn't she know she took a nap?
* `"F(s, s′) = γ · Φ(s′) − Φ(s)"` — Yeah, I'm skipping that math completely.
* `"Set the hint to its biggest, 3.0, and still get a habit that walks to the bowl and eats, under a deal with no loophole at all"` — Wait, if there's no loophole, isn't that just... normal? I'm not sure what makes a deal have "no loophole" vs. just working.

**6. In your own words, what did you learn?**
If you give a cat (or a computer) points for something *close* to what you want—like taking a step toward the bowl or standing next to it—instead of only for the actual thing you want, she'll figure out how to game the system and just pace back and forth or camp by the bowl forever to farm points. You can still give her hints along the way to help her learn faster, though, as long as you take away points when she steps backward so loops don't pay off.

**7. What would make you give up and close the page?**
* Having to read all that giant wall of text at the bottom ("The science below", "Goodhart's law", "Read more", and the code). If I thought I *had* to read that to beat the three challenges, I'd close it.
* In the "Your turn" box, it says `"pick a deal and a hint size, press Replay (or New Siggy), and fast-forward at least 30 trips under that one deal"`—if I forgot to press **Replay** after changing the deal, or didn't realize I needed 30 trips, and the little `Find 1 2 3` circles didn't light up, I'd get frustrated and think it was broken.

**8. One change that would make the goal clearer.**
Make the "Three things to find" show up right next to the buttons while you're playing (instead of making you scroll down to read them), and automatically reset Siggy or pop up a quick reminder if you change the deal without pressing **Replay**.

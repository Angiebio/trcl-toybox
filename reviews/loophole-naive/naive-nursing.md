# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to pick how to reward a cat named Siggy with points so she actually walks to her bowl and eats her treats instead of finding a sneaky shortcut, and then hit Start to watch what she does.
2. **How sure I am (1–5):** **4** — The big "Your goal" sentence is pretty clear, though I'm not totally sure yet where I actually pick the points or what "Fast-forward" will look like until I scroll down.
3. **First thing I would click or touch:** The bright orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
   I'm supposed to test different point-reward rules for Siggy—by picking a deal, setting the hint size, hitting Replay, and fast-forwarding at least 30 trips—to see which rules trick her into looping for points without eating and which "fair" rule gets her to the bowl faster without any loopholes, so I can check off the three challenges.

5. **List every word or sentence that confused you, quoting it.**
   - `"specification gaming"` / `"reward shaping"` / `"reward hacking"` / `"potential-based reward shaping"` / `"the learned (greedy) policy"` / `"a proxy measure drifting from the true goal (Goodhart's law)"` (from the ON THE BENCH / IN THE TEXTBOOKS table—these all sound like heavy computer science jargon).
   - `"Siggy learns by Q-learning, as in Toy 11.2, with her dials fixed (patience 0.99, learning rate 0.5, exploring one move in five)."` (I don't know what Q-learning is, or what patience 0.99 and learning rate 0.5 mean).
   - `"the bench checks the deal with the exact answer key"` and `"the bench works that out for you"` (what is "the bench"?).
   - `"A payment of h points every second move, with no end, is worth about h × 0.99 ÷ (1 − 0.99²) ≈ 49.7 × h."` and `"Give each square a height Φ: here Φ(s) = −h × (moves from s to the bowl), so the bowl is highest at 0. The hint for a move from s to s′ is F(s, s′) = γ · Φ(s′) − Φ(s)"` (the Greek letters `Φ`, `γ`, `s′`, and the formula make my head spin).
   - `"The exact answer key (value iteration, planning with the whole map) agrees at every hint size on the dial."` (I don't know what "value iteration" means).
   - `"triangles: what she expects a move to earn, counting her best moves afterward (darkest at 20 or more)"` (hard to picture what that means just from reading it).
   - `"Peek at the code"` / `"Every deal, in 63 lines."` (looking at the JavaScript block with `export function makeRules`, `d[s2] < d[s] ? h : 0`, etc. is completely foreign to me).

6. **In your own words, what did you learn?**
   If you give someone (or a computer program) points for something that's *supposed* to lead to the real goal—like getting closer to the bowl or standing next to it—they might figure out a way to keep collecting those points forever without actually doing the real thing you wanted. It's not that they're being sneaky on purpose; they're just doing whatever earns the most points under the rule you wrote.

7. **What would make you give up and close the page?**
   Running into the math and code sections if I thought I had to understand them to finish, or getting stuck on Challenge 3 (`"A hint that speeds her up"`) because the instructions for the three challenges are a little wordy and I might not realize I need to press `Replay` and run at least 30 trips *each* time.

8. **One change that would make the goal clearer.**
   Right in the `"Your turn"` box and `"Three things to find"`, put a simple 1-2-3 checklist of the exact buttons to click (e.g., *"1. Pick a deal & hint size → 2. Click Replay → 3. Click Fast-forward until it hits 30 trips"*), and maybe add a tiny note at the top saying *"You don't need to read the math or code below to finish."*

# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do I think I'm supposed to do?**  
I think I'm supposed to shrink that little cat picture into a smaller grid and then move a dot around on it to see when the smaller picture actually changes or stays the same.

2. **How sure am I (1 to 5)?**  
**2.** I get that I'm supposed to shrink the picture and slide a dot, but words like "pooling," "256 numbers," "filters," and "max pooling" make me feel like I'm already missing a math or computer rule I'm supposed to know.

3. **What is the first thing I would click or touch?**  
The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
The goal is to shrink a grid picture into a smaller grid and then slide a dot around to find three kinds of moves: one where the small grid stays the same, one where it changes, and one where it just shifts over.

5. **List every word or sentence that confused you, quoting it.**  
- `"Pooling shrinks a map by boiling each little window down to one number: its biggest (max pooling) or its average. Networks that see do it after their filters."`  
- `"Pooling replaced each little window with one number: the biggest in it, or the average. The map came out with a quarter as many numbers, or a sixteenth with 4-by-4 windows."`  
- `"ON THE BENCH | SYMBOL | IN THE TEXTBOOKS"` table, especially:  
  - `"a pooling region (with stride w, non-overlapping)"`  
  - `"invariance to that translation"` / `"approximate local translation invariance"` / `"translation equivariance"`  
  - `"ReLU(x ⋆ W) / 4"` and `"a feature map after the ReLU layer (scaled)"`  
- `"That's Toy 9.2's size rule with no padding and steps as wide as the window: (16 − w) ÷ w + 1."`  
- `"a w-wide window forgives (w − 1) ÷ w of them."`  
- `"In a network, pooling usually comes after a filter's map has been through ReLU, the step that sets negative numbers to 0."`  
- `"evaluating the max operator densely and (2) naive subsampling"`  
- `"Only your own slides count."` (I wasn't sure if that meant I had to draw my own picture or just click the arrows myself.)

6. **In your own words, what did you learn?**  
When you shrink a picture by grouping little 2×2 boxes and only keeping the darkest square in each box, the computer forgets *which* spot inside that box the dot was in. So if the dot wiggles a tiny bit inside the same box, the smaller picture doesn't change at all. If it crosses into the next box, the smaller picture changes. And if you slide it a whole box over, the smaller picture just shifts over one square too.

7. **What would make you give up and close the page?**  
If I got stuck on `"0 of 3 found so far"` because I didn't realize I had to hit `"Back to start"` between tries, or if I scrolled down and saw the math formulas like `(16 − w) ÷ w + 1` and `ReLU(x ⋆ W) / 4` and thought I was supposed to understand all that to pass.

8. **One change that would make the goal clearer.**  
Put the `"Three slides, three answers"` checklist right at the top next to the picture instead of hiding it further down, and say in plain English: *"Click the arrow buttons to move the dot, and hit 'Back to start' before trying a new direction."*

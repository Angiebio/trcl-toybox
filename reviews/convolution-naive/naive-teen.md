# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What you're supposed to do / the goal:** I think I'm supposed to pick 9 numbers for a little 3x3 box that slides over the pixelated cat picture so it lights up the vertical lines on the sides of her face and leaves her horizontal whiskers blank.
2. **How sure you are (1 to 5):** **4** — the "Your goal" sentence and the two little cat pictures on the right make it pretty clear what the target is, though I don't know yet what numbers to type or where the "Slide" button is.
3. **First thing you would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   I need to use the `-` and `+` buttons to change the 9 numbers in the 3x3 box so that it first lights up only the up-and-down lines on Siggy's face (and scores 0 on flat ink and side-to-side lines), and then change the numbers again to do the opposite and light up only her side-to-side whiskers.

5. **List every word or sentence that confused you, quoting it.**
   - `"convolutional neural networks"` (and `"Strictly, this is cross-correlation."`) — sounds like college math words.
   - `"the kernel's weights"` — I don't know what a kernel or a weight is here.
   - `"a dot product"` / `"a dot product over the receptive field"` — no idea what "receptive field" means.
   - `"Each total also gets a bias added and goes through an activation, often ReLU, which keeps the orange side and turns the lilac to 0."` — "bias," "activation," and "ReLU" all lost me.
   - `"The window fits at 16 spots on each test square. The number shown is the one farthest from 0, sign and all; a test square is blank only if all 16 are 0."` — "sign and all" and why there are 16 spots on a test square was confusing until I looked closely.
   - `"Tap the map square centered on each line and compare the nine squares under the window."` — wait, I can tap the map squares? I didn't know that!

6. **In your own words, what did you learn?**  
   The 3x3 box of numbers slides over every spot on the picture, multiplies each pixel (0 for blank paper, 1 for ink) by the number on top of it, and adds them up to make one square on the new "map" picture (orange if it's above 0, lilac if it's below 0, blank if it's 0). If you make each row add up to 0, it ignores side-to-side lines, and if you flip it on its side so the columns add up to 0, it ignores up-and-down lines and catches whiskers instead.

7. **What would make you give up and close the page?**  
   Getting stuck on `"0 of 2 found so far"` because I'm just randomly tapping `-` and `+` on the 9 numbers without knowing *why* it's still failing—or scrolling down past the game and seeing all the big math formulas (`map[r][c] = Σᵢ Σⱼ...`) and textbook names and thinking "okay, this is actually homework, not a game."

8. **One change that would make the goal clearer.**  
   Put a quick, visual hint right next to the 3x3 number box—like showing the row totals and column totals live as you tap `-` and `+`, so you can *see* when a row or column hits 0 instead of guessing in the dark.

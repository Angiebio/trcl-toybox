# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. I'm supposed to help this cat named Siggy check her math homework by nudging some numbers and seeing if her four answers are right or wrong.
2. **4** — The big orange "Your goal" text makes it pretty clear what we're doing, even though words like "backpropagation" and "ouch" sound a little weird.
3. The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
   You’re trying to test Siggy’s four homework answers by nudging the numbers a tiny bit (not too big and not too small) and seeing which ones actually match what the computer measures, so you can grade her homework right or wrong.

5. **List every word or sentence that confused you, quoting it.**  
   - `"gradient checking"` / `"backpropagation"`  
   - `"The valley has no bottom: the problem isn't the nudge, it's my working."` (Calling the chart a "valley" when it's a flat line at the top was confusing at first.)  
   - `"S of total"`  
   - `"clue x, it wiggles"` / `"pull w"` / `"mood b"` / `"should y"` (I don't really get why they're called clue, pull, mood, and should, or what `w × x` and `(answer − y)²` have to do with a cat's homework.)  
   - `"measured slope"`  
   - `"probably wrong"` / `"uncomfortable"` / `"too far for a smooth curve"` / `"happy"` (Weird labels for how close a number is.)  
   - `"1 part in 100"` / `"1 part in 10,000"` / `"1 part in a billion"` (Hard to picture compared to percentages like "off by 80%".)  
   - `"Both ways cancels most of the bend"`  
   - `"the relay's curve isn't a straight line"`  
   - `"A both-ways nudge is exact on a parabola at any size"`  
   - `"relative error"`, `"finite difference"`, `"analytic gradient"`, `"truncation error"`, `"catastrophic cancellation"`, `"IEEE 754 binary64"` (All the stuff in the table and "The science below" section.)

6. **In your own words, what did you learn?**  
   If you want to check if someone's math is right by nudging a number a little bit and seeing how much the final answer changes, the size of the nudge matters a lot. If the nudge is too big, the curve bends and messes up the check. If the nudge is too small, the computer runs out of digits (it only keeps about 16) and subtracting two almost-identical numbers leaves just rounding noise. Nudging both up and down ("both ways") works way better, and you also have to test different settings because a mistake can hide when a number like `mood` is set to 0.

7. **What would make you give up and close the page?**  
   If I got stuck on **Mission 4 ("Grade the homework")** where it says *"a bug can hide at one setting and show at another"*—because there are so many sliders and numbers (`clue`, `pull`, `mood`, `Nudge by`, `One way` vs `Both ways`), and if I didn't know which slider to move or what "happy" vs "off by 80%" meant for each one, I'd just feel lost and close it. Also, scrolling down past the game and seeing all the giant textbook words like `∂L/∂w` and `IEEE 754` makes it feel like a college math class instead of a game.

8. **One change that would make the goal clearer.**  
   Put **SIGGY'S HOMEWORK** (the four answers with checkboxes or right/wrong buttons) right at the top or next to the sliders so you can actually see the homework sheet you're supposed to be grading while you test each one, instead of just seeing one number at a time.

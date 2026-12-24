# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What do you think you are supposed to do on this page? What's the goal?**
   I'm supposed to click little squares on a handwritten number to change it just enough to trick a computer into reading it as the wrong number (and being 90% sure of that wrong answer), while still making it look like the original number to a human.

2. **How sure are you, from 1 (no idea) to 5 (totally clear)?**
   **4.** The "Your goal" sentence and the little picture on the right showing a `6` turning into an `8` with one square changed make the main idea pretty clear, even though words like "share," "network," and "fast gradient sign method" sound a little intimidating.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button.

## After playing

**4. Now, in one sentence: what is the goal?**
You're trying to click as few squares as possible (4 or fewer) on a handwritten number to trick the computer into being 90% sure it's the wrong number, while it still looks like the original number to a human.

**5. List every word or sentence that confused you, quoting it.**
*   *"a share is a score, not a promise"* — I don't really get the difference between a score and a percentage chance here.
*   *"the gradient points to where it's most sensitive"* / *"the gradient nudges most squares, each by up to the push"* — I don't know what a "gradient" is.
*   *"an L₀ distance"* and *"capped by an L∞ distance ε"* — The math symbols (`L₀`, `L∞`, `ε`) made me tune out immediately.
*   *"a softmax output (a score, not a calibrated probability)"* — None of those words mean anything to me.
*   *"32 hidden signals"* and *"pulls that never change once it's trained"* — I don't know what a hidden signal or a pull is.
*   *"The gradient estimates, for each square, which way a tiny change would raise the reader's penalty for the right answer (its loss)."* — "Penalty for the right answer (its loss)" sounds backwards and confusing.
*   *"Ticks for Your turn come only from your own taps."* — I had to read this twice to realize "ticks" meant checkmarks, and "pushes don't tick anything" meant using the slider doesn't count toward my 3 goals.
*   *"a square that was already full or blank has just those two"* — A little clunky to picture until I actually clicked one.

**6. In your own words, what did you learn?**
I learned that computer programs that read handwriting or photos aren't actually "seeing" the way people do—they're just adding up numbers from little squares. Because of that, you can change just one or two tiny squares and make the computer 90% sure a `5` is an `8`, even when any person would still say it's a `5`. I also learned there's a math shortcut ("the push") that nudges a bunch of squares a tiny bit all at once to fool the computer, which is how people can trick big photos without humans even noticing.

**7. What would make you give up and close the page?**
*   Scrolling down into the **"The science below"** and **"Peek at the code"** sections—seeing `ε · sign(gradient...)`, `ReLU`, and JavaScript code makes it feel like I accidentally wandered into a computer science textbook.
*   Getting stuck on **Challenge #3 ("Match a record")** if I couldn't figure out which 2 or 3 squares to click, because it says *"The record panel shows each digit's number"* and I'd have to hunt around to find where that panel is.
*   Using the **"Push"** slider and wondering why my `0 of 3` checklist isn't checking off, until I read the fine print saying pushes don't count.

**8. One change that would make the goal clearer.**
Right next to the **0 of 3** checklist (or inside the "Try this" box), put a simple one-line note in plain English like: *"Click squares yourself to check off these 3 goals (4 squares or fewer)—the Push slider is just for exploring and won't count."*

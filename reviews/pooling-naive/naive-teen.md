# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What's the goal?**
   I'm supposed to shrink that pixelated cat picture down into a smaller, blockier version, and then move a little dot around to see when the smaller picture actually notices the dot moving versus when it doesn't care.

2. **How sure are you (1 to 5)?**
   **3.** I get the basic idea from the "Your goal" part and the cat picture on the right, but words like "pooling," "256 numbers," and "max pooling" sound like math homework, so I'm not totally sure what I'm actually going to be doing until I press Start.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button!

## After playing

**4. Now, in one sentence: what is the goal?**
I'm trying to slide a dot around on a grid to find three kinds of moves: one that the smaller, shrunk-down grid completely ignores, one that makes the smaller grid change, and one big move that slides the whole thing over by one square.

**5. List every word or sentence that confused you, quoting it.**
* "Networks that see do it after their filters."
* "Each row compares the small map now with the starting one, and so does the tracker, so press “Back to start” before trying another direction (and the same arrow twice for a whole window)." (Wait—what does "each row" mean? And why do I have to press Back to start every time?)
* "without pushing any ink off the edge"
* "Does average pooling forgive the same one-square slides of the dot as max pooling? Why?"
* "Pool Siggy's edges with 4-by-4 windows. Which windows still say “there's an edge in here”?"
* "ReLU(x ⋆ W) / 4" and "a feature map after the ReLU layer (scaled)"
* "invariance to that translation", "approximate local translation invariance", "translation equivariance" (from the table—that's way too much textbook math)

**6. In your own words, what did you learn?**
When you shrink a picture down by grouping squares into little 2×2 boxes and only keeping the biggest number in each box, the small picture forgets *where* inside the box the dot was. So if you wiggle the dot inside its own box, the small picture doesn't change at all. If you push it across the line into the next box, the small picture notices. And if you push it two squares (a whole box over), the whole small picture just shifts over one square.

**7. What would make you give up and close the page?**
* Having to press **"Back to start"** every single time I want to test a new direction, especially when I'm just trying to tap arrows on a tablet.
* Scrolling past the game and hitting a giant wall of textbook math words like *translation equivariance*, *ReLU*, and *subsampling*—it makes me feel like I accidentally opened a college textbook instead of a game.
* The "More to try" questions—they sound like a pop quiz with no way to check if I got them right.

**8. One change that would make the goal clearer.**
Make the "Found: forgiven / noticed / a whole window (0 of 3)" tracker right under the grid actually explain what to do when you tap it (or auto-reset for you), instead of hiding the instructions way down the page under "Try this."

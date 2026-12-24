# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I think I'm supposed to pick nine numbers for a little 3-by-3 box so that when it moves across the cat's picture, it highlights the vertical lines on the sides of her face without highlighting her horizontal whiskers.
2. **How sure I am (1–5):** **3** — The goal ("light these up" vs. "leave these blank") is pretty clear visually, and I can see I'm supposed to press **Start**, but "nine numbers," "3-by-3 filter," and "convolutional neural networks" sound like math/computer stuff I don't know how to do yet, so I'm not sure *how* I'm actually going to pick the right numbers.
3. **First thing I would click or touch:** The big orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**
I'm supposed to click the `+` and `−` buttons on the 3-by-3 grid of nine numbers to make two different "finders" by hand: one that lights up (in orange or lilac) on up-and-down lines while staying at 0 on flat ink and side-to-side lines, and a second one that does the opposite for her whiskers.

5. **List every word or sentence that confused you, quoting it.**
- `"THE FILTER · nine numbers, -4 to 4 (the kernel's weights)"` — I don't know what a "kernel" or "weights" are.
- `"The window fits at 16 spots on each test square. The number shown is the one farthest from 0, sign and all; a test square is blank only if all 16 are 0."` — "16 spots," "farthest from 0, sign and all," and "test square" feel like a math riddle.
- `"ONE SPOT, UP CLOSE · picture square × filter number, then add (a dot product)"` — "dot product" sounds like advanced math.
- `"Make an up-and-down finder that turns its left edge orange and its right edge lilac."` — I don't understand how changing numbers makes one side orange and the other lilac.
- `"Each total also gets a bias added and goes through an activation, often ReLU, which keeps the orange side and turns the lilac to 0."` — "bias," "activation," and "ReLU" mean nothing to me.
- `"convolution (strictly, cross-correlation)"` and `"weight sharing (parameter sharing)"` — Pure computer/math jargon.
- `"A hint: try turning your up-and-down filter on its side, so its rows become its columns."` — I can't picture how to "turn" a grid of numbers on its side just by clicking `+` and `−`.

6. **In your own words, what did you learn?**
I learned that computers "see" a picture by sliding a tiny 3-by-3 box of numbers across it, multiplying each pixel (0 for blank paper, 1 for ink) by the number in the box, and adding them up to color a new picture (orange for positive, lilac for negative, blank for 0). If you pick the right numbers, the box can ignore flat areas or sideways lines and only light up on up-and-down lines—and in real AI, the computer figures out those numbers on its own instead of someone clicking `+` and `−` by hand.

7. **What would make you give up and close the page?**
Getting stuck on `0 of 2 found so far.` in the "Two finders, by hand" section without knowing *why* my numbers aren't working—especially when I'm just randomly clicking `+` and `−` and the page starts talking about "dot product," "kernel's weights," and "farthest from 0, sign and all."

8. **One change that would make the goal clearer.**
Right next to the `+`/`−` filter box, show a simple live example or a one-click "see why this works" hint that says something like: *"To ignore a flat line going across, make each row add up to 0"*—instead of hiding that explanation way down at the bottom under `"The science below · optional"`.

# naive reader (nursing) · gemini-4-hydrogen-low via agy

## First screen only

1. **What I think I'm supposed to do:** I'm supposed to guess how many squares wide a new grid (called a "map") will be after a little box slides across a picture grid, based on things like how much extra border ("padding") is added and how big of a jump ("step") the box takes.
2. **How sure I am:** **3 out of 5.** The "Your goal" sentence is clear enough about guessing the size of the map, and the little diagram on the right helps, but words like "padding," "strides," "window," and "map" sound a little bit like math/computer jargon, and I'm not totally sure *where* or *how* I'm actually going to enter my guess yet.
3. **First thing I would click:** The orange **Start** button.

## After playing

4. **Now, in one sentence: what is the goal?**  
My goal is to figure out how many squares wide the new "map" grid will be by counting how many stops the sliding window can make across the picture (including any extra border and step size), and then test my guess in the five challenge rounds before pressing **Slide**.

5. **List every word or sentence that confused you, quoting it.**  
   - `"⌊(n + 2p − k) / s⌋ + 1"` — Those weird half-brackets (`⌊ ⌋`) and all the letters (`n`, `p`, `k`, `s`) look like intimidating algebra.  
   - `"widths in squares (n and the filter size, k)"` — I don't know why "window" suddenly got called "filter size."  
   - `"rings of pretend paper, every square 0 (zero padding; the number of rings is p)"` — "Zero padding" and "rings" of 0s sound technical, and I'm not sure why the squares have to be 0.  
   - `"“valid” convolution"`, `"“same” (or half) padding"`, `"“full”"` — These quotation-mark names feel like insider textbook terms.  
   - `"the input's width (spatial size)"` — "Spatial size" sounds like fancy math jargon.  
   - `"Hatched: never looked at."` — I had to look closely at the picture to realize "hatched" meant the shaded/striped squares on the right and bottom edges.  
   - `"Round 1: No padding, one square at a time — Room to move, plus the first spot."` — "Room to move, plus the first spot" sounds a little cryptic until you actually do it.  
   - `"The step that doesn't fit ... My last column and my bottom row are never looked at: 8 + 8 − 1 = 15 squares, because they share a corner."` — Doing the `8 + 8 - 1 = 15` math in the middle of a paragraph made me pause and re-read it.

6. **In your own words, what did you learn?**  
   I learned that the new grid ("map") gets one square for every place the little window stops. If you add extra border ("pretend paper") around the picture, the window has more room to slide, so the map stays bigger and the edges of the picture get looked at more. If you make the window take bigger jumps ("steps"), it finishes faster and makes a smaller map—and if the jumps don't divide evenly into the space, the window just stops early and skips the leftover squares at the edge.

7. **What would make you give up and close the page?**  
   Scrolling down into the `"ON THE BENCH / SYMBOL / IN THE TEXTBOOKS"` table and `"The science below · optional"` section with `"⌊(n + 2p − k) / s⌋ + 1"`, `"“valid” convolution"`, and JavaScript code (`export function startSpots(n, k, p, s)`). Even though it says `"You don't need any of this to play"`, seeing a wall of formulas, textbook citations, and code makes me feel like I'm in the wrong class and about to fail.

8. **One change that would make the goal clearer.**  
   Put the actual **five-round challenge** (or a clear input box right next to `Map · ? × ?`) right at the top where you see `"THE GOAL: SAY IT BEFORE IT SLIDES"`, instead of making you scroll past the tour and controls to find `"Five rounds, called before they slide"`—and keep the math formulas/code collapsed or on a separate tab so they don't scare people off.

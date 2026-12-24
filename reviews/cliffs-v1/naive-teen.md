# naive reader (teen) · gemini-4-hydrogen-low via agy

## First screen only

1. **What's the goal?**
   I'm supposed to help this cat named Siggy walk from the paw print on top of a hill down to her cushion in 8 steps or less without getting flung off the map by a steep cliff, by picking how strongly she follows the slope and how long her leash is.

2. **How sure are you (1 to 5)?**
   **4** — The big "Your goal:" text at the top makes it super clear what we're trying to do, and there's even a little note about playing together where one person picks the learning rate and the other picks the leash, though I don't totally know what "learning rate" or "gradient clipping" mean yet.

3. **What is the first thing you would click or touch?**
   The big orange **Start** button!

## After playing

4. **Now, in one sentence: what is the goal?**
   Get Siggy down the hill to her cushion in 8 steps or fewer by adjusting her learning rate and leash, and then do different walks to check off all four field notes (getting flung off, tiptoeing with no leash, using a super short leash, and making it home in 8).

5. **List every word or sentence that confused you, quoting it.**
   * `"gradient clipping, the leash that keeps a step's direction but caps its length."`
   * `"purple rings join spots with the same ouch"` (what is "ouch"?)
   * `"how strongly she follows the slope (η)"` (what is that weird `η` letter?)
   * `"steepness under her paws"` / `"counted in tens (each gridline is ten times the one below)"`
   * `"You put gradient descent on a leash."`
   * `"‖g‖"` / `"the gradient's norm (its length)"` / `"g ← v·g / ‖g‖"`
   * `"an exploding gradient's update"` / `"the clipping threshold"` / `"loss surface"`
   * `"w ← w − η g"`
   * `"optimal direction within an infinitesimal region"`
   * `"renormalizing every parameter's slope together"` / `"heuristic bias that we know empirically to be useful"`
   * `"recurrent neural networks"` / `"fifty times, x ← w·σ(x) + b; the error is (σ(x) − 0.7)²"`
   * `"converge arbitrarily faster than gradient descent with fixed stepsize"`
   * `"Dying ReLUs"` / `"Newton's Shortcut"` (at the bottom)

6. **In your own words, what did you learn?**
   If Siggy takes steps based on how steep the hill is, a super steep cliff makes her take a giant leap that flings her right off the map. You can fix that by making her take tiny tiptoe steps everywhere (which takes forever), or by putting her on a "leash" so she can still walk fast on normal ground, but her steps get cut shorter when she hits the cliff.

7. **What would make you give up and close the page?**
   If I accidentally scrolled past the game into the huge wall of math formulas, textbook quotes, and JavaScript code—I'd think it turned into homework and close it. Also, on a tablet, having to scroll up and down between the map, the sliders, and the "field notes" checklist would get annoying pretty fast.

8. **One change that would make the goal clearer.**
   Put the four field notes right next to the map (or make them look like actual game achievements/badges) so you can see them while you play instead of having to scroll down to `Try this` to figure out what the four checkboxes mean.

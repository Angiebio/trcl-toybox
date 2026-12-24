You are reviewing an interactive teaching toy before it goes public. Audience: grad students outside computer science (pharmacy, medicine, nursing, business, law, policy), teens and undergrads in a nonprofit lab's seminars, and families (the test: a grandpa and his teen have fun together, and a nursing undergrad says 'that wasn't as scary as CS made it seem'). It is a free companion to Aggarwal's Neural Networks and Deep Learning (2nd ed.), not a copy of it.

You get: the page's visible text; the toy's guide for AI helpers, which holds every step of its
guided tour (only one shows at a time), its little world, the exact JavaScript it runs and its
science notes; and four screenshots (the first screen, a mid-tour step, the challenge, a phone).

Review it as a careful ML educator from outside the team. Look for:
1. Technical errors in any claim: math, code, history, neuroscience, cat facts.
2. Framing that could build a misconception a learner must unlearn later (for example about what a
   weight, a bias or an activation is; decision versus probability; what an output score means;
   what the picture shows versus what the math does; analogies that break; history).
3. Teaching: order, gaps, overload, anything a non-CS adult would trip on.
4. The goal: say in one sentence what the learner is meant to do or achieve, and whether a newcomer
   would see that goal early enough.

Write numbered findings, most important first. For each: severity (P1 must fix, P2 should fix,
P3 nice to have), the exact quoted text, why it's a problem, and a suggested rewrite. Skip praise.
Keep it under 1,200 words. Reply with the review only.

=== PAGE TEXT (as rendered, all collapsible sections opened) ===
All toys › Chapter 12: Attention, forgers and maps

Toy 12.3 · about 10 minutes · Aggarwal §12.2.6

Next Word, Please

Your goal: help Siggy write a sentence one word at a time that's lively but still makes sense, by choosing how she picks each next word. Press Start, then “Next word”.

Underneath is how a language model picks each next word from a list of scores: always the top choice, or a roll of the dice weighted by each word's share (softmax turns scores into shares, as in Toy 1.5). Then a temperature dial, and cuts that trim the unlikely tail. Siggy's word table is tiny and made up; the decisions are the real ones.

Start
Playing together? Once Siggy rolls the dice, one of you sets the temperature; the other predicts the next word.

NOT STUCK

Siggy chased the yarn and chased the yarn and chased…

NOT WILD

Siggy moon box yarn chased the mouse chased spoon and in and napped

JUST RIGHT

Siggy napped in the yarn.

Siggy's sentence

Siggy

Not started.

The next word's ruler, after “Siggy”: each word owns a stretch as long as its share.

chased
napped

0
0.5
1

Fig. 1. Siggy's sentence so far, and a ruler of shares: before her first word, the next word's ruler; after that, the ruler her last word came from, with the dart where the dice landed (no dart when she takes the top word). Each word owns a stretch as long as its share. A long shot, a word with a share under 0.05 after that word at temperature 1 with every word kept, is underlined with dots in the sentence and striped on the ruler.

Step 6 of 7 · Siggy says

Trim the tail

The 2020 study blamed the long tail of unlikely words for sampled text going strange. So cut the tail off before rolling: keep only my top few words (top-k), or keep the fewest top words whose shares add up to at least p (the nucleus, or top-p). The words left share the whole ruler between them.

At temperature 3, choose “Keep the top k” with k = 2, and finish a sentence. Then try the nucleus at 0.5.

An example: after “the” at temperature 1, “yarn” has 0.44 and “mouse” 0.29. Together they pass 0.5, so a nucleus of 0.5 keeps both. Here, as in some popular libraries, the temperature comes first and the cut second, so a hot temperature can make the nucleus hold more words.

Back
Skip to free play
Next
HER WORD TABLE · a score for every word, after “Siggy”
Score · from her table
Share · of the next ruler
chased
3.0
0.60
top
napped
2.5
0.37
the
−2.5
<0.01
yarn
−2.5
<0.01
mouse
−2.5
<0.01
box
−2.5
<0.01
in
−1.0
0.01
and
−2.5
<0.01
. (end)
−2.5
<0.01
moon
−3.0
<0.01
spoon
−3.5
<0.01
Temperature
1.0

cooler: sharper
warmer: more even

Shares add up to 1 before rounding; a sliver under 0.01 shows as <0.01. A dotted word is a long shot here: under 0.05 after this word, at temperature 1 with every word kept.

WRITE · one word at a time

Next word
Finish the sentence
Start over

PICK BY · greedy or sampling
Always the top
Roll the dice
THE DICE · seeded, so a run can be replayed

Dice seed 3
New dice

“Start over” keeps the seed: same seed and same settings, same sentence.

KEEP · cut the tail before rolling (top-k, nucleus)
Every word
The top k
The nucleus (top-p)

Every word keeps its share of the ruler.

Start the tour again

Try this

Three sentences: fresh, runaway, tidy.

Write each one with the controls next to Siggy. They count from the tour's last step on, or in free play, and stay ticked once written.

1

Out of the loop

Finish a sentence (only a full stop counts) with no long shots in it, that always-the-top could never write. Then read it aloud: does it really make sense? Likely words one at a time don't promise a sensible sentence. Can you find one that earns the tick and still sounds silly?

·

2

Runaway

Write a sentence with two or more long shots in it.

·

3

Hot but tidy

With every word rolled at a temperature of 2.5 or hotter, finish a sentence at least 4 words long (counting “Siggy”) with no long shots. Over a thousand dice seeds with nothing cut, only 3% of sentences at 2.5 manage it. Something on the bench changes that.

·

0 of 3 written.

More to try
Set “Keep the top k” to k = 1 and roll the dice. Who does that remind you of?
Keep the nucleus at 0.5, then turn the temperature from 1 up to 5. Watch how many words the nucleus keeps after “the”. Why does it grow?
Turn the temperature down to 0.2 and roll. Does Siggy always write the loop now? (Look at “and”: “chased” scores 2.4 and “napped” 2.1. Softmax divides that 0.3 gap by the temperature, and 0.3 ÷ 0.2 is still a small gap. It would take a much colder setting to lock onto the leader.)
Pause after “the”. What share does “moon” have? Turn the temperature up: how does it change? (Dice seed 7 writes “Siggy chased the moon.” at temperature 1, if you'd like to see it happen.)
Playing together: agree on a seed and settings, then each press “Finish the sentence” on your own device. Do you get the same sentence?

What just happened

You were the part of a chatbot that picks.

At each step Siggy's word table scored every word she knows, and softmax turned the scores into shares. Then something had to pick one word. Always taking the top share (greedy) is predictable, and here it fell into a loop. Rolling dice weighted by the shares (sampling) gave variety: the top word still won most often, but runners-up got their turn. The dice followed a seed, so any run could be replayed exactly.

Temperature reshaped the shares before the roll: cold made the top words win more of the rolls, hot gave the long shots more chances. At temperature 1 with nothing cut, 9% of a thousand sentences had two or more long shots; at 2.5, 64% did. The cuts trimmed the unlikely tail before rolling: keeping the top 2 words, 49% of sentences at 2.5 came out finished and tidy, against 3% with nothing cut. None of these knobs changed what Siggy knows. They only changed how her picks were drawn from the same scores.

ON THE BENCH	SYMBOL	IN THE TEXTBOOKS
her word table	z = f(context)	the language model's logits for the next token
a word's share	Pi = softmax(z / T)i	the next-token probability distribution
always the top	argmax P	greedy decoding
roll the dice	i ~ P	sampling (ancestral sampling)
temperature	T	temperature (T → 0 approaches greedy)
keep the top k	k	top-k sampling
the nucleus	p	nucleus (top-p) sampling
the dice seed		the random seed

The science below · optional

For the curious: the rules, and the sources.

You don't need any of this to play. Open a section if you want the formulas or the history.

The rules, exactly

Given scores z₁ … zV for every word in the vocabulary and temperature T, the shares are Pi = ezi/T / Σj ezj/T, the softmax of Toy 1.5. Greedy picks the largest Pi. Sampling draws a number u evenly between 0 and 1 and picks the first word whose running total of shares passes u, so word i is picked with probability exactly Pi: with the dice, a 0.6 share wins about 60 rolls in 100; with always the top, the biggest share wins every time. Siggy starts every sentence; she adds up to 12 more words, and only a full stop counts as finishing.

Top-k keeps the k largest shares and divides each by their total. The nucleus keeps “the smallest set such that” the kept shares add up to at least p, then does the same (Holtzman and colleagues' definition). Here, as in the Hugging Face library, the temperature comes first and the cut second, so a hot temperature makes the nucleus hold more words. Other software may order the steps differently.

A temperature of exactly 0 would mean dividing by zero. Services that offer “temperature 0” treat it as greedy. As T gets close to 0, sampling gets close to greedy for any gap between the top two scores, however small; only an exact tie stays split. But small gaps need very cold settings: after “and”, “chased” and “napped” score 2.4 and 2.1, and at T = 0.2 that gap of 0.3 becomes 1.5, which still leaves “napped” about 18% of the rolls. So at 0.2 Siggy still often leaves the loop.

Why not always take the top?

In 2020, Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes and Yejin Choi studied how text comes out of a large language model (GPT-2). They found that choosing the likeliest words leads to “output text that is bland, incoherent, or gets stuck in repetitive loops”, and that sampling straight from the shares goes wrong the other way, because of “the unreliable tail of the probability distribution”: tens of thousands of unlikely words that add up to a lot. Their fix was the nucleus. Earlier, in 2018, Angela Fan, Mike Lewis and Yann Dauphin had generated stories by sampling “from the k = 10 most likely candidates”, top-k.

Siggy loops forever because her table looks only at her last word: once she's back at “and”, the same words always follow. Big models read everything written so far, so always taking the top doesn't doom them to a loop; OpenAI's documentation describes low temperatures as making replies “more focused and deterministic”. But Holtzman's team found that likeliest-word text is often bland or repetitive.

Holtzman's team also pointed out a weakness of a fixed k: sometimes the shares are spread across many reasonable words, and sometimes one word has nearly all of them, so no single k suits both. The nucleus adapts, keeping one word in a peaked moment and many in a flat one. You can see that here: at temperature 1, a nucleus of 0.8 keeps only “the” after “chased”, but three words after “the”.

Temperature isn't a creativity knob

Temperature is often described as making a chatbot “more creative”. A 2024 study (Max Peeperkorn, Tom Kouwenhoven, Dan Brown and Anna Jordanous) tested that on story writing and found temperature “weakly correlated with novelty, and unsurprisingly, moderately correlated with incoherence”. That fits what you saw: heat gives long shots more chances, and some long shots are delightful (“Siggy chased the moon.”) while more are nonsense. Temperature adds no knowledge; it reshapes the same shares.

And the shares are an estimate of what tends to come next in text like the model's training data, not a promise about what's true. Toy 1.5 makes the same point about softmax.

Seeds, and why chatbots still vary

Siggy's dice are a little program that turns a seed into a long, fixed list of numbers that look random. The same seed gives the same list, so the same settings write the same sentence: the toy's replay. Real services are less tidy. OpenAI's own documentation says of its seed setting: “Determinism is not guaranteed.” In 2025, researchers at Thinking Machines Lab asked one model for the same reply 1,000 times at temperature 0, which should mean greedy every time, and got 80 different completions. The cause was how the servers group many people's requests together: changing the size of the group changed the order of the arithmetic inside, the tiny rounding differences that come with it could flip a close race between two words, and after one different word the rest of the reply can go its own way.

Words, tokens, and how big real models are

Real models don't pick whole words. They pick tokens: “a character, part of a word, a whole word, or punctuation”, in OpenAI's words, with vocabularies of tens of thousands or more. And their scores don't come from a table of “after this word, that word”: a large network reads everything written so far and scores every token afresh. Siggy's table looks only at her last word, a little like the word-by-word chains Claude Shannon built by hand in 1948 (see the history drawer below). The picking, though, is the same.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. Transformer-based pre-trained language models are §12.2.6 (p. 451; GPT-n, §12.2.6.1); an RNN language model predicting the next word is §8.2.1; softmax §1.3.2.
Ari Holtzman, Jan Buys, Li Du, Maxwell Forbes and Yejin Choi, “The curious case of neural text degeneration,” ICLR 2020, arXiv:1904.09751.
Angela Fan, Mike Lewis and Yann Dauphin, “Hierarchical neural story generation,” ACL 2018, doi:10.18653/v1/P18-1082.
Max Peeperkorn, Tom Kouwenhoven, Dan Brown and Anna Jordanous, “Is temperature the creativity parameter of large language models?” (2024), arXiv:2405.00492.
Horace He and Thinking Machines Lab, “Defeating nondeterminism in LLM inference” (2025), Connectionism blog.
Claude E. Shannon, “A mathematical theory of communication,” Bell System Technical Journal 27 (1948): 379–423, doi:10.1002/j.1538-7305.1948.tb01338.x.
Rico Sennrich, Barry Haddow and Alexandra Birch, “Neural machine translation of rare words with subword units” (2016), arXiv:1508.07909. Where subword tokens (byte-pair encoding) come from.

Peek at the code

Picking a word, in 58 lines.

This is the exact code the toy runs, with no machine-learning library: plain JavaScript you can read top to bottom. The made-up word table is in toys/temperature/world.js. You don't need either to play.

Show the code
// sampler.js: picking the next word from a list of scores, the
// code behind "Next Word, Please". No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a nucleus of p = 1 keeps every word, as it should: GPT's
// and Gemini's reviews caught a rounding guard that cut slivers.)

import { softmax } from "./softmax.js";
export { softmax };

// 1. Temperature: divide every score by it, then share out with
// softmax (Toy 1.5). Cold sharpens the shares; hot evens them.
export const shares = (scores, temperature) =>
  softmax(scores, temperature);

// 2. A cut (optional): drop the unlikely words, then share out
// again among the ones left, so they still add up to 1.
//   top-k:   keep the k words with the biggest shares
//   nucleus: keep the fewest top words whose shares add up to
//            at least p (top-p, Holtzman and colleagues, 2020)
export function cut(sh, { k = null, p = null } = {}) {
  const order = sh.map((_, i) => i).sort((a, b) => sh[b] - sh[a] || a - b);
  let keep = order.length;
  if (k !== null) keep = Math.min(keep, Math.max(1, k));
  if (p !== null && p < 1) { // p = 1 keeps every word
    let sum = 0, n = 0;
    while (n < order.length && sum < p - 1e-12) sum += sh[order[n++]];
    keep = Math.min(keep, Math.max(1, n));
  }
  const kept = new Set(order.slice(0, keep));
  const total = order.slice(0, keep).reduce((s, i) => s + sh[i], 0);
  return sh.map((v, i) => (kept.has(i) ? v / total : 0));
}

// 3a. Greedy: always the biggest share (the first one, if tied).
export const greedy = (sh) => sh.indexOf(Math.max(...sh));

// 3b. Sampling: roll a number u between 0 and 1, lay the shares
// end to end along a ruler from 0 to 1, and pick the word whose
// stretch of the ruler u lands in. A word with a share of 0.3
// owns 0.3 of the ruler, so it's picked 3 times in 10, on
// average. (A cut word owns none of it.)
export function draw(sh, u) {
  let edge = 0;
  for (let i = 0; i < sh.length; i++) {
    edge += sh[i];
    if (u < edge && sh[i] > 0) return i;
  }
  // u landed past the last edge by a rounding hair: the last
  // word that owns any of the ruler gets it
  for (let i = sh.length - 1; i >= 0; i--) if (sh[i] > 0) return i;
  throw new Error("No word owns any of the ruler");
}

// One pick: the shares it used, and the word it chose.
export function pick(scores, { by, temperature, k, p }, u) {
  const sh = cut(shares(scores, temperature), { k, p });
  return { shares: sh, index: by === "top" ? greedy(sh) : draw(sh, u) };
}

Fig. 2. sampler.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1948

Next word, by hand, from a book.

In 1948 Claude Shannon, at Bell Labs, wanted to show how text could be built one piece at a time from chances alone. For letters, he wrote, “one opens a book at random and selects a letter at random on the page. This letter is recorded. The book is then opened to another page and one reads until this letter is encountered. The succeeding letter is then recorded.” Each next letter came up as often as it really follows the last one: sampling, with a book for dice. He did the same with words.

His word-by-word sample begins “THE HEAD AND IN FRONTAL ATTACK ON AN ENGLISH WRITER THAT THE CHARACTER OF THIS POINT IS THEREFORE ANOTHER METHOD FOR THE LETTERS…”. Not sense, but closer to English than a jumble, and the stretch “attack on an English writer that the character of this”, he noted, “is not at all unreasonable.” Seventy-odd years later, chatbots still pick their next piece by rolling dice on the shares. Their shares are just much, much better.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/temperature/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 12.2
Queries, Keys and Values
That's the newest toy
Back to all toys

Chapter 12 · Advanced Topics in Deep Learning

12.1
Where to Look
12.2
Queries, Keys and Values
12.3
Next Word, Please
you're here
12.4
Fool the Reader
coming
12.5
Forger and Detective
coming
12.6
A Map That Sorts Itself
coming

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# Next Word, Please · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/temperature/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 12.3, about 10 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/temperature (MIT).

## The learner's goal

A cartoon kitten, Siggy, writes a sentence one word at a time from a tiny made-up word table (eleven words; plainly not a real model). Their goal: help Siggy write a sentence one word at a time that's lively but still makes sense, by choosing how she picks each next word. Press Start, then “Next word”. They meet greedy decoding (always the top word, which falls into a loop here), sampling (a seeded dice roll weighted by softmax's shares, replayable), the temperature dial, and top-k and nucleus (top-p) cuts.

## How to help

- Ask before telling: "which word do you think the dart will land on most often, and why?"
- Don't hand over a challenge solution unless they ask outright. Hints: out of the loop comes from rolling the dice (temperature around 1 works within a few tries; then read it aloud, since likely words don't guarantee sense); a hot temperature with nothing cut makes a runaway much more likely; for hot but tidy, a cut (keeping the top 2, or a nucleus of about 0.5) at temperature 2.5 or more improves the chances a lot, and it still takes a few tries.
- Sentences count only in the tour's last step or free play, and each tick stays once earned.
- Keep the language careful: temperature doesn't make the model know more or be smarter; it reshapes the same shares before the roll. The shares are what tends to come next, not chances of being true (a score, not a promise).
- Real models pick tokens (pieces of words), score with a large network reading the whole text so far, and run on hardware where even temperature 0 can vary between runs (rounding changes with how requests are grouped). This table looks only at the last word, which is why always-the-top loops forever here; big models don't always loop.
- The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.

## What the toy shows

How a language model picks its next word, and what the temperature dial really does.

### The guided tour (what Siggy says, step by step)

1. **Next word, please.** I'm writing a sentence one word at a time, the way a chatbot does. At each step my word table gives every word I know a score for coming next, and softmax turns the scores into shares that add up to 1, as in Toy 1.5. My table is tiny and made up: eleven words, and it only looks at my last word. A real chatbot reads everything written so far, with billions of numbers, and picks pieces of words called tokens. For now I just take the word with the biggest share.
   *Try it:* Press “Next word” to add my top word. Keep pressing.
2. **Round and round.** Uh oh. “Chased the yarn and chased the yarn and…” I only look at my last word, so once I'm back at “and”, always taking the top word sends me round the same loop forever. Big models read much more than one word, so they don't always loop, but a 2020 study found that always picking the likeliest words often gives text that's bland, or gets stuck in repetitive loops.
   *Try it:* Press “Finish the sentence”. Where do I start repeating myself?
3. **Roll the dice.** So don't always take the top. Roll a number between 0 and 1, lay my shares end to end along a ruler, and pick the word the dart lands on. A word with a share of 0.3 owns 0.3 of the ruler, so it's picked about 3 times in 10. The top word still wins most often, but not every time.
   *Try it:* Switch to “Roll the dice” and press “Next word” a few times. Watch where the dart lands on the ruler.
4. **Same dice, same sentence.** My dice aren't truly random. They follow a seed, a starting number. Same seed, same settings, and I write exactly the same sentence again, roll for roll. That's how people make a run someone else can check. (Real chatbots don't always manage this, even with the dice turned off.)
   *Try it:* Finish a sentence, press “Start over” and finish it again: same words? Then press “New dice”.
5. **Hot and cold.** Temperature works as it did in Toy 1.5: it divides every score before softmax shares them out, which stretches the gaps between scores when it's cold and shrinks them when it's hot. Cold sharpens my shares, so the top words win more of the rolls; hot evens them out, so long shots win more often. (A long shot is a word with a share under 0.05 after that word, at temperature 1 with every word kept. Its dots stay when you change the odds.) Temperature doesn't teach me new words or make me cleverer. It only changes how the same scores get rolled.
   *Try it:* A fair test: finish a sentence at temperature 4, press “Start over”, and finish again at 0.5. Same dice, different heat. Then press “New dice” and try another pair.
6. **Trim the tail.** The 2020 study blamed the long tail of unlikely words for sampled text going strange. So cut the tail off before rolling: keep only my top few words (top-k), or keep the fewest top words whose shares add up to at least p (the nucleus, or top-p). The words left share the whole ruler between them.
   *Try it:* At temperature 3, choose “Keep the top k” with k = 2, and finish a sentence. Then try the nucleus at 0.5.
   *Note:* An example: after “the” at temperature 1, “yarn” has 0.44 and “mouse” 0.29. Together they pass 0.5, so a nucleus of 0.5 keeps both. Here, as in some popular libraries, the temperature comes first and the cut second, so a hot temperature can make the nucleus hold more words.
7. **Your turn.** Three sentences for you, and from here on they count. One that's sensible but that always-the-top could never write. One that runs away, with two or more long shots in it. And one that's hot but tidy: at temperature 2.5 or hotter, a finished sentence of four words or more with no long shots at all.
   *Try it:* Every control is on the bench. The tracker under my sentence ticks each one you write.

### The world

Every sentence starts "Siggy"; she adds up to 12 more words, and only "." counts as finishing. The word table (scores; rows are the last word, columns are chased, napped, the, yarn, mouse, box, in, and, end, moon, spoon):

| after | chased | napped | the | yarn | mouse | box | in | and | end | moon | spoon |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Siggy | 3 | 2.5 | -2.5 | -2.5 | -2.5 | -2.5 | -1 | -2.5 | -2.5 | -3 | -3.5 |
| chased | -2 | -2 | 3 | 0 | 0 | -1 | -1 | -2 | -0.5 | -2.5 | -3 |
| napped | -2.5 | -2.5 | -1 | -2.5 | -2.5 | -2.5 | 2.5 | 1 | 2 | -2.5 | -2.5 |
| the | -2.5 | -2.5 | -2.5 | 2.6 | 2.2 | 1.9 | -2.5 | -2.5 | -2.5 | -0.5 | -1 |
| yarn | -1 | -1.5 | -2 | -3 | -3 | -3 | 0.5 | 2.2 | 1.8 | -3 | -3 |
| mouse | -1 | -3 | -3 | -3 | -3 | -3 | 0 | 2 | 2.3 | -3 | -3 |
| box | -3 | -1 | -3 | -3 | -3 | -3 | 1 | 1.4 | 2.1 | -3 | -3 |
| in | -2.5 | -2.5 | 3 | -1 | -1 | -0.5 | -2.5 | -2.5 | -2.5 | -2.5 | -2.5 |
| and | 2.4 | 2.1 | 0 | -2.5 | -2.5 | -2.5 | -2.5 | -2.5 | -1 | -2.5 | -2.5 |
| moon | -3 | -3 | -3 | -3 | -3 | -3 | 0 | 1.2 | 1.5 | -3 | -3 |
| spoon | -3 | -3 | -3 | -3 | -3 | -3 | 0 | 1.2 | 1.5 | -3 | -3 |

Always the top writes "Siggy chased the yarn and chased the yarn and chased the yarn and" (a loop; it never reaches the end). A long shot is a word whose share at temperature 1, before any cut, is under 0.05. Temperature stops at 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5; k runs 1 to 6; p runs 0.5 to 1. The temperature is applied first, then the cut. The dice start at seed 3; "Start over" keeps the seed, "New dice" moves to the next one. Over 1,000 seeds: 9% of sentences at temperature 1 (nothing cut) have two or more long shots, 64% at 2.5; at 2.5, 3% come out finished, 4+ words and long-shot-free with nothing cut, against 49% keeping the top 2.

### What the glow means

The stage shows the sentence (long shots underlined with dots) and the ruler the last word was rolled on: each word's stretch is its share, the dart is the roll. Under Siggy's card, the bars show every word's score after the last word, and its share of the next ruler ("cut" for words the cut removed).

## The code the toy runs (exactly)

```js
// sampler.js: picking the next word from a list of scores, the
// code behind "Next Word, Please". No libraries.
// v0.2 · 24DEC2026 · Flame Johnson (bars-and-plane builder)
// (v0.2: a nucleus of p = 1 keeps every word, as it should: GPT's
// and Gemini's reviews caught a rounding guard that cut slivers.)

import { softmax } from "./softmax.js";
export { softmax };

// 1. Temperature: divide every score by it, then share out with
// softmax (Toy 1.5). Cold sharpens the shares; hot evens them.
export const shares = (scores, temperature) =>
  softmax(scores, temperature);

// 2. A cut (optional): drop the unlikely words, then share out
// again among the ones left, so they still add up to 1.
//   top-k:   keep the k words with the biggest shares
//   nucleus: keep the fewest top words whose shares add up to
//            at least p (top-p, Holtzman and colleagues, 2020)
export function cut(sh, { k = null, p = null } = {}) {
  const order = sh.map((_, i) => i).sort((a, b) => sh[b] - sh[a] || a - b);
  let keep = order.length;
  if (k !== null) keep = Math.min(keep, Math.max(1, k));
  if (p !== null && p < 1) { // p = 1 keeps every word
    let sum = 0, n = 0;
    while (n < order.length && sum < p - 1e-12) sum += sh[order[n++]];
    keep = Math.min(keep, Math.max(1, n));
  }
  const kept = new Set(order.slice(0, keep));
  const total = order.slice(0, keep).reduce((s, i) => s + sh[i], 0);
  return sh.map((v, i) => (kept.has(i) ? v / total : 0));
}

// 3a. Greedy: always the biggest share (the first one, if tied).
export const greedy = (sh) => sh.indexOf(Math.max(...sh));

// 3b. Sampling: roll a number u between 0 and 1, lay the shares
// end to end along a ruler from 0 to 1, and pick the word whose
// stretch of the ruler u lands in. A word with a share of 0.3
// owns 0.3 of the ruler, so it's picked 3 times in 10, on
// average. (A cut word owns none of it.)
export function draw(sh, u) {
  let edge = 0;
  for (let i = 0; i < sh.length; i++) {
    edge += sh[i];
    if (u < edge && sh[i] > 0) return i;
  }
  // u landed past the last edge by a rounding hair: the last
  // word that owns any of the ruler gets it
  for (let i = sh.length - 1; i >= 0; i--) if (sh[i] > 0) return i;
  throw new Error("No word owns any of the ruler");
}

// One pick: the shares it used, and the word it chose.
export function pick(scores, { by, temperature, k, p }, u) {
  const sh = cut(shares(scores, temperature), { k, p });
  return { shares: sh, index: by === "top" ? greedy(sh) : draw(sh, u) };
}
```

## The science, briefly

- P_i = softmax(z / T)_i (shares; p is kept for the nucleus threshold). Greedy: argmax. As T approaches 0, sampling approaches greedy unless top scores tie exactly; at T = 0.2 the table's small gaps (0.3 after "and") still leave room. Sampling: inverse-CDF draw with u ~ Uniform(0, 1). Top-k: keep k largest and renormalize. Nucleus: keep the smallest top set with total share >= p and renormalize (Holtzman et al. 2020).
- Holtzman et al. 2020: maximization-based decoding gives text that is "bland, incoherent, or gets stuck in repetitive loops"; pure sampling suffers from the "unreliable tail". Fan et al. 2018 sampled from the top k = 10.
- Temperature first, then the cut (as in Hugging Face transformers), so heat widens the nucleus. Temperature 0 is a convention for greedy.
- Peeperkorn et al. 2024: temperature "weakly correlated with novelty" and "moderately correlated with incoherence".
- Thinking Machines Lab 2025: 1,000 requests at temperature 0 gave 80 different completions; the cause was that the order of the arithmetic, and so the rounding, changed with how many requests the server grouped together. OpenAI: "Determinism is not guaranteed."
- Shannon 1948 built word-by-word English by sampling from a book.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.2.6 Transformer-Based Pre-trained Language Models, p. 451; §8.2.1 language modeling with an RNN; §1.3.2 softmax).
- Holtzman, Buys, Du, Forbes & Choi 2020, ICLR, arXiv:1904.09751; Fan, Lewis & Dauphin 2018, ACL, doi:10.18653/v1/P18-1082.
- Peeperkorn, Kouwenhoven, Brown & Jordanous 2024, arXiv:2405.00492.
- He & Thinking Machines Lab 2025, https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
- Shannon 1948, doi:10.1002/j.1538-7305.1948.tb01338.x; Sennrich, Haddow & Birch 2016, arXiv:1508.07909.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.8-12.3-5.6-facts.md


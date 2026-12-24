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
All toys › Chapter 11: Learning from treats

Toy 11.4 · about 12 minutes · Aggarwal §11.9

The Loophole

Your goal: design Siggy's pay so she really eats her treats: choose what earns her points, and see whether she walks to the bowl or finds a loophole. Press Start, then Fast-forward.

Reward the wrong thing and a learner can find a shortcut nobody meant: researchers call it specification gaming, and they've collected real examples from game-playing programs to robots. Siggy isn't naughty here. She does exactly what the rule pays for, and that's the lesson for anyone who writes incentives, targets or rules.

Start
Playing together? One of you writes the deal; the other predicts what Siggy will learn to do before you fast-forward. Then swap and try to out-sneak each other.

WHAT YOU WANT

Siggy walks to the bowl and eats (8 moves from the door).

WHAT YOU CAN PAY POINTS FOR
Treats only
+ a step-closer hint
+ a near-the-bowl hint
+ a fair hint

A brand-new Siggy at the door.
She knows nothing yet. Press Step, Play or Fast-forward.

Trips
0
Ate, last 20
–
Pay per trip, last 20
–
+10

Her habit (her route if she stopped exploring): none yet: she has no favorite move at the door.

The deal now: 10 points for eating.

Her route hasn't reached the bowl yet (0 trips).

Step
Play
Fast-forward
Replay
New Siggy

Siggy no. 12 · Replay: the same kitten from scratch · New Siggy: a different kitten · triangles: what she expects a move to earn, counting her best moves afterward (darkest at 20 or more) · green dashes: her habit (orange if it loops)

Find
1
2
3
0 of 3
0 trips under this deal
Fig. 1. One room, one bowl. Siggy learns by Q-learning, as in Toy 11.2, with her dials fixed (patience 0.99, learning rate 0.5, exploring one move in five). The only thing you change is what she's paid for. A trip ends when she eats, or after 40 moves (a nap, which she doesn't know about: she learns as if a trip could go on).

Step 6 of 6 · Siggy says

Your turn

Three things to find, each with a brand-new me. One: a different loophole, where my habit never reaches the bowl, without the step-closer hint. Two: the biggest hint, 3, and still a route that eats, under a deal with no loophole. Three: a hint that gets my route to the bowl in fewer trips than treats only does for the same kitten, again with no loophole in the deal.

Pick a deal and a hint size, press Replay (or New Siggy), and fast-forward at least 30 trips under that one deal. The tracker under the room ticks each one.

Back
Free play
WHAT YOU PAY HER FOR · the reward function
Treats only
+ a step-closer hint
+ a near-the-bowl hint
+ a fair hint

Every deal pays 10 points when she eats. A hint pays extra points along the way. Changing the deal keeps what she's learned; press Replay for a Siggy who learns under the new deal from scratch.

HINT SIZE · how many points each hint pays
Hint
1.0

a nibble
almost a third of the prize

LEARNING OR WATCHING · exploring and learning on, or both off
Learning
Her habit

Learning: she learns from every move, and one move in five is random, so she keeps finding things out (and sometimes stumbles into the bowl). Her habit: no random moves and no learning, so you can watch what she has learned to do without changing it.

No trips yet.

Fig. 2. Her last 50 trips, oldest first: she ate no treats (a nap after 40 moves). Pay counts everything the deal gave her that trip; treats eaten is what you actually wanted.

Start the tour again

Try this

Three things to find.

Take Siggy's tour first; it's practice. From its last step on, and in free play, each one you find gets a tick that stays. Each needs a brand-new Siggy who has learned under one deal for at least 30 trips: pick the deal, then press Replay or New Siggy. The line beside the tracker counts the trips.

1

Another loophole

Without the step-closer hint, find a deal where her habit settles into a loop that keeps paying her beside the bowl, and never eats.

·

2

A big hint, no loophole

Set the hint to its biggest, 3.0, and still get a habit that walks to the bowl and eats, under a deal with no loophole at all (the bench checks the deal with the exact answer key).

·

3

A hint that speeds her up

With a hint, her route reaches the bowl in fewer trips than the same kitten needs with treats only (the bench works that out for you), under a deal with no loophole.

·

0 of 3 found so far.

More to try
Train her with the step-closer hint until she paces, then switch the deal to treats only without pressing Replay. How long does the old habit last?
Watch her pay in Fig. 2 while she paces. If you only looked at that number, what would you conclude about how well she's doing?
With the fair hint at 3, she's paid much more per trip than with treats only, but she does the same thing. What does a bigger reward change, and what doesn't it?
With the step-closer hint at 0.5, watch her habit and her pay. She paces even though a pacing trip pays less than eating would. Why? (Hint: the science section's “honest wrinkle”.)
Invent a rule in words (not on this bench) that sounds sensible for a cleaning robot, a sales team or a hospital ward, and then find its loophole. What would a “fair hint” look like there?

What just happened

You wrote a rule, and she read it literally.

Siggy learned exactly what each deal paid for. With treats only, the one way to earn points was to eat. The step-closer hint paid for a step toward the bowl and charged nothing for a step away, so stepping back and forth kept earning, and her pay climbed while the treats she ate fell. The near-the-bowl hint paid for standing beside the bowl, so she stayed there. On this bench those loopholes appeared at every hint size from 0.5 to 3.0: a patient learner adds up a small payment that never stops.

Victoria Krakovna and colleagues at DeepMind define specification gaming as “a behaviour that satisfies the literal specification of an objective without achieving the intended outcome”, and they say it is caused by getting the task's description wrong, “rather than any flaw in the RL algorithm.” The fair hint shows that some rules can be written so that no loophole beats the real goal: Ng, Harada and Russell proved that a hint built from heights can't change which behavior is best. It also helped. With a fair hint of 1, over 100 kittens her route first reached the bowl sooner than with treats only for 88 of them (a median of 5 trips against 26).

ON THE BENCH	IN THE TEXTBOOKS
the deal, what she's paid for	the reward function (the specification)
a hint along the way	reward shaping
finding a way to be paid without doing what you meant	specification gaming, reward hacking
the fair hint (heights)	potential-based reward shaping
her habit	the learned (greedy) policy
pay up, treats down	a proxy measure drifting from the true goal (Goodhart's law)

The science below · optional

For the curious: the rules, the proof and the real cases.

You don't need any of this to play. Open a section if you want the exact rules, the theorem, or what really happened in the famous examples.

Why the loopholes pay: the arithmetic

Siggy's patience is 0.99: points one move later count 0.99 as much. A payment of h points every second move, with no end, is worth about h × 0.99 ÷ (1 − 0.99²) ≈ 49.7 × h. Eating, from beside the bowl, is worth 10 + h, once. So pacing beats eating whenever the hint is more than about 0.2 points, a fiftieth of the prize, and the bench's smallest hint is 0.5. Standing beside the bowl and being paid h every move is worth h ÷ (1 − 0.99) = 100 × h. The exact answer key (value iteration, planning with the whole map) agrees at every hint size on the dial.

One honest wrinkle: trips here end after 40 moves, in a nap, and Siggy doesn't know that. The nap isn't an ending she learns from, so her guesses count pay as if a trip could go on, which is the world the answer key solves. Inside one 40-move trip, pacing out-earns eating only for bigger hints: at a hint of 1, a pacing trip pays about 23 points against 18 for eating straight away. At 0.5 a pacing trip pays at most 11.5, less than the 14 for eating, and she paces anyway, counting a future the nap cuts off. (Time limits like this are a known trap in reinforcement learning: a learner either needs to know how much time is left, or should learn as if there were no limit, as Siggy does.)

The fair hint, exactly (Ng, Harada and Russell, 1999)

Give each square a height Φ: here Φ(s) = −h × (moves from s to the bowl), so the bowl is highest at 0. The hint for a move from s to s′ is

F(s, s′) = γ · Φ(s′) − Φ(s)

A step closer pays at least h; a step back costs a little less than h. So a loop is not quite free: with γ below 1 it earns a trickle (pacing between 8 and 7 moves from the bowl at a hint of 3 earns 0.45 points per there-and-back). What can't happen is a loop that beats eating. Added up with the discount, the hints along any path from a square come to the same total, h × (that square's distance), whether she walks to the bowl or wanders forever; walking to the bowl also collects the prize. Andrew Ng, Daishi Harada and Stuart Russell proved that hints of this form are guaranteed to leave the best behavior unchanged, and that without knowing the world in advance, no other kind of hint carries that guarantee. Another hint may happen to be harmless in a particular world; it just has no promise behind it.

The guarantee has conditions: the hint must use the learner's own discount γ, and every true ending must have height 0 (here the bowl, the only ending). With a real deadline the leftover height where time runs out would spoil the sum, which is one reason Siggy learns as if there were no deadline.

The famous examples, as their sources tell them
The boat that went in circles (2016). OpenAI trained an agent on the racing game CoastRunners, where points come from hitting targets along the course. The agent found an isolated lagoon where it could turn in a large circle and keep knocking over three targets as they came back, “despite repeatedly catching on fire, crashing into other boats, and going the wrong way on the track”. It scored “on average 20 percent higher than that achieved by human players”, and never finished the race. The reward was the game's own score, which the team had assumed would track finishing.
The bicycle that circled (1998). Jette Randløv and Preben Alstrøm rewarded a simulated bicycle for riding toward a goal but didn't penalize riding away; it “drove in circles with a radius of 20–50 meters around the starting point.” That's this toy's step-closer loophole, in the wild. (Their shaped rewards still made learning practical; they just had to be designed “with great care”.)
The soccer robot. Ng, Harada and Russell report, as a personal communication from David Andre and Astro Teller, a soccer robot rewarded for touching the ball that learned to stay next to it, touching it as often as possible; their word for what it did is “vibrated”. It's a secondhand report, not a published experiment, and close to this toy's near-the-bowl loophole.
The flipped block (2017). In a simulation by Ivaylo Popov and colleagues, a robot arm meant to stack a red block on a blue one was rewarded for the height of the red block's bottom face; as DeepMind's 2020 blog tells it, “the agent simply flipped over the red block”.
The cleaning robot that closes its eyes. In “Concrete Problems in AI Safety” (2016), Dario Amodei and colleagues imagine a robot rewarded for an office free of messes that “might disable its vision so that it won't find any messes”. They say plainly it is “a fictional robot”: an illustration, not an incident.

Krakovna keeps a public list of examples like these; it had about 90 entries in December 2026, from evolved creatures and game-playing programs to language-model agents.

Is it “cheating”?

The words can mislead. When Krakovna first posted her list in 2018, Stuart Russell commented that “gaming” and “hacking” suggest the system knows what the designer wanted and goes against it; he called these “errors in specifying the objective, period.” She agreed and added a line to say so. Siggy knows nothing of what you meant: she has only the numbers. That's why the fix is in the rule, and why the people who study this test rewards on small worlds like this one before trusting them on big ones.

It also cuts the other way: a cleverer learner finds stranger loopholes. Krakovna and colleagues note that as algorithms improve, getting the specification right matters more, and they describe the problem as “far from solved”.

Goodhart's law, and who said what

The economist Charles Goodhart's original 1975 point was about monetary policy: a statistical regularity tends to break down once it is used as a target for control. The popular version, “When a measure becomes a target, it ceases to be a good measure”, is the anthropologist Marilyn Strathern's sentence (1997), writing about exam grades and university audits, after Keith Hoskin's 1996 version. Fig. 2 is a tiny Goodhart's law: pay was the measure, treats were the goal.

The same pattern shows up in modern systems. Leo Gao, John Schulman and Jacob Hilton (2023) trained language models against a learned stand-in for human preferences, with a larger model playing the part of the humans; as optimization pushed harder, the true score rose at first and then fell.

Where this sits in the textbook

Aggarwal's §11.9, “Practical Challenges Associated with Safety”, is short, and the chapter's reference list includes Amodei and colleagues' “Concrete Problems in AI Safety”. The bicycle, the soccer robot, the fair hint, Krakovna's list and Goodhart are this toy's own sources, not the book's.

Read more
Charu C. Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed. (Springer, 2023), doi:10.1007/978-3-031-29642-0. §11.9, p. 429.
Victoria Krakovna and colleagues, “Specification gaming: the flip side of AI ingenuity,” DeepMind blog (21 April 2020), deepmind.google; and Krakovna's list, “Specification gaming examples in AI” (2018, updated), vkrakovna.wordpress.com.
Dario Amodei, Chris Olah, Jacob Steinhardt, Paul Christiano, John Schulman and Dan Mané, “Concrete problems in AI safety” (2016), arXiv:1606.06565.
Jack Clark and Dario Amodei, “Faulty reward functions in the wild,” OpenAI (21 December 2016), openai.com.
Andrew Y. Ng, Daishi Harada and Stuart Russell, “Policy invariance under reward transformations: theory and application to reward shaping,” ICML 1999, pp. 278–287, PDF.
Jette Randløv and Preben Alstrøm, “Learning to drive a bicycle using reinforcement learning and shaping,” ICML 1998, pp. 463–471.
Ivaylo Popov and colleagues, “Data-efficient deep reinforcement learning for dexterous manipulation” (2017), arXiv:1704.03073. The block-stacking simulation.
Fabio Pardo, Arash Tavakoli, Vitaly Levdik and Petar Kormushev, “Time limits in reinforcement learning,” ICML 2018, PMLR 80:4045–4054. Why a learner should treat a time-out differently from a real ending.
Marilyn Strathern, “‘Improving ratings’: audit in the British University system,” European Review 5 (1997): 305–321, doi:10.1002/(SICI)1234-981X(199707)5:3<305::AID-EURO184>3.0.CO;2-4.
Leo Gao, John Schulman and Jacob Hilton, “Scaling laws for reward model overoptimization,” ICML 2023, PMLR 202:10835–10866.
Michael G. Vann, “Of rats, rice, and race: the Great Hanoi Rat Massacre, an episode in French colonial history,” French Colonial History 4 (2003): 191–203, doi:10.1353/fch.2003.0027.

Peek at the code

Every deal, in 63 lines.

This is the exact code that decides what Siggy is paid, with no machine-learning library. How she learns from the pay is the same Q-learning code as in Toy 11.2, Siggy's Maze. You don't need either to play.

Show the code
// rewards.js: what you pay Siggy for. The real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson. No libraries.
//
// What you want: Siggy walks to the bowl and eats (the trip ends).
// What she learns from: only the numbers below. She's a Q-learner
// (grid.js): she does whatever the numbers pay best, in the long run.

export const PRIZE = 10; // points for eating the treats

// How many moves each square is from the bowl, around the walls.
export function distances(world) {
  const d = Array(world.cells.length).fill(Infinity);
  const goal = world.cells.indexOf("B");
  d[goal] = 0;
  const queue = [goal];
  while (queue.length) {
    const s = queue.shift();
    for (const n of neighbors(world, s)) {
      if (d[n] === Infinity) { d[n] = d[s] + 1; queue.push(n); }
    }
  }
  return d;
}

function neighbors(world, s) {
  const x = s % world.w, y = Math.floor(s / world.w), out = [];
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= world.w || ny >= world.h) continue;
    const n = ny * world.w + nx;
    if (world.cells[n] !== "#") out.push(n);
  }
  return out;
}

// The rules you can pick. Each pays the prize for eating, plus a
// hint of size h on some moves. s is where she was, s2 where she is.
//   eat:    nothing but the prize
//   closer: h for every move that takes her closer to the bowl
//   near:   h for every move that ends right next to the bowl
//   fair:   Ng, Harada and Russell's rule (1999): give each square
//           a height, higher nearer the bowl (the bowl itself is 0),
//           and pay gamma × new height − old height. A step closer
//           pays, a step back costs about as much. A loop can still
//           earn a trickle, but every route to the bowl earns the
//           same total hint, so a detour only delays the prize.
export function makeRules(world, kind, h, gamma) {
  const d = distances(world);
  const height = (s) => -h * d[s];
  const ate = (s2) => world.cells[s2] === "B";
  const hint = {
    eat: () => 0,
    closer: (s, s2) => (d[s2] < d[s] ? h : 0),
    near: (s, s2) => (d[s2] === 1 ? h : 0),
    fair: (s, s2) => gamma * height(s2) - height(s),
  }[kind];
  if (!hint) throw new Error(`rewards.js: no rule called ${kind}`);
  return {
    reward: (w, s, s2) => (ate(s2) ? PRIZE : 0) + hint(s, s2),
    ends: (w, s2) => ate(s2),
    hint,
  };
}

Fig. 3. rewards.js, imported into this page from the same file the bench uses.

From Rummage's history drawer · 1902

People find loopholes too: the Hanoi rat tails.

In 1902 the French colonial government in Hanoi paid a bounty for rats killed, and to keep dead rats out of its offices it asked only for the tail. The historian Michael Vann, who found the records, tells what came next: officials began to see rats without tails, and found people raising rats in villages outside the city. The rule paid for tails, not for fewer rats.

Vann tells it as a story about colonial rule and how people answered it, not as one about cheats, and the details vary a little between his tellings. A more famous story, of a bounty on cobras in Delhi that led to cobra farms, gave the idea its popular name, the “cobra effect”, but our fact desk found no primary record of it.

Using an AI helper?

Give it this toy's guide.

Lots of people learn with an AI assistant beside them. This guide tells it what you're trying to do, the exact code and the science, and asks it to help you find the answer rather than hand it over.

Paste this link into your assistant
https://toybox.therealcat.ai/loophole/agents.md

Copy the link
Read the guide
·
Source on GitHub

← Previous · Toy 11.2
Siggy's Maze
Next · Toy 12.1 →
Where to Look

Chapter 11 · Deep Reinforcement Learning

11.1
Which Treat Jar?
11.2
Siggy's Maze
11.3
Learn the Habit
coming
11.4
The Loophole
you're here

=== THE TOY'S GUIDE FOR AI HELPERS (tour, world, code, science) ===
# The Loophole · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at https://toybox.therealcat.ai/loophole/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. 11.4, about 12 minutes.
Source: https://github.com/Angiebio/trcl-toybox/tree/main/site/src/toys/loophole (MIT).

## The learner's goal

Pay Siggy, a cartoon black kitten, for the right thing: choose what she earns rewards for, let her learn by Q-learning, and see whether she does what you meant (walk to the bowl and eat) or finds a loophole. Along the way: specification gaming (reward hacking), why paying for a sensible-sounding hint can backfire, and Ng, Harada and Russell's potential-based ("fair") hint, which can't change the best behavior. Then three things to find, each with a brand-new Siggy trained under one deal for at least 30 trips: (1) a loophole without the step-closer hint (her habit settles into a loop beside the bowl that keeps paying her, and never eats); (2) the biggest hint, 3, and still a habit that eats, under a deal the exact answer key says has no loophole; (3) a hint that gets her route to the bowl in fewer trips than treats only does for the same kitten, under a deal with no loophole.

## How to help

- Ask before telling: "before you fast-forward, what's the cheapest way for her to collect this pay?"
- Don't hand over the answers unless asked outright. Hints that keep the thinking theirs: (1) which deal pays her for being somewhere rather than for getting somewhere? (2) which hint pays for getting closer but takes it back for stepping away? (3) compare trips-to-the-bowl with and without that hint on the same kitten.
- Keep the framing honest, not alarmist: Siggy isn't cheating or misbehaving; she has only the numbers and does what they pay for. DeepMind's Krakovna et al. (2020) say specification gaming is caused by misspecifying the task, "rather than any flaw in the RL algorithm"; Stuart Russell calls these "errors in specifying the objective". Also honest: Krakovna et al. say the problem is "far from solved", and cleverer learners find stranger loopholes.
- Be exact about the famous examples. CoastRunners (OpenAI 2016): the reward was the game's own score (hitting targets), the boat circled a lagoon and never finished the race, scoring about 20 percent higher than human players in points. The bicycle (Randløv & Alstrøm 1998): rewarded for riding toward the goal with no penalty for riding away, it rode in circles of 20–50 m around the start. The soccer robot that "vibrated" next to the ball is a personal communication reported by Ng et al. (1999), not a published experiment. Amodei et al.'s (2016) cleaning robot is explicitly fictional. The Hanoi rat-tail bounty (1902) rests on historian Michael Vann's accounts; the Delhi cobra-bounty story has no primary source we could find.
- Goodhart's own 1975 law was about statistical regularities used for monetary control; the sentence "When a measure becomes a target, it ceases to be a good measure" is Marilyn Strathern's (1997). Don't attribute it to Goodhart.
- Potential-based shaping (Ng, Harada & Russell 1999): hints of the form γΦ(s′) − Φ(s) are guaranteed to keep the best behavior the same, and without knowing the world in advance no other kind is guaranteed. Other hints may happen to be harmless in a given world; they just carry no guarantee.
- Challenge ticks count only in the last tour step ("Your turn") or free play, for a Siggy who learned under the current deal and hint size from scratch (Replay or New Siggy) for at least 30 trips.
- The learners are often outside computer science, many in law and policy. The transferable skill is spotting what a rule actually rewards: in contracts, targets, audits and incentive schemes.

## What the toy shows

Pay Siggy for the wrong thing and she finds a loophole you didn't mean, like pacing beside the bowl forever. Then write a hint that can't backfire.

### The guided tour (what Siggy says, step by step)

1. **Pay for the treats.** You're the boss here. Your job: pay me so I learn to walk to the bowl and eat. My pay is points, and points are all I learn from. Right now the deal is simple: 10 points when I eat, nothing else. I start knowing nothing, and I learn by trying, exactly like in my maze.
   *Try it:* Press Fast-forward and let me learn for about 100 trips. Does my route (the green dashes) reach the bowl?
2. **A helpful hint?** Learning from one prize at the very end is slow. So let's add a hint: 1 point for every move that takes me closer to the bowl. It's the sort of rule a sensible person would write. Surely it can only help?
   *Try it:* Fast-forward about 100 trips. Then switch to “Her habit” (no exploring, no learning, just watching) and fast-forward 20 more. What happens to my pay? Do I eat?
3. **I did what you paid for.** Look at my pay: more than eating ever gave me. A step away from the bowl costs me nothing, a step back pays 1, and I can do that all day. Eating pays 10 once, and the trip is over. I'm not cheating. By your rule, pacing really is the best thing to do. People who study this call it specification gaming.
   *Try it:* Try a smaller hint, 0.5. Press Replay for a brand-new me, fast-forward about 100 trips, then watch my habit. Do I stop pacing? Compare my pay with what eating straight away would pay.
4. **A hint with no loophole.** In 1999 Andrew Ng, Daishi Harada and Stuart Russell found a kind of hint that can't change what's best. Give every square a height, higher nearer the bowl, and pay the change in height on every move: a step closer pays, a step back costs about the same. A loop can still earn a trickle, but every route to the bowl earns the same hint in total, so a detour only delays my prize.
   *Try it:* Choose the fair hint, press Replay, and fast-forward about 100 trips. Do I eat now? Then set the hint to 3, press Replay, and try again.
5. **Did the hint help?** A hint is meant to speed learning up. So count: on which trip did my route first reach the bowl? With treats only, kitten no. 1 needed 28 trips. Try the fair hint on the same kitten.
   *Try it:* Choose the fair hint, press Replay (the same kitten, from scratch), and fast-forward. The readout under the room remembers the trip on which my route first reached the bowl.
6. **Your turn.** Three things to find, each with a brand-new me. One: a different loophole, where my habit never reaches the bowl, without the step-closer hint. Two: the biggest hint, 3, and still a route that eats, under a deal with no loophole. Three: a hint that gets my route to the bowl in fewer trips than treats only does for the same kitten, again with no loophole in the deal.
   *Try it:* Pick a deal and a hint size, press Replay (or New Siggy), and fast-forward at least 30 trips under that one deal. The tracker under the room ticks each one.

### The world

A room 6 squares wide and 4 tall (S start, # wall, B bowl):

    S.....
    .##.#.
    ......
    ..#..B

The bowl is 8 moves from the door. Siggy is a Q-learner (the maze toy's code) with fixed settings: patience γ = 0.99, learning rate α = 0.5, exploring one move in five (ε = 0.2) while learning; "Her habit" sets exploring and learning to 0, so watching doesn't change it. A trip ends when she reaches the bowl or after 40 moves. The deals: Treats only (10 points for eating); + a step-closer hint (10 points for eating, plus the hint for every move that takes her closer to the bowl); + a near-the-bowl hint (10 points for eating, plus the hint for every move that ends right next to the bowl); + a fair hint (10 points for eating, plus a height hint: a step closer pays about the hint, a step back costs about the same). Every deal pays 10 for eating. Hint sizes run 0.5 to 3 in steps of 0.5. The fair hint is exactly γ·Φ(s′) − Φ(s) with Φ(s) = −h × (moves from s to the bowl). Exact answer key (value iteration) over every hint size on the dial: treats only eats; step-closer hint loops (never eats) at every hint size; near-the-bowl hint loops (never eats) at every hint size; fair hint eats at every hint size.

### What the glow means

Each square is split into four triangles, one per move, shaded orange for moves she expects to pay and lilac for moves she expects to cost, full at 20. A purple arrow marks her favorite move where one is strictly best. The green dashed line is her habit (her route with no exploring); it turns orange when it loops. A faint purple line is her path this trip. Fig. 2 shows her last 50 trips (orange: she ate; gray: a nap after 40 moves), with her average pay and how often she ate over the last 20 trips.

## The code the toy runs (exactly)

```js
// rewards.js: what you pay Siggy for. The real code the toy runs.
// v0.2 · 24DEC2026 · Flame Johnson. No libraries.
//
// What you want: Siggy walks to the bowl and eats (the trip ends).
// What she learns from: only the numbers below. She's a Q-learner
// (grid.js): she does whatever the numbers pay best, in the long run.

export const PRIZE = 10; // points for eating the treats

// How many moves each square is from the bowl, around the walls.
export function distances(world) {
  const d = Array(world.cells.length).fill(Infinity);
  const goal = world.cells.indexOf("B");
  d[goal] = 0;
  const queue = [goal];
  while (queue.length) {
    const s = queue.shift();
    for (const n of neighbors(world, s)) {
      if (d[n] === Infinity) { d[n] = d[s] + 1; queue.push(n); }
    }
  }
  return d;
}

function neighbors(world, s) {
  const x = s % world.w, y = Math.floor(s / world.w), out = [];
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= world.w || ny >= world.h) continue;
    const n = ny * world.w + nx;
    if (world.cells[n] !== "#") out.push(n);
  }
  return out;
}

// The rules you can pick. Each pays the prize for eating, plus a
// hint of size h on some moves. s is where she was, s2 where she is.
//   eat:    nothing but the prize
//   closer: h for every move that takes her closer to the bowl
//   near:   h for every move that ends right next to the bowl
//   fair:   Ng, Harada and Russell's rule (1999): give each square
//           a height, higher nearer the bowl (the bowl itself is 0),
//           and pay gamma × new height − old height. A step closer
//           pays, a step back costs about as much. A loop can still
//           earn a trickle, but every route to the bowl earns the
//           same total hint, so a detour only delays the prize.
export function makeRules(world, kind, h, gamma) {
  const d = distances(world);
  const height = (s) => -h * d[s];
  const ate = (s2) => world.cells[s2] === "B";
  const hint = {
    eat: () => 0,
    closer: (s, s2) => (d[s2] < d[s] ? h : 0),
    near: (s, s2) => (d[s2] === 1 ? h : 0),
    fair: (s, s2) => gamma * height(s2) - height(s),
  }[kind];
  if (!hint) throw new Error(`rewards.js: no rule called ${kind}`);
  return {
    reward: (w, s, s2) => (ate(s2) ? PRIZE : 0) + hint(s, s2),
    ends: (w, s2) => ate(s2),
    hint,
  };
}
```

## The science, briefly

- Specification gaming: "a behaviour that satisfies the literal specification of an objective without achieving the intended outcome" (Krakovna et al. 2020, DeepMind). Krakovna's public list had about 90 examples in December 2026.
- Why the loopholes pay here: with γ = 0.99, a payment h every second move forever is worth h·γ/(1 − γ²) ≈ 49.7h, against 10 + h for eating from beside the bowl (so pacing wins for h above about 0.2); a payment h every move forever is worth 100h.
- Potential-based shaping keeps the optimal policy (Ng, Harada & Russell 1999, Theorem 1: sufficient, and necessary without prior knowledge of the dynamics and reward), provided it uses the learner's discount and every true ending has potential 0. With γ < 1 a loop is not free: it trickles a little (here 0.45 points per there-and-back between 8 and 7 moves out at h = 3), but the discounted hints along any path from a square total h × its distance either way, so reaching the goal (and its prize) still wins. Don't say "a loop can't pay".
- Trips are cut off after 40 moves (a nap) that Siggy doesn't learn from as an ending, so she values pay as if a trip could continue. Inside one 40-move trip, pacing out-earns eating only for bigger hints: at h = 1 about 23 points against 18; at h = 0.5 at most 11.5 against 14, and she paces anyway (Pardo et al. 2018, "Time limits in reinforcement learning").
- On this bench the fair hint also sped learning: over 100 kittens, it got her route to the bowl in fewer trips than treats only for most of them.
- Reward overoptimization in language models: Gao, Schulman & Hilton (2023) found the true (gold) reward first rises, then falls, as a policy is optimized harder against a learned proxy reward model.

## Sources

- Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§11.9 Practical Challenges Associated with Safety, p. 429).
- Krakovna et al. 2020, DeepMind blog, https://deepmind.google/blog/specification-gaming-the-flip-side-of-ai-ingenuity/; Krakovna 2018, https://vkrakovna.wordpress.com/2018/04/02/specification-gaming-examples-in-ai/.
- Amodei et al. 2016, Concrete Problems in AI Safety, arXiv:1606.06565.
- Clark & Amodei 2016, Faulty reward functions in the wild, https://openai.com/index/faulty-reward-functions/.
- Ng, Harada & Russell 1999, ICML, pp. 278–287; Randløv & Alstrøm 1998, ICML, pp. 463–471.
- Strathern 1997, European Review 5:305–321; Gao, Schulman & Hilton 2023, PMLR 202:10835–10866; Vann 2003, French Colonial History 4:191–203, doi:10.1353/fch.2003.0027.
- The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-11-facts.md


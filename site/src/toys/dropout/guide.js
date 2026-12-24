// guide.js · Toy 5.5's briefing for a learner's AI helper, served as /dropout/agents.md.
// v0.2 · 24DEC2026 · Flame Johnson
//   v0.2 (reviews/dropout-gemini/): the page's new goal; the 256-team average and the weight scaling
//   rule kept apart; data-size limits at both ends; the whisker list; typical misses.
// Practical: everything here is read from the toy's own files (world.js, steps.js, stats.json) or
// checked by tests/dropout.test.js.

import { TOYS } from "../registry.js";
import { STEPS, SAID } from "./steps.js";
import { KEEP, ROUNDS, RATE, WORLDS, NOISE, NEW, TOUR_SEED, CHALLENGE_SEED, MODES } from "./world.js";
import STATS from "./stats.json";

export function dropoutGuide(code) {
  // registry.js has no play time for this toy yet (a shared file; the batch report asks for it),
  // and agentsMd() prints one, so the guide brings its own.
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "dropout") };
  const few = STATS.worlds.few, many = STATS.worlds.many, chal = few.rows[CHALLENGE_SEED - 1];
  return {
    toy,
    code,
    goal: "Help Siggy, a cartoon kitten, predict where a toy mouse stops when she bats it, even on slides she's never practiced, by switching her whiskers off at random while she practices. Her network: one clue (how hard she bats a toy mouse) → eight helper neurons (\"whiskers\", tanh) → her guess of how far it slides (a plain weighted sum). Two networks practice the same slides from the same start; one uses dropout. The topic is dropout: what it does in practice, inverted scaling, the ensemble view, why it can reduce overfitting, and when it doesn't help.",
    tutoring: [
      "Ask before telling. \"Which ouch matters more, practice or new slides?\" works better than the answer.",
      "Keep means the chance a whisker stays in for one practice slide (Srivastava et al. 2014 call it p, the retention probability). Libraries usually ask for the drop rate instead (PyTorch's p, Keras's rate), which is 1 − keep. Say which one you mean.",
      "Inverted dropout (the toy's default): the whiskers still in send 1/keep times as much during practice, so Siggy's total is the same on average as with all of them; at test every whisker is in and nothing is scaled. The 2014 paper's way (also on the bench in free play): no scaling in practice, each whisker's outgoing pull times keep at test. Both match on average.",
      "The ensemble view: with 8 whiskers there are 256 teams sharing the same pulls. In this toy the full network at test equals the probability-weighted average of all 256 exactly, because the guess is a plain sum of the whiskers and nothing bends after them. Don't generalize that: when nonlinear layers follow the dropped one it's an approximation with no general guarantee (it works well in practice); with one hidden layer and softmax it's a renormalized geometric mean.",
      "Picking the keep by looking at the 40 new slides turns them into check slides (a validation set); a fair final score needs fresh slides. Don't call the toy's new-slide ouch a final test score after the learner has tuned on it. Don't say dropout always helps or always reduces overfitting. In the toy's 40 runs it helped most at keep 0.8 with 8 slides and helped less, or hurt, with keep 0.5 or 24 slides. Use the counts below.",
      `The challenge (new slides, seed ${CHALLENGE_SEED}, starts with keep 1, untrained) has three parts: (1) a keep below 1 where dropout's new-slide ouch is lower than no dropout's (for this run, 0.8 does it: ${chal.keep[0.8].test.toFixed(4)} vs ${chal.plain.test.toFixed(4)}); (2) a keep below 1 where it's higher (0.65 does it: ${chal.keep[0.65].test.toFixed(4)}); (3) after practice, switch off exactly one whisker: the one that raises the no-dropout network's new-slide ouch the most. Please let them search; hint at trying lower and higher keeps rather than naming one.`,
      "The ouch is half the average squared miss, so it looks small: a new-slide ouch of 0.02 is a typical (root-mean-square) miss of about 0.2 on the rug's scale. The bench prints each network's typical miss beside the verdict.",
      "Keep two things apart: the 256-team average (averaging every thinned network, weighted by its chance) and the weight scaling inference rule (one pass with every unit in, scaled to match). Here they agree exactly because nothing bends after the dropped whiskers; in deep nonlinear networks the rule only approximates the average.",
      "Dataset size cuts both ways. In the toy, dropout helped more with 8 practice slides than with 24. Srivastava et al. found no gain on extremely small sets (100 and 500 MNIST digits, on a network with about four million weights that could memorize through the noise), rising gains with more data, then a decline; Goodfellow et al. add little gain on very large datasets. 'Small' is relative to the problem and the network.",
      "Some whiskers matter hugely to the no-dropout network and some barely; it is the big cancelling pushes that make removals hurt. Don't say every removal wrecks it. Toy words first: whisker (hidden unit), keep (retention probability), switching off at random (dropout), practice slides / new slides (training / test set), practice ouch / new-slide ouch (training / test loss, half the squared miss, averaged), memorizing (overfitting), team (thinned network), leaning on each other (co-adaptation).",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep math optional and friendly.",
    ],
    steps: STEPS,
    world: `Synthetic data: slide = 0.9 × (1 − e^(−3 × strength)) + 0.05, each slide bumped up or down by up to ${NOISE} (uniform). Practice: ${WORLDS.few} slides (or ${WORLDS.many}), different for each seed; ${NEW.length} new slides, the same for every run. The tour uses seed ${TOUR_SEED}, the challenge seed ${CHALLENGE_SEED}.

Network: each whisker j computes h_j = tanh(w_j × (2 × strength − 1) + b_j); the guess is c + Σ v_j h_j. Fresh weights: w ~ U(−5, 5), b ~ U(−3, 3), v ~ U(−0.5, 0.5), c = 0.5, from the seed. Practice: ${ROUNDS.toLocaleString("en-US")} rounds of full-batch gradient descent at learning rate ${RATE}, ouch = average of ½(guess − slide)². With dropout, every whisker gets a fresh keep/drop coin flip for every slide in every round. Keep slider: ${KEEP.min} to ${KEEP.max}, step ${KEEP.step}. Scaling: ${MODES.map((m) => m.name).join(" or ")}.

Measured over ${STATS.seeds} runs (each with its own slides and start). With ${WORLDS.few} slides: no dropout averaged practice ouch ${few.plainPractice}, new-slide ouch ${few.plainTest}; dropout helped on new slides in ${few.keep[0.8].helped} runs at keep 0.8 (mean ${few.keep[0.8].test}), ${few.keep[0.65].helped} at 0.65, ${few.keep[0.5].helped} at 0.5. With ${WORLDS.many} slides: ${many.keep[0.8].helped}, ${many.keep[0.65].helped} and ${many.keep[0.5].helped}. Worst single-whisker damage (new-slide ouch increase): ${few.worst.plain} without dropout vs ${few.worst.dropout} with keep 0.8 (dropout sturdier in ${few.worst.sturdier}/${STATS.seeds}). Sum of the whiskers' push sizes, Σ|v_j h_j|, over the size of their total, |Σ v_j h_j|: ${few.cancel.plain.toFixed(1)}× without dropout, ${few.cancel.dropout.toFixed(1)}× with. The 2014 paper's scaling at keep 0.8 helped in ${few.testMode.helped}/${STATS.seeds}.`,
    glow: "Fig. 1 plots both guesses (where the mouse stops, from a chalk mark; below 0 means short of it) against strength: no dropout as a dashed purple line, dropout as an orange line; purple dots are the practice slides, small hollow dots the new slides. The table under it gives each network's practice ouch and new-slide ouch. A line under the table prints both guesses at the probe's strength. The whisker diagram is the dropout network (the no-dropout network has its own eight whiskers from the same start, not drawn): whiskers flicker off (sand-colored, dashed) with real random masks while it practices (each frame shows the team on one slide; every slide gets its own fresh draw); after practice, tapping a whisker switches it off in both networks at test time, and each single-whisker try is listed under the diagram with how much it raised the no-dropout network's new-slide ouch. \"Show the 256-team average\" draws the exact weighted average of all teams as a green dashed line (it lands on the dropout guess); \"five single teams\" draws five random teams faintly.",
    science: [
      "Hinton et al. (2012): each hidden unit \"randomly omitted from the network with a probability of 0.5\"; dropout \"prevents complex co-adaptations\"; at test the \"mean network\" with outgoing weights halved; for one hidden layer with softmax, exactly the geometric mean of the 2^N networks' predictions.",
      "Srivastava et al. (2014): units retained with probability p; \"If a unit is retained with probability p during training, the outgoing weights of that unit are multiplied by p at test time\"; 2^n thinned networks with weight sharing; typical p 0.5 for hidden units, 0.8 for inputs; no improvement on extremely small datasets (100, 500); 2–3× training time.",
      "Inverted dropout (CS231n; PyTorch: p = probability of zeroing, survivors scaled by 1/(1−p) in training, identity at evaluation; Keras: rate, scaled by 1/(1 − rate)). The sum is unchanged only on average.",
      "Weight scaling inference rule (Goodfellow et al. 2016, §7.12): exact for some models without nonlinear hidden units; \"There is not yet any theoretical argument for the accuracy of this approximate inference rule in deep nonlinear networks, but empirically it performs very well.\" Exact here (linear output fed by the one dropped layer; Baldi & Sadowski 2014).",
      "Not always helpful: reduces effective capacity (bigger models needed), little benefit for very large datasets, less effective with extremely few labeled examples (Goodfellow et al.; Srivastava et al.). Hinton's own 2004 attempt \"didn't seem to work any better than keeping the squared weights small\" (Google Brain AMA, 2016).",
      "Related but different: DropConnect drops weights, not units (Wan et al. 2013); MC dropout keeps dropout on at prediction time to estimate uncertainty (Gal & Ghahramani 2016).",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§5.5 Ensemble Methods; §5.5.4 Dropout, p. 185).",
      "Hinton, Srivastava, Krizhevsky, Sutskever & Salakhutdinov 2012, arXiv:1207.0580.",
      "Srivastava, Hinton, Krizhevsky, Sutskever & Salakhutdinov 2014, JMLR 15:1929–1958, https://jmlr.org/papers/v15/srivastava14a.html",
      "Goodfellow, Bengio & Courville 2016, Deep Learning §7.12, https://www.deeplearningbook.org/contents/regularization.html",
      "Baldi & Sadowski 2014, Artificial Intelligence 210:78–122, doi:10.1016/j.artint.2014.02.004.",
      "Wan et al. 2013, PMLR 28(3):1058–1066; Gal & Ghahramani 2016, PMLR 48:1050–1059.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-2.7-4.4-5.5-facts.md",
    ],
  };
}

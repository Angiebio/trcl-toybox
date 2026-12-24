// guide.js · Toy 4.6's briefing for a learner's AI helper, served as /optimizers/agents.md.
// v0.3 · 24DEC2026 · Flame Johnson
//   v0.3 (reviews/optimizers-gemini/): an upset can be measured against a tour race she watched;
//   what a learning rate and a keep are; the exact formulas step downhill with every symbol named;
//   what long, noisy training changes (AdaGrad's caveat, a shrinking learning rate, saddle points).
//   v0.2 (reviews/optimizers-v1/, GPT): the racers feel the slope where each one stands; "home" is
//   defined; momentum's tenfold is at equal learning rates; AdaGrad's multiplier shrinks, not its
//   step; the tour's before-and-after words.
// Practical: everything here is read from the toy's own files or computed by search.js at build
// time, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { HILLS, RACERS, RULES, TROPHIES, racerOf } from "./world.js";
import { search, shrinkingRate, SHRINK } from "./search.js";

export function optimizersGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "optimizers") };
  const f = search();
  const shrunk = shrinkingRate();
  const cell = (x) => (x.flew ? "flew off" : x.settle !== null ? String(x.settle) : x.touch !== null ? `touched ${x.touch}, never settled` : "never");
  return {
    toy,
    code,
    goal: `Race six optimizers (ways of walking downhill on a loss surface) from the same start to Siggy's cushion on five made-up hills, and show that no single one wins everywhere: win four trophies, a race won by plain gradient descent, one won by momentum or Nesterov, one won by AdaGrad, RMSProp or Adam, and an upset (a new starting spot that changes the winner on a hill she has already seen raced; a tour race she watched to the end counts as the comparison, though a tour race never earns a trophy itself). A racer finishes when it reaches the cushion and stays there for the rest of the race; the first to finish wins. Races count for trophies once the learner has picked the hill or tapped a start herself.`,
    tutoring: [
      "Ask before telling: \"Which racer do you think will like this hill, and why?\" works better than the answer.",
      "Don't hand over where each trophy is unless asked outright. Plain gradient descent wins the round bowl from every start we tried; momentum racers win the long valley from many starts; AdaGrad wins the plateau from most starts; an upset is easiest on the long valley or the lined-up valley (try starts near the middle versus far out).",
      "The key idea: every racer starts at the same spot and feels the slope wherever it stands (Nesterov feels it a little ahead); they differ in how they turn slopes into steps and in what they remember. Momentum remembers its speed. AdaGrad, RMSProp and Adam remember how steep each setting has been and scale that setting's step by it. Plain gradient descent remembers nothing.",
      "The board's two words: the learning rate is the multiplier that turns a slope into a step; keep is how much of its memory (old speed, or how steep the ground has been) a racer carries into each step, so 0.9 keeps 90%. Papers often call it a 'decay rate', which can mislead pharmacy and nursing students, for whom a 0.9 decay would mean 90% gone.",
      "Watch for over-generalizing. These are made-up hills built to show one trick each, with two settings, exact slopes, 300-step races and settings fixed by hand. Real networks have millions of settings, noisy slopes from mini-batches (stochastic gradient descent), thousands of steps and learning rates that shrink during training. AdaGrad's strong showing here is partly the short races: Goodfellow et al. (§8.5.1) say its growing total can shrink the steps prematurely in deep networks. The honest lesson is that the winner depends on the problem (and the settings), which large benchmarks also find; not that any racer is 'best'.",
      "Adam is popular, not magic: it lost several races here, and Reddi, Kale & Kumar (2018) built simple convex problems where it fails to converge.",
      "RMSProp came from a 2012 lecture slide (Hinton's Coursera course), not a paper. Momentum's 'heavy ball' is Polyak's own phrase (1964). The look-ahead form of Nesterov momentum is Sutskever et al.'s 2013 rewriting of Nesterov's 1983 method.",
      "The learners are often outside computer science (nursing, pharmacy, law, policy, business, teens). Keep the math optional and friendly.",
    ],
    steps: STEPS.map((s) => (s.after ? { ...s, say: `${s.say} (After the race:) ${s.after}` } : s)),
    world: `Five made-up hills, each with two settings (setting 1, setting 2), a cushion (ouch within ${HILLS[0].ring} of the bottom) and a paw print:
${HILLS.map((h) => `- ${h.name}: ${h.about.replace("A made-up hill for teaching: ", "")} Paw print (${h.start.map((v) => v.toFixed(2)).join(", ")}).`).join("\n")}

Six racers, each with the same settings on every hill (chosen by hand once so that each finishes most races):
${RACERS.map((r) => `- ${r.token}: ${r.name}, ${r.settings}.`).join("\n")}

A race lasts up to ${RULES.maxSteps} steps. Finishing means reaching the cushion and staying there to the end; the first to finish wins; a tie names no winner.

From each hill's paw print (steps to finish; search.js):

| Hill | ${RACERS.map((r) => r.token).join(" | ")} | Winner |
|---|${RACERS.map(() => "---").join("|")}|---|
${HILLS.map((h) => `| ${h.name} | ${RACERS.map((r) => cell(f.paw[h.key].racers[r.key])).join(" | ")} | ${f.paw[h.key].winner ? racerOf(f.paw[h.key].winner).short : "none"} |`).join("\n")}

Wins from a 9 × 9 grid of starts on each map (starts already at the cushion skipped):

| Hill | starts | ${RACERS.map((r) => r.token).join(" | ")} | none |
|---|---|${RACERS.map(() => "---").join("|")}|---|
${HILLS.map((h) => `| ${h.name} | ${f.grid[h.key].n} | ${RACERS.map((r) => f.grid[h.key].wins[r.key]).join(" | ")} | ${f.grid[h.key].wins.none} |`).join("\n")}

Trophies: ${TROPHIES.map((t) => `${t.name} (a race ${t.says})`).join("; ")}.

One check outside the race (search.js shrinkingRate): RMSProp on the ${SHRINK.hill} with a learning rate that shrinks, ${SHRINK.rate} ÷ (1 + t ÷ ${SHRINK.T}) at step t, settles at step ${shrunk.settle}; with its fixed rate it never settles within ${RULES.maxSteps} steps.`,
    glow: "The map: purple contour lines are levels of the ouch; the orange ring is the cushion; the paw print is the start. Each racer is a lettered token (GD, Mo, Ne, AG, RP, Ad) with its own color and dash pattern, leaving a trail; a token fills in when that racer has finished. Before a race the six tokens wait on a three-by-two grid beside the paw print so all of them show (display only: every walk starts on the paw print itself). The board lists every racer's status at the replayed step in words. Fig. 2 plots each racer's ouch above the bottom, step by step, on a ten-times scale, with the cushion's height as a dashed line.",
    science: [
      "Notation: at step t (1, 2, …) each racer gets the slope g at its spot w (pairs, one number per setting; squares and divisions are per setting); η is the learning rate, β the keep, ε = 10⁻⁸. Every update subtracts: the racers go downhill.",
      "Plain gradient descent: w ← w − η g.",
      "Momentum (Polyak 1964, the 'heavy ball method'; Rumelhart, Hinton & Williams 1986 called it an acceleration method and a 'momentum term'): v ← βv − η g; w ← w + v. On a steady slope its step grows toward η‖g‖/(1 − β), ten times a plain step with the same learning rate for β = 0.9 (Goodfellow §8.3.2). In this race momentum's rate is 0.06 against plain's 0.3, so its top speed on a steady slope is twice plain's step.",
      "Nesterov momentum (Sutskever, Martens, Dahl & Hinton 2013, rewriting Nesterov 1983): v ← βv − η g_ahead; w ← w + v, where g_ahead is the slope at w + βv, where the coasting would land. It uses that slope instead of g, so it needs one slope per step. Nesterov's 1983 guarantee uses a share of the old step that climbs toward 1; this racer keeps it fixed at 0.9. Nesterov's 1983 method is an accelerated method for smooth convex problems with an O(1/k²) guarantee; Goodfellow §8.3.3 notes that with stochastic gradients it does not improve the rate.",
      "AdaGrad (Duchi, Hazan & Singer 2011): S ← S + g² (per setting), then w ← w − η g ÷ (√S + ε). Totals only grow, so each setting's multiplier only shrinks (Zeiler 2012; Goodfellow §8.5.1); a steeper slope can still make a longer step.",
      "RMSProp (Hinton, Coursera Lecture 6e, 2012; credited there to Tijmen Tieleman, unpublished): S ← βS + (1 − β)g² with β = 0.9 (the slide's MeanSquare), then w ← w − η g ÷ (√S + ε). Never published as a paper. Goodfellow presents it as AdaGrad with a fading average; Hinton's slide framed it as a mini-batch version of rprop.",
      "Adam (Kingma & Ba 2015, 'adaptive moment estimation'): m ← β₁m + (1−β₁)g; v ← β₂v + (1−β₂)g²; m̂ = m/(1−β₁ᵗ), v̂ = v/(1−β₂ᵗ); w ← w − α m̂/(√v̂ + ε) (α is the learning rate, η elsewhere on the page). Defaults α = 0.001, β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸ (this toy uses α = 0.1 for its small map). Steps are 'approximately bounded' by α. Reddi, Kale & Kumar (2018) found an error in the original convergence proof and simple convex problems where Adam does not converge.",
      "Per-setting step sizes (AdaGrad, RMSProp, Adam) act along the coordinate axes, so turning the hill changes their walk; plain gradient descent, momentum and Nesterov are unchanged by turning the hill (their walks just turn with it). The lined-up valley is the long valley turned, with its paw print turned too.",
      "No optimizer always wins: Goodfellow §8.5.4: 'there is currently no consensus'. Schmidt, Schneider & Hennig (ICML 2021; 15 optimizers, 8 problems, over 50,000 runs): 'Optimizer performance varies greatly across tasks' and no method clearly dominates, though Adam 'remains a strong contender'. Wilson et al. (2017) found adaptive methods can generalize worse than SGD on their tasks. The No Free Lunch theorem (Wolpert & Macready 1997) averages over all possible problems, so it says little about the structured problems we actually train on.",
      "Traps in many dimensions: Dauphin et al. (NeurIPS 2014) argue that in high-dimensional problems the critical points that slow training are mostly saddle points, not local minima, so the bumpy hill's closed dip is a two-setting picture, not a portrait of a real network's troubles.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§4.5.2 momentum, §4.5.3 Nesterov, §4.5.4 AdaGrad and RMSProp, §4.5.5 Adam).",
      "Polyak, Some methods of speeding up the convergence of iteration methods, USSR Comput. Math. Math. Phys. 4(5):1–17 (1964), doi:10.1016/0041-5553(64)90137-5.",
      "Sutskever, Martens, Dahl & Hinton, On the importance of initialization and momentum in deep learning, ICML 2013, https://proceedings.mlr.press/v28/sutskever13.html",
      "Duchi, Hazan & Singer, Adaptive Subgradient Methods for Online Learning and Stochastic Optimization, JMLR 12:2121–2159 (2011), https://jmlr.org/papers/v12/duchi11a.html",
      "Hinton (with Srivastava & Swersky), Neural Networks for Machine Learning, Coursera, Lecture 6 slides (2012), https://www.cs.toronto.edu/~hinton/coursera/lecture6/lec6.pdf",
      "Kingma & Ba, Adam: A Method for Stochastic Optimization, ICLR 2015, arXiv:1412.6980.",
      "Reddi, Kale & Kumar, On the Convergence of Adam and Beyond, ICLR 2018, arXiv:1904.09237.",
      "Dauphin, Pascanu, Gulcehre, Cho, Ganguli & Bengio, Identifying and attacking the saddle point problem in high-dimensional non-convex optimization, NeurIPS 2014, https://proceedings.neurips.cc/paper/2014/hash/04192426585542c54b96ba14445be996-Abstract.html",
      "Schmidt, Schneider & Hennig, Descending through a Crowded Valley: Benchmarking Deep Learning Optimizers, ICML 2021, https://proceedings.mlr.press/v139/schmidt21a.html",
      "Goodfellow, Bengio & Courville, Deep Learning, MIT Press 2016, §8.3 and §8.5, https://www.deeplearningbook.org/contents/optimization.html",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-4.3-4.6-4.7-facts.md",
    ],
  };
}

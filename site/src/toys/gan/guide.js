// guide.js · Toy 12.5's briefing for a learner's AI helper, served as /gan/agents.md.
// v0.1 · 24DEC2026 · Flame Johnson (gan builder)
// Practical: everything here is read from the toy's own files, computed by search.js at build time
// or read from survey.json, so the guide can't drift from the toy.

import { TOYS } from "../registry.js";
import { STEPS } from "./steps.js";
import { DIARY_SIZE, HUMPS, ZONES, RATES_G, RATES_D, TURNS, M, ROUNDS, EVERY, PAGE, PAGE_RUN, BATCH, ODDS_NEED, NOTES } from "./world.js";
import { CONTRASTS } from "./survey.js";
import { search } from "./search.js";

export const GOAL = "get the forger to fake both kinds of Siggy's naps, the short catnaps and the long ones, instead of just one kind.";

export function ganGuide(code) {
  // the registry gives play time to live toys; until this one's entry has it, say twelve minutes
  const toy = { minutes: 12, ...TOYS.find((t) => t.slug === "gan") };
  const f = search(), S = f.survey, P = S.by.page.t;
  const r2 = (n) => n.toFixed(2);
  const n0 = (n) => n.toLocaleString("en-US");
  const pc = (v) => `${Math.round(100 * v)}%`;
  const a300 = f.at[300], a1500 = f.at[1500];
  return {
    toy,
    code,
    goal: `Siggy, a cartoon black kitten, keeps a diary of ${DIARY_SIZE} naps (synthetic) in two kinds: catnaps around ${HUMPS.catnap.mid} minutes and long naps around ${HUMPS.long.mid}, so the real naps make two humps. A tiny forger network turns random numbers into fake nap lengths; a tiny detective network scores any nap length from 0 (fake) to 1 (real). They train against each other: a generative adversarial network (GAN). The learner's goal: ${GOAL} At the page's settings most forgers end up faking one kind only (mode collapse) and hop between the two humps (oscillation); the learner finds that luck (the run number) and the settings (how fast each network learns, and how many detective steps per round) change the odds.`,
    tutoring: [
      "Ask before telling: \"The forger never sees a real nap. So how does it know where to put its fakes?\" works better than the answer (it follows the detective's score uphill, at its fakes only).",
      `Don't hand over the challenge's settings. For orientation only: at the page's settings ${S.grid.page} of the ${BATCH} forgers cover both humps; ${S.grid.reach} of the ${S.grid.n} settings on the sliders reach ${ODDS_NEED} of ${BATCH}. Ask which way each setting should push the odds, and let them test it.`,
      `The three field notes count only for runs and settings the learner chose (a tour preset's run never counts): Caught hopping (a run with at least one hop), Both humps (a run that ends at round ${n0(ROUNDS)} with at least a fifth of the fakes in each hump's zone), Better odds (with settings they chose, at least ${ODDS_NEED} of ${BATCH} forgers cover both humps).`,
      "Common mix-ups: the detective's score is a score, not a probability you can trust; it equals p_real/(p_real + p_fake) only for a perfect detective. GAN training does not promise that both networks keep improving or that it settles (the 2014 convergence proof assumes a perfect detective at every step and updates to the forger's whole distribution, not network weights). Mode collapse here is partial (one hump of two), the common kind; complete collapse (one single value) is rare. A learning rate multiplies the slope; it isn't a step length. Falling or rising ouches are a game's moves, not one score going downhill. GANs are not adversarial examples (Aggarwal §12.4 vs §12.5).",
      "Use their words first: forger, detective, score, fakes, humps, hops. Bring in generator, discriminator, mode collapse, non-convergence, noise z, hyperparameters and Nash equilibrium when they're ready.",
      "The learners are often outside computer science (nursing, pharmacy, medicine, law, policy, business, teens). An analogy that works: a counterfeiter who only hears 'pass' or 'fail' from an inspector, never sees real money, and learns to print the one note the inspector waves through.",
    ],
    steps: STEPS,
    world: `Siggy's diary: ${DIARY_SIZE} made-up naps from a fixed seed, half catnaps (bell curve around ${HUMPS.catnap.mid} minutes, spread ${HUMPS.catnap.spread}) and half long naps (around ${HUMPS.long.mid}, spread ${HUMPS.long.spread}). The networks see lengths scaled as (minutes − 50) / 30.

- The forger: one random number z (evenly likely from −1 to 1) in, 6 tanh helpers, one nap length out. It starts small, so its first fakes huddle near 45 to 49 minutes, between the humps.
- The detective: one nap length in, 8 tanh helpers, a sigmoid out: the "looks real" score from 0 to 1.
- A round: k detective steps (each on ${M} real naps from the diary and ${M} fakes, plain gradient descent on its log loss, averaged), then one forger step (${M} fakes, plain gradient descent on −log(score): the "non-saturating" rule the 2014 paper suggests). The forger's step passes blame back through the detective without changing it; the forger never reads the diary.
- Settings: forger's learning rate ${RATES_G.join(", ")}; detective's learning rate ${RATES_D.join(", ")}; detective steps per round ${TURNS.join(", ")}. The page's settings: forger ${PAGE.rateG}, detective ${PAGE.rateD}, ${PAGE.k} step. A run is ${n0(ROUNDS)} rounds and is fixed by its settings and run number (seeded), so run no. ${PAGE_RUN} is the same everywhere.
- The judge: every ${EVERY} rounds, the forger's fakes for 400 evenly spread z are sorted into the catnap zone (${ZONES.catnap.join("–")} minutes) and the long-nap zone (${ZONES.long.join("–")}). A hump is covered when at least a fifth of the fakes land in its zone (real naps: ${pc(f.real.catnap)} and ${pc(f.real.long)}). Verdicts: both humps, catnaps only, long naps only, between humps. A hop: one hump only, then later the other hump only, with no "both" in between.
- Train ${BATCH} forgers: runs 1 to ${BATCH} at the current settings, each to round ${n0(ROUNDS)}, judged at the end.

The page's run, no. ${PAGE_RUN} (chosen from the first 30 because its hops are slow enough to watch): fakes start between ${f.at[0].lo.toFixed(1)} and ${f.at[0].hi.toFixed(1)} minutes; by round 30 all are long naps; at round 300 the detective scores a 20-minute nap ${r2(a300.s20)} and an 80-minute nap ${r2(a300.s80)}; hops at rounds ${f.trace.hopAt.map(n0).join(", ")}; it ends on ${f.trace.verdict === "catnap" ? "catnaps only" : f.trace.verdict} (${pc(f.trace.end.catnap)} catnap zone, ${pc(f.trace.end.long)} long-nap zone). At round 1,500 (stuck on catnaps) the detective scores catnaps ${r2(a1500.s20)} and long naps ${r2(a1500.s80)}; a perfect detective would say 1/3 and 1. Its ouches over rounds 1,001–1,500 average ${r2(f.window.ouchD)} (detective) and ${r2(f.window.ouchG)} (forger), against ${r2(f.ideal.ouchD)} and ${r2(f.ideal.ouchG)} for a perfect detective facing a forger on one of two equal humps.

Over ${S.n} runs at the page's settings (survey.json): ${P.b} ended covering both humps, ${P.c} catnaps only, ${P.l} long naps only, ${P.n} between; ${S.hoppedAll} hopped at least once (median ${S.medianHops} hops); of the ${S.everBoth} that ever covered both, ${S.keptBoth} still did at the end. One change at a time (${S.n} runs each): ${CONTRASTS.slice(1).map((c) => `${c.say}: ${S.by[c.key].t.b} of ${S.n}`).join("; ")}. Twenty forgers (runs 1–${BATCH}) at all ${S.grid.n} settings: ${S.grid.reach} reach ${ODDS_NEED} of ${BATCH}, the best is ${S.grid.best} of ${BATCH}, ${S.grid.zero} get none. Judging stricter (a tenth) or looser (three tenths) relabels ${S.relabel10} and ${S.relabel30} of the ${S.n} page-setting endings.

Field notes: ${NOTES.map((n) => `${n.name} (${n.says})`).join("; ")}.`,
    glow: "Fig. 1: purple-outlined bars are Siggy's real naps, orange bars the forger's 400 fakes (as shares per 4-minute bin; a bar past the top shows its share), the green line the detective's score at every length (0 at the floor, 1 at the top, dashed at ½), shaded bands the two zones the judge counts; below, 21 arrows carry evenly spread random numbers z up to the fakes they become (after the 2014 paper's Figure 1). Fig. 2: the detective's ouch (purple) and the forger's (orange), each averaged over 30 rounds, with a dashed line at 0.69 (every score ½); under it a strip records what the fakes covered every 30 rounds (dark lilac catnaps only, gold long naps only, green both, pale between). The twenty forgers appear as tiles, each a small picture of its final fakes with its verdict.",
    science: [
      "Goodfellow et al. (2014): 'The generative model can be thought of as analogous to a team of counterfeiters, trying to produce fake currency and use it without detection, while the discriminative model is analogous to the police, trying to detect the counterfeit currency.' Value function: min_G max_D E[log D(x)] + E[log(1 − D(G(z)))]. Algorithm 1 alternates k discriminator steps and one generator step: 'We used k = 1, the least expensive option, in our experiments.' The non-saturating trick: 'Rather than training G to minimize log(1 − D(G(z))) we can train G to maximize log D(G(z)).' The generator is 'not being updated directly with data examples, but only with gradients flowing through the discriminator.' Warning: 'G must not be trained too much without updating D, in order to avoid \"the Helvetica scenario\" in which G collapses too many values of z to the same value of x'.",
      "Proposition 1 (2014): for a fixed generator the optimal discriminator is D*(x) = p_data(x) / (p_data(x) + p_g(x)); at p_g = p_data it is ½ everywhere and the criterion is −log 4. The convergence result assumes enough capacity, an optimal D at every step, and updates to p_g itself; the NeurIPS version: 'we optimize θ_g rather than p_g itself, so the proofs do not apply.'",
      "Goodfellow, NIPS 2016 tutorial: 'Mode collapse, also known as the Helvetica scenario ... In practice, complete mode collapse is rare, but partial mode collapse is common.' 'In practice, GANs often seem to oscillate ... they progress from generating one kind of sample to generating another kind of sample without eventually reaching an equilibrium.' On k > 1: 'In practice, this does not usually result in a clear improvement.' On balance: 'If such balance is desirable and feasible, it has not yet been demonstrated in any compelling fashion.' The toy's own counts hold for the toy.",
      "Metz et al. (2017, unrolled GANs): on a 2-D mixture of 8 Gaussians, standard training's generator 'rotates through the modes of the data distribution'. Mescheder et al. (2018): the Dirac-GAN, a 1-D example where unregularized gradient descent does not converge (data at one point, unlike the toy's smooth humps). Heusel et al. (2017, TTUR): separate learning rates converge to a local Nash equilibrium under assumptions including shrinking step sizes. Lin et al. (PacGAN, 2018): 'no formal and agreed-upon definition of mode collapse exists'; the toy states its own rule.",
      "Aggarwal 2nd ed. §12.5 (p. 467), with §12.5.1 'Training a Generative Adversarial Network' (p. 468); §12.4 'Adversarial Deep Learning' is about adversarial examples, a different idea. In the 1st edition the GAN section is §10.4. His chapter overview: 'The two networks are simultaneously trained as adversaries, until the discriminator is no longer able to distinguish between real and synthetic samples' (the intended end; whether training gets there is what the toy probes).",
      "History: Goodfellow's own accounts (2017, 2020, 2025 interviews) say the idea came during an argument with friends at a bar in Montreal and that he coded it that night; he recalls it worked the first time. The paper thanks 'Les Trois Brasseurs for stimulating our creativity.' Related earlier ideas: predictability minimization (Schmidhuber 1992) and noise-contrastive estimation (Gutmann & Hyvärinen 2010); Schmidhuber (2020) argues GANs are a special case of his 1990 artificial curiosity.",
    ],
    refs: [
      "Aggarwal, Neural Networks and Deep Learning: A Textbook, 2nd ed., Springer 2023, doi:10.1007/978-3-031-29642-0 (§12.5 Generative Adversarial Networks (GANs); §12.5.1 Training a Generative Adversarial Network).",
      "Goodfellow, Pouget-Abadie, Mirza, Xu, Warde-Farley, Ozair, Courville & Bengio, Generative Adversarial Nets, NIPS 27 (2014) 2672–2680, arXiv:1406.2661.",
      "Goodfellow, NIPS 2016 Tutorial: Generative Adversarial Networks, arXiv:1701.00160.",
      "Metz, Poole, Pfau & Sohl-Dickstein, Unrolled Generative Adversarial Networks, ICLR 2017, arXiv:1611.02163.",
      "Mescheder, Geiger & Nowozin, Which Training Methods for GANs do actually Converge?, ICML 2018, arXiv:1801.04406.",
      "Heusel et al., GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium, NIPS 2017, arXiv:1706.08500.",
      "Lin, Khetan, Fanti & Oh, PacGAN, NeurIPS 2018, arXiv:1712.04086.",
      "The full fact packet: https://github.com/Angiebio/trcl-toybox/blob/main/research/toy-12.5-facts.md",
    ],
  };
}

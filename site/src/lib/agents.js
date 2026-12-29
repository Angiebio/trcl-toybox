// lib/agents.js · the guide each toy publishes for a learner's AI helper (Angie, 23 Dec 2026:
// "each page has a git-link and an agents-friendly readme built into the page since most
// students would look at it with agent assistance").
// v0.2 · 29DEC2026 · Flame Johnson (v0.2: /llms.txt points instructors to /teach/)
// v0.1 · 23DEC2026 · Flame Johnson
//
// Practical: builds /<slug>/agents.md from the toy's own data (its registry entry, tour, world,
// code and tutoring notes), so the guide can't drift from the toy, plus /llms.txt for the site.
// Philosophical: a student's assistant is a second teacher in the room. We'd rather brief it
// well than hope it guesses: what the toy is for, what's true, and how to help without
// handing over the answer.

export const SITE = "https://toybox.therealcat.ai";
export const REPO = "https://github.com/Angiebio/trcl-toybox";
export const sourceUrl = (slug) => `${REPO}/tree/main/site/src/toys/${slug}`;

const fence = (lang, body) => "```" + lang + "\n" + body.trimEnd() + "\n```";

export function agentsMd({ toy, goal, steps, world, glow, code, tutoring, science, refs }) {
  return `# ${toy.title} · a guide for AI helpers

This file is for an AI assistant helping someone use the toy at ${SITE}/${toy.slug}/.
It's part of Siggy's Toy Box, free teaching toys from The Real Cat Labs, a nonprofit lab. Toy No. ${toy.n}, about ${toy.minutes} minutes.
Source: ${sourceUrl(toy.slug)} (MIT).

## The learner's goal

${goal}

## How to help

${tutoring.map((t) => `- ${t}`).join("\n")}

## What the toy shows

${toy.blurb}

### The guided tour (what Siggy says, step by step)

${steps.map((s, i) => `${i + 1}. **${s.title}${/[.?!]$/.test(s.title) ? "" : "."}** ${s.say}${s.task ? `\n   *Try it:* ${s.task}` : ""}${s.note ? `\n   *Note:* ${s.note}` : ""}`).join("\n")}

### The world

${world}

### What the glow means

${glow}

## The code the toy runs (exactly)

${fence("js", code)}

## The science, briefly

${science.map((s) => `- ${s}`).join("\n")}

## Sources

${refs.map((r) => `- ${r}`).join("\n")}
`;
}

export function llmsTxt(toys) {
  const live = toys.filter((t) => t.status === "live");
  return `# Siggy's Toy Box

> Free, playful toys that show how neural networks learn, for students outside computer science,
> families and anyone curious. A companion to Charu C. Aggarwal's Neural Networks and Deep
> Learning (2nd ed.). From The Real Cat Labs, a nonprofit lab. Source: ${REPO} (MIT).

Each toy has a guide written for AI helpers: what the learner is trying to do, the exact code,
the science with sources, and how to tutor without giving the answers away.

For instructors: ${SITE}/teach/ has suggested 50-minute sessions,
discussion questions for every toy, and the misconceptions students bring to each chapter,
each linked to its source.

## Toys

${live.map((t) => `- [${t.title}](${SITE}/${t.slug}/agents.md): ${t.blurb}`).join("\n")}
`;
}

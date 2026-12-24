// /loophole/agents.md · toy 11.4's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { loopholeGuide } from "../../toys/loophole/guide.js";
import code from "../../toys/loophole/rewards.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(loopholeGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });

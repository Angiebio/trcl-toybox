// /bandits/agents.md · toy 11.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { banditsGuide } from "../../toys/bandits/guide.js";
import code from "../../widgets/rl/bandit.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(banditsGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });

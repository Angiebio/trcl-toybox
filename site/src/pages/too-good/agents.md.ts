// /too-good/agents.md · Toy 5.1's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { tooGoodGuide } from "../../toys/too-good/guide.js";
import code from "../../widgets/fit/fit.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(tooGoodGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });

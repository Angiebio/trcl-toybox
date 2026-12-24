// /policy/agents.md · toy 11.3's guide for a learner's AI helper, built from the toy's own files.
import type { APIRoute } from "astro";
import { agentsMd } from "../../lib/agents.js";
import { policyGuide } from "../../toys/policy/guide.js";
import code from "../../widgets/rl/gradient.js?raw";

export const GET: APIRoute = () =>
  new Response(agentsMd(policyGuide(code)), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
